<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import IntroVideoShowcase from './IntroVideoShowcase.vue'

const copiedPitch = ref(false)
const introVideoRef = ref<InstanceType<typeof IntroVideoShowcase> | null>(null)

function watchIntroVideo() {
  introVideoRef.value?.playFromStart()
}

function printOverview() {
  if (typeof window !== 'undefined') window.print()
}

async function copyCustomerPitch() {
  const pitch = [
    `Enterprise Azure AI — Solution Industrialization Hub (Verified 2026-11-18 21:21 PST)`,
    `• How it complements Learn & Azure Architecture Center: Microsoft Learn is the authoritative single-service specification and Azure Architecture Center provides broad, evergreen reference architectures; this hub adds the enterprise architecture industrialization & last-mile solutioning layer (interactive sizing tools, regulated profiles, CI/KQL release gates & 3-week scopes) while graduating matured patterns upstream via Stage 4B.`,
    `• What Playbook 01 solves: Prevents 2.56× PTU capacity spikes, cache-miss latency, and 429 throttling when migrating stateless agents to GPT-5.6, GPT-6, and GPT-6.1.`,
    `• Modeled results: 2.56× PTU spike avoided · 71% lower annual cost than peak-sized PTUs in a seasonal example · 3-week customer readiness scope.`,
    `• Includes: Live 30-min intake scorecard, two-regime PTU & shard calculator, regulated ethical-wall profile, printable white paper, and MIT Python/KQL release gates.`,
    `• Hub link: https://jluocsa.github.io/azure-ai-playbooks/`,
  ].join('\n')
  try {
    await navigator.clipboard.writeText(pitch)
    copiedPitch.value = true
    setTimeout(() => {
      copiedPitch.value = false
    }, 2200)
  } catch {}
}

const ecosystemLayers = [
  {
    tag: 'LAYER 1 · SYSTEM OF RECORD [M]',
    tone: 'learn',
    title: 'Microsoft Learn (Product Docs)',
    role: 'Authoritative single-service API specs, parameter syntax, token limits, and pricing tables.',
    leavesOut: 'Does not design multi-service agent middleware, regulated ethical walls, CI linters, or customer delivery plans.',
    linkHref: 'https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching',
    linkLabel: 'Example: Foundry Prompt Caching Docs',
    external: true,
  },
  {
    tag: 'LAYER 2 · UPSTREAM TARGET (STAGE 4B)',
    tone: 'aac',
    title: 'Azure Architecture Center (AAC)',
    role: 'Evergreen reference architectures, Well-Architected & Cloud Adoption principles, and service selection guides.',
    leavesOut: 'Deliberately broad and conceptual—multi-month editorial cycle; does not ship model-wave cutover kits, calculators, or PR gates.',
    linkHref: 'https://learn.microsoft.com/en-us/azure/architecture/',
    linkLabel: 'Explore Azure Architecture Center',
    external: true,
  },
  {
    tag: 'LAYER 3 · FIELD DELIVERY & INCUBATOR',
    tone: 'hub',
    title: 'This Hub (Customer-Zero Playbooks)',
    role: 'Rapid cross-service cutover kits built on Learn + AAC: Pos 1–6 middleware design, live PTU/TCO calculators, ethical-wall profiles, CI/KQL gates & 3-week scopes.',
    leavesOut: 'Never forks product docs: cites Learn as [M] truth and graduates evergreen patterns upstream into AAC & Learn via Stage 4B.',
    linkHref: '/operating-model/industrialization-pipeline#where-this-hub-fits',
    linkLabel: 'Inspect Ecosystem Boundaries & Stage 4B',
    external: false,
  },
]

