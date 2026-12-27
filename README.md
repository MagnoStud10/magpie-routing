[English](README.md) · [Español](README-es.md) · [简体中文](README-zh.md)

# Magpie Routing for DeepSeek Harness

**See every routing decision your Magpie gateway makes — live, inside DeepSeek Harness.**

![Magpie Routing live demo](assets/demo.gif)

When DeepSeek Harness sends requests through a local [Magpie](https://github.com/yetone/magpie) gateway, model selection, failovers, cooldowns, and provider quotas normally happen out of sight. **Magpie Routing** brings that entire routing path directly into your active DSH session so you can understand what just happened in one glance.

## Why it matters

- **See live routing as it happens** — watch the requested model or group flow from DSH through Magpie to the winning provider and seat, with live estimated `tok/s` right in the session header pill.
- **Spot failovers and slowdowns immediately** — inspect every attempt, retry, cooldown, and move reason (`moved`) without leaving your conversation.
- **Inspect context and quotas in one place** — break down prompt tokens (system, tools, history, user) and check provider quota windows and balances from the same overlay.
- **Zero context switching** — pinned floating overlay (`S` / `M` / `L`) with a one-click **Mask** toggle before sharing screenshots.

## What you see in DSH

- **Session header pill** (top-right): shows the active model/group, live streaming rate (`tok/s`), and gateway connection status.
- **Stage tab**: animated `DSH → Magpie → candidates` flow, winning seat, fallback/move reasons, and resting seats.
- **Context tab**: context window usage and token breakdown by prompt section, top tools, and files.
- **Requests tab**: recent routed turns scoped to **This session** or **All DSH**, with a **Replay** button to step through the routing animation again.
- **Quotas tab**: provider quota windows, remaining balance, and reset timers.

## Install

Requires **DeepSeek Harness 0.3.0-rc.4** or newer.

In DSH, open **Plugins → Add plugin** and pick one source:

- **npm** (recommended): `@magnostud10/magpie-routing`
- **GitHub** (pinned release commit): `git+https://github.com/MagnoStud10/magpie-routing#<commit-sha>`

Package page: [npmjs.com/package/@magnostud10/magpie-routing](https://www.npmjs.com/package/@magnostud10/magpie-routing)

## Quick start

1. Make sure your local **Magpie** gateway is running (default `http://127.0.0.1:3425`).
2. In **DeepSeek Harness**, open **Plugins → Add plugin** and install `@magnostud10/magpie-routing` (or add the repository/local folder path).
3. Open any session and click the **Magpie Routing** pill in the top-right session header.

## Configuration

By default, Magpie Routing connects to `http://127.0.0.1:3425`. To point it at another gateway URL, use either:

- **Plugin config** in your DSH profile:
  ```yaml
  magpieBaseUrl: http://127.0.0.1:3425
  ```
- **Environment variable**:
  ```bash
  DSH_MAGPIE_BASE_URL=http://127.0.0.1:3425
  ```

`magpieBaseUrl` takes precedence over `DSH_MAGPIE_BASE_URL`.

## How it works

- Connects to Magpie's local `/v1/magpie/route-events` SSE stream and snapshot/trace/quotas/concurrency endpoints, exposing two authenticated host routes (`/magpie-routing/state` and `/magpie-routing/events`) to the DSH UI.
- Listens passively to DSH session/stream hooks to display live streaming speed and correlate turns.
- **Read-only**: it observes routing and never modifies requests, credentials, or gateway configuration.
- **Attribution note**: because Magpie does not expose DSH session IDs on snapshot or trace endpoints, session attribution uses `agent=dsh`, requested model/group, and turn time windows and is approximate when concurrent DSH turns share the same model/group.

## Compatibility

- **DeepSeek Harness**: `^0.3.0-rc.4 || ^0.4.0-rc.1` (tested on `0.3.0-rc.4` and `0.4.0-rc.1`)
- **Magpie**: tested on `0.1.6661`
- **OS**: Windows, macOS, Linux

## License & attribution

[MIT](LICENSE) — Copyright (c) 2026 MagnoStud10.

The Magpie bird silhouette icon and flying bird artwork are adapted from [yetone/magpie](https://github.com/yetone/magpie) (MIT License). See [SECURITY.md](SECURITY.md) for security reporting details.
