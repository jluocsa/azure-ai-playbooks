# Changelog

All notable playbook releases, model-wave verifications, calculator updates, and MIT kit enhancements are documented in this file.

> **Follow updates without commit noise:** Click **Watch → Custom → Releases** at the top of this repository to be notified only when a new version ships.

## [Unreleased]

### Fixed

- **KQL release gate** now sizes each deployment separately and fails on missing output tokens, unkeyed cacheable calls, unknown models, or no telemetry, instead of passing on incomplete data. The chargeback query reports unknown SKUs instead of counting them as Standard spillover.
- **`pcr_lint.py`** no longer flags volatile names that only appear inside `instructions` string literals.
- **`C13`** applies the PTU saturation ceiling to PTU steady state and validates Standard spillover separately.
- The `71%` figure is described as lower annual cost (reserved PTUs fall from 440 to 110), and the calculator states its `272K`-per-call assumption.

- **KQL release gate and chargeback query** did not compile (`coalesce` on `dynamic`) and filtered on a `Type` value that never matches. They now read OpenTelemetry GenAI token names (older names still work), size GPT-6.2 and long-context calls, weight sampled rows by `ItemCount`, and report unrecognized models instead of guessing.
- **PTU calculator** no longer shows estimates for blank or out-of-range input, or cache savings below 1,024 input tokens.
- **`pcr_lint.py`** reports unparseable or BOM-prefixed Python files instead of passing them, checks `instructions` prompts, and covers `.stream()` / `.parse()` calls.
- **Cost claims** are labeled as modeled; the regulated profile adds the Standard PAYG-only comparison and the headroom caveat.
- **`C1–C15`** wording for `C10`, `C12`, and `C13` now matches across the standard, checklist, and white paper.
- Footer "Last updated" dates reflect each page's last commit instead of the build time.

### Added

- `gpt-6.2-sol` and `gpt-6.2-astra` sizing in the calculator, Chapter 04, and white paper.
- `npm run verify` now compile-checks every published KQL query and tests the calculator.

### Changed

- Playbooks 02 and 03 link to their published `v2.0` versions in the companion Enterprise Azure AI Hub.
- Home diagrams scroll sideways on phones so labels stay readable.
- The home page badge names the licenses (MIT, CC BY 4.0) and links to them.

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