const headlineStats = [
  {
    value: '1 → Many',
    label: 'Solve Once, Reuse Everywhere',
    detail: 'Turn one deep flagship customer engagement into a sanitized, peer-reviewed kit any delivery team can run.',
  },
  {
    value: '2.56×',
    label: 'Capacity Spike Prevented',
    detail: 'Worked example in Playbook 01: preserving Azure prompt reuse avoids a 2.56× jump in reserved AI capacity during model upgrades.',
  },
  {
    value: '71%',
    label: 'Lower Cost Than Peak PTUs',
    detail: 'Modeled seasonal example: a right-sized baseline with pay-as-you-go overflow costs 71% less than reserving PTUs for the peak.',
  },
  {
    value: '3 Weeks',
    label: 'Turnkey Customer Scope',
    detail: 'Every playbook ships with a 30-minute triage scorecard, week-by-week plan, and copy-ready automation checks.',
  },
]

const factoryStages = [
  {
    num: '1',
    title: 'Customer-Zero Proof',
    desc: 'Every pattern starts in a real production workload; published figures are modeled worked examples to re-run with your own measurements.',
  },
  {
    num: '2',
    title: 'Automated Sanitization',
    desc: 'An automated CI check strips all customer names, internal aliases, emails, and tenant IDs across docs, code, and PDFs.',
  },
  {
    num: '3',
    title: 'Peer Architecture Review',
    desc: 'Verifies published Microsoft Learn product facts and clearly separates them from reference design patterns.',
  },
  {
    num: '4',
    title: 'Three-Way Routing',
    desc: 'Novel IP goes to confidential patent hold (4A); product gaps go to Azure engineering & Docs (4B); reusable patterns become playbooks (4C).',
  },
  {
    num: '5',
    title: '1:N Reuse',
    desc: 'Finished playbooks scale directly into architecture sessions and repeatable 3-week readiness engagements.',
  },
]

const deliveryKitSteps = [
  {
    step: '01 · QUALIFY (30 MIN)',
    badge: 'Live Scorecard',
    title: 'Intake Qualification & 3-Week Scope',
    body: 'Score 6 architectural boundaries live during discovery to recommend a 1-session ADS, 2-week sprint, or full 3-week cutover plan.',
    href: '/operating-model/delivery-scoping',
    cta: 'Open Intake Scorecard',
  },
  {
    step: '02 · SIZE (WEEK 1)',
    badge: 'Live Calculator',
    title: 'Two-Regime PTU & Shard Calculator',
    body: 'Model GPT-5.6 vs. GPT-6 normalized PTUs for your own traffic and calculate N = ceil(RPM/12) cache shards.',
    href: '/playbooks/prompt-caching/qualify/04-ptu-sizing-math',
    cta: 'Launch PTU Calculator',
  },
  {
    step: '03 · BUILD (WEEK 2)',
    badge: 'MIT Code Kits',
    title: 'CI AST Linter & App Insights KQL Gate',
    body: 'Drop zero-dependency pcr_lint.py (PCR001–006) into PR CI and deploy ptu-cache-release-gate.kql + APIM 429 spillover rules.',
    href: '/papers/engineering-kits',
    cta: 'Copy Linter & KQL Kits',
  },
  {
    step: '04 · SIGN OFF (WEEK 3)',
    badge: 'PR Gate + ADR Pilot',
    title: 'C1–C15 Cutover Gate & Customer-Repo ADR',
    body: 'Sign off the C1–C15 PR readiness checklist and record accepted decisions plus open [Validate] blockers inside the customer repo.',
    href: '/papers/architecture-decision-records',
    cta: 'Open ADR Pilot & C1–C15',
    secondaryHref: '/papers/migration-readiness-checklist',
    secondaryLabel: 'C1–C15 PR Template',
  },
]

const upstreamCandidates = [
  {
    id: 'UPL-01',
    pattern: 'GPT-5.6 PTU-M Breakpoint Boundary & APIM Leg Stripping',
    target: 'Microsoft Learn · Prompt Caching',
    targetUrl: 'https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching',
    status: 'Ready for PR',
    tone: 'ready',
  },
  {
    id: 'UPL-02',
    pattern: 'Stateless Agent Prefix Ordering (Pos 1–6) & >15 RPM Sharding',
    target: 'Azure Architecture Center · Multi-Backend Gateway',
    targetUrl: 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/azure-openai-gateway-multi-backend',
    status: 'Candidate Scoped',
    tone: 'scoped',
  },
  {
    id: 'UPL-03',
    pattern: 'Two-Regime PTU Sizing & Seasonal Filing-Cliff Hybrid Pattern',
    target: 'Microsoft Learn · PTU Sizing Guide',
    targetUrl: 'https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-throughput-sizing',
    status: 'Candidate Scoped',
    tone: 'scoped',
  },
  {
    id: 'UPL-04',
    pattern: 'Regulated Ethical-Wall Cache Postures (Posture A/B) & Chargeback',
    target: 'Azure Architecture Center · AI Workloads',
    targetUrl: 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/',
    status: 'Incubating (v1.0)',
    tone: 'incubating',
  },
]

