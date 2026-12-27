# Changelog

All notable changes to `@magnostud10/magpie-routing` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.3] - 2026-12-27

### Changed
- **DeepSeek Harness `0.4.x` compatibility**: updated `engines.dsh` from `^0.3.0-rc.4` to `^0.3.0-rc.4 || ^0.4.0-rc.1` after auditing all `0.3.0-rc.4` → `0.4.0-rc.1` upgrade guides, verifying all used Host services (`webServer`), Cordis events (`agent/pre-step`, `session/event`, `agent/assistant-stream`), and the Client slot (`conversation.session.header.utilities`) against DSH `0.4.0-rc.1`, and live-testing the plugin in DSH `0.4.0-rc.1`.

## [1.0.2] - 2026-12-19

### Changed
- Renamed localized README files (`README-es.md`, `README-zh.md`) so npm publishes the English `README.md`.

## [1.0.1] - 2026-12-19

### Added
- Added installation instructions (npm and pinned GitHub commit) to `README.md`, `README-es.md`, and `README-zh.md`.

## [1.0.0] - 2026-12-19

### Added
- Initial public release of Magpie Routing for DeepSeek Harness: session header pill, Stage/Context/Requests/Quotas overlay, live estimated `tok/s`, failover inspection, and read-only authenticated host routes.
