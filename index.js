const DEFAULT_MAGPIE_BASE = 'http://127.0.0.1:3425';
const STATE_ROUTE = '/magpie-routing/state';
const EVENTS_ROUTE = '/magpie-routing/events';
const POLL_IDLE_MS = 2200;
const POLL_ACTIVE_MS = 750;
const QUOTA_POLL_MS = 12000;
const SESSION_TTL_MS = 6 * 60 * 60 * 1000;
const MAX_SESSIONS = 200;
const MAX_RECENT_ROUTES = 32;
const MAX_SSE_CLIENTS = 32;
// How long after the latest request activity a Magpie route may still be treated
// as the current step's route. Covers ordering jitter between DSH and Magpie on
// the same machine while hiding the previous step's finished route as soon as
// the next step begins.
const ROUTE_FRESH_SKEW_MS = 1500;

export const name = 'magpie-routing';
export const inject = ['webServer'];

function text(value, limit = 240) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const s = String(value);
  return s.length > limit ? `${s.slice(0, limit - 1)}…` : s;
}

function number(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function timestamp(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return 0;
  const trimmed = value.trim();
  if (!trimmed) return 0;
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
    const numeric = Number(trimmed);
    return Number.isFinite(numeric) ? numeric : 0;
  }
  const parsed = Date.parse(trimmed);
  return Number.isFinite(parsed) ? parsed : 0;
}

function resolveMagpieBase(config) {
  const raw = (typeof config?.magpieBaseUrl === 'string' && config.magpieBaseUrl.trim())
    || process.env.DSH_MAGPIE_BASE_URL
    || DEFAULT_MAGPIE_BASE;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString().replace(/\/+$/, '');
    }
  } catch {
    // Fallback to default loopback gateway when configuration URL is invalid.
  }
  return DEFAULT_MAGPIE_BASE;
}

function maskEmail(email) {
  const at = email.indexOf('@');
  if (at <= 0) return 'account';
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  const localMask = local.length <= 2 ? `${local[0] || '*'}*` : `${local.slice(0, 2)}***`;
  const dot = domain.indexOf('.');
  const host = dot > 0 ? `${domain[0]}***${domain.slice(dot)}` : `${domain[0] || '*'}***`;
  return `${localMask}@${host}`;
}

