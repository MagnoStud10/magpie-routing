window.__ModuleLoader__.load({
  id: '@magnostud10/magpie-routing',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const STORAGE_SIZE = 'dsh.magpieRouting.size';
    const STORAGE_PIN = 'dsh.magpieRouting.pinned';
    const STORAGE_MASK = 'dsh.magpieRouting.mask';
    const LEGACY_STORAGE = {
      [STORAGE_SIZE]: 'dsh.magpieRetriever.size',
      [STORAGE_PIN]: 'dsh.magpieRetriever.pinned',
      [STORAGE_MASK]: 'dsh.magpieRetriever.mask',
    };
    const STYLE_ID = 'dsh-magpie-routing-styles';
    const BIRD_PATH = 'M1.5 5.5C1.3 5.7 1.2 6.5 1.2 6.9C1.2 6.9 1.2 7 1.2 7.1C1.1 7.4 1.3 8 1.4 8.3C1.4 8.4 1.5 8.5 1.5 8.7C1.5 8.9 1.7 9 1.8 9.3C2.2 9.9 2.2 10 2.3 10.1C2.4 10.2 2.5 10.3 2.6 10.5C2.8 10.8 3 11.1 3.2 11.3C3.3 11.3 3.4 11.6 3.6 11.8C3.8 12 4.1 12.4 4.2 12.5C4.7 13 5.2 13.7 5.4 13.9C6 14.5 6.5 15.1 6.7 15.3C6.7 15.4 6.9 15.5 6.9 15.7C7.3 15.9 7.7 16.5 7.9 16.8C7.9 16.8 8 16.9 8 16.9C8.1 16.9 8.2 17.2 8.2 17.3C8.2 17.3 8.1 17.2 8.1 17.1C7.9 16.9 7.9 16.9 7.6 16.6C7.5 16.5 7.4 16.5 7.4 16.3C7.2 16.2 6.7 15.7 6.3 15.2C6.1 15.1 6 14.9 6 14.9C5.9 14.8 5.7 14.7 5.7 14.6C5.6 14.5 5.4 14.3 5.3 14.2C5.1 14.1 4.9 13.8 4.7 13.5C4.5 13.3 4.2 13.1 4.1 12.9C4.1 12.9 3.8 12.7 3.8 12.5C3.5 12.3 3 11.8 2.8 11.4C1.8 10.5 0.9 9.6 0.7 9.6C0.6 9.7 0.6 9.8 0.5 10C0.5 10.1 0.6 10.2 0.5 10.3C0.5 10.4 0.6 10.5 0.6 10.6C0.5 10.7 0.5 10.9 0.6 11C0.5 11.1 0.6 11.4 0.6 11.5C0.9 12.9 1.3 13.8 2.8 14.9C2.9 15.1 3.3 15.3 3.4 15.4C3.4 15.5 3.6 15.6 3.7 15.7C4.2 16 6.4 17.8 7 18.4C7.4 18.8 7.4 18.8 7.5 18.9C7.6 19 7.7 19 7.7 19.1C7.7 19.2 7.8 19.2 7.9 19.2C7.9 19.3 8.1 19.4 8.1 19.5C8.2 19.6 8.2 19.7 8.3 19.7C8.3 19.7 8.3 19.7 8.2 19.7C8.2 19.6 8.1 19.6 8 19.6C7.9 19.5 7.9 19.4 7.8 19.4C7.7 19.3 7.6 19.2 7.6 19.2C7.6 19.1 7.5 19 7.3 18.9C7.2 18.9 6.9 18.6 6.7 18.4C6.1 17.8 4.5 16.6 3.5 16C3.4 15.8 3 15.6 2.9 15.5C2.6 15.3 1.5 14.6 0.9 14.3C0.7 14.1 0.6 14.1 0.6 14.2C0.5 14.5 0.8 15.9 0.9 16.1C0.9 16.2 1 16.2 0.9 16.3C1.2 16.8 1.9 17.6 2.7 18.3C2.8 18.5 4 19.2 4.7 19.5C6.2 20.5 6.6 20.7 7.4 21.5C8.2 22.2 8.7 22.7 9.3 23.6C9.5 24.1 9.9 24.4 10.3 25.3C10.4 25.5 10.5 25.8 10.5 25.8C10.7 25.8 10.8 25.7 11 25.4C11.6 25 11.9 24.6 12.3 24.3C12.8 24 13 23.8 13 23.7C13.1 23.7 13.1 23.8 13 24C12 24.8 11 26 10.2 26.9C10.1 27.1 9.9 27.5 9.7 27.7C9.5 27.8 9.4 28 9.4 28C9.4 28 9.3 28.3 9.1 28.5C8.6 29.2 7.7 30.8 7.7 30.9C7.7 31 7.8 31 8.3 30.8C9 30.4 9.5 30.2 10.4 30C11.7 29.6 12.5 29.6 11.6 30C10.5 30.2 9.7 30.6 9.2 31.2C8.8 31.7 8.8 31.7 9.3 31.7C10.1 31.8 10.9 31.9 11.6 32.2C12.8 32.7 13.5 33.1 15.5 34.8C16.4 35.5 17.3 36.2 17.8 36.4C17.9 36.5 18.1 36.7 18.2 36.8C19.1 37.3 21.2 38.1 22.3 38.3C22.4 38.3 22.7 38.3 22.8 38.3C22.8 38.5 23 38.5 23 38.5C23.1 38.5 23.2 38.5 23.3 38.5C23.6 38.6 25.9 38.6 26.1 38.5C26.2 38.5 26.3 38.5 26.4 38.5C26.5 38.5 26.6 38.5 26.7 38.3C26.7 38.3 27 38.3 27.1 38.3C28.3 38.1 30.2 37.3 31.4 36.7C31.5 36.7 31.7 36.4 31.8 36.4C32.2 36.2 33.2 35.4 33.4 35.2C34.2 34.5 35.5 33 35.8 32.6C35.8 32.5 36 32.2 36.1 32C36.4 31.8 36.6 31.4 36.6 31.2C36.7 31.1 36.8 30.9 36.9 30.8C37.2 30.4 37.5 29.6 37.7 29.2C37.7 29.1 37.8 28.7 37.9 28.7C38.1 28.5 38.4 27.1 38.5 26.8C39 25.2 39.1 23.7 39 22.4C39 22.2 38.9 21.9 38.9 21.8C38.9 21.7 38.9 21.6 38.9 21.4C38.6 20.5 38.5 19.9 38.2 19C37.9 18.5 37.5 17.5 37.3 17.2C37 16.8 36.8 15.8 36.8 15.2C36.8 13.8 37.7 12.7 39.6 12.2C40.1 12.1 41.3 11.8 42.1 11.7C43.5 11.5 43.5 11.5 43.4 11.3C42.9 10.7 40.9 9.9 39.2 9.7C37.9 9.5 38.1 9.5 37.6 9C37 8.6 36.4 8 36 7.9C36 7.8 35.8 7.8 35.7 7.7C35.1 7.3 34.2 7 33.1 6.9C32.6 6.7 31.6 6.9 31 7C29.6 7.3 28.3 8 27.3 9.2C26.7 9.8 26.2 10.8 25.7 11.7C25.5 12.1 24.8 13.4 24.7 13.7C24.6 13.9 24.5 14.1 24.1 14.7C23.5 15.7 22.1 16.9 20.6 17.8C20.5 18 20.3 18.2 20.1 18.3C19.7 18.5 19.4 18.8 19.1 19C18.9 19.1 18.7 19.3 18.5 19.4C18 19.8 17.2 20.3 17 20.5C16.9 20.5 16.8 20.6 16.7 20.7C16.3 20.8 16.1 20.9 16 20.9C15.5 20.8 14.9 20.5 14.2 20.2C13.7 19.8 12.7 18.9 12.4 18.6C12.3 18.5 12.2 18.4 12.1 18.2C11.9 18 11.2 17.1 11 16.6C10.9 16.5 10.8 16.4 10.7 16.3C10.7 16.2 10.6 16.1 10.6 15.9C10.5 15.9 10.4 15.7 10.4 15.6C10.3 15.5 10.2 15.2 10.1 15C10 14.8 9.8 14.4 9.7 14.2C9.6 14 9.5 13.7 9.4 13.6C9.4 13.4 9.3 13.2 9.2 13C9.2 12.8 9 12.6 9 12.5C8.9 12.3 8.7 12.1 8.7 12C8.7 12 8.5 11.7 8.5 11.7C8.3 11.2 8.2 10.9 7.5 10C6.4 8.3 4.2 6.4 2.7 5.8C2 5.5 1.6 5.4 1.5 5.5ZM28.4 16.7C29.2 16.9 29.7 17.2 29.9 17.7C30.1 18.2 30 18.9 29.6 19.4C29.2 19.9 28.2 20.9 27.6 21.2C26.8 21.7 25.3 22.4 24.2 22.7C23.9 22.8 23.6 22.9 23.5 22.9C22.8 23.2 20.7 23.7 19.6 24C19 24.2 18.4 24.3 18.1 24.4C17.9 24.4 16.1 24.9 15.3 25.1C14.6 25.2 14.7 25.1 15.7 23.6C16.4 22.7 18.5 20.6 19.4 19.9C20.8 18.8 21.4 18.4 23.2 17.6C23.8 17.4 25.6 16.8 25.9 16.8C25.9 16.8 26.3 16.8 26.6 16.7C26.8 16.7 28.2 16.7 28.4 16.7ZM30.4 20.2C30.5 20.3 30.6 20.6 30.6 20.7C31.7 23.1 33.4 24.6 35.6 25.3C36.1 25.5 36.7 25.7 37.2 25.8C37.7 25.8 37.8 25.9 37.8 26.1C37.7 26.2 37.7 26.3 37.7 26.5C37.7 26.6 37.7 26.8 37.6 27C37.4 28.5 36.8 29.9 36.1 31C36.1 31.2 35.9 31.4 35.9 31.6C35.7 31.9 35.2 32.6 34.7 33.3C32.6 35.6 29.7 37.3 26.6 37.8C26.5 37.8 26.3 37.9 26.2 37.9C25.8 37.9 23.7 37.9 23.3 37.9C23.2 37.9 23 37.8 22.9 37.8C21.1 37.6 19.3 36.8 18 35.7C17.7 35.4 17 34.7 16.8 34.5C16.3 33.8 16.1 33 16.3 32.5C16.5 31.8 16.8 31.6 17.9 31.1C19.1 30.5 19.4 30.4 20.2 30C21.4 29.4 23.2 28.4 23.9 27.9C23.9 27.8 24.2 27.7 24.5 27.6C26.3 26.3 28 24.6 28.9 22.9C29.5 22.2 29.7 21.6 29.9 20.7C30.1 20 30.2 19.9 30.4 20.2Z';

    const SIZE_WIDTHS = { s: 376, m: 488, l: 640 };

    const MODE_META = {
      '': ['Quota first', 'Account renewing soonest with spare quota goes first.'],
      order: ['In order', 'First available candidate serves everything until it cannot.'],
      drain: ['Until used up', 'One candidate serves until its quota runs out, then the next.'],
      'pace-drain': ['Before expiry (one by one)', 'Drains the candidate losing quota soonest per hour first.'],
      rotate: ['In turn', 'Rotates each turn across candidates in the group.'],
      usage: ['Least used first', 'Candidate with the most remaining allowance goes first.'],
      pace: ['Use before expiry', 'Prioritizes quota renewing soonest per hour before it expires.'],
      manual: ['Manual', 'Every request routes to the explicitly selected model.'],
      weight: ['By weight', 'Distributes requests proportionally by member weights.'],
      free: ['Free first', 'Zero-cost candidates take priority while quota remains.'],
      cheap: ['Cheapest first', 'Lowest current token price goes first.'],
      expiring: ['Expiring free first', 'Expiring free allowance goes first before paid models.'],
      'free-cheap': ['Free, then cheapest', 'Free quota first, then cheapest paid candidate.'],
      fit: ['Smallest context first', 'Routes to the smallest context window that holds the prompt.'],
      rules: ['Rules', 'Rule engine inspects turn depth, tokens, and intent first.'],
    };

    const CTX_PARTS = [
      { key: 'system', label: 'System', color: 'var(--dsw-alias-chart-system, #8b95a5)' },
      { key: 'tools', label: 'Tools', color: 'var(--dsw-alias-chart-tools, #8b5cf6)' },
      { key: 'skills', label: 'Skills', color: '#14b8a6' },
      { key: 'memory', label: 'Memory', color: '#f59e0b' },
      { key: 'files', label: 'Files', color: '#06b6d4' },
      { key: 'results', label: 'Tool results', color: '#ec4899' },
      { key: 'chat', label: 'Conversation', color: 'var(--dsw-alias-chart-messages, #4d93f8)' },
      { key: 'upstream', label: 'Upstream', color: '#a855f7' },
    ];

    const CSS = `
.dsh-mr-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  max-width: 360px;
  padding: 0 14px 0 8px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, transparent);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  cursor: pointer;
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l2);
  transition: background-color 140ms ease, box-shadow 140ms ease;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-mr-trigger:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-mr-trigger[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 55%, var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)));
}
.dsh-mr-trigger:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)));
  outline-offset: 1px;
}
.dsh-mr-triggerBadge {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(145deg, #4b7cf5, #21499e);
  color: #ffffff;
  box-shadow:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.3),
    0 2px 10px rgba(59, 110, 240, 0.45);
}
.dsh-mr-trigger[data-live="true"] .dsh-mr-triggerBadge::after {
  content: "";
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  animation: dsh-mr-pulse-ring 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
  pointer-events: none;
}
.dsh-mr-trigger[data-connected="false"] .dsh-mr-triggerBadge {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-secondary);
}
.dsh-mr-triggerText {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  line-height: 1.08;
}
.dsh-mr-triggerModel {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.dsh-mr-triggerSub {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.dsh-mr-dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.dsh-mr-dot[data-tone="good"] { background: var(--dsw-alias-state-success-primary); }
.dsh-mr-dot[data-tone="live"] {
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 24%, transparent);
}
.dsh-mr-dot[data-tone="warn"] { background: var(--dsw-alias-state-warn-primary); }
.dsh-mr-dot[data-tone="bad"] { background: var(--dsw-alias-state-error-primary); }

@media (max-width: 680px) {
  .dsh-mr-triggerSub { display: none; }
  .dsh-mr-trigger { max-width: 240px; }
}

/* Floating panel anchored top-right inside the active Session chat frame */
.dsh-mr-panel {
  position: fixed;
  z-index: var(--dsh-layer-modal, 2147483000);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: round;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  border: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.24));
  animation: dsh-mr-enter 160ms cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: top right;
}
.dsh-mr-panel * {
  box-sizing: border-box;
}
.dsh-mr-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 65%, var(--dsw-alias-bg-layer-1));
}
.dsh-mr-headLogo {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(145deg, #4b7cf5, #21499e);
  color: #ffffff;
  box-shadow:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.28),
    0 2px 10px rgba(59, 110, 240, 0.32);
}
.dsh-mr-headMeta {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}
.dsh-mr-headTitleRow {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.dsh-mr-headTitle {
  margin: 0;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -0.01em;
  color: var(--dsw-alias-label-primary);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mr-headSub {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 1px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dsh-mr-headActions {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.dsh-mr-iconBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 26px;
  min-width: 26px;
  padding: 0 7px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 550;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}
@media (hover: hover) {
  .dsh-mr-iconBtn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-mr-iconBtn[data-active="true"] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 13%, transparent);
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
}
.dsh-mr-iconBtn:disabled {
  opacity: 0.4;
  cursor: default;
}
.dsh-mr-iconBtn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  outline-offset: -2px;
}

.dsh-mr-tabsBar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  row-gap: 6px;
  padding: 7px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-mr-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-mr-tab {
  height: 24px;
  padding: 0 9px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 550;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.dsh-mr-tab[data-selected="true"] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-shadow-lv1, 0 1px 3px rgba(0, 0, 0, 0.12));
}
.dsh-mr-tabCount {
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
}
.dsh-mr-scopeGroup {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.dsh-mr-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 21px;
  flex: none;
  padding: 0 7px;
  border-radius: 999px;
  corner-shape: round;
  font-size: 10.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.dsh-mr-pill[data-tone="good"] {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, transparent);
  color: var(--dsw-alias-state-success-primary);
}
.dsh-mr-pill[data-tone="live"] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
}
.dsh-mr-pill[data-tone="warn"] {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
  color: var(--dsw-alias-state-warn-primary);
}
.dsh-mr-pill[data-tone="bad"] {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-mr-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
  padding: 11px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-mr-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
  border: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-mr-banner[data-tone="warn"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-banner[data-tone="bad"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-bannerBtn {
  flex: none;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
}

/* Magpie-style animated Routing Stage */
.dsh-mr-stageCard {
  position: relative;
  flex: 0 0 auto;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  padding: 10px;
  overflow: hidden;
}
.dsh-mr-scroll > * {
  flex: 0 0 auto;
}
.dsh-mr-candMore {
  padding: 5px 6px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 8px;
  text-align: center;
}
.dsh-mr-stageHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.dsh-mr-stageTitle {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-stageSub {
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  font-weight: 450;
}
.dsh-mr-stage {
  position: relative;
  display: grid;
  grid-template-columns: minmax(92px, 0.92fr) minmax(94px, 0.92fr) minmax(140px, 1.48fr);
  align-items: center;
  gap: 20px;
  min-height: 118px;
  padding: 6px 2px;
}
.dsh-mr-panel[data-size="s"] .dsh-mr-stage {
  grid-template-columns: minmax(76px, 0.85fr) minmax(80px, 0.85fr) minmax(132px, 1.55fr);
  gap: 12px;
}
.dsh-mr-wires,
.dsh-mr-sky {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.dsh-mr-wires { z-index: 1; }
.dsh-mr-sky { z-index: 4; }
.dsh-mr-wire {
  fill: none;
  stroke: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  stroke-width: 1.5;
  transition: stroke 180ms ease, opacity 180ms ease;
}
.dsh-mr-wire[data-state="lit"] {
  stroke: var(--dsw-alias-state-success-primary);
  stroke-width: 1.9;
}
.dsh-mr-wire[data-state="live"] {
  stroke: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  stroke-width: 1.9;
  stroke-dasharray: 4 5;
  animation: dsh-mr-flow 0.65s linear infinite;
}
.dsh-mr-wire[data-state="err"] {
  stroke: var(--dsw-alias-state-error-primary);
  stroke-dasharray: 3 4;
  opacity: 0.78;
}
.dsh-mr-wire[data-state="rest"] {
  stroke: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  stroke-dasharray: 2 5;
  opacity: 0.48;
}

/* Magpie FLIER animated SVG */
.dsh-mr-flier {
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-flier .body,
.dsh-mr-flier .tail,
.dsh-mr-flier .wing path:first-child,
.dsh-mr-flier .wing.far {
  fill: currentColor;
}
.dsh-mr-flier .wing.far { opacity: 0.45; }
.dsh-mr-flier .belly { fill: var(--dsw-alias-bg-layer-1); }
.dsh-mr-flier .wing .bar {
  fill: none;
  stroke: var(--dsw-alias-bg-layer-1);
  stroke-width: 1.3;
  stroke-linecap: round;
}
.dsh-mr-flier .wing {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: dsh-mr-flap 0.42s cubic-bezier(0.45, 0, 0.3, 1) infinite;
}
.dsh-mr-flier .wing.far { animation-delay: -0.03s; }
.dsh-mr-flier.calm .wing { animation: none; }
.dsh-mr-pkt {
  fill: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
}
.dsh-mr-pkt[data-back="true"] {
  fill: var(--dsw-alias-bg-layer-1);
  stroke: var(--dsw-alias-state-success-primary);
  stroke-width: 2;
}
.dsh-mr-pkt[data-err="true"] {
  fill: var(--dsw-alias-bg-layer-1);
  stroke: var(--dsw-alias-state-error-primary);
  stroke-width: 2;
}
.dsh-mr-coin {
  font-size: 10px;
  font-weight: 650;
  fill: var(--dsw-alias-state-success-primary);
}
.dsh-mr-coinUp {
  animation: dsh-mr-coin-up 1.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.dsh-mr-node {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 9px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}
.dsh-mr-node[data-role="hub"] {
  align-items: center;
  text-align: center;
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 42%, var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 8%, transparent);
}
.dsh-mr-node[data-tick="true"] {
  animation: dsh-mr-tick 340ms ease-out;
}
.dsh-mr-nodeHead {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 650;
  color: var(--dsw-alias-label-primary);
  min-width: 0;
}
.dsh-mr-nodeModel {
  font-family: var(--ds-font-family-code);
  font-size: 10.5px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}
.dsh-mr-nodeMeta {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.dsh-mr-cands {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.dsh-mr-cand {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 8px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
  transition: border-color 140ms ease, background-color 140ms ease, opacity 140ms ease;
}
.dsh-mr-cand[data-state="answered"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 50%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, var(--dsw-alias-bg-layer-1));
}
.dsh-mr-cand[data-state="live"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 55%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 8%, var(--dsw-alias-bg-layer-1));
}
.dsh-mr-cand[data-state="rest"] {
  border-style: dashed;
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, var(--dsw-alias-border-l2));
  opacity: 0.78;
}
.dsh-mr-cand[data-state="left"] {
  border-style: dotted;
  opacity: 0.62;
}
.dsh-mr-candTop {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.dsh-mr-candDot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-border-l4);
}
.dsh-mr-candDot[data-state="answered"] { background: var(--dsw-alias-state-success-primary); }
.dsh-mr-candDot[data-state="live"] {
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 26%, transparent);
}
.dsh-mr-candDot[data-state="rest"] { background: var(--dsw-alias-state-error-primary); }
.dsh-mr-candName {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-candModel {
  font-family: var(--ds-font-family-code);
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mr-candRight {
  flex: none;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}
.dsh-mr-candBar {
  height: 3px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-3);
  overflow: hidden;
}
.dsh-mr-candBarFill {
  height: 100%;
  border-radius: 999px;
  background: var(--dsw-alias-state-success-primary);
  transition: width 260ms ease;
}
.dsh-mr-candBarFill[data-tone="warn"] { background: var(--dsw-alias-state-warn-primary); }
.dsh-mr-candBarFill[data-tone="bad"] { background: var(--dsw-alias-state-error-primary); }
.dsh-mr-candPick {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.dsh-mr-candTag {
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-mr-caption {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--dsw-alias-label-primary);
}

.dsh-mr-kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.dsh-mr-panel[data-size="s"] .dsh-mr-kpis {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.dsh-mr-panel[data-size="s"] .dsh-mr-tab {
  padding: 0 7px;
  font-size: 11px;
}
.dsh-mr-panel[data-size="s"] .dsh-mr-scopeGroup .dsh-mr-sizeBtn {
  min-width: 22px;
  padding: 0 5px;
}
.dsh-mr-kpi {
  padding: 7px 9px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  min-width: 0;
}
.dsh-mr-kpiLabel {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-mr-kpiVal {
  margin-top: 2px;
  font-size: 13px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mr-kpiSub {
  margin-top: 1px;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-mr-section {
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.dsh-mr-sectionHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dsh-mr-sectionTitle {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}

.dsh-mr-timeBar {
  display: flex;
  height: 7px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-3);
  gap: 1px;
}
.dsh-mr-timeLegend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.dsh-mr-swatch {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  margin-right: 4px;
  vertical-align: middle;
}

.dsh-mr-storyList {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.dsh-mr-storyItem {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary);
}
.dsh-mr-storyNum {
  flex: none;
  width: 17px;
  height: 17px;
  margin-top: 1px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-size: 9.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-label-secondary);
}

.dsh-mr-attempt {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 8px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-mr-attempt[data-failed="true"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l2));
}
.dsh-mr-attemptRow {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
}
.dsh-mr-attemptMeta {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.dsh-mr-attemptError {
  font-size: 10.5px;
  line-height: 1.35;
  color: var(--dsw-alias-state-error-primary);
  overflow-wrap: anywhere;
}

/* Context window stack */
.dsh-mr-ctxStack {
  display: flex;
  width: 100%;
  height: 12px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-3);
  gap: 1px;
}
.dsh-mr-ctxParts {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-mr-ctxRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 11px;
}
.dsh-mr-ctxItems {
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Recent Requests & Quotas */
.dsh-mr-reqRow {
  width: 100%;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 9px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font-family: inherit;
  cursor: pointer;
}
@media (hover: hover) {
  .dsh-mr-reqRow:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-mr-reqRow[data-selected="true"] {
  border-color: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-bg-layer-1));
}
.dsh-mr-reqTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.dsh-mr-reqModel {
  font-family: var(--ds-font-family-code);
  font-size: 11px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mr-reqMeta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.dsh-mr-footer {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 65%, var(--dsw-alias-bg-layer-1));
}
.dsh-mr-footerInfo {
  min-width: 0;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mr-sizeSwitch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l2);
}
.dsh-mr-sizeBtn {
  height: 20px;
  min-width: 24px;
  padding: 0 6px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 650;
  font-family: inherit;
  cursor: pointer;
}
.dsh-mr-sizeBtn[data-selected="true"] {
  background: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
  color: #ffffff;
}

@keyframes dsh-mr-enter {
  from { opacity: 0; transform: translateX(8px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes dsh-mr-pulse-ring {
  0% { transform: scale(0.95); opacity: 0.9; }
  80%, 100% { transform: scale(1.28); opacity: 0; }
}
@keyframes dsh-mr-flow {
  to { stroke-dashoffset: -9; }
}
@keyframes dsh-mr-flap {
  0%, 100% { transform: scaleY(1); }
  55% { transform: scaleY(0.18); }
}
@keyframes dsh-mr-tick {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)) 40%, transparent); }
  100% { box-shadow: 0 0 0 8px transparent; }
}
@keyframes dsh-mr-coin-up {
  0% { opacity: 0; transform: translateY(4px); }
  20% { opacity: 1; transform: translateY(0); }
  80% { opacity: 1; transform: translateY(-16px); }
  100% { opacity: 0; transform: translateY(-22px); }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-mr-trigger[data-live="true"] .dsh-mr-triggerBadge::after,
  .dsh-mr-wire[data-state="live"],
  .dsh-mr-flier .wing,
  .dsh-mr-node[data-tick="true"],
  .dsh-mr-coinUp,
  .dsh-mr-panel {
    animation: none !important;
  }
}
`;

    function readStorage(key, fallback) {
      try {
        const val = window.localStorage.getItem(key);
        if (val !== null) return val;
        const legacyKey = LEGACY_STORAGE[key];
        if (legacyKey) {
          const legacyVal = window.localStorage.getItem(legacyKey);
          if (legacyVal !== null) return legacyVal;
        }
        return fallback;
      } catch {
        return fallback;
      }
    }

    function writeStorage(key, val) {
      try {
        window.localStorage.setItem(key, val);
      } catch {
        // Ignore storage restrictions.
      }
    }

    function fmtMs(ms) {
      if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return '—';
      if (ms < 1000) return `${Math.round(ms)} ms`;
      const totalSecs = Math.round(ms / 1000);
      if (totalSecs < 60) return `${(ms / 1000).toFixed(ms < 10000 ? 2 : 1)} s`;
      const mins = Math.floor(totalSecs / 60);
      const secs = totalSecs % 60;
      return `${mins}m ${secs}s`;
    }

    function fmtK(n) {
      if (typeof n !== 'number' || !Number.isFinite(n)) return '—';
      if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
      if (n >= 1000) return `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}K`;
      return String(Math.round(n));
    }

    // Gateway lifetime counters: finite non-negative integers only, so a
    // malformed host payload can never render NaN or negative figures.
    function fmtStat(value, fallback) {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
        return fallback == null ? '—' : String(fallback);
      }
      return fmtK(value);
    }

    function fmtTime(value) {
      if (!value) return '—';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '—';
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    function fmtCountdown(iso) {
      if (!iso) return '';
      const diff = Date.parse(iso) - Date.now();
      if (!Number.isFinite(diff) || diff <= 0) return 'now';
      const mins = Math.round(diff / 60000);
      if (mins < 60) return `${mins}m`;
      const hrs = Math.floor(mins / 60);
      const rem = mins % 60;
      return hrs >= 24 ? `${Math.floor(hrs / 24)}d ${hrs % 24}h` : `${hrs}h ${rem}m`;
    }

    function calcSpeed(route) {
      if (!route) return null;
      const last = route.tries && route.tries.length ? route.tries[route.tries.length - 1] : null;
      const out = route.out || 0;
      const ms = route.ms || last?.ms || 0;
      const ttft = route.ttft || last?.ttft || 0;
      const span = ms > ttft && ttft > 0 ? ms - ttft : ms;
      if (out <= 0 || span < 250) return null;
      return Math.round((out * 1000) / span);
    }

    // Live estimate derived from DSH stream deltas by the host half. It is
    // deliberately approximate (characters / calibrated chars-per-token), so the
    // UI always prefixes it with ≈ and replaces it with Magpie's exact figures
    // once the route finishes.
    function calcLiveInfo(session) {
      const live = session?.live;
      if (!live || !live.active) return null;
      const num = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null);
      const estTok = num(live.estTok);
      const tokPerSec = num(live.tokPerSec);
      const elapsedMs = num(live.elapsedMs);
      const startedAt = num(live.startedAt);
      const firstChunkAt = num(live.firstChunkAt);
      return {
        estTok: estTok != null ? Math.max(0, estTok) : null,
        tokPerSec: tokPerSec != null && tokPerSec > 0 ? Math.round(tokPerSec) : null,
        elapsedMs: elapsedMs != null ? Math.max(0, elapsedMs) : null,
        startedAt,
        firstChunkAt,
        stalled: Boolean(live.stalled),
        waiting: Boolean(live.waiting),
        ttftMs: startedAt != null && firstChunkAt != null && firstChunkAt >= startedAt
          ? firstChunkAt - startedAt
          : null,
      };
    }

    function formatLiveSub(st, info) {
      if (!info) return null;
      if (info.stalled) return `${st.label} · stalled`;
      if (info.waiting) return `${st.label} · waiting first token`;
      const parts = [st.label];
      if (info.tokPerSec != null) parts.push(`≈${info.tokPerSec} tok/s`);
      if (info.elapsedMs != null) parts.push(fmtMs(info.elapsedMs));
      return parts.join(' · ');
    }

    function calcCachePct(route) {
      const list = route?.usage || [];
      let totalIn = 0;
      let cacheRead = 0;
      for (const u of list) {
        totalIn += (u.in || 0) + (u.cache_read || 0);
        cacheRead += u.cache_read || 0;
      }
      if (totalIn <= 0 && route?.affinity?.cacheRead) {
        return { pct: null, read: route.affinity.cacheRead };
      }
      if (totalIn <= 0) return null;
      return { pct: Math.round((cacheRead / totalIn) * 100), read: cacheRead, totalIn };
    }

    function routeStatus(route, live) {
      if (!route) {
        return live
          ? { label: 'Deciding route', tone: 'live' }
          : { label: 'Configured', tone: 'idle' };
      }
      if (!route.done) {
        if (route.fallback) return { label: 'Failover routing', tone: 'warn' };
        if (route.phase === 'responding') return { label: 'Streaming', tone: 'live' };
        return { label: 'Routing', tone: 'live' };
      }
      const code = Number(route.status);
      if (route.canceled) return { label: 'Canceled', tone: 'warn' };
      if (route.failed || (Number.isFinite(code) && code >= 400)) {
        return { label: Number.isFinite(code) ? `Failed · ${code}` : 'Failed', tone: 'bad' };
      }
      if (route.fallback || (route.tries && route.tries.length > 1)) {
        return { label: 'Rerouted · OK', tone: 'warn' };
      }
      if (code === 200 || route.status === 'ok') return { label: 'Served · 200', tone: 'good' };
      return { label: 'Completed', tone: 'good' };
    }

    function buildRoutingStory(route, session, mask) {
      if (!route) {
        return [
          `DSH is configured for ${session?.model || 'default model'}${session?.effort ? ` (${session.effort})` : ''}.`,
          'Send a prompt or wait for the next request to observe Magpie candidate scoring in real time.',
        ];
      }
      const bullets = [];
      const asked = route.requestedModel || session?.model || 'model';
      const groupName = route.group?.name || route.group?.ref || '';
      const modeKey = route.group?.routing || '';
      const modeLabel = (MODE_META[modeKey] || MODE_META[''])[0];
      bullets.push(
        `DSH requested ${asked}${groupName && groupName !== asked ? ` (${groupName})` : ''}${route.requestedEffort ? ` at ${route.requestedEffort} effort` : ''}.`
      );
      if (groupName) {
        bullets.push(`Group strategy: ${modeLabel} (${(MODE_META[modeKey] || MODE_META[''])[1]})`);
      }
      if (route.affinity?.kept) {
        const reason = route.affinity.cacheRead
          ? `reusing ${fmtK(route.affinity.cacheRead)} cached tokens`
          : route.affinity.why === 'turn'
            ? 'staying on the turn winner'
            : 'maintaining session affinity';
        bullets.push(`Affinity kept on ${route.affinity.last || route.provider || 'primary'} (${reason}).`);
      }
      if (route.rule && route.rule.n != null) {
        const conds = route.rule.when?.length ? ` (${route.rule.when.join(', ')})` : '';
        bullets.push(`Rule #${route.rule.n} matched${conds}${route.rule.use ? ` → ${route.rule.use}` : ''}.`);
      }
      const tries = route.tries || [];
      for (let i = 0; i < tries.length; i += 1) {
        const tr = tries[i];
        const seat = (route.order || []).find((s) => s.id === tr.id && (!tr.model || s.model === tr.model));
        const who = mask ? `Candidate #${i + 1}` : (seat?.name || tr.id || `Candidate #${i + 1}`);
        const code = tr.status != null ? `HTTP ${tr.status}` : (tr.done ? 'done' : 'in flight');
        const msg = `${who} tried ${tr.served || tr.model || 'model'}: ${code}${tr.ms ? ` in ${fmtMs(tr.ms)}` : ''}${tr.ttft ? ` (TTFT ${fmtMs(tr.ttft)})` : ''}.`;
        bullets.push(tr.error ? `${msg} Error: ${tr.error}` : msg);
      }
      if (route.left?.length) {
        bullets.push(`${route.left.length} member${route.left.length > 1 ? 's' : ''} excluded from this round (window, cap, or hold).`);
      }
      return bullets;
    }

    function buildCandidates(route, mask) {
      if (!route) return [];
      const tries = route.tries || [];
      const order = route.order || [];
      const left = route.left || [];
      const list = [];

      const findTryFor = (seat) => {
        for (let i = tries.length - 1; i >= 0; i -= 1) {
          const tr = tries[i];
          if (tr.id && seat.id && tr.id === seat.id && (!tr.model || !seat.model || tr.model === seat.model)) {
            return { tr, idx: i };
          }
        }
        return null;
      };

      order.forEach((seat, index) => {
        const matched = findTryFor(seat);
        const tr = matched?.tr || null;
        let state = 'idle';
        if (seat.rest) state = 'rest';
        if (tr) {
          if (!tr.done) state = 'live';
          else if (Number(tr.status) < 400 && !tr.fail) state = 'answered';
          else state = 'rest';
        }
        const displayName = mask
          ? `${seat.name || seat.provider || 'Provider'} #${index + 1}`
          : (seat.label && seat.label !== seat.name ? `${seat.name} · ${seat.label}` : (seat.name || seat.provider));
        let statusText = seat.known && seat.used != null ? `${Math.round(seat.used)}% used` : (seat.kind === 'key' ? 'API key' : 'ready');
        let tag = '';
        if (tr && !tr.done) {
          statusText = 'answering…';
        } else if (tr && state === 'answered') {
          statusText = `${tr.status || 200} · ${fmtMs(tr.ms)}`;
        } else if (tr && tr.status) {
          statusText = `HTTP ${tr.status}${tr.ms ? ` · ${fmtMs(tr.ms)}` : ''}`;
          tag = `${tr.status}${tr.fail ? ` · ${tr.fail}` : ''}`;
        } else if (seat.rest) {
          const until = fmtCountdown(seat.rest.until);
          statusText = `${seat.rest.status || seat.rest.why || 'resting'}${until ? ` · ${until}` : ''}`;
          tag = seat.rest.why || String(seat.rest.status || 'rest');
        }
        let pick = '';
        if (tr && !tr.done) pick = 'Streaming live response…';
        else if (tr && state === 'answered') {
          const spd = calcSpeed(route);
          pick = `Answered${spd ? ` · ${spd} tok/s` : ''}${tr.swapped ? ` (swapped → ${tr.served})` : ''}`;
        } else if (tr && tr.error) {
          pick = tr.error;
        }
        list.push({
          key: seat.seatKey || `${seat.provider}-${index}`,
          name: displayName,
          model: tr?.served || seat.model || '—',
          fallback: seat.fallback,
          swapped: Boolean(tr?.swapped),
          state,
          used: seat.known ? seat.used : null,
          statusText,
          tag,
          pick,
          isTried: Boolean(tr),
          isActiveWire: state === 'answered' || state === 'live',
          isErrWire: Boolean(tr && state === 'rest'),
        });
      });

      if (!list.length && route.group?.members?.length) {
        route.group.members.forEach((m, idx) => {
          const model = m.model || 'member';
          const isServed = route.served && (model.endsWith(route.served) || route.served === model);
          list.push({
            key: `member-${idx}-${model}`,
            name: mask ? `Member #${idx + 1}` : model.split('/')[0] || 'member',
            model,
            fallback: false,
            swapped: false,
            state: isServed ? (route.done ? 'answered' : 'live') : 'idle',
            used: null,
            statusText: isServed ? (route.done ? 'served' : 'active') : 'candidate',
            tag: '',
            pick: '',
            isTried: isServed,
            isActiveWire: isServed,
            isErrWire: false,
          });
        });
      }

      left.slice(0, 4).forEach((seat, idx) => {
        const why = seat.window ? `ctx < ${fmtK(seat.window)}` : seat.noCredits ? 'no credits' : seat.capped ? 'capped' : 'held';
        list.push({
          key: seat.seatKey || `left-${idx}`,
          name: mask ? `Excluded #${idx + 1}` : (seat.name || seat.provider),
          model: seat.model || '—',
          fallback: false,
          swapped: false,
          state: 'left',
          used: null,
          statusText: why,
          tag: '',
          pick: mask ? (seat.heldBy ? 'Held' : '') : (seat.heldBy || ''),
          isTried: false,
          isActiveWire: false,
          isErrWire: false,
        });
      });

      return list;
    }

    function MagpieLogo({ size = 16 }) {
      return h('svg', {
        viewBox: '0 0 44 44',
        width: size,
        height: size,
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      }, h('path', { fill: 'currentColor', fillRule: 'evenodd', d: BIRD_PATH }));
    }

    function FlierSvg({ x, y, angle, scale = 0.85, calm }) {
      return h('g', {
        className: `dsh-mr-flier${calm ? ' calm' : ''}`,
        transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale})`,
      },
      h('g', { transform: 'scale(1.15) translate(-6.5 3.2)' },
        h('path', { className: 'wing far', d: 'M-14.5 -3.4C-16.5 -9.5 -14.2 -15 -8.6 -18.6C-9.4 -12.6 -9.6 -7.4 -9.2 -3.2Z' }),
        h('path', { className: 'tail', d: 'M-31.5 3.1L-18.6 -1.8L-17.4 1.2L-30.8 4.6Z' }),
        h('ellipse', { className: 'body', cx: '-12.2', cy: '-1.4', rx: '7.6', ry: '3.9' }),
        h('ellipse', { className: 'belly', cx: '-12.8', cy: '0.4', rx: '4.3', ry: '1.6' }),
        h('circle', { className: 'body', cx: '-4.9', cy: '-3.7', r: '3.1' }),
        h('path', { className: 'body', d: 'M-2.3 -4.8L1.4 -3.3L-2.3 -2.2Z' }),
        h('g', { className: 'wing near' },
          h('path', { d: 'M-15.6 -3.2C-17.8 -10.2 -15.2 -16.4 -8.4 -20.4C-9.3 -13.6 -9.4 -7.8 -8.8 -2.8Z' }),
          h('path', { className: 'bar', d: 'M-14.6 -5.6C-15.4 -10.4 -13.8 -14.4 -10.4 -17.2' }))));
    }

    function bezier(x1, y1, x2, y2) {
      const mx = (x1 + x2) / 2;
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${mx.toFixed(1)} ${y1.toFixed(1)}, ${mx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    function RoutingStage({ route, session, live, mask, replayNonce, onReplay }) {
      const stageRef = React.useRef(null);
      const agentRef = React.useRef(null);
      const hubRef = React.useRef(null);
      const candRefs = React.useRef(new Map());
      const wirePathRefs = React.useRef(new Map());
      const [geom, setGeom] = React.useState({ w: 0, h: 0, agentWire: '', candWires: [], agentTip: null });
      const [flight, setFlight] = React.useState(null);
      const [tickPulse, setTickPulse] = React.useState(false);

      const candidates = React.useMemo(() => buildCandidates(route, mask), [route, mask]);
      const visibleCandidates = React.useMemo(() => {
        const active = candidates.filter((c) => c.state === 'answered' || c.state === 'live' || c.isErrWire || c.fallback);
        const rest = candidates.filter((c) => !active.includes(c));
        return active.concat(rest).slice(0, 7);
      }, [candidates]);
      const modeKey = route?.group?.routing || (route?.rule ? 'rules' : 'manual');
      const modeTitle = (MODE_META[modeKey] || MODE_META[''])[0];
      const status = routeStatus(route, live);
      const saved = route?.priced && route?.alone > 0 ? Math.max(0, route.alone - (route.cost || 0)) : 0;

      const measure = React.useCallback(() => {
        const st = stageRef.current;
        const ag = agentRef.current;
        const hb = hubRef.current;
        if (!st || !ag || !hb) return;
        const sr = st.getBoundingClientRect();
        if (!sr.width || !sr.height) return;
        const ar = ag.getBoundingClientRect();
        const hr = hb.getBoundingClientRect();
        const ax = ar.right - sr.left;
        const ay = (ar.top + ar.bottom) / 2 - sr.top;
        const hlx = hr.left - sr.left;
        const hrx = hr.right - sr.left;
        const hy = (hr.top + hr.bottom) / 2 - sr.top;
        const agentWire = bezier(ax, ay, hlx, hy);
        const candWires = candidates.map((cand) => {
          const el = candRefs.current.get(cand.key);
          if (!el) return { key: cand.key, d: '', state: 'idle' };
          const cr = el.getBoundingClientRect();
          const cx = cr.left - sr.left;
          const cy = (cr.top + cr.bottom) / 2 - sr.top;
          let wireState = 'idle';
          if (cand.state === 'live') wireState = 'live';
          else if (cand.state === 'answered') wireState = 'lit';
          else if (cand.isErrWire) wireState = 'err';
          else if (cand.state === 'rest' || cand.state === 'left') wireState = 'rest';
          return { key: cand.key, d: bezier(hrx, hy, cx, cy), state: wireState };
        });
        setGeom({
          w: sr.width,
          h: sr.height,
          agentWire,
          candWires,
          agentTip: { x: ax - 18, y: ay - 16 },
        });
      }, [candidates]);

      React.useLayoutEffect(() => {
        measure();
      }, [measure]);

      React.useEffect(() => {
        const st = stageRef.current;
        if (!st || typeof ResizeObserver !== 'function') return undefined;
        const obs = new ResizeObserver(() => measure());
        obs.observe(st);
        return () => obs.disconnect();
      }, [measure]);

      // Trigger animated bird flight when route ID changes, settles, or Replay is pressed
      const routeId = route?.id || '';
      const routeDone = Boolean(route?.done);
      React.useEffect(() => {
        if (!routeId && !replayNonce) return undefined;
        const reduced = typeof window.matchMedia === 'function'
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
          setFlight(null);
          return undefined;
        }
        setTickPulse(true);
        const tickTimer = setTimeout(() => setTickPulse(false), 380);

        const activeWireKey = (
          candidates.find((c) => c.state === 'answered' || c.state === 'live')?.key
          || candidates[0]?.key
        );
        const failedWireKeys = candidates.filter((c) => c.isErrWire).map((c) => c.key).slice(0, 2);

        const legs = [{ pathKey: '__agent__', rev: false, ms: 420, back: false, err: false }];
        for (const fk of failedWireKeys) {
          legs.push({ pathKey: fk, rev: false, ms: 340, back: false, err: false });
          legs.push({ pathKey: fk, rev: true, ms: 320, back: true, err: true });
        }
        if (activeWireKey) {
          legs.push({ pathKey: activeWireKey, rev: false, ms: 440, back: false, err: false });
          if (routeDone) {
            legs.push({ pathKey: activeWireKey, rev: true, ms: 420, back: true, err: false });
            legs.push({ pathKey: '__agent__', rev: true, ms: 400, back: true, err: false });
          }
        }

        let cancelled = false;
        let raf = 0;
        let legIdx = 0;
        let legStart = performance.now();

        const step = (now) => {
          if (cancelled) return;
          if (legIdx >= legs.length) {
            setFlight(null);
            return;
          }
          const leg = legs[legIdx];
          const pathEl = wirePathRefs.current.get(leg.pathKey);
          if (!pathEl || typeof pathEl.getTotalLength !== 'function') {
            legIdx += 1;
            legStart = now;
            raf = requestAnimationFrame(step);
            return;
          }
          const totalLen = pathEl.getTotalLength();
          if (!totalLen) {
            legIdx += 1;
            legStart = now;
            raf = requestAnimationFrame(step);
            return;
          }
          const rawT = Math.min(1, Math.max(0, (now - legStart) / leg.ms));
          const eased = 1 - Math.pow(1 - rawT, 2.2);
          const u = leg.rev ? 1 - eased : eased;
          const pt = pathEl.getPointAtLength(u * totalLen);
          const pt2 = pathEl.getPointAtLength(Math.max(0, Math.min(totalLen, u * totalLen + (leg.rev ? -2 : 2))));
          let deg = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI);
          if (leg.rev) deg += 180;
          const clampedAngle = Math.max(-32, Math.min(32, deg));
          setFlight({
            x: pt.x,
            y: pt.y,
            angle: clampedAngle,
            back: leg.back,
            err: leg.err,
          });
          if (rawT >= 1) {
            legIdx += 1;
            legStart = now;
          }
          raf = requestAnimationFrame(step);
        };

        const startTimer = setTimeout(() => {
          if (!cancelled) {
            legStart = performance.now();
            raf = requestAnimationFrame(step);
          }
        }, 40);

        return () => {
          cancelled = true;
          clearTimeout(tickTimer);
          clearTimeout(startTimer);
          cancelAnimationFrame(raf);
          setFlight(null);
        };
      }, [routeId, routeDone, replayNonce]);

      return h('div', { className: 'dsh-mr-stageCard' },
        h('div', { className: 'dsh-mr-stageHead' },
          h('div', { className: 'dsh-mr-stageTitle' },
            h('span', null, 'Routing stage'),
            route?.group?.name
              ? h('span', { className: 'dsh-mr-stageSub' }, `· ${route.group.name} (${modeTitle})`)
              : h('span', { className: 'dsh-mr-stageSub' }, `· ${modeTitle}`)),
          h('button', {
            type: 'button',
            className: 'dsh-mr-iconBtn',
            onClick: onReplay,
            disabled: !route,
            title: 'Replay route animation',
          }, '↻ Replay')),
        h('div', { ref: stageRef, className: 'dsh-mr-stage' },
          h('svg', {
            className: 'dsh-mr-wires',
            viewBox: geom.w && geom.h ? `0 0 ${geom.w} ${geom.h}` : undefined,
            'aria-hidden': true,
          },
          h('path', {
            ref: (el) => {
              if (el) wirePathRefs.current.set('__agent__', el);
              else wirePathRefs.current.delete('__agent__');
            },
            className: 'dsh-mr-wire',
            'data-state': live ? 'live' : route ? 'lit' : 'idle',
            d: geom.agentWire,
          }),
          geom.candWires.map((w) => h('path', {
            key: w.key,
            ref: (el) => {
              if (el) wirePathRefs.current.set(w.key, el);
              else wirePathRefs.current.delete(w.key);
            },
            className: 'dsh-mr-wire',
            'data-state': w.state,
            d: w.d,
          }))),
          h('svg', {
            className: 'dsh-mr-sky',
            viewBox: geom.w && geom.h ? `0 0 ${geom.w} ${geom.h}` : undefined,
            'aria-hidden': true,
          },
          flight
            ? h(React.Fragment, null,
              h(FlierSvg, { x: flight.x, y: flight.y, angle: flight.angle, calm: false }),
              h('circle', {
                className: 'dsh-mr-pkt',
                cx: flight.x,
                cy: flight.y,
                r: 4,
                'data-back': flight.back ? 'true' : 'false',
                'data-err': flight.err ? 'true' : 'false',
              }))
            : null,
          saved >= 1e-4 && routeDone && geom.agentTip
            ? h('g', {
                key: `coin-${routeId}-${replayNonce}`,
                transform: `translate(${geom.agentTip.x.toFixed(1)} ${geom.agentTip.y.toFixed(1)})`,
              },
              h('text', { className: 'dsh-mr-coin dsh-mr-coinUp' }, `Saved $${saved.toFixed(4)}`))
            : null),
          // Left: Agent
          h('div', {
            ref: agentRef,
            className: 'dsh-mr-node',
            'data-role': 'agent',
            'data-tick': tickPulse ? 'true' : 'false',
          },
          h('div', { className: 'dsh-mr-nodeHead' },
            h('span', { className: 'dsh-mr-dot', 'data-tone': live ? 'live' : 'good' }),
            h('span', null, 'DSH')),
          h('div', { className: 'dsh-mr-nodeModel', title: route?.requestedModel || session?.model || '' },
            route?.requestedModel || session?.model || 'Not set'),
          h('div', { className: 'dsh-mr-nodeMeta' },
            route?.requestedEffort || session?.effort ? `effort ${route?.requestedEffort || session?.effort}` : 'session turn')),
          // Center: Magpie Hub
          h('div', {
            ref: hubRef,
            className: 'dsh-mr-node',
            'data-role': 'hub',
            'data-tick': tickPulse ? 'true' : 'false',
          },
          h('div', { className: 'dsh-mr-nodeHead' },
            h(MagpieLogo, { size: 18 }),
            h('span', null, 'magpie')),
          h('span', { className: 'dsh-mr-pill', 'data-tone': status.tone }, status.label),
          h('div', { className: 'dsh-mr-nodeMeta' }, modeTitle)),
          // Right: Candidates
          h('div', { className: 'dsh-mr-cands' },
            candidates.length
              ? h(React.Fragment, null,
                visibleCandidates.map((c) => h('div', {
                  key: c.key,
                  ref: (el) => {
                    if (el) candRefs.current.set(c.key, el);
                    else candRefs.current.delete(c.key);
                  },
                  className: 'dsh-mr-cand',
                  'data-state': c.state,
                },
                h('div', { className: 'dsh-mr-candTop' },
                  h('span', { className: 'dsh-mr-candDot', 'data-state': c.state }),
                  h('span', { className: 'dsh-mr-candName', title: c.name }, c.name),
                  c.fallback ? h('span', { className: 'dsh-mr-pill', 'data-tone': 'warn' }, 'fallback') : null,
                  c.tag ? h('span', { className: 'dsh-mr-candTag' }, c.tag) : null,
                  h('span', { className: 'dsh-mr-candRight' }, c.statusText)),
                h('div', { className: 'dsh-mr-candModel', title: c.model }, c.model),
                c.used != null
                  ? h('div', { className: 'dsh-mr-candBar' },
                      h('div', {
                        className: 'dsh-mr-candBarFill',
                        'data-tone': c.used >= 90 ? 'bad' : c.used >= 70 ? 'warn' : 'good',
                        style: { width: `${Math.max(2, Math.min(100, c.used))}%` },
                      }))
                  : null,
                c.pick ? h('div', { className: 'dsh-mr-candPick' }, c.pick) : null)),
                candidates.length > visibleCandidates.length
                  ? h('div', { className: 'dsh-mr-candMore' },
                      `+${candidates.length - visibleCandidates.length} more group members`)
                  : null)
              : h('div', { className: 'dsh-mr-cand', 'data-state': 'idle' },
                  h('div', { className: 'dsh-mr-candName' }, 'Awaiting candidates'),
                  h('div', { className: 'dsh-mr-candModel' }, 'No active candidate order reported yet')))),
        h('div', { className: 'dsh-mr-caption' },
          route?.affinity?.kept
            ? `Affinity kept ${route.served || route.model} (${route.affinity.cacheRead ? `${fmtK(route.affinity.cacheRead)} cached` : 'same turn'})`
            : route?.fallback
              ? `Failover completed across ${route.tries?.length || 1} attempts → served by ${route.served || route.model}`
              : route?.served
                ? `Served by ${route.provider ? `${route.provider} / ` : ''}${route.served}${route.ms ? ` in ${fmtMs(route.ms)}` : ''}`
                : 'Ready — waiting for the next routed request.'));
    }

    function ContextTab({ route, session }) {
      const prompt = route?.prompt;
      if (!prompt || !prompt.parts?.length) {
        return h('div', { className: 'dsh-mr-section' },
          h('div', { className: 'dsh-mr-sectionTitle' }, 'Context window breakdown'),
          h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } },
            session?.contextWindow
              ? `DSH session window: ${fmtK(session.contextWindow)} tokens. Detailed per-part context telemetry populates once Magpie records a trace prompt breakdown.`
              : 'No context breakdown recorded for this request yet.'));
      }
      const win = prompt.window || session?.contextWindow || prompt.tokens || 1;
      const used = prompt.tokens || 0;
      const pct = Math.min(100, Math.round((used / win) * 100));
      const scale = Math.max(win, used, 1);
      const cache = calcCachePct(route);
      const partMap = new Map(prompt.parts.map((p) => [p.kind, p]));

      return h(React.Fragment, null,
        h('div', { className: 'dsh-mr-section' },
          h('div', { className: 'dsh-mr-sectionHead' },
            h('span', { className: 'dsh-mr-sectionTitle' }, 'Context window fill'),
            h('span', { className: 'dsh-mr-pill', 'data-tone': pct >= 85 ? 'bad' : pct >= 65 ? 'warn' : 'good' },
              `${fmtK(used)} / ${fmtK(win)} · ${pct}%`)),
          h('div', { className: 'dsh-mr-ctxStack', role: 'img', 'aria-label': `${fmtK(used)} of ${fmtK(win)} tokens used` },
            CTX_PARTS.map((meta) => {
              const part = partMap.get(meta.key);
              const t = part?.tokens || 0;
              if (t <= 0) return null;
              return h('div', {
                key: meta.key,
                title: `${meta.label}: ${fmtK(t)} tokens`,
                style: {
                  width: `${Math.max(1, (t / scale) * 100).toFixed(2)}%`,
                  background: meta.color,
                  height: '100%',
                },
              });
            })),
          h('div', { className: 'dsh-mr-timeLegend' },
            h('span', null, `${prompt.turns ?? '—'} turns`),
            cache?.pct != null ? h('span', null, `Cache hit: ${cache.pct}% (${fmtK(cache.read)})`) : null,
            h('span', null, `Headroom: ${fmtK(Math.max(0, win - used))}`))),
        h('div', { className: 'dsh-mr-section' },
          h('div', { className: 'dsh-mr-sectionTitle' }, 'Token distribution by source'),
          h('div', { className: 'dsh-mr-ctxParts' },
            CTX_PARTS.map((meta) => {
              const part = partMap.get(meta.key);
              if (!part || !part.tokens) return null;
              const topItems = (part.items || []).slice(0, 4).map((i) => `${i.name} (${fmtK(i.tokens)})`).join(' · ');
              return h('div', { key: meta.key, className: 'dsh-mr-ctxRow' },
                h('div', { style: { minWidth: 0, flex: '1 1 auto' } },
                  h('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 } },
                    h('span', { className: 'dsh-mr-swatch', style: { background: meta.color, marginRight: 0 } }),
                    h('span', null, meta.label)),
                  topItems ? h('div', { className: 'dsh-mr-ctxItems', title: topItems }, topItems) : null),
                h('div', { style: { flex: 'none', textAlign: 'right', fontVariantNumeric: 'tabular-nums' } },
                  h('div', { style: { fontWeight: 650 } }, fmtK(part.tokens)),
                  h('div', { style: { fontSize: 10, color: 'var(--dsw-alias-label-secondary)' } },
                    `${Math.round((part.tokens / Math.max(used, 1)) * 100)}%`)));
            }))));
    }

    function QuotasTab({ quotas, concurrency, mask }) {
      return h(React.Fragment, null,
        concurrency
          ? h('div', { className: 'dsh-mr-kpis' },
              h('div', { className: 'dsh-mr-kpi' },
                h('div', { className: 'dsh-mr-kpiLabel' }, 'In flight'),
                h('div', { className: 'dsh-mr-kpiVal' }, String(concurrency.requests ?? 0))),
              h('div', { className: 'dsh-mr-kpi' },
                h('div', { className: 'dsh-mr-kpiLabel' }, 'Tools'),
                h('div', { className: 'dsh-mr-kpiVal' }, String(concurrency.tools ?? 0))),
              h('div', { className: 'dsh-mr-kpi' },
                h('div', { className: 'dsh-mr-kpiLabel' }, 'Queued'),
                h('div', { className: 'dsh-mr-kpiVal' }, String(concurrency.waiting ?? 0))))
          : null,
        h('div', { className: 'dsh-mr-section' },
          h('div', { className: 'dsh-mr-sectionTitle' }, 'Provider quota windows'),
          quotas && quotas.length
            ? quotas.map((q, idx) => h('div', { key: q.key || idx, className: 'dsh-mr-attempt' },
                h('div', { className: 'dsh-mr-attemptRow', style: { justifyContent: 'space-between' } },
                  h('div', { style: { minWidth: 0 } },
                    h('div', { style: { fontSize: 12, fontWeight: 650 } }, q.name),
                    h('div', { className: 'dsh-mr-attemptMeta' },
                      mask ? (q.plan || q.provider) : [q.plan, q.label].filter(Boolean).join(' · '))),
                  q.balance
                    ? h('span', { className: 'dsh-mr-pill', 'data-tone': 'good' }, q.balance)
                    : null),
                q.windows?.length
                  ? q.windows.map((w, wi) => {
                      const pct = w.used != null ? Math.max(0, Math.min(100, w.used)) : null;
                      const reset = fmtCountdown(w.resetsAt);
                      return h('div', { key: wi, style: { marginTop: 4 } },
                        h('div', { className: 'dsh-mr-reqMeta' },
                          h('span', null, `${w.name}${w.display ? ` (${w.display})` : ''}`),
                          h('span', null, `${pct != null ? `${Math.round(pct)}% used` : '—'}${reset ? ` · resets ${reset}` : ''}`)),
                        pct != null
                          ? h('div', { className: 'dsh-mr-candBar', style: { marginTop: 3 } },
                              h('div', {
                                className: 'dsh-mr-candBarFill',
                                'data-tone': pct >= 90 ? 'bad' : pct >= 70 ? 'warn' : 'good',
                                style: { width: `${Math.max(2, pct)}%` },
                              }))
                          : null);
                    })
                  : h('div', { className: 'dsh-mr-attemptMeta' },
                      q.lastServedAt ? `Last served ${fmtTime(q.lastServedAt)}` : 'No metered window')))
            : h('div', { style: { fontSize: 11.5, color: 'var(--dsw-alias-label-secondary)' } },
                'No provider quota windows reported by Magpie.')));
    }

    function TimingBreakdown({ route }) {
      const last = route?.tries && route.tries.length ? route.tries[route.tries.length - 1] : null;
      const total = route?.ms || last?.ms || 0;
      if (total <= 0) return null;
      const masking = route?.masking || 0;
      const ttft = route?.ttft || last?.ttft || 0;
      const decode = Math.max(0, total - Math.max(masking, ttft));
      const waitPre = Math.max(0, ttft - masking);
      const segments = [
        masking > 0 ? { key: 'mask', label: 'Masking', ms: masking, color: '#a855f7' } : null,
        waitPre > 0 ? { key: 'ttft', label: 'Wait / TTFT', ms: waitPre, color: 'var(--dsw-alias-state-warn-primary)' } : null,
        decode > 0 ? { key: 'stream', label: 'Streaming', ms: decode, color: 'var(--dsw-alias-state-success-primary)' } : null,
      ].filter(Boolean);
      if (!segments.length) return null;
      return h('div', { className: 'dsh-mr-section' },
        h('div', { className: 'dsh-mr-sectionHead' },
          h('span', { className: 'dsh-mr-sectionTitle' }, 'Latency breakdown'),
          h('span', { className: 'dsh-mr-pill' }, fmtMs(total))),
        h('div', { className: 'dsh-mr-timeBar' },
          segments.map((seg) => h('div', {
            key: seg.key,
            title: `${seg.label}: ${fmtMs(seg.ms)}`,
            style: {
              width: `${Math.max(2, (seg.ms / total) * 100).toFixed(1)}%`,
              background: seg.color,
            },
          }))),
        h('div', { className: 'dsh-mr-timeLegend' },
          segments.map((seg) => h('span', { key: seg.key },
            h('span', { className: 'dsh-mr-swatch', style: { background: seg.color } }),
            `${seg.label} ${fmtMs(seg.ms)}`))));
    }

    // The slot outlet wraps each header entry in a `display: contents` anchor,
    // which has no layout box: getBoundingClientRect() returns zeros for it and
    // for any other box-less ancestor. Measure from the nearest ancestor with a
    // real box so the floating panel's bounds can never collapse off-screen.
    function resolveFrameRoots(trigger) {
      const header = trigger?.closest('header') || null;
      let root = header?.parentElement || null;
      while (root) {
        const rect = root.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) break;
        root = root.parentElement;
      }
      return { header, root };
    }

    function FloatingWindow({
      Portal,
      viewport,
      data,
      size,
      pinned,
      mask,
      scope,
      selectedRouteId,
      tab,
      replayNonce,
      onSize,
      onTogglePin,
      onToggleMask,
      onScope,
      onSelectRoute,
      onTab,
      onReplay,
      onRefresh,
      onClose,
      triggerRef,
    }) {
      const panelRef = React.useRef(null);
      const closeBtnRef = React.useRef(null);
      const [bounds, setBounds] = React.useState({ top: 120, right: 18, maxWidth: 520, maxHeight: 540 });

      const measureFrame = React.useCallback(() => {
        const { header, root } = resolveFrameRoots(triggerRef.current);
        if (!header || !root) {
          setBounds({
            top: 88,
            right: 14,
            maxWidth: Math.max(280, viewport.width - 28),
            maxHeight: Math.max(260, viewport.height - 200),
          });
          return;
        }
        const hr = header.getBoundingClientRect();
        const rr = root.getBoundingClientRect();
        const top = Math.max(12, Math.round(hr.bottom + 10));
        const right = Math.max(10, Math.round(viewport.width - rr.right + 10));
        const maxWidth = Math.max(280, Math.round(rr.width - 20));
        const roomAboveComposer = Math.round(rr.bottom - hr.bottom - 168);
        const maxHeight = roomAboveComposer >= 260
          ? roomAboveComposer
          : Math.max(220, Math.round(rr.bottom - hr.bottom - 20));
        setBounds({ top, right, maxWidth, maxHeight });
      }, [triggerRef, viewport]);

      React.useLayoutEffect(() => {
        measureFrame();
      }, [measureFrame, size]);

      React.useEffect(() => {
        const page = panelRef.current?.ownerDocument || document;
        const view = page.defaultView || window;
        const trigger = triggerRef.current;
        const { header, root } = resolveFrameRoots(trigger);
        const onResize = () => measureFrame();
        view.addEventListener('resize', onResize);
        let ro;
        if (typeof ResizeObserver === 'function' && (header || root)) {
          ro = new ResizeObserver(() => measureFrame());
          if (header) ro.observe(header);
          if (root) ro.observe(root);
        }
        return () => {
          view.removeEventListener('resize', onResize);
          if (ro) ro.disconnect();
        };
      }, [measureFrame, triggerRef]);

      React.useEffect(() => {
        const page = panelRef.current?.ownerDocument || document;
        const view = page.defaultView || window;
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return;
          if (!pinned || panelRef.current?.contains(page.activeElement)) {
            event.preventDefault();
            onClose();
          }
        };
        const onPointerDown = (event) => {
          if (pinned) return;
          const target = event.target;
          if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
          onClose();
        };
        view.addEventListener('keydown', onKeyDown);
        page.addEventListener('pointerdown', onPointerDown, true);
        return () => {
          view.removeEventListener('keydown', onKeyDown);
          page.removeEventListener('pointerdown', onPointerDown, true);
        };
      }, [pinned, onClose, triggerRef]);

      const magpie = data?.magpie || {};
      const session = data?.session || {};
      const activeRoute = data?.selectedRoute || session.route || null;
      const live = Boolean(!data?.selectedRoute && session.active && (!activeRoute || !activeRoute.done));
      const status = routeStatus(activeRoute, live);
      const speed = calcSpeed(activeRoute);
      const liveInfo = !data?.selectedRoute && session.active ? calcLiveInfo(session) : null;
      const cache = calcCachePct(activeRoute);
      const usageTotals = (activeRoute?.usage || []).reduce((acc, u) => ({
        in: acc.in + (u.in || 0),
        out: acc.out + (u.out || 0),
        cacheRead: acc.cacheRead + (u.cache_read || 0),
        reasoning: acc.reasoning + (u.reasoning || 0),
      }), { in: 0, out: 0, cacheRead: 0, reasoning: 0 });
      const totalTokens = activeRoute?.tokens || (usageTotals.in + usageTotals.out);
      const story = buildRoutingStory(activeRoute, session, mask);
      const tries = activeRoute?.tries || [];
      const recentRoutes = data?.recentRoutes || [];
      const width = Math.min(SIZE_WIDTHS[size] || SIZE_WIDTHS.m, bounds.maxWidth);

      const panelNode = h('section', {
        ref: panelRef,
        className: 'dsh-mr-panel',
        role: 'dialog',
        'aria-label': 'Magpie Routing',
        'data-size': size,
        style: {
          top: `${bounds.top}px`,
          right: `${bounds.right}px`,
          width: `${width}px`,
          maxHeight: `${bounds.maxHeight}px`,
        },
      },
      // Header
      h('header', { className: 'dsh-mr-head' },
        h('div', { className: 'dsh-mr-headLogo' }, h(MagpieLogo, { size: 20 })),
        h('div', { className: 'dsh-mr-headMeta' },
          h('div', { className: 'dsh-mr-headTitleRow' },
            h('h2', { className: 'dsh-mr-headTitle' }, 'Magpie Routing'),
            h('span', { className: 'dsh-mr-pill', 'data-tone': status.tone }, status.label)),
          h('div', { className: 'dsh-mr-headSub' },
            h('span', { className: 'dsh-mr-dot', 'data-tone': magpie.connected ? (live ? 'live' : 'good') : 'bad' }),
            h('span', null, magpie.connected
              ? `${magpie.sseConnected ? 'Live stream' : 'Connected'}${session.turn != null ? ` · Turn ${session.turn}` : ''}${session.step != null ? ` · Step ${session.step}` : ''}`
              : 'Magpie offline'))),
        h('div', { className: 'dsh-mr-headActions' },
          h('button', {
            type: 'button',
            className: 'dsh-mr-iconBtn',
            'data-active': mask ? 'true' : 'false',
            onClick: onToggleMask,
            title: mask ? 'Show account labels' : 'Hide account labels for screenshots',
          }, mask ? 'Masked' : 'Mask'),
          h('button', {
            type: 'button',
            className: 'dsh-mr-iconBtn',
            'data-active': pinned ? 'true' : 'false',
            onClick: onTogglePin,
            title: pinned ? 'Pinned open while chatting (click to auto-close on outside click)' : 'Auto-close enabled (click to keep pinned open)',
          }, pinned ? 'Pinned' : 'Pin'),
          h('button', {
            type: 'button',
            className: 'dsh-mr-iconBtn',
            onClick: onRefresh,
            title: 'Refresh now',
            'aria-label': 'Refresh',
          }, '↻'),
          h('button', {
            ref: closeBtnRef,
            type: 'button',
            className: 'dsh-mr-iconBtn',
            onClick: onClose,
            title: 'Close',
            'aria-label': 'Close',
          }, '✕'))),
      // Tabs
      h('div', { className: 'dsh-mr-tabsBar' },
        h('div', { className: 'dsh-mr-tabs', role: 'tablist' },
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'dsh-mr-tab',
            'data-selected': tab === 'stage' ? 'true' : 'false',
            'aria-selected': tab === 'stage' ? 'true' : 'false',
            onClick: () => onTab('stage'),
          }, 'Stage'),
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'dsh-mr-tab',
            'data-selected': tab === 'context' ? 'true' : 'false',
            'aria-selected': tab === 'context' ? 'true' : 'false',
            onClick: () => onTab('context'),
          }, 'Context'),
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'dsh-mr-tab',
            'data-selected': tab === 'requests' ? 'true' : 'false',
            'aria-selected': tab === 'requests' ? 'true' : 'false',
            onClick: () => onTab('requests'),
          }, 'Requests', h('span', { className: 'dsh-mr-tabCount' }, String(recentRoutes.length))),
          h('button', {
            type: 'button',
            role: 'tab',
            className: 'dsh-mr-tab',
            'data-selected': tab === 'quotas' ? 'true' : 'false',
            'aria-selected': tab === 'quotas' ? 'true' : 'false',
            onClick: () => onTab('quotas'),
          }, 'Quotas', h('span', { className: 'dsh-mr-tabCount' }, String((magpie.quotas || []).length)))),
        h('div', { className: 'dsh-mr-scopeGroup' },
          [['session', 'Session'], ['dsh', 'DSH'], ['all', 'All']].map(([key, label]) => h('button', {
            key,
            type: 'button',
            className: 'dsh-mr-sizeBtn',
            'data-selected': scope === key ? 'true' : 'false',
            'aria-pressed': scope === key ? 'true' : 'false',
            onClick: () => onScope(key),
            title: `Filter recent routes by ${label}`,
          }, label)))),
      // Body
      h('div', { className: 'dsh-mr-scroll' },
        selectedRouteId
          ? h('div', { className: 'dsh-mr-banner', 'data-tone': 'warn' },
              h('span', null, `Inspecting route from ${fmtTime(activeRoute?.time)}`),
              h('button', {
                type: 'button',
                className: 'dsh-mr-bannerBtn',
                onClick: () => onSelectRoute(null),
              }, 'Back to live'))
          : null,
        magpie.error
          ? h('div', { className: 'dsh-mr-banner', 'data-tone': magpie.connected ? 'warn' : 'bad' },
              h('span', null, `${magpie.connected ? 'Warning: ' : 'Gateway offline: '}${magpie.error}`))
          : null,
        tab === 'stage'
          ? h(React.Fragment, null,
              h(RoutingStage, {
                route: activeRoute,
                session,
                live,
                mask,
                replayNonce,
                onReplay,
              }),
              h('div', { className: 'dsh-mr-kpis' },
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'TTFT'),
                  h('div', { className: 'dsh-mr-kpiVal' }, fmtMs(activeRoute?.ttft ?? liveInfo?.ttftMs)),
                  h('div', { className: 'dsh-mr-kpiSub' },
                    activeRoute?.masking
                      ? `mask ${fmtMs(activeRoute.masking)}`
                      : liveInfo?.ttftMs != null && activeRoute?.ttft == null
                        ? 'live · first token'
                        : 'first token')),
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'Duration'),
                  h('div', { className: 'dsh-mr-kpiVal' }, fmtMs(activeRoute?.ms ?? liveInfo?.elapsedMs)),
                  h('div', { className: 'dsh-mr-kpiSub' },
                    speed
                      ? `${speed} tok/s`
                      : liveInfo?.tokPerSec != null
                        ? `≈${liveInfo.tokPerSec} tok/s · live`
                        : liveInfo?.waiting
                          ? 'waiting first token'
                          : 'total elapsed')),
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'Tokens'),
                  h('div', { className: 'dsh-mr-kpiVal' },
                    totalTokens
                      ? fmtK(totalTokens)
                      : liveInfo?.estTok
                        ? `≈${fmtK(liveInfo.estTok)}`
                        : '—'),
                  h('div', { className: 'dsh-mr-kpiSub' },
                    activeRoute?.out
                      ? `out ${fmtK(activeRoute.out)}${usageTotals.reasoning ? ` · think ${fmtK(usageTotals.reasoning)}` : ''}`
                      : liveInfo?.estTok
                        ? 'estimated · live'
                        : 'input + output')),
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'Cache hit'),
                  h('div', { className: 'dsh-mr-kpiVal' }, cache?.pct != null ? `${cache.pct}%` : '—'),
                  h('div', { className: 'dsh-mr-kpiSub' }, cache?.read ? `${fmtK(cache.read)} read` : 'no cache read')),
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'Attempts'),
                  h('div', { className: 'dsh-mr-kpiVal' }, tries.length ? String(tries.length) : '—'),
                  h('div', { className: 'dsh-mr-kpiSub' }, activeRoute?.fallback ? 'failover path' : 'direct hit')),
                h('div', { className: 'dsh-mr-kpi' },
                  h('div', { className: 'dsh-mr-kpiLabel' }, 'Gateway'),
                  h('div', { className: 'dsh-mr-kpiVal' }, fmtStat(magpie.totals?.requests, null)),
                  h('div', { className: 'dsh-mr-kpiSub' }, `${fmtStat(magpie.totals?.rerouted, 0)} rerouted · ${fmtStat(magpie.totals?.errors, 0)} err`))),
              h(TimingBreakdown, { route: activeRoute }),
              h('div', { className: 'dsh-mr-section' },
                h('div', { className: 'dsh-mr-sectionTitle' }, 'How this request was routed'),
                h('ol', { className: 'dsh-mr-storyList' },
                  story.map((line, i) => h('li', { key: i, className: 'dsh-mr-storyItem' },
                    h('span', { className: 'dsh-mr-storyNum' }, String(i + 1)),
                    h('span', null, line))))),
              tries.length
                ? h('div', { className: 'dsh-mr-section' },
                    h('div', { className: 'dsh-mr-sectionTitle' }, `Attempts & failovers (${tries.length})`),
                    tries.map((tr, i) => {
                      const failed = Boolean(tr.fail || tr.error || (Number(tr.status) >= 400));
                      const bits = [
                        tr.status != null ? `HTTP ${tr.status}` : (tr.done ? 'done' : 'live'),
                        tr.ms != null ? fmtMs(tr.ms) : null,
                        tr.ttft != null ? `ttft ${fmtMs(tr.ttft)}` : null,
                        tr.effort ? `effort ${tr.effort}` : null,
                        tr.kept ? 'kept' : null,
                        tr.again ? 'retried' : null,
                        tr.swapped ? `swapped → ${tr.served}` : null,
                      ].filter(Boolean).join(' · ');
                      return h('div', { key: i, className: 'dsh-mr-attempt', 'data-failed': failed ? 'true' : 'false' },
                        h('div', { className: 'dsh-mr-attemptRow' },
                          h('span', { className: 'dsh-mr-storyNum' }, String(i + 1)),
                          h('div', { style: { minWidth: 0, flex: '1 1 auto' } },
                            h('div', { style: { fontSize: 11.5, fontWeight: 600, fontFamily: 'var(--ds-font-family-code)' } },
                              `${tr.id || 'provider'} / ${tr.served || tr.model || 'model'}`),
                            h('div', { className: 'dsh-mr-attemptMeta' }, bits || 'pending'),
                            tr.error || tr.fail
                              ? h('div', { className: 'dsh-mr-attemptError' }, tr.error || tr.fail)
                              : null)));
                    }))
                : null)
          : null,
        tab === 'context'
          ? h(ContextTab, { route: activeRoute, session })
          : null,
        tab === 'requests'
          ? h('div', { className: 'dsh-mr-section' },
              h('div', { className: 'dsh-mr-sectionHead' },
                h('span', { className: 'dsh-mr-sectionTitle' }, `Recent requests (${scope})`),
                h('span', { className: 'dsh-mr-attemptMeta' }, 'Click a row to replay on stage')),
              recentRoutes.length
                ? recentRoutes.map((r) => {
                    const st = routeStatus(r, !r.done);
                    const isSel = (selectedRouteId && selectedRouteId === r.id) || (!selectedRouteId && activeRoute?.id === r.id);
                    return h('button', {
                      key: r.id || r.seq,
                      type: 'button',
                      className: 'dsh-mr-reqRow',
                      'data-selected': isSel ? 'true' : 'false',
                      onClick: () => {
                        onSelectRoute(r.id);
                        onTab('stage');
                        onReplay();
                      },
                    },
                    h('div', { className: 'dsh-mr-reqTop' },
                      h('span', { className: 'dsh-mr-reqModel' },
                        `${r.requestedModel || '?'} → ${r.served || r.model || 'pending'}`),
                      h('span', { className: 'dsh-mr-pill', 'data-tone': st.tone }, st.label)),
                    h('div', { className: 'dsh-mr-reqMeta' },
                      h('span', null, `${r.agent || 'agent'} · ${fmtTime(r.time)}`),
                      h('span', null,
                        `${r.ttft ? `TTFT ${fmtMs(r.ttft)} · ` : ''}${r.ms ? fmtMs(r.ms) : 'live'}${r.tokens ? ` · ${fmtK(r.tokens)} tok` : ''}`)));
                  })
                : h('div', { style: { fontSize: 11.5, color: 'var(--dsw-alias-label-secondary)' } },
                    'No matching requests captured yet.'))
          : null,
        tab === 'quotas'
          ? h(QuotasTab, { quotas: magpie.quotas, concurrency: magpie.concurrency, mask })
          : null),
      // Footer
      h('footer', { className: 'dsh-mr-footer' },
        h('div', {
          className: 'dsh-mr-footerInfo',
          title: session.attribution?.note || '',
        }, session.attribution?.exact === false
          ? 'Approx. session match (no session header)'
          : `Active: ${magpie.active ?? 0}`),
        h('div', { className: 'dsh-mr-sizeSwitch', role: 'group', 'aria-label': 'Panel width' },
          ['s', 'm', 'l'].map((key) => h('button', {
            key,
            type: 'button',
            className: 'dsh-mr-sizeBtn',
            'data-selected': size === key ? 'true' : 'false',
            'aria-pressed': size === key ? 'true' : 'false',
            onClick: () => onSize(key),
          }, key.toUpperCase())))));

      // Prefer the official DocumentPortal; render inline (fixed-position) when
      // the host does not provide it. The panel never renders bare: an error
      // boundary keeps the header trigger alive even if the panel throws.
      const guarded = h(PanelBoundary, { onClose }, panelNode);
      return Portal ? h(Portal, null, guarded) : guarded;
    }

    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }

      static getDerivedStateFromError() {
        return { failed: true };
      }

      componentDidCatch(error) {
        console.error('[magpie-routing] panel render failed:', error);
        try {
          this.props.onClose?.();
        } catch {
          // Closing is best-effort.
        }
      }

      render() {
        return this.state.failed ? null : this.props.children;
      }
    }

    function useFallbackViewport() {
      const [windowViewport, setWindowViewport] = React.useState(() => ({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
      }));
      React.useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        const onResize = () => setWindowViewport({
          width: window.innerWidth,
          height: window.innerHeight,
        });
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, []);
      return windowViewport;
    }

    function MagpieRoutingHostBridge(props) {
      const Portal = props.useDocumentPortal();
      const viewport = props.useDocumentViewport();
      return h(MagpieRoutingInner, { ...props, Portal, viewport });
    }

    function MagpieRoutingPortalOnlyBridge(props) {
      const Portal = props.useDocumentPortal();
      const viewport = useFallbackViewport();
      return h(MagpieRoutingInner, { ...props, Portal, viewport });
    }

    function MagpieRoutingViewportOnlyBridge(props) {
      const viewport = props.useDocumentViewport();
      return h(MagpieRoutingInner, { ...props, Portal: null, viewport });
    }

    function MagpieRoutingFallbackBridge(props) {
      const viewport = useFallbackViewport();
      return h(MagpieRoutingInner, { ...props, Portal: null, viewport });
    }

    function MagpieRouting(props) {
      const hasPortal = typeof props?.useDocumentPortal === 'function';
      const hasViewport = typeof props?.useDocumentViewport === 'function';
      if (hasPortal && hasViewport) return h(MagpieRoutingHostBridge, props);
      if (hasPortal) return h(MagpieRoutingPortalOnlyBridge, props);
      if (hasViewport) return h(MagpieRoutingViewportOnlyBridge, props);
      return h(MagpieRoutingFallbackBridge, props);
    }

    function MagpieRoutingInner(props) {
      const sessionId = props?.sessionId || props?.session?.id || '';
      const Portal = props.Portal || null;
      const viewport = props.viewport || { width: 0, height: 0 };
      const triggerRef = React.useRef(null);
      const [data, setData] = React.useState(null);
      const [fetchError, setFetchError] = React.useState(null);
      const [open, setOpen] = React.useState(false);
      const [tab, setTab] = React.useState('stage');
      const [scope, setScope] = React.useState('session');
      const [selectedRouteId, setSelectedRouteId] = React.useState(null);
      const [replayNonce, setReplayNonce] = React.useState(0);
      const [refreshTick, setRefreshTick] = React.useState(0);
      const [size, setSize] = React.useState(() => {
        const saved = readStorage(STORAGE_SIZE, 'm');
        return saved === 's' || saved === 'm' || saved === 'l' ? saved : 'm';
      });
      const [pinned, setPinned] = React.useState(() => readStorage(STORAGE_PIN, '1') !== '0');
      const [mask, setMask] = React.useState(() => readStorage(STORAGE_MASK, '0') === '1');
      // Declared after the persisted UI state hooks so the hook order stays
      // stable (and existing render harnesses keep their indices).
      const handledRefreshRef = React.useRef(0);

      React.useEffect(() => { writeStorage(STORAGE_SIZE, size); }, [size]);
      React.useEffect(() => { writeStorage(STORAGE_PIN, pinned ? '1' : '0'); }, [pinned]);
      React.useEffect(() => { writeStorage(STORAGE_MASK, mask ? '1' : '0'); }, [mask]);

      const isStreaming = Boolean(data?.session?.active || (data?.magpie?.active ?? 0) > 0);
      const streamingRef = React.useRef(isStreaming);
      streamingRef.current = isStreaming;

      React.useEffect(() => {
        let disposed = false;
        let controller = null;
        let timer = null;

        const load = async (forceRefresh = false) => {
          if (controller) controller.abort();
          controller = new AbortController();
          const params = new URLSearchParams();
          if (sessionId) params.set('session', sessionId);
          params.set('scope', scope);
          if (selectedRouteId) params.set('routeId', selectedRouteId);
          if (forceRefresh) params.set('refresh', '1');
          try {
            const response = await fetch(`/magpie-routing/state?${params.toString()}`, {
              credentials: 'same-origin',
              cache: 'no-store',
              headers: { accept: 'application/json' },
              signal: controller.signal,
            });
            if (!response.ok) throw new Error(`Host returned HTTP ${response.status}`);
            const json = await response.json();
            if (!disposed) {
              setData(json);
              setFetchError(null);
            }
          } catch (error) {
            if (!disposed && error?.name !== 'AbortError') {
              setFetchError(error instanceof Error ? error.message : String(error));
            }
          }
        };

        // Force a gateway refresh only for the click that requested it, not for
        // every later effect re-run (opening the panel, scope or turn changes).
        const forced = refreshTick > 0 && refreshTick !== handledRefreshRef.current;
        handledRefreshRef.current = refreshTick;
        void load(forced);
        // Poll fast while a turn is streaming even if the panel is closed, so the
        // header pill can show live tok/s; relax when idle.
        const schedule = () => {
          if (disposed) return;
          timer = setTimeout(async () => {
            await load(false);
            schedule();
          }, streamingRef.current ? 550 : open ? 1100 : 2000);
        };
        schedule();

        return () => {
          disposed = true;
          clearTimeout(timer);
          if (controller) controller.abort();
        };
      }, [sessionId, scope, selectedRouteId, open, refreshTick]);

      const session = data?.session || {};
      const route = session.route || null;
      const magpie = data?.magpie || {};
      const live = Boolean(session.active && (!route || !route.done));
      const actualModel = route?.served || route?.model || null;
      const configuredModel = session.model || route?.requestedModel || 'Magpie';
      const triggerModel = actualModel || configuredModel;
      const st = routeStatus(route, live);
      const liveInfo = live ? calcLiveInfo(session) : null;
      const speed = calcSpeed(route);
      const triggerSub = fetchError && !data
        ? 'Host unavailable'
        : !magpie.connected && data
          ? 'Magpie offline'
          : liveInfo
            ? formatLiveSub(st, liveInfo)
            : route?.ms
              ? `${st.label} · ${fmtMs(route.ms)}${speed ? ` · ${speed} tok/s` : ''}`
              : st.label;

      return h(React.Fragment, null,
        h('style', { 'data-magpie-routing': STYLE_ID }, CSS),
        h('button', {
          ref: triggerRef,
          type: 'button',
          className: 'dsh-mr-trigger',
          'data-live': live ? 'true' : 'false',
          'data-connected': magpie.connected ? 'true' : 'false',
          'aria-label': `Magpie Routing: ${triggerModel}, ${triggerSub}`,
          'aria-haspopup': 'dialog',
          'aria-expanded': open ? 'true' : 'false',
          title: `Magpie Routing — ${triggerModel} · ${triggerSub}`,
          onClick: () => setOpen((v) => !v),
        },
        h('span', { className: 'dsh-mr-triggerBadge' }, h(MagpieLogo, { size: 20 })),
        h('span', { className: 'dsh-mr-triggerText' },
          h('span', { className: 'dsh-mr-triggerModel' }, triggerModel),
          h('span', { className: 'dsh-mr-triggerSub' }, triggerSub)),
        h('span', { className: 'dsh-mr-dot', 'data-tone': magpie.connected ? st.tone : 'bad', 'aria-hidden': 'true' })),
        open
          ? h(FloatingWindow, {
              Portal,
              viewport,
              data,
              size,
              pinned,
              mask,
              scope,
              selectedRouteId,
              tab,
              replayNonce,
              onSize: setSize,
              onTogglePin: () => setPinned((p) => !p),
              onToggleMask: () => setMask((m) => !m),
              onScope: setScope,
              onSelectRoute: setSelectedRouteId,
              onTab: setTab,
              onReplay: () => setReplayNonce((n) => n + 1),
              onRefresh: () => setRefreshTick((n) => n + 1),
              onClose: () => {
                setOpen(false);
                triggerRef.current?.focus();
              },
              triggerRef,
            })
          : null);
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
          name: 'conversation.session.header.utilities',
          id: 'magpie-routing',
          order: 20,
          label: 'Magpie Routing',
        }, MagpieRouting));
      },
    };
  },
});