const playbookOneBox = [
  {
    tag: 'DECISION GUIDE & SIZING',
    title: 'Clear Architecture Rules & Capacity Calculator',
    body: 'Shows how to order prompts so static instructions stay cached across turns, and calculates the exact Azure AI capacity needed across GPT-5.6, GPT-6, and GPT-6.1.',
    href: '/playbooks/prompt-caching/start/01-executive-thesis',
    cta: 'Open Playbook 01',
  },
  {
    tag: 'REGULATED INDUSTRIES',
    title: 'Client Data Walls & Cost Chargeback Profile',
    body: 'Ready-made guidance for audit, tax, legal, and financial platforms that must isolate client data, bill usage by department, and survive seasonal deadlines.',
    href: '/playbooks/prompt-caching/profiles/regulated-multi-engagement',
    cta: 'View Regulated Profile',
  },
  {
    tag: 'DROP-IN AUTOMATION & ADRs',
    title: 'CI Linter, Live KQL Gate, C1–C15 & Customer-Repo ADR',
    body: 'Copy-ready Python scanner, App Insights query, 15-point cutover checklist, and pilot ADR template + sanitized ADR-001 example for customer repos.',
    href: '/papers/',
    cta: 'Inspect White Paper & Kits',
  },
]
</script>

<template>
  <div class="eo-page">
    <!-- Hero -->
    <section class="eo-hero">
      <div class="eo-hero-bg" aria-hidden="true"></div>
      <div class="ms-container eo-hero-inner">
        <div class="ms-eyebrow-row">
          <div class="ms-eyebrow">
            <span class="ms-eyebrow-dot"></span>
            <span>MICROSOFT FOUNDRY &amp; AZURE AI &middot; SOLUTION INDUSTRIALIZATION HUB</span>
          </div>
          <span class="ms-eyebrow-oss">
            <span>
              Open source &middot;
              <a href="https://github.com/jluocsa/azure-ai-playbooks/blob/main/LICENSE" target="_blank" rel="noopener">MIT</a>
              &middot;
              <a href="https://github.com/jluocsa/azure-ai-playbooks/blob/main/LICENSE-DOCS" target="_blank" rel="noopener">CC BY 4.0</a>
            </span>
          </span>
        </div>

        <h1 class="eo-title">
          Enterprise Azure AI
          <span class="ms-hero-accent">Solution Industrialization Hub</span>
        </h1>

        <p class="eo-lead">
          Enterprise AI projects rarely stall on a basic demo—they stall at production scale when
          <strong>cost, latency, traffic spikes, and security boundaries collide</strong>. This hub is a governed
          factory that takes proven solutions from one flagship customer engagement and packages them into
          <strong>reusable playbooks, 3-week delivery scopes, and automated guardrails</strong>. Start with
          <strong>prompt caching and PTU sizing</strong> for GPT-5.6 and GPT-6 on Azure OpenAI.
        </p>

        <div class="eo-hero-actions no-print">
          <button type="button" class="ms-btn ms-btn-primary eo-print-btn" @click="watchIntroVideo">
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M4.5 2.75a.75.75 0 0 1 1.14-.64l8 5a.75.75 0 0 1 0 1.28l-8 5A.75.75 0 0 1 4.5 12.75v-10Z"/></svg>
            <span>Watch 2:56 Studio Intro</span>
          </button>
          <a class="ms-btn ms-btn-secondary" :href="withBase('/playbooks/prompt-caching/start/01-executive-thesis')">
            <span>Playbook 01 &middot; Prompt Caching</span>
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z"/></svg>
          </a>
          <a class="ms-btn ms-btn-secondary" :href="withBase('/operating-model/delivery-scoping')">
            3-Week Delivery Scope
          </a>
          <button type="button" class="ms-btn ms-btn-secondary eo-print-btn" @click="copyCustomerPitch">
            {{ copiedPitch ? '✓ Copied 60-Sec Pitch' : 'Copy 60-Sec Pitch' }}
          </button>
          <button type="button" class="ms-btn ms-btn-ghost eo-print-btn" @click="printOverview">
            Print / Save Brief as PDF
          </button>
          <a
            class="ms-btn ms-btn-star"
            href="https://github.com/jluocsa/azure-ai-playbooks"
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
            </svg>
            <span>Star on GitHub</span>
          </a>
        </div>

        <div class="ms-companion-bar no-print">
          <span class="ms-companion-badge">FOCUSED TRACK (v1.0)</span>
          <span>
            Lightweight <strong>Prompt Caching &amp; PTU Cutover Guide + ADR Pilot</strong>. Need all <strong>5 full-stack playbooks</strong>
            (APIM Gateway, Multi-Region BCP, Agentic RAG, Fabric/Purview/Cosmos Data Strategy) &amp; the <strong>6-tool Decision Studio</strong>?
          </span>
          <a
            class="ms-companion-link"
            href="https://jluocsa.github.io/enterprise-azure-ai-hub/"
            target="_blank"
            rel="noopener"
          >
            Open Flagship Hub (v2.0) &nearr;
          </a>
        </div>

        <div class="eo-live-strip">
          <span class="eo-live-badge">
            <span class="ms-live-dot" aria-hidden="true"></span>
            <span>Active v1.0 &middot; Last Verified: <strong>2026-11-18 21:21 PST</strong></span>
          </span>
          <span class="eo-live-sep" aria-hidden="true">&middot;</span>
          <span class="eo-live-meta">100% Sanitized &middot; Grounded in Published Microsoft Learn &middot; Open for Co-Author Contributions</span>
        </div>

        <nav class="eo-kit-strip no-print" aria-label="3-Week CSA Delivery Kit and Stage 4B Upstream Ledger">
          <span class="eo-kit-strip-label">3-WEEK CSA KIT:</span>
          <a :href="withBase('/operating-model/delivery-scoping')" class="eo-kit-pill">1. Qualify (Scorecard)</a>
          <span class="eo-kit-arrow" aria-hidden="true">&rarr;</span>
          <a :href="withBase('/playbooks/prompt-caching/qualify/04-ptu-sizing-math')" class="eo-kit-pill">2. Size (PTU Calc)</a>
          <span class="eo-kit-arrow" aria-hidden="true">&rarr;</span>
          <a :href="withBase('/papers/engineering-kits')" class="eo-kit-pill">3. Build (CI &amp; KQL Kits)</a>
          <span class="eo-kit-arrow" aria-hidden="true">&rarr;</span>
          <a :href="withBase('/papers/architecture-decision-records')" class="eo-kit-pill">4. Sign Off (ADR &amp; C1–C15)</a>
          <a :href="withBase('/operating-model/industrialization-pipeline#stage-4b-upstream-graduation-ledger')" class="eo-kit-pill eo-kit-pill-upstream">
            Stage 4B: Learn/AAC Feeder Ledger &rarr;
          </a>
        </nav>

        <div class="eo-kpi-strip">
          <div v-for="item in headlineStats" :key="item.label" class="eo-kpi-card">
            <div class="eo-kpi-val">{{ item.value }}</div>
            <div class="eo-kpi-lbl">{{ item.label }}</div>
            <p class="eo-kpi-txt">{{ item.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CSA Forum Studio Introduction Film -->
    <IntroVideoShowcase ref="introVideoRef" />

    <!-- Story Step 1: Lead Directly with The Five-Stage Industrialization Factory -->
    <section id="step-1-factory" class="eo-section">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">01 &middot; HOW THE HUB WORKS</span>
          <h2 class="eo-h2">The Five-Stage Industrialization Factory</h2>
          <p class="eo-sub">
            Every engagement pattern passes through five governed stages so field teams share high-value assets quickly
            without risking customer confidentiality, unverified product claims, or premature patent disclosure.
          </p>
        </div>

        <IndustrializationFactoryDiagram />

        <div class="eo-stage-strip">
          <div v-for="s in factoryStages" :key="s.num" class="eo-stage-item">
            <span class="eo-stage-num">Stage {{ s.num }}</span>
            <h3 class="eo-stage-title">{{ s.title }}</h3>
            <p class="eo-stage-desc">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Story Step 2: How This Complements Microsoft Learn & Azure Architecture Center -->
    <section id="step-2-ecosystem" class="eo-section eo-section-alt">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">02 &middot; ECOSYSTEM FIT &middot; COMPLEMENT, NOT DUPLICATE</span>
          <h2 class="eo-h2">How This Hub Differs From &amp; Complements Microsoft Learn and Azure Architecture Center</h2>
          <p class="eo-sub">
            Microsoft Learn is the authoritative <strong>single-service specification</strong> and Azure Architecture
            Center provides broad, <strong>evergreen reference architectures</strong>. This hub adds the
            <strong>enterprise architecture industrialization &amp; last-mile solutioning layer</strong>—packaging
            Customer-Zero cross-service seams into interactive sizing tools, regulated profiles, executable CI/KQL
            release gates, and 3-week delivery scopes while graduating matured patterns upstream via Stage 4B.
          </p>
        </div>

        <ExecutiveStoryDiagrams variant="ecosystem" />

        <div class="eo-eco-grid">
          <div v-for="layer in ecosystemLayers" :key="layer.title" :class="['eo-eco-card', `tone-${layer.tone}`]">
            <span class="eo-box-tag">{{ layer.tag }}</span>
            <h3 class="eo-box-title">{{ layer.title }}</h3>
            <p class="eo-eco-role"><strong>Owns:</strong> {{ layer.role }}</p>
            <p class="eo-eco-gap"><strong>Boundary:</strong> {{ layer.leavesOut }}</p>
            <a
              v-if="layer.external"
              :href="layer.linkHref"
              target="_blank"
              rel="noopener"
              class="eo-box-cta"
            >
              {{ layer.linkLabel }} &nearr;
            </a>
            <a v-else :href="withBase(layer.linkHref)" class="eo-box-cta">
              {{ layer.linkLabel }} &rarr;
            </a>
          </div>
        </div>

        <div id="stage-4b-upstream" class="eo-upstream-box">
          <div class="eo-upstream-head">
            <div>
              <span class="eo-box-tag">STAGE 4B &middot; UPSTREAM FEEDER ACCOUNTABILITY</span>
              <h3 class="eo-upstream-title">Live Microsoft Learn &amp; Azure Architecture Center Graduation Ledger</h3>
              <p class="eo-upstream-sub">
                Concrete Playbook 01 patterns earmarked for upstream Learn &amp; AAC PRs. Items stay openly tracked here until a public MicrosoftDocs PR merges and the hub de-duplicates back to an <code>[M]</code> link.
              </p>
            </div>
            <a
              :href="withBase('/operating-model/industrialization-pipeline#stage-4b-upstream-graduation-ledger')"
              class="eo-box-cta eo-upstream-link"
            >
              View Full Stage 4B Ledger &amp; Criteria &rarr;
            </a>
          </div>
          <div class="eo-upstream-table-wrap">
            <table class="eo-upstream-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Incubated Pattern</th>
                  <th>Target Official Destination</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in upstreamCandidates" :key="row.id">
                  <td><code>{{ row.id }}</code></td>
                  <td>{{ row.pattern }}</td>
                  <td>
                    <a :href="row.targetUrl" target="_blank" rel="noopener">{{ row.target }} &nearr;</a>
                  </td>
                  <td>
                    <span :class="['eo-status-pill', `status-${row.tone}`]">{{ row.status }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Story Step 3: Why This Solves the 1:1 Bottleneck -->
    <section id="step-3-why" class="eo-section">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">03 &middot; THE PROBLEM SOLVED</span>
          <h2 class="eo-h2">Why Bespoke 1:1 AI Architecture Does Not Scale</h2>
          <p class="eo-sub">
            When every account solves next-generation model upgrades, capacity sizing, and failover from scratch,
            hard-won engineering lessons stay trapped inside single-customer slide decks.
          </p>
        </div>

        <ExecutiveStoryDiagrams variant="silos-vs-scale" />
      </div>
    </section>

    <!-- Story Step 4: Proof in Action (Playbook 01 Overview) -->
    <section id="step-4-proof" class="eo-section eo-section-alt">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">04 &middot; LIVE TODAY &middot; PLAYBOOK 01</span>
          <h2 class="eo-h2">What a Finished Playbook Adds Beyond Learn Docs: Stopping the Model-Upgrade Spike</h2>
          <p class="eo-sub">
            Microsoft Learn documents the raw prompt-caching API knobs. Playbook 01 operationalizes them end to end for
            stateless enterprise agents moving to GPT-5.6 and GPT-6—combining <strong>Pos 1–6 middleware ordering</strong>,
            <strong>APIM SKU-aware spillover</strong>, <strong>regulated ethical-wall isolation</strong>,
            <strong>two-regime PTU/TCO sizing</strong>, and <strong>runnable CI + KQL release gates</strong>.
          </p>
        </div>

        <ExecutiveStoryDiagrams variant="playbook-flow" />

        <div class="eo-box-grid">
          <a
            v-for="item in playbookOneBox"
            :key="item.title"
            :href="withBase(item.href)"
            class="eo-box-card"
          >
            <span class="eo-box-tag">{{ item.tag }}</span>
            <h3 class="eo-box-title">{{ item.title }}</h3>
            <p class="eo-box-body">{{ item.body }}</p>
            <span class="eo-box-cta">{{ item.cta }} &rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Story Step 5: How the Playbook Series Connects -->
    <section id="step-5-series" class="eo-section">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">05 &middot; SERIES ROADMAP</span>
          <h2 class="eo-h2">One Connected Three-Playbook Series</h2>
          <p class="eo-sub">
            Rather than publishing disconnected articles, the hub is organized around the three production layers
            every enterprise Azure AI platform must get right—with open co-author charters for each track.
          </p>
        </div>

        <ExecutiveStoryDiagrams variant="series-roadmap" />
      </div>
    </section>

    <!-- Story Step 6: How Teams Deliver It in 3 Weeks -->
    <section id="step-6-delivery" class="eo-section eo-section-alt">
      <div class="ms-container">
        <div class="eo-step-header">
          <span class="eo-step-badge">06 &middot; REPEATABLE FIELD EXECUTION</span>
          <h2 class="eo-h2">How Any Team Runs a Playbook with a Customer in 3 Weeks</h2>
          <p class="eo-sub">
            Every playbook includes a concrete engagement blueprint—turning architectural guidance into a predictable
            3-week delivery with clear workstreams and measurable exit criteria.
          </p>
        </div>

        <ExecutiveStoryDiagrams variant="three-week-delivery" />

        <div class="eo-kit-grid">
          <div v-for="item in deliveryKitSteps" :key="item.step" class="eo-kit-card">
            <div class="eo-kit-card-top">
              <span class="eo-box-tag">{{ item.step }}</span>
              <span class="eo-kit-badge">{{ item.badge }}</span>
            </div>
            <h3 class="eo-box-title">{{ item.title }}</h3>
            <p class="eo-box-body">{{ item.body }}</p>
            <div class="eo-kit-links">
              <a :href="withBase(item.href)" class="eo-box-cta">{{ item.cta }} &rarr;</a>
              <a
                v-if="item.secondaryHref"
                :href="withBase(item.secondaryHref)"
                class="eo-kit-sublink"
              >
                {{ item.secondaryLabel }} &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
