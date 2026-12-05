# Changelog

All notable playbook releases, model-wave verifications, calculator updates, and MIT kit enhancements are documented in this file.

> **Follow updates without commit noise:** Click **Watch → Custom → Releases** at the top of this repository to be notified only when a new version ships.

## [Unreleased]

### Added

- `pcr_lint.py --sarif` for SARIF v2.1.0 output with rule metadata, anti-pattern help links, and source locations.

## [1.0.0] - 2026-12-04

### Added

- **Playbook 01 · Prompt Caching & PTU Readiness (`GPT-5.6` / `GPT-6` / `GPT-6.1`):** 15 chapters covering Model 2 stateless hydration, `Pos 1–6` `Scope × Volatility` prefix ordering, 6 prefix-breaking anti-patterns, `>15 RPM` cache-key sharding, SKU-aware Azure APIM `429 Retry-After` spillover, 7-layer validation gates, and the `C1–C15` cutover readiness standard.
- **Workload Profile · Regulated Multi-Engagement & Ethical Walls:** `Posture A` zero-client-cache mode vs. `Posture B`, out-of-band `x-cost-center` OpenTelemetry FinOps chargeback, `71%` seasonal filing-cliff TCO modeling, and `C-WP1–C-WP4` workpaper parity.
- **Interactive Client-Side Tools (Zero Telemetry):**
  - Two-regime PTU & Shard Calculator (`gpt-5.6-*` vs. `gpt-6-*` / `gpt-6.1-*`).
  - 30-Minute Customer Intake Qualification Scorecard & repeatable 3-week delivery scope builder.
- **Zero-Dependency MIT Engineering Kits (`docs/public/kits/`):**
  - `pcr_lint.py` static AST + regex linter (`PCR001–PCR006`) for Python, TypeScript, JavaScript, and C#.
  - Reusable GitHub Action (`action.yml`) wrapping `pcr_lint.py` with inline PR annotations and job summaries.
  - `ptu-cache-release-gate.kql` two-regime Application Insights release gate.
  - Pilot Architecture Decision Record template (`adr-template.md`) and sanitized `ADR-001` example.
- **Operating Model & Governance:** 5-Stage Solution Industrialization Factory, automated `scripts/check-sanitized.mjs` confidentiality gate, 4-tier evidence discipline (`[M]`/`[Arch]`/`[Agree]`/`[Validate]`), Stage 4B Microsoft Learn / Azure Architecture Center upstream graduation ledger, and open co-author charters for Playbooks 02 and 03.
- **1080p Studio Introduction Film:** 8-chapter 2:56 executive & field briefing with synchronized WebVTT captions.