function redactText(value, limit = 260) {
  if (typeof value !== 'string' || !value) return null;
  let cleaned = value
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (match) => maskEmail(match))
    .replace(/\bBearer\s+[A-Za-z0-9._~+/=-]{8,}/gi, 'Bearer ***')
    .replace(/\bBasic\s+[A-Za-z0-9+/=]{12,}/gi, 'Basic ***')
    .replace(/\b(?:sk|pk|rk|AIza|ghp|gho|ghu|xox[baprs])[-_A-Za-z0-9]{8,}/g, (match) => `${match.slice(0, 4)}***`)
    .replace(/\b(?:hf|npm|pypi|glpat)[-_][A-Za-z0-9]{8,}/g, (match) => `${match.slice(0, 4)}***`)
    .replace(/\b(?:AKIA|ASIA)[A-Z0-9]{12,}\b/g, (match) => `${match.slice(0, 4)}***`)
    .replace(/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, 'eyJ***')
    .replace(/\bya29\.[A-Za-z0-9_-]{8,}\b/g, 'ya29***')
    .replace(/\b([A-Za-z0-9_-]*(?:token|secret|password|passwd|api[_-]?key)[A-Za-z0-9_-]*)\s*([=:])\s*([^\s&"']{6,})/gi, '$1$2***')
    .replace(/(https?:\/\/)[^/\s:@"']+:[^/\s@"']+@/gi, '$1***:***@')
    .replace(/[A-Za-z]:\\[^\s"'<>|]+/g, '~')
    .replace(/(?<![A-Za-z0-9.-])\/(?:Users|home|root)\/[^/\s"']+/g, '~');
  if (cleaned.length > limit) cleaned = `${cleaned.slice(0, limit - 1)}…`;
  return cleaned;
}

function sanitizeLabel(raw, kind, fallback) {
  const s = text(raw);
  if (!s) return fallback;
  if (s.includes('@')) return maskEmail(s);
  if (kind === 'key' && /^(sk|pk|rk|AIza|ghp|hf_|npm_|AKIA|ASIA|ya29\.)/i.test(s) && s.length > 10) {
    return `${s.slice(0, 4)}…${s.slice(-4)}`;
  }
  return redactText(s, 48) || fallback;
}

function sanitizePromptItemName(raw, kind) {
  const s = text(raw);
  if (!s) return 'item';
  if (kind === 'files' || kind === 'memory') {
    const normalized = s.replace(/\\/g, '/');
    const idx = normalized.lastIndexOf('/');
    const base = idx >= 0 ? normalized.slice(idx + 1) : normalized;
    return redactText(base || normalized, 80) || 'file';
  }
  return redactText(s, 80) || 'item';
}

function errorText(error) {
  const message = error instanceof Error ? error.message : String(error);
  return redactText(message, 220) || 'Unknown error';
}

function normalizeMember(member) {
  if (typeof member === 'string') {
    const hash = member.indexOf('#');
    return { model: redactText(text(hash >= 0 ? member.slice(0, hash) : member), 120) };
  }
  if (!member || typeof member !== 'object') return null;
  return {
    id: redactText(text(member.id), 120),
    model: redactText(text(member.model), 120),
    effort: text(member.effort),
  };
}

function sanitizeOrderSeat(seat, index) {
  if (!seat || typeof seat !== 'object') return null;
  const kind = text(seat.kind) || 'key';
  const provider = text(seat.provider) || text(seat.id) || 'provider';
  const name = text(seat.name) || provider;
  const label = sanitizeLabel(seat.who, kind, kind === 'account' ? `${name} #${index + 1}` : name);
  const rest = seat.rest && typeof seat.rest === 'object'
    ? {
        why: redactText(text(seat.rest.why), 100),
        status: number(seat.rest.status) ?? text(seat.rest.status),
        until: text(seat.rest.until),
        by: redactText(text(seat.rest.by), 100),
        model: redactText(text(seat.rest.model), 100),
        error: redactText(seat.rest.error, 220),
        rate: seat.rest.rate === true,
        failures: number(seat.rest.failures),
        probed: seat.rest.probed === true,
      }
    : null;
  const price = seat.price && typeof seat.price === 'object'
    ? {
        input: number(seat.price.input),
        output: number(seat.price.output),
        peak: seat.price.peak === true,
      }
    : null;
  const seatKey = [
    provider,
    text(seat.model) || '',
    text(seat.fixed) || '',
    seat.fallback ? 'fb' : 'main',
    Array.isArray(seat.via) ? seat.via.slice(0, 8).join('>') : '',
    label,
    index,
  ].join('|');
  return {
    seatKey,
    id: text(seat.id) || provider,
    provider,
    name,
    label,
    kind,
    model: text(seat.model),
    routing: text(seat.routing),
    known: seat.known === true,
    used: number(seat.used),
    pace: number(seat.pace),
    balance: number(seat.balance),
    unit: text(seat.unit),
    fallback: seat.fallback === true,
    free: seat.free === true,
    plan: text(seat.plan),
    planPeak: text(seat.planPeak),
    sunk: text(seat.sunk),
    renews: Array.isArray(seat.renews) ? seat.renews.slice(0, 6).map(text).filter(Boolean) : [],
    soon: Array.isArray(seat.soon) ? seat.soon.slice(0, 6).map(text).filter(Boolean) : [],
    due: text(seat.due),
    dueBy: text(seat.dueBy),
    dueLeft: number(seat.dueLeft),
    usedRenews: text(seat.usedRenews),
    expires: text(seat.expires),
    rest,
    window: number(seat.window),
    context: number(seat.context),
    price,
    lateTtft: number(seat.lateTtft),
    lateTps: number(seat.lateTps),
    via: Array.isArray(seat.via) ? seat.via.slice(0, 8).map(text).filter(Boolean) : [],
    reserve: number(seat.reserve),
    aside: seat.aside === true,
    speaks: text(seat.speaks),
    learns: seat.learns === true,
    credits: seat.credits === true,
    creditsLast: seat.creditsLast === true,
    useFirst: seat.useFirst === true,
    fast: seat.fast === true,
    ultra: seat.ultra === true,
    fixed: text(seat.fixed),
    unlisted: seat.unlisted === true,
    noURL: seat.noURL === true,
  };
}

function sanitizeLeftSeat(seat, index) {
  if (!seat || typeof seat !== 'object') return null;
  const kind = text(seat.kind) || 'key';
  const provider = text(seat.provider) || text(seat.id) || 'provider';
  const name = text(seat.name) || provider;
  return {
    seatKey: `left|${provider}|${text(seat.model) || ''}|${index}`,
    provider,
    name,
    label: sanitizeLabel(seat.who, kind, name),
    model: text(seat.model),
    heldBy: redactText(text(seat.heldBy), 80),
    heldOwn: seat.heldOwn === true,
    held: seat.held === true,
    window: number(seat.window),
    capped: seat.capped === true,
    noCredits: seat.noCredits === true,
    via: Array.isArray(seat.via) ? seat.via.slice(0, 8).map(text).filter(Boolean) : [],
  };
}

function sanitizeNet(net) {
  if (!net || typeof net !== 'object') return null;
  return {
    own: number(net.own),
    before: number(net.before),
    pool: number(net.pool),
    dns: number(net.dns),
    connect: number(net.connect),
    tls: number(net.tls),
    send: number(net.send),
    wait: number(net.wait),
    head: number(net.head),
  };
}

function normalizeTry(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    id: text(item.id),
    model: text(item.model),
    wire: text(item.wire),
    served: text(item.served),
    effort: text(item.effort),
    start: text(item.start),
    done: item.done === true,
    status: number(item.status) ?? text(item.status),
    ms: number(item.ms),
    ttft: number(item.ttft),
    firstText: number(item.firstText),
    firstReasoning: number(item.firstReasoning),
    reasoningHidden: item.reasoningHidden === true,
    flow: number(item.flow) ?? text(item.flow),
    sentBy: redactText(text(item.sentBy), 80),
    fail: redactText(text(item.fail), 120),
    error: redactText(item.error, 260),
    again: item.again === true,
    kept: item.kept === true,
    gone: item.gone === true,
    fixed: redactText(text(item.fixed), 80),
    picked: item.picked === true,
    ruleEffort: item.ruleEffort === true,
    swapped: item.swapped === true,
    routed: item.routed === true,
    upstream: redactText(text(item.upstream), 120),
    queued: number(item.queued),
    net: sanitizeNet(item.net),
    rest: item.rest && typeof item.rest === 'object'
      ? {
          why: redactText(text(item.rest.why), 100),
          status: number(item.rest.status) ?? text(item.rest.status),
          until: text(item.rest.until),
          by: redactText(text(item.rest.by), 100),
          error: redactText(item.rest.error, 200),
          failures: number(item.rest.failures),
          probed: item.rest.probed === true,
        }
      : null,
  };
}

function sanitizeRule(rule) {
  if (!rule || typeof rule !== 'object') return null;
  const classified = rule.classified && typeof rule.classified === 'object'
    ? {
        by: text(rule.classified.by),
        cached: rule.classified.cached === true,
        ms: number(rule.classified.ms),
        intent: text(rule.classified.intent),
        intents: Array.isArray(rule.classified.intents) ? rule.classified.intents.slice(0, 8).map(text).filter(Boolean) : [],
        sure: number(rule.classified.sure),
        effort: text(rule.classified.effort),
        score: number(rule.classified.score),
        above: text(rule.classified.above),
        error: redactText(rule.classified.error, 160),
      }
    : null;
  return {
    n: number(rule.n),
    turn: number(rule.turn),
    bare: rule.bare === true,
    waits: rule.waits === true,
    held: rule.held === true,
    unready: rule.unready === true,
    compact: rule.compact === true,
    grown: rule.grown === true,
    use: redactText(text(rule.use), 120),
    instead: redactText(text(rule.instead), 120),
    when: Array.isArray(rule.when)
      ? rule.when.slice(0, 8).map((w) => redactText(text(w), 100)).filter(Boolean)
      : [],
    more: Array.isArray(rule.more) ? rule.more.slice(0, 8).map((v) => redactText(text(v), 100)).filter(Boolean) : [],
    then: Array.isArray(rule.then) ? rule.then.slice(0, 8).map((v) => redactText(text(v), 100)).filter(Boolean) : [],
    classified,
  };
}

function sanitizeUsageList(usage) {
  if (!Array.isArray(usage)) return [];
  return usage.slice(0, 12).map((u) => {
    if (!u || typeof u !== 'object') return null;
    return {
      provider: text(u.provider),
      model: text(u.model),
      in: number(u.in) ?? 0,
      out: number(u.out) ?? 0,
      cache_read: number(u.cache_read) ?? 0,
      cache_write: number(u.cache_write) ?? 0,
      reasoning: number(u.reasoning) ?? 0,
      cache_unknown: u.cache_unknown === true,
      credits: number(u.credits),
    };
  }).filter(Boolean);
}

function sanitizePrompt(prompt) {
  if (!prompt || typeof prompt !== 'object') return null;
  const parts = Array.isArray(prompt.parts)
    ? prompt.parts.slice(0, 24).map((part) => {
        if (!part || typeof part !== 'object') return null;
        const kind = text(part.kind) || 'other';
        return {
          kind,
          tokens: number(part.tokens) ?? 0,
          items: Array.isArray(part.items)
            ? part.items.slice(0, 10).map((it) => ({
                name: sanitizePromptItemName(it?.name, kind),
                tag: text(it?.tag),
                n: number(it?.n),
                tokens: number(it?.tokens) ?? 0,
              }))
            : [],
        };
      }).filter(Boolean)
    : [];
  return {
    window: number(prompt.window) ?? 0,
    tokens: number(prompt.tokens) ?? 0,
    counted: prompt.counted === true,
    turns: number(prompt.turns),
    parts,
  };
}

function normalizeRoute(route) {
  if (!route || typeof route !== 'object') return null;
  const tries = Array.isArray(route.tries) ? route.tries.slice(0, 32).map(normalizeTry).filter(Boolean) : [];
  const current = tries.length ? tries[tries.length - 1] : null;
  const served = text(route.served) || current?.served || null;
  const order = Array.isArray(route.order)
    ? route.order.slice(0, 32).map((seat, idx) => sanitizeOrderSeat(seat, idx)).filter(Boolean)
    : [];
  const left = Array.isArray(route.left)
    ? route.left.slice(0, 24).map((seat, idx) => sanitizeLeftSeat(seat, idx)).filter(Boolean)
    : [];
  const group = route.group && typeof route.group === 'object'
    ? {
        id: redactText(text(route.group.id), 120),
        ref: redactText(text(route.group.ref), 120),
        name: redactText(text(route.group.name), 120),
        routing: text(route.group.routing),
        affinity: text(route.group.affinity),
        members: Array.isArray(route.group.members)
          ? route.group.members.slice(0, 32).map(normalizeMember).filter(Boolean)
          : [],
        subs: Array.isArray(route.group.subs)
          ? route.group.subs.slice(0, 16).map((s) => ({
              id: redactText(text(s?.id), 120),
              ref: redactText(text(s?.ref), 120),
              name: redactText(text(s?.name), 120),
              routing: text(s?.routing),
            }))
          : [],
      }
    : null;
  const affinity = route.affinity && typeof route.affinity === 'object'
    ? {
        mode: text(route.affinity.mode),
        turn: number(route.affinity.turn),
        within: route.affinity.within === true,
        last: redactText(text(route.affinity.last), 120),
        lastTurn: number(route.affinity.lastTurn),
        at: text(route.affinity.at),
        cacheRead: number(route.affinity.cacheRead),
        cacheWrite: number(route.affinity.cacheWrite),
        kept: route.affinity.kept === true,
        why: redactText(text(route.affinity.why), 120),
      }
    : null;
  const masked = route.masked && typeof route.masked === 'object'
    ? {
        n: number(route.masked.n) ?? 0,
        distinct: number(route.masked.distinct) ?? 0,
      }
    : null;
  return {
    id: text(route.id) || text(route.seq),
    seq: number(route.seq),
    time: text(route.time) || (number(route.time) ?? null),
    agent: text(route.agent),
    kind: text(route.kind),
    requestedModel: text(route.model),
    provider: current?.id || text(route.provider),
    model: served || current?.model || text(route.model) || null,
    served,
    effort: current?.effort || text(route.effort),
    requestedEffort: text(route.effort),
    group,
    rule: sanitizeRule(route.rule),
    affinity,
    order,
    left,
    done: route.done === true,
    canceled: route.canceled === true,
    failed: route.failed === true,
    status: number(route.status) ?? text(route.status),
    phase: text(route.phase),
    error: redactText(route.error, 260),
    attempt: number(route.attempt) ?? (tries.length || null),
    fallback: route.fallback === true || tries.length > 1,
    ms: number(route.ms),
    ttft: number(route.ttft) ?? number(route.ttft_ms) ?? current?.ttft ?? null,
    firstText: number(route.firstText) ?? current?.firstText ?? null,
    firstReasoning: number(route.firstReasoning) ?? current?.firstReasoning ?? null,
    reasoningHidden: route.reasoningHidden === true,
    flow: number(route.flow) ?? current?.flow ?? null,
    masking: number(route.masking),
    tokens: number(route.tokens),
    out: number(route.out),
    reasoning: number(route.reasoning),
    estTok: number(route.estTok),
    liveMs: number(route.liveMs),
    bytes: number(route.bytes),
    contentAt: number(route.contentAt),
    cost: number(route.cost),
    alone: number(route.alone),
    priced: route.priced === true,
    moved: route.moved && typeof route.moved === 'object'
      ? { to: redactText(text(route.moved.to), 120), why: redactText(text(route.moved.why), 120) }
      : null,
    subagent: route.subagent && typeof route.subagent === 'object'
      ? {
          asked: redactText(text(route.subagent.asked), 120),
          to: redactText(text(route.subagent.to), 120),
          kept: redactText(text(route.subagent.kept), 120),
          lead: route.subagent.lead === true,
        }
      : null,
    masked,
    usage: sanitizeUsageList(route.usage),
    prompt: sanitizePrompt(route.prompt),
    tries,
  };
}

function summarizeRoute(route) {
    if (!route || typeof route !== 'object') return null;
    const group = route.group && typeof route.group === 'object' ? route.group : null;
    return {
      id: text(route.id) || text(route.seq),
      seq: number(route.seq),
      time: text(route.time),
      agent: text(route.agent),
      group: group ? {
        id: text(group.id),
        name: text(group.name),
        ref: text(group.ref),
        routing: text(group.routing),
        affinity: text(group.affinity),
        members: number(group.members?.length),
      } : null,
      requestedModel: text(route.requestedModel) || text(route.model),
      provider: text(route.provider),
      served: text(route.served) || text(route.model),
      effort: text(route.effort),
      done: route.done === true,
      status: number(route.status) ?? text(route.status),
      error: redactText(route.error, 120),
      ms: number(route.ms),
      ttft: number(route.ttft),
      attempt: number(route.attempt),
      fallback: route.fallback === true,
      moved: route.moved && typeof route.moved === 'object'
        ? { to: text(route.moved.to), why: text(route.moved.why) }
        : null,
      cost: number(route.cost),
      tokens: number(route.tokens),
      out: number(route.out),
      tries: number(route.tries?.length) ?? 0,
    };
  }

  function sanitizeQuotas(raw) {
  const list = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  return list.slice(0, 32).map((item, idx) => {
    if (!item || typeof item !== 'object') return null;
    const windows = Array.isArray(item.windows)
      ? item.windows.slice(0, 8).map((w) => ({
          name: sanitizeLabel(w?.name, 'account', 'Window'),
          used: number(w?.used),
          remaining: number(w?.remaining),
          resetsAt: text(w?.resetsAt),
          display: redactText(text(w?.display), 48),
          limit: number(w?.limit),
          unit: text(w?.unit),
          holdsWhy: redactText(text(w?.holdsWhy), 80),
        }))
      : [];
    return {
      key: `${text(item.provider) || 'provider'}#${idx}`,
      provider: text(item.provider),
      name: redactText(text(item.name), 48) || text(item.provider) || 'Provider',
      kind: text(item.kind),
      plan: redactText(text(item.plan), 48),
      label: sanitizeLabel(item.user, 'account', `Account #${idx + 1}`),
      balance: redactText(text(item.balance), 32),
      until: text(item.until),
      renew: text(item.renew),
      readAt: text(item.readAt),
      lastServedAt: text(item.lastServedAt),
      windows,
    };
  }).filter(Boolean);
}

function sanitizeConcurrency(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    requests: number(raw.requests) ?? 0,
    tools: number(raw.tools) ?? 0,
    waiting: number(raw.waiting) ?? 0,
  };
}

// Gateway lifetime totals (requests / rerouted / errors). Coerce to finite
// non-negative integers so a malformed gateway payload cannot leak NaN or
// negative figures into the panel.
function sanitizeTotals(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const pick = (key) => {
    const value = number(raw[key]);
    return value != null && value >= 0 ? Math.round(value) : 0;
  };
  return {
    requests: pick('requests'),
    rerouted: pick('rerouted'),
    errors: pick('errors'),
  };
}

function routeTime(route) {
  return timestamp(route?.time) || timestamp(route?.tries?.[0]?.start) || 0;
}

function routeMatchesModel(route, requested) {
  if (!requested) return false;
  const candidates = [route?.model, route?.requestedModel, route?.group?.ref, route?.group?.id].filter(Boolean);
  return candidates.some((candidate) => (
    candidate === requested
    || candidate.endsWith(`/${requested}`)
    || requested.endsWith(`/${candidate}`)
  ));
}

// Live token estimation from DSH assistant stream frames. Magpie does not expose
// per-chunk token counts, so the host derives an approximate rate from the
// characters streamed by the agent and calibrates chars-per-token per session
// from the exact usage reported when the assistant message completes. Live chunks
// are published on the process-local `agent/assistant-stream` feed (frames:
// start / chunk / end); the durable `session/event` feed only settles attempts.
const LIVE_WINDOW_MS = 2200;
const DEFAULT_CHARS_PER_TOKEN = 4;

function chunkChars(chunk) {
  if (!chunk || typeof chunk !== 'object') return 0;
  if (chunk.type === 'text-delta' || chunk.type === 'reasoning-delta') {
    return typeof chunk.text === 'string' ? chunk.text.length : 0;
  }
  if (chunk.type === 'tool-call-delta') {
    return typeof chunk.argumentsDelta === 'string' ? chunk.argumentsDelta.length : 0;
  }
  return 0;
}

function newLive(startedAt) {
  return {
    active: true,
    startedAt: startedAt || Date.now(),
    firstChunkAt: 0,
    lastChunkAt: 0,
    chars: 0,
    samples: [],
    tokPerSec: null,
  };
}

function recordLiveChunk(live, chars, now, charsPerToken) {
  if (!live || !(chars > 0)) return;
  const at = number(now) || Date.now();
  live.active = true;
  if (!live.startedAt) live.startedAt = at;
  if (!live.firstChunkAt) live.firstChunkAt = at;
  live.lastChunkAt = at;
  live.chars += chars;
  live.samples.push({ t: at, chars: live.chars });
  while (live.samples.length > 1 && live.samples[0].t < at - LIVE_WINDOW_MS) live.samples.shift();
  const ratio = number(charsPerToken) > 0 ? number(charsPerToken) : DEFAULT_CHARS_PER_TOKEN;
  const first = live.samples[0];
  const span = (at - first.t) / 1000;
  // Only publish a rate once the window holds at least 250 ms of stream, so the
  // first chunks do not produce a wildly inflated figure.
  if (span >= 0.25) {
    const rate = (live.chars - first.chars) / ratio / span;
    if (Number.isFinite(rate) && rate >= 0) {
      live.tokPerSec = live.tokPerSec == null ? rate : live.tokPerSec * 0.55 + rate * 0.45;
    }
  }
}

function liveSnapshot(state, now) {
  const live = state?.live;
  if (!live || !live.active || !state.active) return null;
  const at = number(now) || Date.now();
  const ratio = number(state.charsPerToken) > 0 ? number(state.charsPerToken) : DEFAULT_CHARS_PER_TOKEN;
  return {
    active: true,
    estTok: Math.max(0, Math.round(live.chars / ratio)),
    tokPerSec: live.tokPerSec != null ? Math.max(0, Math.round(live.tokPerSec)) : null,
    chars: live.chars,
    startedAt: live.startedAt || null,
    firstChunkAt: live.firstChunkAt || null,
    lastChunkAt: live.lastChunkAt || null,
    elapsedMs: live.startedAt ? Math.max(0, at - live.startedAt) : null,
    stalled: Boolean(live.lastChunkAt && at - live.lastChunkAt > 1500),
    waiting: !live.firstChunkAt,
  };
}

// Recalibrate chars-per-token with an authoritative output-token count (from the
// `usage` stream chunk or the settled assistant message). Smooth to avoid jitter.
function calibrateLive(state, outTokens) {
  const out = number(outTokens);
  if (!state?.live || !(state.live.chars > 0) || !(out > 0)) return;
  const ratio = state.live.chars / out;
  if (ratio < 1.2 || ratio > 12) return;
  state.charsPerToken = state.charsPerToken > 0
    ? state.charsPerToken * 0.7 + ratio * 0.3
    : ratio;
}

export function apply(ctx, config) {
  const magpieBase = resolveMagpieBase(config);
  const snapshotUrl = `${magpieBase}/v1/magpie/route-events/snapshot`;
  const sseUrlBase = `${magpieBase}/v1/magpie/route-events`;
  const traceUrl = `${magpieBase}/v1/magpie/trace`;
  const quotasUrl = `${magpieBase}/v1/magpie/quotas`;
  const concurrencyUrl = `${magpieBase}/v1/magpie/concurrency`;

  const sessions = new Map();
  const sseClients = new Map();
  const magpie = {
    connected: false,
    sseConnected: false,
    error: 'Magpie gateway has not been queried yet.',
    lastSuccessAt: 0,
    lastErrorAt: 0,
    snapshot: null,
    liveRoutes: new Map(),
    traceRoutes: [],
    totals: null,
    seq: null,
    quotas: [],
    quotasFetchedAt: 0,
    concurrency: null,
  };
  let pollPromise = null;
  let gatewaySequence = 0;
  let appliedGatewaySequence = 0;
  let tracePending = false;
  let traceTimer = null;

  function broadcastEvent(eventData) {
    if (!sseClients.size) return;
    const payloadStr = `event: update\ndata: ${JSON.stringify(eventData)}\n\n`;
    for (const [res, cleanup] of [...sseClients.entries()]) {
      try {
        if (res.writableEnded) {
          cleanup();
          continue;
        }
        res.write(payloadStr);
      } catch {
        cleanup();
      }
    }
  }

  function sessionState(id) {
    let state = sessions.get(id);
    if (!state) {
      state = {
        id,
        active: false,
        turn: null,
        step: null,
        provider: null,
        model: null,
        effort: null,
        contextWindow: null,
        turnStartedAt: 0,
        turnEndedAt: 0,
        lastRequestAt: 0,
        lastActivityAt: Date.now(),
        endReason: null,
        source: null,
        usage: null,
        live: null,
        charsPerToken: 0,
        currentRoute: null,
        lastRoute: null,
      };
      sessions.set(id, state);
    }
    state.lastActivityAt = Date.now();
    return state;
  }

  function updateFromSelection(state, selection) {
    if (!selection || typeof selection !== 'object') return;
    state.provider = text(selection.provider) || state.provider;
    state.model = text(selection.model) || state.model;
    state.effort = text(selection.reasoningEffort) || text(selection.effort) || state.effort;
  }

  // A new step opens a new model request. The route that was current during the
  // previous step (usually the completed assistant's route) becomes the
  // previous route: it must not be shown as the current one for the new step
  // before Magpie publishes a route for that request.
  function beginStep(state, stepValue) {
    const step = number(stepValue);
    if (step === null) return;
    if (state.step !== null && step !== state.step && state.currentRoute) {
      if (!state.lastRoute || routeTime(state.currentRoute) >= routeTime(state.lastRoute)) {
        state.lastRoute = state.currentRoute;
      }
      state.currentRoute = null;
    }
    state.step = step;
  }

  ctx.on('agent/pre-step', (payload, next) => {
    try {
      const agent = payload?.agent;
      const agentId = text(agent?.id);
      // `agent/pre-step` is agent-scoped: its payload (agent, messages, turn,
      // step, signal, modelSelection) carries no session id, while durable
      // `session/event` records and the Web Client use the session id. Key the
      // state by the session id and alias the agent id to the same state so the
      // two channels never create duplicate states for one session.
      const sessionIds = [
        text(agent?.session?.id),
        text(payload?.sessionId),
        text(payload?.session?.id),
        text(payload?.conversationId),
      ].filter(Boolean);
      const id = sessionIds[0] || agentId;
      if (id) {
        const state = sessionState(id);
        if (agentId && agentId !== id && !sessions.has(agentId)) sessions.set(agentId, state);
        for (const alias of sessionIds) {
          if (alias !== id && !sessions.has(alias)) sessions.set(alias, state);
        }
        updateFromSelection(state, payload?.modelSelection);
        beginStep(state, payload?.step);
        state.turn = number(payload?.turn) ?? state.turn;
        state.lastRequestAt = Date.now();
      }
    } catch {
      // Passive observation must never interfere with agent execution.
    }
    return next();
  });

  ctx.on('session/event', (session, event) => {
    try {
      const id = text(session?.id) || text(event?.sessionId);
      if (!id || !event || typeof event !== 'object') return;
      const state = sessionState(id);
      const data = event.data && typeof event.data === 'object' ? event.data : {};
      const fields = { ...event, ...data };
      const now = number(event.time) ?? number(fields.time) ?? Date.now();
      switch (event.type) {
        case 'turn/start':
          state.active = true;
          state.turn = number(fields.turn) ?? state.turn;
          state.turnStartedAt = now;
          state.lastRequestAt = now;
          state.turnEndedAt = 0;
          state.endReason = null;
          state.currentRoute = null;
          state.live = null;
          broadcastEvent({ kind: 'session', ts: now });
          break;
        case 'turn/end':
          state.active = false;
          state.turn = number(fields.turn) ?? state.turn;
          state.turnEndedAt = now;
          state.endReason = text(fields.reason?.kind) || text(fields.reason) || null;
          state.live = null;
          if (state.currentRoute) state.lastRoute = state.currentRoute;
          broadcastEvent({ kind: 'session', ts: now });
          scheduleTraceFetch(180);
          break;
        case 'step/start':
          beginStep(state, fields.step);
          state.lastRequestAt = now;
          state.live = newLive(now);
          break;
        case 'step/end':
          state.step = number(fields.step) ?? state.step;
          break;
        case 'request/context':
          state.provider = text(fields.provider) || state.provider;
          state.model = text(fields.model) || state.model;
          state.effort = text(fields.reasoningEffort) || text(fields.effort) || state.effort;
          state.contextWindow = number(fields.contextWindow) ?? state.contextWindow;
          state.lastRequestAt = now;
          break;
        case 'request/header': {
          const headerCfg = fields.header?.config || {};
          state.provider = text(headerCfg.provider) || state.provider;
          state.model = text(headerCfg.model) || state.model;
          state.effort = text(headerCfg.reasoningEffort) || state.effort;
          state.lastRequestAt = now;
          break;
        }
        case 'assistant/attempt':
          // Durable settlement of an attempt that produced no assistant message
          // (failed / retried / abandoned). Live chunks arrive on the
          // agent/assistant-stream feed, not as session events.
          state.lastRequestAt = now;
          if (state.live) state.live.active = false;
          break;
        case 'assistant/chunk': {
          if (!state.live) state.live = newLive(now);
          const chars = chunkChars(fields.chunk);
          if (chars > 0) recordLiveChunk(state.live, chars, now, state.charsPerToken);
          else state.live.lastChunkAt = now;
          break;
        }
        case 'assistant/message':
          if (fields.message?.source && typeof fields.message.source === 'object') {
            state.source = {
              kind: text(fields.message.source.kind),
              provider: text(fields.message.source.provider),
              model: text(fields.message.source.model),
            };
          }
          if (fields.usage && typeof fields.usage === 'object') {
            state.usage = fields.usage;
            calibrateLive(state, fields.usage.outputTokens);
          }
          if (state.live) state.live.active = false;
          break;
        default:
          break;
      }
    } catch {
      // Passive observation failures degrade only telemetry.
    }
  });

  // Live stream frames: the process-local feed the agent loop publishes while a
  // model attempt streams. This is the only real-time source of chunk deltas in
  // DSH v2 (`session/event` carries only durable settlements for chunks).
  ctx.on('agent/assistant-stream', (payload) => {
    try {
      const agent = payload?.agent;
      const frame = payload?.frame;
      if (!agent || !frame || typeof frame !== 'object') return;
      const sessionId = text(agent.session?.id);
      const agentId = text(agent.id);
      const id = sessionId || agentId;
      if (!id) return;
      const state = sessionState(id);
      if (agentId && sessionId && agentId !== sessionId && !sessions.has(agentId)) {
        sessions.set(agentId, state);
      }
      if (frame.type === 'start') {
        const at = Date.now();
        state.active = true;
        state.turn = number(frame.turn) ?? state.turn;
        state.step = number(frame.step) ?? state.step;
        state.lastRequestAt = at;
        state.live = newLive(at);
        broadcastEvent({ kind: 'session', ts: at });
      } else if (frame.type === 'chunk') {
        const at = number(frame.time) ?? Date.now();
        if (!state.live) state.live = newLive(at);
        const chunk = frame.chunk;
        if (chunk && typeof chunk === 'object') {
          const chars = chunkChars(chunk);
          if (chars > 0) {
            recordLiveChunk(state.live, chars, at, state.charsPerToken);
          } else {
            state.live.lastChunkAt = at;
            if (chunk.type === 'usage' && chunk.usage) calibrateLive(state, chunk.usage.outputTokens);
          }
        } else {
          state.live.lastChunkAt = at;
        }
      } else if (frame.type === 'end') {
        if (state.live) state.live.active = false;
        broadcastEvent({ kind: 'session', ts: Date.now() });
      }
    } catch {
      // Passive observation: never interfere with the agent loop.
    }
  }, { global: true });

  async function fetchJson(url, timeoutMs = 1800) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        cache: 'no-store',
        headers: { accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Magpie returned HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function refreshTraceAndAux(includeQuotas = false) {
    if (tracePending) return;
    tracePending = true;
    const sequence = ++gatewaySequence;
    try {
      const requests = [fetchJson(traceUrl), fetchJson(concurrencyUrl)];
      if (includeQuotas || Date.now() - magpie.quotasFetchedAt >= QUOTA_POLL_MS) {
        requests.push(fetchJson(quotasUrl, 2400));
      }
      const results = await Promise.allSettled(requests);
      if (sequence < appliedGatewaySequence) return;
      appliedGatewaySequence = sequence;
      const errors = [];
      if (results[0].status === 'fulfilled') {
        const val = results[0].value;
        magpie.traceRoutes = Array.isArray(val?.routes) ? val.routes : [];
        magpie.totals = val?.totals && typeof val.totals === 'object' ? val.totals : magpie.totals;
        magpie.seq = number(val?.seq) ?? magpie.seq;
      } else {
        errors.push(errorText(results[0].reason));
      }
      if (results[1].status === 'fulfilled') {
        magpie.concurrency = sanitizeConcurrency(results[1].value);
      } else {
        errors.push(errorText(results[1].reason));
      }
      if (results[2]) {
        if (results[2].status === 'fulfilled') {
          magpie.quotas = sanitizeQuotas(results[2].value);
          magpie.quotasFetchedAt = Date.now();
        } else {
          errors.push(errorText(results[2].reason));
        }
      }
      const connected = results[0].status === 'fulfilled' || magpie.sseConnected;
      magpie.connected = connected;
      magpie.error = errors.length ? errors.join(' · ') : null;
      if (connected) {
        magpie.lastSuccessAt = Date.now();
        broadcastEvent({ kind: 'trace', seq: magpie.seq, ts: magpie.lastSuccessAt });
      } else {
        magpie.lastErrorAt = Date.now();
      }
    } catch (error) {
      if (sequence >= appliedGatewaySequence) {
        appliedGatewaySequence = sequence;
        magpie.connected = false;
        magpie.error = errorText(error);
        magpie.lastErrorAt = Date.now();
      }
    } finally {
      tracePending = false;
    }
  }

  function scheduleTraceFetch(delayMs = 220) {
    if (traceTimer) return;
    traceTimer = setTimeout(() => {
      traceTimer = null;
      void refreshTraceAndAux(false).catch(() => {});
    }, delayMs);
  }

  async function pollOnceNow(forceQuotas) {
    const sequence = ++gatewaySequence;
    const results = await Promise.allSettled([
      fetchJson(snapshotUrl),
      fetchJson(traceUrl),
      fetchJson(concurrencyUrl),
      ...(forceQuotas || Date.now() - magpie.quotasFetchedAt >= QUOTA_POLL_MS
        ? [fetchJson(quotasUrl, 2400)]
        : []),
    ]);
    if (sequence < appliedGatewaySequence) return;
    appliedGatewaySequence = sequence;
    const errors = [];
    let succeeded = false;
    if (results[0].status === 'fulfilled') {
      const snap = results[0].value;
      magpie.snapshot = snap;
      if (Array.isArray(snap?.routes)) {
        const nextLive = new Map();
        for (const r of snap.routes) {
          const key = text(r?.id) || text(r?.seq);
          if (key) nextLive.set(key, r);
        }
        magpie.liveRoutes = nextLive;
      }
      succeeded = true;
    } else {
      errors.push(errorText(results[0].reason));
    }
    if (results[1].status === 'fulfilled') {
      const val = results[1].value;
      magpie.traceRoutes = Array.isArray(val?.routes) ? val.routes : [];
      magpie.totals = val?.totals && typeof val.totals === 'object' ? val.totals : null;
      magpie.seq = number(val?.seq) ?? magpie.seq;
      succeeded = true;
    } else {
      errors.push(errorText(results[1].reason));
    }
    if (results[2].status === 'fulfilled') {
      magpie.concurrency = sanitizeConcurrency(results[2].value);
    } else {
      errors.push(errorText(results[2].reason));
    }
    if (results[3]) {
      if (results[3].status === 'fulfilled') {
        magpie.quotas = sanitizeQuotas(results[3].value);
        magpie.quotasFetchedAt = Date.now();
      } else {
        errors.push(errorText(results[3].reason));
      }
    }
    if (succeeded || magpie.sseConnected) {
      magpie.connected = true;
      magpie.error = errors.length ? errors.join(' · ') : null;
      magpie.lastSuccessAt = Date.now();
      broadcastEvent({
        kind: 'poll',
        seq: magpie.seq,
        active: number(magpie.snapshot?.active) ?? 0,
        ts: magpie.lastSuccessAt,
      });
    } else {
      magpie.connected = false;
      magpie.error = errors.join(' · ') || 'Magpie gateway is unreachable.';
      magpie.lastErrorAt = Date.now();
    }
  }

  function pollOnce(forceQuotas = false) {
    if (pollPromise) {
      return forceQuotas
        ? pollPromise.catch(() => {}).then(() => pollOnce(true))
        : pollPromise;
    }
    pollPromise = pollOnceNow(forceQuotas).finally(() => {
      pollPromise = null;
    });
    return pollPromise;
  }

  function mergedRoutes() {
    const byId = new Map();
    for (const route of magpie.traceRoutes) {
      const key = text(route?.id) || text(route?.seq);
      if (key) byId.set(key, route);
    }
    for (const [key, live] of magpie.liveRoutes) {
      const previous = byId.get(key);
      if (previous) {
        byId.set(key, {
          ...previous,
          ...live,
          // Keep rich trace details (group, order, left, prompt, tries) when live snapshot only carries summary fields
          group: live.group || previous.group,
          order: Array.isArray(live.order) && live.order.length ? live.order : previous.order,
          left: Array.isArray(live.left) && live.left.length ? live.left : previous.left,
          tries: Array.isArray(live.tries) && live.tries.length ? live.tries : previous.tries,
          prompt: live.prompt || previous.prompt,
          usage: live.usage || previous.usage,
          affinity: live.affinity || previous.affinity,
          rule: live.rule || previous.rule,
        });
      } else {
        byId.set(key, live);
      }
    }
    return [...byId.values()];
  }

  function candidateFor(state) {
    if (!state.model) return null;
    const now = Date.now();
    const startAnchor = state.turnStartedAt || state.lastRequestAt;
    if (!startAnchor) return null;
    // Magpie's trace lags a little behind DSH turns; keep a generous window so a
    // turn still resolves while the gateway publishes the matching route.
    const start = state.active ? startAnchor - 90000 : startAnchor - 300000;
    const end = state.active ? now + 60000 : (state.turnEndedAt || state.lastActivityAt) + 300000;
    const matches = mergedRoutes().filter((route) => {
      const agent = text(route?.agent)?.toLowerCase() || '';
      if (!agent.startsWith('dsh') || !routeMatchesModel(route, state.model)) return false;
      const time = routeTime(route);
      return time >= start && time <= end;
    });
    matches.sort((left, right) => routeTime(left) - routeTime(right) || (number(left?.seq) ?? 0) - (number(right?.seq) ?? 0));
    return matches.length ? normalizeRoute(matches[matches.length - 1]) : null;
  }

  // A route belongs to the ongoing step only when it was created at or after
  // the latest request activity (step pre-step, step/start, request/context,
  // stream start or attempt settlement). Both processes share the system clock,
  // so a small skew absorbs ordering jitter only.
  function routeIsFresh(state, route) {
    if (!route) return false;
    const anchor = number(state?.lastRequestAt) || number(state?.turnStartedAt) || 0;
    if (!anchor) return true;
    return routeTime(route) >= anchor - ROUTE_FRESH_SKEW_MS;
  }

  function sameRoute(left, right) {
    if (!left || !right) return false;
    const leftKey = text(left.id) || text(left.seq);
    const rightKey = text(right.id) || text(right.seq);
    return Boolean(leftKey && rightKey && leftKey === rightKey);
  }

  function buildSessionView(id) {
    const state = sessions.get(id) || {
      id,
      active: false,
      turn: null,
      step: null,
      provider: null,
      model: null,
      effort: null,
      contextWindow: null,
      turnStartedAt: 0,
      turnEndedAt: 0,
      endReason: null,
      source: null,
      usage: null,
      live: null,
      charsPerToken: 0,
      currentRoute: null,
      lastRoute: null,
    };
    const candidate = candidateFor(state);
    if (state.active) {
      // Only a route created for the step in progress counts as current; the
      // previous step's finished route must not mask live streaming (or present
      // old timings as if they belonged to the new request).
      if (candidate && routeIsFresh(state, candidate) && !sameRoute(candidate, state.lastRoute)) {
        state.currentRoute = candidate;
      }
    } else if (candidate) {
      if (!state.lastRoute || routeTime(candidate) >= routeTime(state.lastRoute)) {
        state.lastRoute = candidate;
      }
    }
    const current = state.active && state.currentRoute && routeIsFresh(state, state.currentRoute)
      ? state.currentRoute
      : null;
    const route = state.active ? current : (state.lastRoute || candidate);
    const live = liveSnapshot(state, Date.now());
    return {
      id,
      active: state.active,
      turn: state.turn,
      step: state.step,
      provider: state.provider,
      model: state.model,
      effort: state.effort,
      contextWindow: state.contextWindow,
      turnStartedAt: state.turnStartedAt || null,
      turnEndedAt: state.turnEndedAt || null,
      endReason: state.endReason,
      source: state.source,
      usage: state.usage,
      live,
      route,
      previousRoute: state.active ? state.lastRoute : null,
      attribution: {
        exact: false,
        kind: route ? (state.active ? 'turn-window' : 'last-turn-window') : 'configured-route',
        note: 'Approximate match (agent=dsh + group/model + turn time window). Magpie does not expose DSH session IDs in snapshot or trace endpoints.',
      },
    };
  }

  function buildGlobalView() {
    const latest = mergedRoutes()
      .filter((route) => (text(route?.agent)?.toLowerCase() || '').startsWith('dsh'))
      .sort((left, right) => routeTime(left) - routeTime(right) || (number(left?.seq) ?? 0) - (number(right?.seq) ?? 0))
      .pop();
    return {
      id: null,
      active: Boolean(magpie.snapshot?.active),
      route: normalizeRoute(latest),
      previousRoute: null,
      attribution: {
        exact: false,
        kind: 'global-fallback',
        note: 'No session ID provided; displaying latest DSH route observed by Magpie.',
      },
    };
  }

  function buildRecentRoutes(scope, sessionModel) {
    let items = mergedRoutes();
    if (scope === 'dsh') {
      items = items.filter((r) => (text(r?.agent)?.toLowerCase() || '').startsWith('dsh'));
    } else if (scope === 'session' && sessionModel) {
      const dshOnly = items.filter((r) => (text(r?.agent)?.toLowerCase() || '').startsWith('dsh') && routeMatchesModel(r, sessionModel));
      if (dshOnly.length) items = dshOnly;
      else items = items.filter((r) => (text(r?.agent)?.toLowerCase() || '').startsWith('dsh'));
    }
    items.sort((a, b) => routeTime(b) - routeTime(a) || (number(b?.seq) ?? 0) - (number(a?.seq) ?? 0));
    const normalized = items.slice(0, MAX_RECENT_ROUTES).map(normalizeRoute).filter(Boolean);
    return normalized.map(summarizeRoute).filter(Boolean);
  }

  function buildPayload(sessionId, scope, selectedRouteId) {
    const session = sessionId ? buildSessionView(sessionId) : buildGlobalView();
    const recentRoutes = buildRecentRoutes(scope, session?.model);
    let selectedRoute = null;
    if (selectedRouteId) {
      const match = mergedRoutes().find((r) => (text(r?.id) || text(r?.seq)) === selectedRouteId);
      if (match) selectedRoute = normalizeRoute(match);
    }
    return {
      ok: true,
      ts: Date.now(),
      magpie: {
        connected: magpie.connected,
        sseConnected: magpie.sseConnected,
        error: magpie.error,
        lastSuccessAt: magpie.lastSuccessAt || null,
        active: number(magpie.snapshot?.active) ?? 0,
        cursor: text(magpie.snapshot?.cursor),
        seq: magpie.seq,
        totals: sanitizeTotals(magpie.totals),
        traceCount: magpie.traceRoutes.length,
        concurrency: magpie.concurrency,
        quotas: magpie.quotas,
      },
      session,
      selectedRoute,
      recentRoutes,
    };
  }

  ctx.effect(() => {
    const disposeState = ctx.webServer.register({
      kind: 'exact',
      path: STATE_ROUTE,
      auth: 'required',
      async handler(req, res) {
        res.setHeader('content-type', 'application/json; charset=utf-8');
        res.setHeader('cache-control', 'no-store');
        if (req.method !== 'GET') {
          res.statusCode = 405;
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
          return;
        }
        try {
          const url = new URL(req.url || STATE_ROUTE, 'http://127.0.0.1');
          const sessionId = url.searchParams.get('session') || '';
          const scope = url.searchParams.get('scope') || 'session';
          const selectedRouteId = url.searchParams.get('routeId') || '';
          if (url.searchParams.get('refresh') === '1') {
            await pollOnce(true);
          }
          res.statusCode = 200;
          res.end(JSON.stringify(buildPayload(sessionId, scope, selectedRouteId)));
        } catch (error) {
          res.statusCode = 500;
          res.end(JSON.stringify({ ok: false, error: errorText(error) }));
        }
      },
    });

    const disposeEvents = ctx.webServer.register({
      kind: 'exact',
      path: EVENTS_ROUTE,
      auth: 'required',
      async handler(req, res) {
        if (req.method !== 'GET') {
          res.statusCode = 405;
          res.end('Method not allowed');
          return;
        }
        if (sseClients.size >= MAX_SSE_CLIENTS) {
          res.statusCode = 503;
          res.setHeader('content-type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: 'Too many event subscribers.' }));
          return;
        }
        res.writeHead(200, {
          'content-type': 'text/event-stream; charset=utf-8',
          'cache-control': 'no-store, no-transform',
          connection: 'keep-alive',
          'x-accel-buffering': 'no',
        });
        res.write(`event: ready\ndata: ${JSON.stringify({ ok: true, seq: magpie.seq, ts: Date.now() })}\n\n`);
        let cleaned = false;
        const keepalive = setInterval(() => {
          try {
            if (res.writableEnded) {
              cleanup();
              return;
            }
            res.write(': keepalive\n\n');
          } catch {
            cleanup();
          }
        }, 15000);
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          clearInterval(keepalive);
          sseClients.delete(res);
        };
        sseClients.set(res, cleanup);
        req.on('close', cleanup);
        req.on('error', cleanup);
      },
    });

    return () => {
      disposeState();
      disposeEvents();
      for (const [res, cleanup] of [...sseClients.entries()]) {
        cleanup();
        try { res.end(); } catch {}
      }
      sseClients.clear();
    };
  });

  ctx.effect(() => {
    let disposed = false;
    let sseController = null;
    let pollTimer = null;

    function processSseEvent(eventType, dataText) {
      if (!dataText) return null;
      if (eventType === 'reset') {
        magpie.snapshot = null;
        return 'reset';
      }
      let evt;
      try {
        evt = JSON.parse(dataText);
      } catch {
        return null;
      }
      if (typeof evt.cursor === 'string' && evt.cursor && magpie.snapshot) magpie.snapshot.cursor = evt.cursor;
      if (typeof evt.active === 'number') {
        if (!magpie.snapshot) magpie.snapshot = { active: evt.active, cursor: evt.cursor || '', routes: [] };
        else magpie.snapshot.active = evt.active;
      }
      if (evt.route && typeof evt.route === 'object') {
        const key = text(evt.route.id) || text(evt.route.seq);
        if (key) {
          if (evt.route.phase === 'dropped') {
            magpie.liveRoutes.delete(key);
          } else {
            const prev = magpie.liveRoutes.get(key) || {};
            magpie.liveRoutes.set(key, { ...prev, ...evt.route });
          }
        }
      }
      magpie.connected = true;
      magpie.error = null;
      magpie.lastSuccessAt = Date.now();
      broadcastEvent({
        kind: evt.kind || 'route',
        cursor: evt.cursor || null,
        active: evt.active ?? 0,
        ts: magpie.lastSuccessAt,
      });
      const phase = evt.route?.phase;
      if (phase === 'done' || phase === 'dropped' || phase === 'started' || phase === 'attempt_done') {
        scheduleTraceFetch(phase === 'done' ? 120 : 260);
      }
      return null;
    }

    async function runSseLoop() {
      let backoffMs = 800;
      while (!disposed) {
        let resetRequested = false;
        let reader = null;
        try {
          if (!magpie.snapshot?.cursor) {
            await pollOnce(false);
          }
          const cursor = magpie.snapshot?.cursor || '';
          const url = cursor ? `${sseUrlBase}?after=${encodeURIComponent(cursor)}` : sseUrlBase;
          sseController = new AbortController();
          const res = await fetch(url, {
            signal: sseController.signal,
            cache: 'no-store',
            headers: { accept: 'text/event-stream' },
          });
          if (res.status === 409) {
            magpie.snapshot = null;
            await pollOnce(false);
            // Cool down before retrying so a persistently rejected cursor
            // cannot turn into a hot loop against the gateway.
            await new Promise((resolve) => setTimeout(resolve, backoffMs));
            backoffMs = Math.min(4000, Math.round(backoffMs * 1.6));
            continue;
          }
          if (!res.ok || !res.body) {
            throw new Error(`SSE HTTP ${res.status}`);
          }
          magpie.sseConnected = true;
          magpie.connected = true;
          magpie.error = null;
          backoffMs = 800;
          reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let currentEvent = 'message';
          let currentData = [];
          while (!disposed && !resetRequested) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            let nl;
            while ((nl = buffer.indexOf('\n')) >= 0) {
              const line = buffer.slice(0, nl).replace(/\r$/, '');
              buffer = buffer.slice(nl + 1);
              if (line === '') {
                if (currentData.length) {
                  if (processSseEvent(currentEvent, currentData.join('\n')) === 'reset') {
                    resetRequested = true;
                    break;
                  }
                }
                currentEvent = 'message';
                currentData = [];
              } else if (line.startsWith('event:')) {
                currentEvent = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                currentData.push(line.slice(5).trimStart());
              }
            }
          }
        } catch (error) {
          if (disposed) break;
          magpie.sseConnected = false;
          if (error?.name !== 'AbortError') {
            magpie.error = errorText(error);
            if (!magpie.lastSuccessAt || Date.now() - magpie.lastSuccessAt > POLL_IDLE_MS * 2) {
              magpie.connected = false;
            }
          }
        } finally {
          magpie.sseConnected = false;
          if (sseController) {
            try { sseController.abort(); } catch {}
          }
          if (reader) {
            try { await reader.cancel(); } catch {}
          }
          sseController = null;
        }
        if (resetRequested) backoffMs = 800;
        if (!disposed) {
          await new Promise((resolve) => setTimeout(resolve, backoffMs));
          backoffMs = Math.min(4000, Math.round(backoffMs * 1.6));
        }
      }
    }

    function schedulePoll() {
      if (disposed) return;
      const anyActive = [...sessions.values()].some((s) => s.active) || (magpie.snapshot?.active ?? 0) > 0;
      const delay = anyActive ? POLL_ACTIVE_MS : POLL_IDLE_MS;
      pollTimer = setTimeout(async () => {
        if (disposed) return;
        try {
          if (!magpie.sseConnected || !magpie.connected) {
            await pollOnce(false);
          } else {
            await refreshTraceAndAux(false);
          }
        } catch {
          // The next tick must still be scheduled after an unexpected failure.
        }
        schedulePoll();
      }, delay);
    }

    void pollOnce(true).catch(() => {}).then(() => {
      if (!disposed) {
        void runSseLoop().catch(() => {});
        schedulePoll();
      }
    });

    const cleaner = setInterval(() => {
      const cutoff = Date.now() - SESSION_TTL_MS;
      for (const [id, state] of sessions) {
        if (!state.active && state.lastActivityAt < cutoff) sessions.delete(id);
      }
      while (sessions.size > MAX_SESSIONS) {
        let oldest = null;
        for (const state of sessions.values()) {
          if (state.active) continue;
          if (!oldest || state.lastActivityAt < oldest.lastActivityAt) oldest = state;
        }
        if (!oldest) break;
        // Aliases (agent id -> session state) share one state object, so every
        // key pointing at the oldest state must go; deleting only `oldest.id`
        // would leave its aliases behind and loop forever on the same state.
        const before = sessions.size;
        for (const [key, state] of sessions) {
          if (state === oldest) sessions.delete(key);
        }
        if (sessions.size === before) break;
      }
    }, 60000);

    return () => {
      disposed = true;
      if (sseController) sseController.abort();
      if (pollTimer) clearTimeout(pollTimer);
      if (traceTimer) clearTimeout(traceTimer);
      clearInterval(cleaner);
      sessions.clear();
      magpie.liveRoutes.clear();
    };
  });
}
