<div align="center">

<a href="https://jluocsa.github.io/azure-ai-playbooks/">
  <img src="./docs/public/og-card.png" alt="Enterprise Azure AI & Microsoft Foundry Architecture Playbooks — Solution Industrialization Hub" width="100%" />
</a>

# Enterprise Azure AI & Microsoft Foundry Architecture Playbooks

**Production-proven architecture playbooks, interactive PTU & FinOps sizing calculators, regulated ethical-wall profiles, and zero-dependency MIT CI/KQL release gates for Azure OpenAI in Microsoft Foundry Models (`GPT-5.6`, `GPT-6`, `GPT-6.1`), Azure API Management AI Gateways, and Multi-Region BCP.**

[![Live Playbook Hub](https://img.shields.io/badge/Live_Hub-jluocsa.github.io-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://jluocsa.github.io/azure-ai-playbooks/)
[![Status: Experimenting](https://img.shields.io/badge/Status-Experimenting-F59E0B?style=for-the-badge)](./.github/workflows/pr-agent-review-merge.yml)
[![Playbook 01 Live](https://img.shields.io/badge/Playbook_01-Live_v1.0_(15_Chapters)-0F766E?style=for-the-badge)](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/start/01-executive-thesis)
[![PTU Calculator](https://img.shields.io/badge/Interactive-PTU_%26_Shard_Calculator-6D28D9?style=for-the-badge)](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math)
[![MIT Kits](https://img.shields.io/badge/MIT_Kits-pcr__lint.py_%2B_KQL_Gate-D97706?style=for-the-badge)](https://jluocsa.github.io/azure-ai-playbooks/papers/engineering-kits)
[![PRs Welcome](https://img.shields.io/badge/Co--Authors-PRs_Welcome-10B981?style=for-the-badge)](./CONTRIBUTING.md)

[![GitHub Release](https://img.shields.io/github/v/release/jluocsa/azure-ai-playbooks?style=flat-square&color=0078D4)](https://github.com/jluocsa/azure-ai-playbooks/releases)
[![Last Commit](https://img.shields.io/github/last-commit/jluocsa/azure-ai-playbooks?style=flat-square&color=6D28D9)](https://github.com/jluocsa/azure-ai-playbooks/commits/main)
[![License: MIT & CC BY 4.0](https://img.shields.io/badge/License-MIT_%2F_CC_BY_4.0-1D4ED8?style=flat-square)](./LICENSE)

[**Explore Live Hub**](https://jluocsa.github.io/azure-ai-playbooks/) &middot;
[**Playbook 01 (GPT-5.6/6/6.1 Cutover)**](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/start/01-executive-thesis) &middot;
[**Live PTU Calculator**](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math) &middot;
[**30-Min Intake Triage**](https://jluocsa.github.io/azure-ai-playbooks/operating-model/delivery-scoping) &middot;
[**Regulated Ethical Walls**](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement) &middot;
[**CI Linter & KQL Kits**](https://jluocsa.github.io/azure-ai-playbooks/papers/engineering-kits) &middot;
[**Releases**](./CHANGELOG.md)

</div>

> [!NOTE]
> **Experimenting / Pilot Status:** This repository is actively **experimenting** as a founding `v1.0` playground and pilot testbed for automated PR ARB review/approval/merge (`hub-arb-reviewer`) and bounded `docs/**` auto-fix (`hub-pr-fixer`) workflows ([view the Autonomous Agent Running Flow](#autonomous-agent-running-flow)). Content and automation scripts may evolve rapidly.
>
> For the curated, latest **`GPT-6.2`** reference suite (**Companion Trilogy**), see:
> - **Inference Economics &amp; ADRs (Latest `GPT-5.6`–`6.2`):** [**`jluocsa/azure-llm-inference-economics`**](https://github.com/jluocsa/azure-llm-inference-economics) ([Live](https://jluocsa.github.io/azure-llm-inference-economics/))
> - **Full-Stack Architecture Workbench:** [**`jluocsa/enterprise-ai-frontier-studio`**](https://github.com/jluocsa/enterprise-ai-frontier-studio) ([Live](https://jluocsa.github.io/enterprise-ai-frontier-studio/))
> - **Deployable APIM Routing Lab:** [**`jluocsa/heterogeneous-model-routing`**](https://github.com/jluocsa/heterogeneous-model-routing) ([Live](https://jluocsa.github.io/heterogeneous-model-routing/))

> **Follow updates without commit noise:** Click **Star** to bookmark and **Watch &rarr; Custom &rarr; Releases** at the top right of GitHub to get notified only when new playbooks, model-wave verifications, or MIT gate updates ship. Have a PTU sizing question or Playbook 02/03 feedback? Open an [**Issue**](https://github.com/jluocsa/azure-ai-playbooks/issues).
>
> **Which hub should you use?** This repository (**`azure-ai-playbooks` v1.0**) is the focused, lightweight **Prompt Caching &amp; PTU Cutover Guide + ADR Pilot** for `GPT-5.6 / 6 / 6.1` migrations. Looking for all **5 live full-stack playbooks** (Prompt Caching, APIM AI Gateway, Multi-Region BCP, Sandboxed Agentic RAG &amp; Fabric/Purview/Cosmos AI Data Strategy), the **6-tool Decision Studio**, and **64 release gates**? Visit our flagship full-stack workbench: [**`jluocsa/enterprise-azure-ai-hub`**](https://github.com/jluocsa/enterprise-azure-ai-hub) ([Live Site](https://jluocsa.github.io/enterprise-azure-ai-hub/)).

---

Enterprise AI projects rarely stall on a basic demo—they stall at production scale when **cost, latency, traffic spikes, and security boundaries collide**. This hub is a governed factory that takes proven solutions from one flagship customer engagement and packages them into **reusable playbooks, 3-week delivery scopes, and automated guardrails**.

| Modeled Outcome (Worked Example) | Engineering Mechanism | Where to Inspect |
| :--- | :--- | :--- |
| **`2.56×` PTU Capacity Spike Prevented** | `170 PTUs` at `80%` KV cache reuse vs. `435 PTUs` on an un-tuned `0%`-hit migration (`gpt-5.6-terra`, 5-PTU increment) via `Pos 1–6` prefix ordering &amp; `>15 RPM` key sharding | [Playbook 01 · PTU Math &amp; Live Calculator](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math) |
| **`71%` Lower Cost Than Peak PTUs** | Right-sized annual `PTU-M` baseline paired with SKU-aware Azure APIM `429 Retry-After` spillover to Standard PAYG during `3×–6×` filing/audit cliffs (PAYG alone can cost less at low utilization) | [Regulated Profile · Filing-Cliff Economics](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement#3-seasonal-filing-cliff-deal-sprint-ptu-economics) |
| **`15` Standing Cutover Controls (`C1–C15`)** | Zero-dependency Python AST PR linter (`pcr_lint.py`), 2-pass DeepEval cache assertions, and two-regime Application Insights KQL release gate | [MIT Kits &amp; PR Cutover Checklist](https://jluocsa.github.io/azure-ai-playbooks/papers/) |
| **`30-Min` Triage &rarr; `3-Week` Delivery Scope** | Interactive intake qualification scorecard with concrete weekly exit artifacts for Architecture Design Sessions (ADS) and customer readiness sprints | [Repeatable 3-Week Delivery Blueprint](https://jluocsa.github.io/azure-ai-playbooks/operating-model/delivery-scoping) |

---

## Executive & Field Architecture Introduction Film (2:56 · 1080p HD · 8 Chapters)

<a href="https://jluocsa.github.io/azure-ai-playbooks/#csa-forum-video" title="Watch the 2:56 Executive & Field Studio Introduction Film with Voiceover, 8 Chapters & Synchronized Captions">
  <img src="./docs/public/video/readme-video-card.png" alt="Watch the 2:56 Executive & Field Studio Introduction Film — 1080p HD with Studio Voiceover, Score, 8 Chapters & Synchronized Captions" width="100%" />
</a>

> **▶ Watch with Sound:** [**Interactive Hub Cinema Player (8 Chapters + Captions)**](https://jluocsa.github.io/azure-ai-playbooks/#csa-forum-video) &middot; [**Download 1080p MP4 (PowerPoint / Teams)**](https://jluocsa.github.io/azure-ai-playbooks/video/azure-ai-playbooks-csa-forum-intro.mp4?v=4) &middot; [**Stream 1080p WebM**](https://jluocsa.github.io/azure-ai-playbooks/video/azure-ai-playbooks-csa-forum-intro.webm?v=4) &middot; [**WebVTT Transcript**](./docs/public/video/azure-ai-playbooks-csa-forum-intro.vtt)

---

## How This Hub Complements Microsoft Learn & Azure Architecture Center

> **Positioning:** Microsoft Learn is the authoritative single-service specification and Azure Architecture Center provides broad, evergreen reference architectures; this hub adds the **enterprise architecture industrialization and last-mile solutioning layer**—packaging Customer-Zero cross-service seams into interactive sizing tools, regulated profiles, executable CI/KQL release gates, and 3-week delivery scopes without duplicating or forking official Microsoft documentation.

| Surface | Role &amp; Cadence | Concrete Deliverables | Relationship |
| :--- | :--- | :--- | :--- |
| **[Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/)** | Authoritative single-service API &amp; feature specification | Parameter syntax, token thresholds, limits, quotas &amp; pricing tables (e.g., [Prompt Caching in Azure OpenAI](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching)) | **System of record** (cited directly via `[M]` links) |
| **[Azure Architecture Center (AAC)](https://learn.microsoft.com/en-us/azure/architecture/)** | Evergreen reference architectures &amp; WAF / CAF guidance | Broad conceptual diagrams, decision trees &amp; service-choice guides (e.g., [Multi-Backend AI Gateway Guide](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/azure-openai-gateway-multi-backend)) | **Upstream graduation target** (Stage 4B routes mature evergreen patterns into AAC &amp; Learn PRs) |
| **This Hub (`azure-ai-playbooks`)** | High-velocity Customer-Zero cutover &amp; execution workbench | Cross-service middleware design (`Pos 1–6`, APIM SKU spillover), interactive PTU/TCO calculators, regulated ethical-wall profiles, `pcr_lint.py` CI linter, KQL release gates, `C1–C15` PR checklists &amp; 3-week scopes | **Field incubator + last-mile execution kits** AAC intentionally does not publish |

<a href="./docs/public/diagrams/industrialization-pipeline.svg" title="Open full-resolution Five-Stage Solution Industrialization Factory SVG diagram">
  <img src="./docs/public/diagrams/industrialization-pipeline.svg" alt="Five-Stage Solution Industrialization Factory — Stage 1 Customer-Zero Live Production Telemetry, Stage 2 Automated Sanitization Gate, Stage 3 Peer Architecture Review, Tri-Path Disposition (4A Patent/IP Hold, 4B Microsoft Learn & Azure Architecture Center PR, 4C Field Playbook), and Stage 5 1:N Field Reuse" width="100%" />
</a>

---

## 30-Second Quick Start: Run the MIT Release Gates Locally

Every automation kit is **MIT-licensed**, **zero-dependency**, and ready to drop straight into GitHub Actions, Azure DevOps, or Application Insights:

### 1. Scan Any Repo for Prefix-Breaking Anti-Patterns (`PCR001–PCR006`)

Works across **Python, TypeScript, JavaScript, and C#** codebases with zero third-party packages (`python >= 3.9`):

```bash
# Clone or download docs/public/kits/pcr_lint.py directly
python docs/public/kits/pcr_lint.py ./src

# Emit structured JSON findings for CI / SARIF pipelines
python docs/public/kits/pcr_lint.py ./src --json
```

Or drop the reusable **GitHub Action** (`action.yml`) straight into `.github/workflows/pcr-lint.yml` for inline PR annotations and job summaries:

```yaml
- name: Check Azure AI Prompt Caching Readiness (PCR001-PCR006)
  uses: jluocsa/azure-ai-playbooks@v1
  with:
    paths: ./src
    fail-on-findings: 'true'
```

**What `pcr_lint.py` catches before production cutover:**
- `PCR001` — Missing or high-cardinality `prompt_cache_key` (e.g., embedding `user_id`, `request_id`, or `engagement_id`)
- `PCR002` — Volatile timestamps (`datetime.now`, `DateTime.UtcNow`, `Date.now`) or `req_ctx` injected near Position 1
- `PCR003` — Unsorted `tools[]` or JSON schemas (`json.dumps` missing `sort_keys=True`) causing silent cross-pod cache misses
- `PCR004` — Live RAG chunks or dynamic retrieval blocks injected before static `T0` instructions
- `PCR005` — Unsupported explicit `prompt_cache_breakpoint` / `prompt_cache_options` sent to `GPT-5.6 PTU-M` (causes HTTP `400`)
- `PCR006` — Missing `cached_tokens` / `cache_write_tokens` OpenTelemetry extraction

The Python kit's syntax-aware checks run only in Python. Use the optional [Rust PCR001 preview](./docs/papers/engineering-kits.md#rust-pcr001-preview) to check direct TypeScript and JavaScript SDK calls for missing or high-cardinality cache keys. The GitHub Action still runs the Python kit.

### 2. Size PTU-M, Cache Shards & Seasonal Spillover in Your Browser (Zero Telemetry)

- **[Two-Regime PTU &amp; Shard Calculator](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math):** Compare pre-GPT-6 (`0%` cached PTU draw, `6×` output) vs. GPT-6 / GPT-6.1 normalized weights (`0.1×`/`0.05×` cached read, `1.25×` write, `5.0×` output), calculate `N = ⌈Peak RPM ÷ 12⌉` cache shards, and copy a Markdown estimate.
- **[30-Minute Customer Intake Scorecard](https://jluocsa.github.io/azure-ai-playbooks/operating-model/delivery-scoping):** Score 6 architectural boundaries live in discovery and generate a copy-ready ADS or 3-week engagement scope.

### 3. Deploy the Live Telemetry Gate, ADR Pilot & PR Checklist

- **Azure Monitor / App Insights KQL:** Copy [`docs/public/kits/ptu-cache-release-gate.kql`](./docs/public/kits/ptu-cache-release-gate.kql) to monitor deployment-wide `DeployPeakNormTPM`, per-shard `HitRatePct` (`≥80%`), `CachedSharePct` (`≥60%`), and `ReadWriteRatio` (`≥10:1`).
- **Pilot · Architecture Decision Record (ADR) Template &amp; Sanitized `ADR-001`:** Copy [`docs/public/kits/adr-template.md`](./docs/public/kits/adr-template.md) into each customer's own repository (`docs/decisions/`) to record what was decided, why, and which `[Validate]` blockers remain open—see the [ADR Pilot &amp; Sanitized `ADR-001` Example](https://jluocsa.github.io/azure-ai-playbooks/papers/architecture-decision-records).
- **PR / Release Sign-Off:** Paste [`C1–C15` Migration Readiness Checklist](https://jluocsa.github.io/azure-ai-playbooks/papers/migration-readiness-checklist) directly into `.github/pull_request_template.md` or Azure DevOps release gates.

---

## Playbook Catalog & Architecture Coverage

| Track / Asset | Status | Scope &amp; Production Layer | Key Deliverables |
| :--- | :---: | :--- | :--- |
| **[Operating Model &amp; Factory](https://jluocsa.github.io/azure-ai-playbooks/operating-model/industrialization-pipeline)** | **Live** | 5-Stage Customer-Zero industrialization pipeline, 4-tier evidence discipline (`[M]`/`[Arch]`/`[Agree]`/`[Validate]`), **Stage 4B Upstream Learn/AAC Graduation Ledger** &amp; 3-week scoping | [Pipeline &amp; Stage 4B Ledger](https://jluocsa.github.io/azure-ai-playbooks/operating-model/industrialization-pipeline#stage-4b-upstream-graduation-ledger) · [Governance](https://jluocsa.github.io/azure-ai-playbooks/operating-model/governance-and-quality) · [3-Week Scope](https://jluocsa.github.io/azure-ai-playbooks/operating-model/delivery-scoping) |
| **[Playbook 01 · Prompt Caching &amp; PTU Readiness (GPT-5.6+)](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/start/01-executive-thesis)** | **Live `v1.0`** | 15 chapters covering Model 2 stateless hydration, `Pos 1–6` `Scope × Volatility` prefix ordering, 6 anti-patterns, `>15 RPM` key sharding, SKU-aware APIM spillover, two-regime PTU math, 7-layer quality gates &amp; `C1–C15` | [15 Chapters](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/start/01-executive-thesis) · [PTU Calculator](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math) · [White Paper (PDF)](https://jluocsa.github.io/azure-ai-playbooks/papers/foundry-prompt-caching-gpt56-whitepaper) · [`pcr_lint.py` + KQL](https://jluocsa.github.io/azure-ai-playbooks/papers/engineering-kits) |
| **[Workload Profile · Regulated Multi-Engagement &amp; Ethical Walls](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement)** | **Live `v1.0`** | Assurance, tax, legal &amp; financial platforms: `Posture A` zero-client-cache mode vs. `Posture B`, out-of-band `x-cost-center` OTel FinOps chargeback, modeled `71%` lower annual cost vs. peak-sized PTUs &amp; `C-WP1–C-WP4` workpaper parity | [Regulated Profile](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement) · [FinOps Chargeback KQL](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement#2-chargeback-vs-cache-key-separation-preventing-cardinality-collapse) |
| **[Playbook 02 · Multi-Backend Foundry APIM AI Gateway](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/apim-gateway/01-executive-thesis)** | **Live `v2.0`** (companion hub) | Managed Identity RBAC, native `Retry-After` backend-pool circuit breakers, GPT-5.6 SKU breakpoint stripping, unbuffered SSE streaming &amp; token quotas | [Read on the Hub](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/apim-gateway/01-executive-thesis) · [Series Roadmap](https://jluocsa.github.io/azure-ai-playbooks/playbooks/series-charters/#playbook-02-multi-backend-foundry-apim-gateway-spillover) |
| **[Playbook 03 · Multi-Region Foundry BCP &amp; Failover Drills](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/multi-region-bcp/01-executive-thesis)** | **Live `v2.0`** (companion hub) | Global vs. Data Zone vs. Regional PTU-M residency boundaries, cold-cache regional failover surge modeling, Cosmos DB + AI Search stamp sync &amp; Game-Day drills | [Read on the Hub](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/multi-region-bcp/01-executive-thesis) · [Series Roadmap](https://jluocsa.github.io/azure-ai-playbooks/playbooks/series-charters/#playbook-03-multi-region-foundry-bcp-failover-drills) |

---

## Frequently Asked Architecture Questions

<details>
<summary><strong>Why did our Azure OpenAI PTU requirement spike 2×–2.5× after upgrading from GPT-4o to GPT-5.6 or GPT-6?</strong></summary>

Stateless web/container agents (`Model 2`) re-send `4,000–25,000+` system, tool, and rubric tokens on every turn. A single dynamic character before token `1,024` (such as a live timestamp, user ID, or unsorted `tools[]` JSON) forces `cached_tokens = 0`. In addition, `gpt-5.6` and `gpt-6` default `reasoning.context` to `"all_turns"` (amplifying multi-turn input volume) and introduce billed cache writes. See [Ch 03 · KV Mechanics](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/start/03-kv-mechanics) and [Ch 08 · Anti-Patterns](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/design/08-anti-patterns).

</details>

<details>
<summary><strong>Do explicit <code>prompt_cache_breakpoint</code> controls work on GPT-5.6 PTU-M deployments?</strong></summary>

**No.** Per published [Microsoft Learn documentation](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching), explicit breakpoints work on **Standard PAYG (`GPT-5.6+`)** and **PTU-M (`GPT-6` and newer)**—not on `GPT-5.6 PTU-M`. When mixing `GPT-5.6 PTU-M` primary with Standard PAYG spillover behind Azure API Management, strip breakpoint fields on the `5.6 PTU-M` leg while preserving `Pos 1–6` prefix ordering and sharded `prompt_cache_key`. See [Ch 04 · SKU Boundary](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/qualify/04-ptu-sizing-math) and [Ch 10 · APIM Spillover](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/design/10-apim-spillover).

</details>

<details>
<summary><strong>Can Azure OpenAI prompt caching leak data across clients or regulated engagements?</strong></summary>

Prompt caching reuses KV attention tensors **only** when the caller already transmits the exact character-for-character leading prefix (`≥1,024` tokens), never shares caches across Azure subscriptions, and honors Data Zone / Regional boundaries (`[M]`). For strict M&amp;A clean-rooms or MSAs prohibiting any temporary client-text caching, use **Posture A (Zero-Client-Cache Mode)** (`mode: "explicit"` with Breakpoint #1 at Pos 3 `T0` only). See the [Regulated Multi-Engagement Profile](https://jluocsa.github.io/azure-ai-playbooks/playbooks/prompt-caching/profiles/regulated-multi-engagement).

</details>

<details>
<summary><strong>How is this different from Microsoft Learn and Azure Architecture Center?</strong></summary>

Microsoft Learn owns single-service API specs (`[M]`); Azure Architecture Center owns evergreen reference architectures. This hub **never forks official docs**—it builds on them to ship the rapid Customer-Zero cross-service cutover layer (calculators, middleware anti-patterns, ethical walls, CI AST linters, KQL gates, and 3-week scopes) and graduates mature patterns upstream into Learn &amp; AAC via **Stage 4B**. See [Where This Hub Fits](https://jluocsa.github.io/azure-ai-playbooks/operating-model/industrialization-pipeline#where-this-hub-fits).

</details>

---

## Autonomous Agent Running Flow

This repository pilots a **dual-pipeline governed agent architecture** separating content authoring, independent read-only Architecture Review Board (ARB) auditing, and bounded recovery—enforcing a strict `docs/**` sandbox, immutable commit SHA binding, fail-closed 3-gate verdicts, and zero-leak sanitization before any commit merges to `main` or deploys to GitHub Pages.

<a href="./docs/public/diagrams/auto-agent-flow.svg" title="Open full-resolution Autonomous Agent Running Flow SVG diagram">
  <img src="./docs/public/diagrams/auto-agent-flow.svg" alt="Autonomous Agent Running Flow — Closed-Loop Self-Improvement Daemon (Phase A, Phase B hub-improver, Phase A hub-arb-reviewer) and Privilege-Separated PR Verification, Bounded Auto-Fix (hub-pr-fixer) & ARB Merge Pipeline" width="100%" />
</a>

| Component | Entrypoints &amp; Specs | Sandbox &amp; Guardrails | Responsibility |
| :--- | :--- | :--- | :--- |
| **Self-Improvement Daemon** | [`auto-improve-daemon.mjs`](./scripts/auto-improve-daemon.mjs) · [`auto-improve-service.mjs`](./scripts/auto-improve-service.mjs) · [`autonomous-improvement-loop.yml`](./.github/workflows/autonomous-improvement-loop.yml) | Atomic `.git/auto-improve.lock`, `PAUSE_AUTO_IMPROVE` kill switch, fail-closed `2/24h` merge cap | Orchestrates **Phase A → Phase B → Phase A**, balances 7 Playbook tracks via `.git/auto-improve-ledger.json`, and publishes merged `origin/main` to `origin/gh-pages` |
| **Improver Agent** | [`hub-improver.agent.md`](./.github/agents/hub-improver.agent.md) | Isolated git worktree, **no shell tool**, zero `.sanitize-local.txt` exposure, non-executable `docs/**` allowlist only | Implements one surgical, high-ROI docs/kit improvement per cycle and emits `.auto-improve-proposal.json` for Draft PR creation |
| **ARB Reviewer &amp; Merge Gate** | [`hub-arb-reviewer.agent.md`](./.github/agents/hub-arb-reviewer.agent.md) · [`pr-agent-review.mjs`](./scripts/pr-agent-review.mjs) · [`pr-agent-review-merge.yml`](./.github/workflows/pr-agent-review-merge.yml) | Strict read-only (`view`/`grep`/`glob`) loaded from trusted base; complete file-based diff chunking (`≤10 × 20 KB`) | Audits 3 mandatory gates (`Sanitization & Governance`, `Architecture & [M]/[Arch]/[Agree]`, `IP Safety`); issues commit-bound `APPROVE` + atomic `--match-head-commit` squash-merge |
| **Bounded PR Auto-Fixer** | [`hub-pr-fixer.agent.md`](./.github/agents/hub-pr-fixer.agent.md) · [`pr-auto-fix.mjs`](./scripts/pr-auto-fix.mjs) | **No shell tool**, `docs/**` only, max `2` `Auto-Fix-Attempt` trailers; hard-stops on sanitization leaks &amp; external forks | Repairs verifiable build, link, or ARB findings on `ship/*`, `improve/auto-*`, or `auto-fix`-labeled PRs, verifies merged tree, fast-forward pushes, or escalates with `needs-human` |

---

## Repository Structure

```text
azure-ai-playbooks/
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts                  # Site config, path-scoped sidebars, SEO/OG & local search
│  │  └─ theme/                      # Fluent 2 Light/Dark theme, @media print, SVG theming & Vue tools
│  ├─ operating-model/               # 5-stage factory, Learn/AAC boundaries, governance & 3-week scope
│  ├─ playbooks/
│  │  ├─ prompt-caching/             # Playbook 01 (Live): 15 chapters + Regulated Profile + Sources
│  │  └─ series-charters/            # Series roadmap; Playbooks 02 & 03 are published in the companion hub
│  ├─ papers/                        # Printable white paper, inline kits, C1–C15 checklist & ADR pilot
│  └─ public/
│     ├─ diagrams/                   # Vector architecture diagrams (industrialization-pipeline.svg, auto-agent-flow.svg)
│     ├─ kits/                       # MIT pcr_lint.py, KQL gate, adr-template.md & sanitized ADR-001
│     └─ video/                      # 1080p 8-chapter intro MP4, WebM, poster PNG, card & WebVTT
├─ scripts/
│  ├─ auto-improve-daemon.mjs        # Closed-loop Phase A/B/A self-improvement orchestrator
│  ├─ auto-improve-service.mjs       # Cross-platform background service & 15m OS watchdog controller
│  ├─ pr-agent-review.mjs            # Chunked 3-gate ARB audit, commit-bound approve & atomic squash-merge
│  ├─ pr-auto-fix.mjs                # Bounded docs/** PR auto-fixer (max 2 attempts, sanitization hard-stop)
│  ├─ ship-pr.mjs                    # One-command PR shipper (`npm run ship`) + pre-push hook companion
│  ├─ build-intro-video.mjs          # Deterministic 1080p studio film, neural VO, score & VTT builder
│  ├─ check-sanitized.mjs            # Automated confidentiality, email, org-acronym & GUID gate
│  └─ deploy-gh-pages.mjs            # Runs sanitization + VitePress build & publishes to gh-pages
├─ action.yml                        # Reusable GitHub Action wrapping pcr_lint.py with PR annotations
├─ CHANGELOG.md                      # Versioned release notes (Watch -> Releases to follow)
├─ CITATION.cff                      # Native GitHub "Cite this repository" metadata
├─ CODE_OF_CONDUCT.md                # Community standards & Contributor Covenant v2.1
├─ CONTRIBUTING.md                   # Multi-author workflow & 3-gate pre-publication checklist
├─ LICENSE                           # MIT License (code, linters, KQL gates & GitHub Action)
├─ LICENSE-DOCS                      # CC BY 4.0 License (playbooks, diagrams & white papers)
├─ SECURITY.md                       # Private security & sanitization-leak reporting policy
└─ .github/
   ├─ CODEOWNERS                     # Per-playbook track ownership & attribution
   ├─ ISSUE_TEMPLATE/                # Structured forms: playbook request, Learn drift & patterns
   ├─ agents/                        # Custom agent specs: hub-improver, hub-arb-reviewer, hub-pr-fixer
   ├─ pull_request_template.md       # Sanitization, Peer ARB & IP disposition attestation
   └─ workflows/                     # autonomous-improvement-loop.yml, pr-agent-review-merge.yml, deploy.yml
```

## Local Development & Verification

```bash
npm install
npm run verify            # Sanitization, linter, KQL & calculator checks, VitePress build + link integrity
npm run check:daemon      # Self-tests for Python resolver, autonomous daemon, watchdog service, PR ARB & auto-fix
npm run docs:dev          # Launch local VitePress dev server with hot reload
npm run video:build       # Re-synthesize neural voiceover, ambient score, VTT & 1080p MP4/WebM
npm run deploy:pages      # Verify sanitization + build + links and publish to origin/gh-pages
npm run agent:once        # Run 1 docs/**-sandboxed self-improvement cycle (propose -> verify -> ARB review -> merge -> Pages)
npm run agent:status      # Check continuous daemon status, 24h merge cap (default 2/day), & queued backlog
npm run ship -- "feat(scope): short summary" --watch   # Branch -> PR -> ARB Review -> Approve -> Merge -> Pages
```

## Contributing, Co-Authoring & Community

Contributions are welcome from cloud architects, AI engineers, platform teams, and FinOps leads:

- **Use Playbook 01** on your next `GPT-5.6` / `GPT-6` / `GPT-6.1` migration and share feedback via [Issues](https://github.com/jluocsa/azure-ai-playbooks/issues).
- **Co-author Playbook 02 ([APIM AI Gateway](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/apim-gateway/01-executive-thesis)) or Playbook 03 ([Multi-Region Foundry BCP](https://jluocsa.github.io/enterprise-azure-ai-hub/playbooks/multi-region-bcp/01-executive-thesis))**, both published in the companion Enterprise Azure AI Hub, with full byline credit.
- **Contribute a Pattern, Anti-Pattern, KQL Query, or Lint Rule** following the 3-gate pre-publication checklist in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

If these playbooks, calculators, or MIT gates saved your team from a capacity spike or cutover fire-drill, **please star the repository and click Watch &rarr; Releases** so other Azure AI engineering teams can find and follow it!

---

## Licensing & Disclaimer

- **Code, CLI Linters, KQL Queries &amp; GitHub Action (`docs/public/kits/`, `action.yml`, `scripts/`):** [MIT License](./LICENSE)
- **Documentation, Diagrams &amp; White Papers (`docs/**/*.md`):** [CC BY 4.0](./LICENSE-DOCS)
- **Disclaimer:** Community architecture guidance grounded in public [Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/) documentation. Personal and community views of the contributors; not official Microsoft product documentation or contractual SLA guidance.
