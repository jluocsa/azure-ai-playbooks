<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  variant: 'ecosystem' | 'silos-vs-scale' | 'playbook-flow' | 'series-roadmap' | 'three-week-delivery'
}>()

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const id = (suffix: string) => `esd-${uid}-${suffix}`
</script>

<template>
  <!-- ====================================================================== -->
  <!-- VARIANT 1: ECOSYSTEM FIT (Learn vs AAC vs Field Playbooks + Stage 4B)  -->
  <!-- ====================================================================== -->
  <div v-if="variant === 'ecosystem'" class="studio-diagram">
    <svg viewBox="0 0 1360 462" role="img" :aria-labelledby="`${id('t1')} ${id('d1')}`">
      <title :id="id('t1')">Three Complementary Layers: Microsoft Learn, Azure Architecture Center, and Field Industrialization Playbooks</title>
      <desc :id="id('d1')">
        Shows Microsoft Learn as the single-service API and pricing system of record, Azure Architecture Center as the evergreen reference architecture catalog, and this Hub as the Customer-Zero cross-service delivery layer shipping calculators, regulated profiles, CI linters, KQL gates, and 3-week scopes while feeding matured patterns upstream via Stage 4B.
      </desc>
      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>
        <radialGradient :id="id('gb')" cx="88%" cy="14%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>
        <radialGradient :id="id('gt')" cx="12%" cy="86%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>
        <linearGradient :id="id('rib')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient :id="id('c-def')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-default-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-default-2)" />
        </linearGradient>
        <linearGradient :id="id('c-blue')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-blue-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-blue-2)" />
        </linearGradient>
        <linearGradient :id="id('c-em')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>
        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)" stroke-width="1" />
        </pattern>
        <clipPath :id="id('clip')"><rect x="0" y="0" width="1360" height="462" rx="16" /></clipPath>
        <marker :id="id('a-teal')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-teal)" />
        </marker>
        <marker :id="id('a-blue')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-blue)" />
        </marker>
      </defs>

      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="462" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="462" :fill="`url(#${id('gb')})`" />
        <rect x="0" y="0" width="1360" height="462" :fill="`url(#${id('gt')})`" />
        <rect x="0" y="0" width="1360" height="462" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('rib')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="460.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <g class="sd-sans">
        <rect x="34" y="22" width="406" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">ECOSYSTEM FIT · COMPLEMENT, NOT DUPLICATE</text>
        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">Learn, Architecture Center &amp; </tspan>
          <tspan fill="var(--sd-title-accent)">Field Playbooks</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">Three distinct layers working together with zero documentation forking and Stage 4B upstream graduation</text>

        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">COMPLEMENTARY BOUNDARIES</text>
        <circle cx="878" cy="57" r="4.5" fill="var(--sd-cyan)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Microsoft Learn [M] Truth</text>
        <circle cx="1084" cy="57" r="4.5" fill="var(--sd-blue)" />
        <text x="1096" y="61" font-size="11.2" fill="var(--sd-text-2)">AAC Upstream Target (4B)</text>
        <circle cx="878" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">Field Playbooks &amp; MIT Kits</text>
        <line x1="1080" y1="79" x2="1096" y2="79" stroke="var(--sd-blue)" stroke-width="2" stroke-dasharray="4 2" />
        <text x="1104" y="83" font-size="11.2" fill="var(--sd-text-2)">Stage 4B Graduation PR</text>

        <!-- Main Panel -->
        <rect x="34" y="114" width="1292" height="330" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- Card 1 -->
        <g class="sd-shadow">
          <rect x="52" y="136" width="380" height="206" rx="12" :fill="`url(#${id('c-def')})`" stroke="var(--sd-cyan)" stroke-width="1.6" />
          <rect x="52" y="136" width="380" height="4.5" rx="2" fill="var(--sd-cyan)" />
          <rect x="68" y="152" width="76" height="19" rx="9.5" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.6" stroke-width="1" />
          <text x="106" y="165" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-cyan-text)">LAYER 01</text>
          <text x="156" y="166" font-size="15.5" font-weight="700" fill="var(--sd-text-1)">Microsoft Learn</text>

          <text x="68" y="198" font-size="12" fill="var(--sd-text-2)">• Authoritative single-service API &amp; SDK specs</text>
          <text x="68" y="220" font-size="12" fill="var(--sd-text-2)">• Parameter limits, quotas &amp; pricing tables</text>
          <text x="68" y="242" font-size="12" fill="var(--sd-text-2)">• e.g., Azure OpenAI Prompt Caching how-to</text>
          <text x="68" y="268" font-size="11.4" fill="var(--sd-text-3)">Never forked; always cited directly as [M] truth</text>

          <rect x="68" y="302" width="136" height="24" rx="6" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="136" y="318" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--sd-cyan-text)">System of Record</text>
        </g>

        <path d="M 432 239 H 472" stroke="var(--sd-teal)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('a-teal')})`" />

        <!-- Card 2 -->
        <g class="sd-shadow">
          <rect x="476" y="136" width="380" height="206" rx="12" :fill="`url(#${id('c-blue')})`" stroke="var(--sd-blue)" stroke-width="1.6" />
          <rect x="476" y="136" width="380" height="4.5" rx="2" fill="var(--sd-blue)" />
          <rect x="492" y="152" width="76" height="19" rx="9.5" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.6" stroke-width="1" />
          <text x="530" y="165" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-blue-text)">LAYER 02</text>
          <text x="580" y="166" font-size="15.5" font-weight="700" fill="var(--sd-text-1)">Azure Architecture Center</text>

          <text x="492" y="198" font-size="12" fill="var(--sd-text-2)">• Evergreen reference architectures</text>
          <text x="492" y="220" font-size="12" fill="var(--sd-text-2)">• Well-Architected &amp; CAF design principles</text>
          <text x="492" y="242" font-size="12" fill="var(--sd-text-2)">• Service-choice decision trees &amp; guides</text>
          <text x="492" y="268" font-size="11.4" fill="var(--sd-text-3)">Broad &amp; conceptual; deliberate editorial cycle</text>

          <rect x="492" y="302" width="194" height="24" rx="6" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="589" y="318" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--sd-blue-text)">Upstream Target · Stage 4B</text>
        </g>

        <path d="M 856 239 H 896" stroke="var(--sd-teal)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('a-teal')})`" />

        <!-- Card 3 -->
        <g class="sd-shadow">
          <rect x="900" y="136" width="408" height="206" rx="12" :fill="`url(#${id('c-em')})`" stroke="var(--sd-emerald)" stroke-width="1.75" />
          <rect x="900" y="136" width="408" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <rect x="916" y="152" width="76" height="19" rx="9.5" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.65" stroke-width="1" />
          <text x="954" y="165" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-emerald-text)">LAYER 03</text>
          <text x="1004" y="166" font-size="15.5" font-weight="700" fill="var(--sd-text-1)">This Hub (Field Playbooks)</text>

          <text x="916" y="198" font-size="12" fill="var(--sd-text-2)">• Cross-service cutover middleware (Pos 1–6)</text>
          <text x="916" y="220" font-size="12" fill="var(--sd-text-2)">• Live two-regime PTU/TCO &amp; filing-cliff math</text>
          <text x="916" y="242" font-size="12" fill="var(--sd-text-2)">• Regulated ethical-wall postures (Posture A/B)</text>
          <text x="916" y="264" font-size="12" fill="var(--sd-text-2)">• Drop-in MIT CI linter, KQL gates &amp; 3-wk scope</text>

          <rect x="916" y="302" width="222" height="24" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1027" y="318" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--sd-emerald-text)">Last-Mile Execution &amp; Incubator</text>
        </g>

        <!-- Stage 4B Upstream Feedback Bus -->
        <path
          d="M 1104 342 V 380 Q 1104 388 1096 388 H 674 Q 666 388 666 380 V 346"
          stroke="var(--sd-blue)"
          stroke-width="2"
          stroke-dasharray="6 4"
          fill="none"
          :marker-end="`url(#${id('a-blue')})`"
        />
        <rect x="444" y="374" width="690" height="28" rx="14" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.7" stroke-width="1.1" />
        <text x="789" y="392" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--sd-blue-text)">
          Stage 4B Feedback Loop: Matured patterns graduate upstream to AAC &amp; Learn PRs (hub links back, never forks)
        </text>

        <text x="52" y="428" font-size="11.2" fill="var(--sd-text-3)">
          Use Microsoft Learn for API syntax, AAC for evergreen architecture foundations, and this hub for repeatable Customer-Zero delivery &amp; CI gates.
        </text>
      </g>
    </svg>
  </div>

  <!-- ====================================================================== -->
  <!-- VARIANT 2: 1:1 SILOS VS 1:N INDUSTRIALIZATION                          -->
  <!-- ====================================================================== -->
  <div v-else-if="variant === 'silos-vs-scale'" class="studio-diagram">
    <svg viewBox="0 0 1360 476" role="img" :aria-labelledby="`${id('t2')} ${id('d2')}`">
      <title :id="id('t2')">Comparison of Ad-Hoc 1:1 Delivery versus 1:N Solution Industrialization</title>
      <desc :id="id('d2')">
        Top lane shows ad-hoc 1:1 delivery trapping work in customer silos and forcing repeated effort. Bottom lane shows 1:N industrialization proving once on Customer-Zero, sanitizing and reviewing, packaging turnkey kits, and scaling repeatable impact across accounts.
      </desc>
      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>
        <radialGradient :id="id('gb')" cx="88%" cy="14%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>
        <radialGradient :id="id('gt')" cx="12%" cy="86%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>
        <linearGradient :id="id('rib')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient :id="id('c-amb')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-amber-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-amber-2)" />
        </linearGradient>
        <linearGradient :id="id('c-rose')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-rose-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-rose-2)" />
        </linearGradient>
        <linearGradient :id="id('c-teal')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-teal-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-teal-2)" />
        </linearGradient>
        <linearGradient :id="id('c-def')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-default-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-default-2)" />
        </linearGradient>
        <linearGradient :id="id('c-em')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>
        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)" stroke-width="1" />
        </pattern>
        <clipPath :id="id('clip')"><rect x="0" y="0" width="1360" height="476" rx="16" /></clipPath>
        <marker :id="id('a-amb')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-amber)" />
        </marker>
        <marker :id="id('a-rose')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-rose)" />
        </marker>
        <marker :id="id('a-teal')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-teal)" />
        </marker>
        <marker :id="id('a-em')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-emerald)" />
        </marker>
      </defs>

      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="476" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="476" :fill="`url(#${id('gb')})`" />
        <rect x="0" y="0" width="1360" height="476" :fill="`url(#${id('gt')})`" />
        <rect x="0" y="0" width="1360" height="476" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('rib')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="474.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <g class="sd-sans">
        <rect x="34" y="22" width="380" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">DELIVERY MODEL · WHY 1:1 SILOS DO NOT SCALE</text>
        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">Ad-Hoc 1:1 Fire-Drills vs. </tspan>
          <tspan fill="var(--sd-title-accent)">1:N Industrialization</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">Converting trapped single-account solutions into sanitized, repeatable multi-account field leverage</text>

        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">COMPARISON LEGEND</text>
        <circle cx="878" cy="57" r="4.5" fill="var(--sd-amber)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Repeated 1:1 Rework</text>
        <circle cx="1084" cy="57" r="4.5" fill="var(--sd-rose)" />
        <text x="1096" y="61" font-size="11.2" fill="var(--sd-text-2)">Delivery Bottleneck</text>
        <circle cx="878" cy="79" r="4.5" fill="var(--sd-teal)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">Governed 1:N Pipeline</text>
        <circle cx="1084" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="1096" y="83" font-size="11.2" fill="var(--sd-text-2)">Repeatable Portfolio Impact</text>

        <!-- Panel -->
        <rect x="34" y="114" width="1292" height="342" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- Top Lane Header -->
        <rect x="58" y="128" width="286" height="20" rx="10" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.6" stroke-width="0.9" />
        <text x="201" y="141.5" text-anchor="middle" font-size="9.8" font-weight="700" letter-spacing="0.65" fill="var(--sd-amber-text)">WITHOUT INDUSTRIALIZATION · 1:1 SILOS</text>

        <!-- Top Lane Cards -->
        <g class="sd-shadow">
          <rect x="58" y="156" width="282" height="110" rx="10" :fill="`url(#${id('c-amb')})`" stroke="var(--sd-amber)" stroke-width="1.45" />
          <rect x="58" y="156" width="282" height="3.8" rx="2" fill="var(--sd-amber)" />
          <text x="74" y="182" font-size="14" font-weight="700" fill="var(--sd-amber-text)">1. Bespoke Fire-Drill</text>
          <text x="74" y="205" font-size="11.6" fill="var(--sd-text-2)">Hard cutover bottleneck solved</text>
          <text x="74" y="224" font-size="11.6" fill="var(--sd-text-2)">once for a flagship account</text>
        </g>

        <path d="M 340 211 H 374" stroke="var(--sd-amber)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-amb')})`" />

        <g class="sd-shadow">
          <rect x="378" y="156" width="282" height="110" rx="10" :fill="`url(#${id('c-amb')})`" stroke="var(--sd-amber)" stroke-width="1.45" />
          <rect x="378" y="156" width="282" height="3.8" rx="2" fill="var(--sd-amber)" />
          <text x="394" y="182" font-size="14" font-weight="700" fill="var(--sd-amber-text)">2. Trapped in Silos</text>
          <text x="394" y="205" font-size="11.6" fill="var(--sd-text-2)">IP locked inside customer-specific</text>
          <text x="394" y="224" font-size="11.6" fill="var(--sd-text-2)">slide decks &amp; private repos</text>
        </g>

        <path d="M 660 211 H 694" stroke="var(--sd-amber)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-amb')})`" />

        <g class="sd-shadow">
          <rect x="698" y="156" width="282" height="110" rx="10" :fill="`url(#${id('c-amb')})`" stroke="var(--sd-amber)" stroke-width="1.45" />
          <rect x="698" y="156" width="282" height="3.8" rx="2" fill="var(--sd-amber)" />
          <text x="714" y="182" font-size="14" font-weight="700" fill="var(--sd-amber-text)">3. Re-Solved Again</text>
          <text x="714" y="205" font-size="11.6" fill="var(--sd-text-2)">Next account hits the exact</text>
          <text x="714" y="224" font-size="11.6" fill="var(--sd-text-2)">same bottleneck weeks later</text>
        </g>

        <path d="M 980 211 H 1014" stroke="var(--sd-rose)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-rose')})`" />

        <g class="sd-shadow">
          <rect x="1018" y="156" width="282" height="110" rx="10" :fill="`url(#${id('c-rose')})`" stroke="var(--sd-rose)" stroke-width="1.55" />
          <rect x="1018" y="156" width="282" height="4" rx="2" fill="var(--sd-rose)" />
          <text x="1034" y="182" font-size="14" font-weight="700" fill="var(--sd-rose-text)">Result: Bottlenecked</text>
          <text x="1034" y="205" font-size="11.6" fill="var(--sd-text-2)">High delivery cost &amp; delayed rollout</text>
          <rect x="1034" y="228" width="122" height="22" rx="6" fill="var(--sd-rose-soft)" stroke="var(--sd-rose)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1095" y="243" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-rose-text)">Does Not Scale</text>
        </g>

        <!-- Lane Divider -->
        <line x1="58" y1="284" x2="1300" y2="284" stroke="var(--sd-panel-border)" stroke-dasharray="6 5" stroke-width="1.3" />

        <!-- Bottom Lane Header -->
        <rect x="58" y="298" width="336" height="20" rx="10" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.65" stroke-width="0.9" />
        <text x="226" y="311.5" text-anchor="middle" font-size="9.8" font-weight="700" letter-spacing="0.65" fill="var(--sd-emerald-text)">WITH THIS HUB · 1:N SOLUTION INDUSTRIALIZATION</text>

        <!-- Bottom Lane Cards -->
        <g class="sd-shadow">
          <rect x="58" y="326" width="282" height="112" rx="10" :fill="`url(#${id('c-teal')})`" stroke="var(--sd-teal)" stroke-width="1.55" />
          <rect x="58" y="326" width="282" height="4" rx="2" fill="var(--sd-teal)" />
          <text x="74" y="352" font-size="14" font-weight="700" fill="var(--sd-teal-text)">1. Proven Once</text>
          <text x="74" y="375" font-size="11.6" fill="var(--sd-text-2)">Validated &amp; measured in live</text>
          <text x="74" y="394" font-size="11.6" fill="var(--sd-text-2)">Customer-Zero production</text>
        </g>

        <path d="M 340 382 H 374" stroke="var(--sd-teal)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-teal')})`" />

        <g class="sd-shadow">
          <rect x="378" y="326" width="282" height="112" rx="10" :fill="`url(#${id('c-def')})`" stroke="var(--sd-cyan)" stroke-width="1.55" />
          <rect x="378" y="326" width="282" height="4" rx="2" fill="var(--sd-cyan)" />
          <text x="394" y="352" font-size="14" font-weight="700" fill="var(--sd-text-1)">2. Cleaned &amp; Vetted</text>
          <text x="394" y="375" font-size="11.6" fill="var(--sd-text-2)">Automated CI sanitization + peer</text>
          <text x="394" y="394" font-size="11.6" fill="var(--sd-text-2)">ARB check against MS Learn</text>
        </g>

        <path d="M 660 382 H 694" stroke="var(--sd-teal)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-teal')})`" />

        <g class="sd-shadow">
          <rect x="698" y="326" width="282" height="112" rx="10" :fill="`url(#${id('c-def')})`" stroke="var(--sd-cyan)" stroke-width="1.55" />
          <rect x="698" y="326" width="282" height="4" rx="2" fill="var(--sd-cyan)" />
          <text x="714" y="352" font-size="14" font-weight="700" fill="var(--sd-text-1)">3. Turnkey Package</text>
          <text x="714" y="375" font-size="11.6" fill="var(--sd-text-2)">Playbook + Printable White Paper</text>
          <text x="714" y="394" font-size="11.6" fill="var(--sd-text-2)">+ 3-Week Scope + MIT Code Kits</text>
        </g>

        <path d="M 980 382 H 1014" stroke="var(--sd-emerald)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('a-em')})`" />

        <g class="sd-shadow">
          <rect x="1018" y="326" width="282" height="112" rx="10" :fill="`url(#${id('c-em')})`" stroke="var(--sd-emerald)" stroke-width="1.75" />
          <rect x="1018" y="326" width="282" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <text x="1034" y="352" font-size="14" font-weight="700" fill="var(--sd-emerald-text)">Result: 1:N Leverage</text>
          <text x="1034" y="375" font-size="11.6" fill="var(--sd-text-2)">Any field team delivers predictably</text>
          <rect x="1034" y="398" width="138" height="22" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1103" y="413" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-emerald-text)">Repeatable Impact</text>
        </g>
      </g>
    </svg>
  </div>

  <!-- ====================================================================== -->
  <!-- VARIANT 3: PLAYBOOK 01 ARCHITECTURE SUMMARY FLOW                       -->
  <!-- ====================================================================== -->
  <div v-else-if="variant === 'playbook-flow'" class="studio-diagram">
    <svg viewBox="0 0 1360 416" role="img" :aria-labelledby="`${id('t3')} ${id('d3')}`">
      <title :id="id('t3')">Playbook 01 Architecture Summary Flow</title>
      <desc :id="id('d3')">
        Shows 1 Upgrade Trigger to GPT-5.6 and GPT-6, 2 Hidden Trap where volatile prefix tokens cause a 2.56x capacity spike, 3 Architecture Fix placing stable instructions first with overflow routing, 4 CI and Live Gates blocking regressions, and 5 Modeled Result avoiding the 2.56x spike and, in a seasonal example, costing 71 percent less than peak-sized PTUs.
      </desc>
      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>
        <radialGradient :id="id('gb')" cx="88%" cy="14%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>
        <radialGradient :id="id('gt')" cx="12%" cy="86%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>
        <linearGradient :id="id('rib')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient :id="id('c-def')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-default-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-default-2)" />
        </linearGradient>
        <linearGradient :id="id('c-amb')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-amber-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-amber-2)" />
        </linearGradient>
        <linearGradient :id="id('c-blue')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-blue-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-blue-2)" />
        </linearGradient>
        <linearGradient :id="id('c-vio')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-violet-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-violet-2)" />
        </linearGradient>
        <linearGradient :id="id('c-em')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>
        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)" stroke-width="1" />
        </pattern>
        <clipPath :id="id('clip')"><rect x="0" y="0" width="1360" height="416" rx="16" /></clipPath>
        <marker :id="id('a-cyan')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-cyan)" />
        </marker>
        <marker :id="id('a-amb')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-amber)" />
        </marker>
        <marker :id="id('a-blue')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-blue)" />
        </marker>
        <marker :id="id('a-em')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-emerald)" />
        </marker>
      </defs>

      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('gb')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('gt')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('rib')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="414.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <g class="sd-sans">
        <rect x="34" y="22" width="388" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">PLAYBOOK 01 · PROMPT CACHING &amp; PTU READINESS</text>
        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">Stopping the </tspan>
          <tspan fill="var(--sd-title-accent)">Model-Upgrade Capacity Spike</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">End-to-end cutover path from GPT-4 / o3-mini retirement to 80%+ KV cache reuse, with modeled seasonal savings</text>

        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">CUTOVER FLOW LEGEND</text>
        <circle cx="878" cy="57" r="4.5" fill="var(--sd-amber)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Hidden 2.56× PTU Trap</text>
        <circle cx="1084" cy="57" r="4.5" fill="var(--sd-blue)" />
        <text x="1096" y="61" font-size="11.2" fill="var(--sd-text-2)">Pos 1–6 + APIM Fix</text>
        <circle cx="878" cy="79" r="4.5" fill="var(--sd-violet)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">CI AST &amp; KQL Gates</text>
        <circle cx="1084" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="1096" y="83" font-size="11.2" fill="var(--sd-text-2)">Verified Production Outcome</text>

        <!-- Main Panel -->
        <rect x="34" y="114" width="1292" height="236" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- Box 1 -->
        <g class="sd-shadow">
          <rect x="52" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-def')})`" stroke="var(--sd-cyan)" stroke-width="1.55" />
          <rect x="52" y="134" width="224" height="4" rx="2" fill="var(--sd-cyan)" />
          <rect x="68" y="150" width="64" height="19" rx="9.5" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="1" />
          <text x="100" y="163" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-cyan-text)">STEP 01</text>
          <text x="68" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">Upgrade Trigger</text>
          <text x="68" y="216" font-size="11.6" fill="var(--sd-text-2)">• Apps migrate from</text>
          <text x="78" y="236" font-size="11.6" fill="var(--sd-text-2)">GPT-4 / o3-mini to</text>
          <text x="78" y="256" font-size="11.6" fill="var(--sd-text-2)">GPT-5.6, 6 &amp; 6.1</text>
          <rect x="68" y="292" width="126" height="22" rx="6" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="131" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-cyan-text)">Model Retirement</text>
        </g>

        <path d="M 276 232 H 306" stroke="var(--sd-cyan)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-cyan')})`" />

        <!-- Box 2 -->
        <g class="sd-shadow">
          <rect x="310" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-amb')})`" stroke="var(--sd-amber)" stroke-width="1.65" />
          <rect x="310" y="134" width="224" height="4" rx="2" fill="var(--sd-amber)" />
          <rect x="326" y="150" width="64" height="19" rx="9.5" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.6" stroke-width="1" />
          <text x="358" y="163" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-amber-text)">STEP 02</text>
          <text x="326" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">Hidden Trap</text>
          <text x="326" y="216" font-size="11.6" fill="var(--sd-text-2)">• Timestamps or user IDs</text>
          <text x="336" y="236" font-size="11.6" fill="var(--sd-text-2)">at Position 1 zero out</text>
          <text x="336" y="256" font-size="11.6" fill="var(--sd-text-2)">Azure KV cache reuse</text>
          <rect x="326" y="292" width="144" height="22" rx="6" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="398" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-amber-text)">2.56× Capacity Spike</text>
        </g>

        <path d="M 534 232 H 564" stroke="var(--sd-amber)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-amb')})`" />

        <!-- Box 3 -->
        <g class="sd-shadow">
          <rect x="568" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-blue')})`" stroke="var(--sd-blue)" stroke-width="1.6" />
          <rect x="568" y="134" width="224" height="4" rx="2" fill="var(--sd-blue)" />
          <rect x="584" y="150" width="64" height="19" rx="9.5" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.6" stroke-width="1" />
          <text x="616" y="163" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-blue-text)">STEP 03</text>
          <text x="584" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">Architecture Fix</text>
          <text x="584" y="216" font-size="11.6" fill="var(--sd-text-2)">• Stable rules &amp; tools first</text>
          <text x="584" y="236" font-size="11.6" fill="var(--sd-text-2)">• Shard keys (&gt;15 RPM)</text>
          <text x="584" y="256" font-size="11.6" fill="var(--sd-text-2)">• APIM 429 PAYG spillover</text>
          <rect x="584" y="292" width="132" height="22" rx="6" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="650" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-blue-text)">80%+ Cache Reuse</text>
        </g>

        <path d="M 792 232 H 822" stroke="var(--sd-blue)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-blue')})`" />

        <!-- Box 4 -->
        <g class="sd-shadow">
          <rect x="826" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-vio')})`" stroke="var(--sd-violet)" stroke-width="1.6" />
          <rect x="826" y="134" width="224" height="4" rx="2" fill="var(--sd-violet)" />
          <rect x="842" y="150" width="64" height="19" rx="9.5" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.6" stroke-width="1" />
          <text x="874" y="163" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-violet-text)">STEP 04</text>
          <text x="842" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">CI &amp; Live Gates</text>
          <text x="842" y="216" font-size="11.6" fill="var(--sd-text-2)">• pcr_lint.py AST scanner</text>
          <text x="842" y="236" font-size="11.6" fill="var(--sd-text-2)">• 2-pass DeepEval checks</text>
          <text x="842" y="256" font-size="11.6" fill="var(--sd-text-2)">• App Insights KQL alerts</text>
          <rect x="842" y="292" width="132" height="22" rx="6" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="908" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-violet-text)">C1–C15 Gate Check</text>
        </g>

        <path d="M 1050 232 H 1080" stroke="var(--sd-emerald)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('a-em')})`" />

        <!-- Box 5 -->
        <g class="sd-shadow">
          <rect x="1084" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-em')})`" stroke="var(--sd-emerald)" stroke-width="1.75" />
          <rect x="1084" y="134" width="224" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <rect x="1100" y="150" width="64" height="19" rx="9.5" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="1" />
          <text x="1132" y="163" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-emerald-text)">STEP 05</text>
          <text x="1100" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">Modeled Result</text>
          <text x="1100" y="216" font-size="11.6" fill="var(--sd-text-2)">• 2.56× PTU spike avoided</text>
          <text x="1100" y="236" font-size="11.6" fill="var(--sd-text-2)">• 71% lower annual cost</text>
          <text x="1110" y="256" font-size="11.6" fill="var(--sd-text-2)">than peak-sized PTUs</text>
          <rect x="1100" y="292" width="114" height="22" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1157" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-emerald-text)">Cutover Ready</text>
        </g>

        <!-- Footer Strip -->
        <rect x="34" y="362" width="1292" height="38" rx="9" fill="var(--sd-legend-bg)" stroke="var(--sd-legend-border)" stroke-width="1.1" />
        <circle cx="54" cy="381" r="4" fill="var(--sd-emerald)" />
        <text x="68" y="385" font-size="11.4" fill="var(--sd-text-2)">
          Playbook 01 packages the complete architecture fix, interactive two-regime capacity calculator, regulated ethical-wall profile, and MIT automation kits.
        </text>
      </g>
    </svg>
  </div>

  <!-- ====================================================================== -->
  <!-- VARIANT 4: CONNECTED THREE-PLAYBOOK SERIES ROADMAP                     -->
  <!-- ====================================================================== -->
  <div v-else-if="variant === 'series-roadmap'" class="studio-diagram">
    <svg viewBox="0 0 1360 450" role="img" :aria-labelledby="`${id('t4')} ${id('d4')}`">
      <title :id="id('t4')">Connected Three-Playbook Enterprise AI Architecture Series</title>
      <desc :id="id('d4')">
        Playbook 01 Model Efficiency and Capacity (Live v1.0), Playbook 02 API Gateway and Overflow Routing (Live v2.0 in the companion hub), and Playbook 03 Multi-Region Continuity and Failover (Live v2.0 in the companion hub) converge into One Production-Ready Enterprise AI Foundation.
      </desc>
      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>
        <radialGradient :id="id('gb')" cx="88%" cy="14%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>
        <radialGradient :id="id('gt')" cx="12%" cy="86%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>
        <linearGradient :id="id('rib')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient :id="id('c-teal')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-teal-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-teal-2)" />
        </linearGradient>
        <linearGradient :id="id('c-blue')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-blue-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-blue-2)" />
        </linearGradient>
        <linearGradient :id="id('c-amb')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-amber-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-amber-2)" />
        </linearGradient>
        <linearGradient :id="id('c-em')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>
        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)" stroke-width="1" />
        </pattern>
        <clipPath :id="id('clip')"><rect x="0" y="0" width="1360" height="450" rx="16" /></clipPath>
        <marker :id="id('a-em')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-emerald)" />
        </marker>
      </defs>

      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="450" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="450" :fill="`url(#${id('gb')})`" />
        <rect x="0" y="0" width="1360" height="450" :fill="`url(#${id('gt')})`" />
        <rect x="0" y="0" width="1360" height="450" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('rib')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="448.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <g class="sd-sans">
        <rect x="34" y="22" width="368" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">SERIES ROADMAP · THREE PRODUCTION LAYERS</text>
        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">One Connected </tspan>
          <tspan fill="var(--sd-title-accent)">Three-Playbook Series</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">Coordinated multi-author tracks converging into one predictable, burst-safe, resilient AI foundation</text>

        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">TRACK STATUS LEGEND</text>
        <circle cx="878" cy="57" r="4.5" fill="var(--sd-teal)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Playbook 01 (Live v1.0)</text>
        <circle cx="1084" cy="57" r="4.5" fill="var(--sd-blue)" />
        <text x="1096" y="61" font-size="11.2" fill="var(--sd-text-2)">Playbook 02 (Live v2.0, Hub)</text>
        <circle cx="878" cy="79" r="4.5" fill="var(--sd-amber)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">Playbook 03 (Live v2.0, Hub)</text>
        <circle cx="1084" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="1096" y="83" font-size="11.2" fill="var(--sd-text-2)">Unified Production Stack</text>

        <!-- Main Panel -->
        <rect x="34" y="114" width="1292" height="272" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- Track 1 -->
        <g class="sd-shadow">
          <rect x="52" y="132" width="764" height="72" rx="11" :fill="`url(#${id('c-teal')})`" stroke="var(--sd-teal)" stroke-width="1.65" />
          <rect x="52" y="132" width="5" height="72" rx="2" fill="var(--sd-teal)" />
          <text x="72" y="160" font-size="14.5" font-weight="700" fill="var(--sd-text-1)">Playbook 01 · Model Speed, Prompt Reuse &amp; Capacity Sizing</text>
          <text x="72" y="184" font-size="11.8" fill="var(--sd-text-2)">Keep latency low and reserved capacity predictable during GPT-5.6 / 6 / 6.1 upgrades</text>
          <rect x="706" y="146" width="94" height="24" rx="12" fill="var(--sd-teal)" />
          <text x="753" y="162" text-anchor="middle" font-size="10.2" font-weight="700" letter-spacing="0.5" fill="#ffffff">LIVE v1.0</text>
        </g>

        <!-- Track 2 -->
        <g class="sd-shadow">
          <rect x="52" y="214" width="764" height="72" rx="11" :fill="`url(#${id('c-blue')})`" stroke="var(--sd-blue)" stroke-width="1.5" />
          <rect x="52" y="214" width="5" height="72" rx="2" fill="var(--sd-blue)" />
          <text x="72" y="242" font-size="14.5" font-weight="700" fill="var(--sd-text-1)">Playbook 02 · API Gateway Traffic Control &amp; Overflow Routing</text>
          <text x="72" y="266" font-size="11.8" fill="var(--sd-text-2)">Route bursts across Azure AI pools &amp; spill over cleanly when reserved quota fills</text>
          <rect x="696" y="228" width="104" height="24" rx="12" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.65" stroke-width="1" />
          <text x="748" y="244" text-anchor="middle" font-size="10.2" font-weight="700" letter-spacing="0.5" fill="var(--sd-blue-text)">LIVE v2.0</text>
        </g>

        <!-- Track 3 -->
        <g class="sd-shadow">
          <rect x="52" y="296" width="764" height="72" rx="11" :fill="`url(#${id('c-amb')})`" stroke="var(--sd-amber)" stroke-width="1.5" />
          <rect x="52" y="296" width="5" height="72" rx="2" fill="var(--sd-amber)" />
          <text x="72" y="324" font-size="14.5" font-weight="700" fill="var(--sd-text-1)">Playbook 03 · Multi-Region Continuity, Residency &amp; Failover Drills</text>
          <text x="72" y="348" font-size="11.8" fill="var(--sd-text-2)">Keep regulated AI apps running across regions within agreed recovery targets</text>
          <rect x="696" y="310" width="104" height="24" rx="12" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.65" stroke-width="1" />
          <text x="748" y="326" text-anchor="middle" font-size="10.2" font-weight="700" letter-spacing="0.5" fill="var(--sd-amber-text)">LIVE v2.0</text>
        </g>

        <!-- Clean 3-to-1 Convergence Bus -->
        <path d="M 816 168 H 852 Q 860 168 860 176 V 250" stroke="var(--sd-teal)" stroke-width="2" fill="none" />
        <path d="M 816 250 H 860" stroke="var(--sd-blue)" stroke-width="2" fill="none" />
        <path d="M 816 332 H 852 Q 860 332 860 324 V 250" stroke="var(--sd-amber)" stroke-width="2" fill="none" />
        <circle cx="860" cy="250" r="4" fill="var(--sd-emerald)" />
        <path d="M 860 250 H 902" stroke="var(--sd-emerald)" stroke-width="2.2" fill="none" :marker-end="`url(#${id('a-em')})`" />

        <!-- Right Outcome Card -->
        <g class="sd-shadow">
          <rect x="906" y="148" width="402" height="204" rx="12" :fill="`url(#${id('c-em')})`" stroke="var(--sd-emerald)" stroke-width="1.8" />
          <rect x="906" y="148" width="402" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <rect x="924" y="164" width="130" height="20" rx="10" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.65" stroke-width="1" />
          <text x="989" y="177.5" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.65" fill="var(--sd-emerald-text)">UNIFIED OUTCOME</text>

          <text x="924" y="208" font-size="17" font-weight="700" fill="var(--sd-text-1)">One Production Foundation</text>
          <text x="924" y="236" font-size="12.2" fill="var(--sd-text-2)">• Predictable PTU capacity &amp; TCO</text>
          <text x="924" y="259" font-size="12.2" fill="var(--sd-text-2)">• Zero-throttle burst spillover handling</text>
          <text x="924" y="282" font-size="12.2" fill="var(--sd-text-2)">• Verified multi-region resilience &amp; DR</text>

          <rect x="924" y="310" width="194" height="24" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1021" y="326" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--sd-emerald-text)">Multi-Author Field Standard</text>
        </g>

        <!-- Footer Strip -->
        <rect x="34" y="398" width="1292" height="38" rx="9" fill="var(--sd-legend-bg)" stroke="var(--sd-legend-border)" stroke-width="1.1" />
        <circle cx="54" cy="417" r="4" fill="var(--sd-emerald)" />
        <text x="68" y="421" font-size="11.4" fill="var(--sd-text-2)">
          Each playbook owns one layer of enterprise AI readiness and pairs with the same repeatable 3-week delivery motion.
        </text>
      </g>
    </svg>
  </div>

  <!-- ====================================================================== -->
  <!-- VARIANT 5: THREE-WEEK CUSTOMER READINESS ENGAGEMENT FLOW               -->
  <!-- ====================================================================== -->
  <div v-else class="studio-diagram">
    <svg viewBox="0 0 1360 416" role="img" :aria-labelledby="`${id('t5')} ${id('d5')}`">
      <title :id="id('t5')">Repeatable Three-Week Customer Readiness Engagement Flow</title>
      <desc :id="id('d5')">
        Shows Step 1 30-Minute Triage, Step 2 Week 1 Baseline Audit, Step 3 Week 2 Prompt and Gateway Refactor, Step 4 Week 3 Load Test and Sign-Off, and Step 5 Ongoing Production Guardrail.
      </desc>
      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>
        <radialGradient :id="id('gb')" cx="88%" cy="14%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>
        <radialGradient :id="id('gt')" cx="12%" cy="86%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>
        <linearGradient :id="id('rib')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>
        <linearGradient :id="id('c-def')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-default-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-default-2)" />
        </linearGradient>
        <linearGradient :id="id('c-blue')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-blue-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-blue-2)" />
        </linearGradient>
        <linearGradient :id="id('c-vio')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-violet-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-violet-2)" />
        </linearGradient>
        <linearGradient :id="id('c-teal')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-teal-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-teal-2)" />
        </linearGradient>
        <linearGradient :id="id('c-em')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>
        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)" stroke-width="1" />
        </pattern>
        <clipPath :id="id('clip')"><rect x="0" y="0" width="1360" height="416" rx="16" /></clipPath>
        <marker :id="id('a-cyan')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-cyan)" />
        </marker>
        <marker :id="id('a-blue')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-blue)" />
        </marker>
        <marker :id="id('a-vio')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-violet)" />
        </marker>
        <marker :id="id('a-em')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-emerald)" />
        </marker>
      </defs>

      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('gb')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('gt')})`" />
        <rect x="0" y="0" width="1360" height="416" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('rib')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="414.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <g class="sd-sans">
        <rect x="34" y="22" width="388" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">REPEATABLE FIELD EXECUTION · 3-WEEK SPRINT</text>
        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">30-Min Triage to </tspan>
          <tspan fill="var(--sd-title-accent)">Production Sign-Off</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">Predictable customer engagement motion with clear weekly workstreams, exit artifacts &amp; standing CI/KQL guards</text>

        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">ENGAGEMENT CADENCE</text>
        <circle cx="878" cy="57" r="4.5" fill="var(--sd-cyan)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Discovery &amp; Baseline (Wk 1)</text>
        <circle cx="1096" cy="57" r="4.5" fill="var(--sd-violet)" />
        <text x="1108" y="61" font-size="11.2" fill="var(--sd-text-2)">Refactor &amp; Staging (Wk 2)</text>
        <circle cx="878" cy="79" r="4.5" fill="var(--sd-teal)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">Load Test &amp; Sign-Off (Wk 3)</text>
        <circle cx="1096" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="1108" y="83" font-size="11.2" fill="var(--sd-text-2)">Standing CI &amp; KQL Guard</text>

        <!-- Main Panel -->
        <rect x="34" y="114" width="1292" height="236" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- Step 1 -->
        <g class="sd-shadow">
          <rect x="52" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-def')})`" stroke="var(--sd-cyan)" stroke-width="1.55" />
          <rect x="52" y="134" width="224" height="4" rx="2" fill="var(--sd-cyan)" />
          <rect x="68" y="150" width="70" height="19" rx="9.5" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="1" />
          <text x="103" y="163" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-cyan-text)">30 MIN</text>
          <text x="68" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">1. Intake Triage</text>
          <text x="68" y="216" font-size="11.6" fill="var(--sd-text-2)">• 6 intake questions score</text>
          <text x="78" y="236" font-size="11.6" fill="var(--sd-text-2)">model timeline, RPM,</text>
          <text x="78" y="256" font-size="11.6" fill="var(--sd-text-2)">traffic &amp; isolation</text>
          <rect x="68" y="292" width="126" height="22" rx="6" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="131" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-cyan-text)">Intake Scorecard</text>
        </g>

        <path d="M 276 232 H 306" stroke="var(--sd-cyan)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-cyan')})`" />

        <!-- Step 2 -->
        <g class="sd-shadow">
          <rect x="310" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-blue')})`" stroke="var(--sd-blue)" stroke-width="1.55" />
          <rect x="310" y="134" width="224" height="4" rx="2" fill="var(--sd-blue)" />
          <rect x="326" y="150" width="70" height="19" rx="9.5" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.55" stroke-width="1" />
          <text x="361" y="163" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-blue-text)">WEEK 01</text>
          <text x="326" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">2. Baseline Audit</text>
          <text x="326" y="216" font-size="11.6" fill="var(--sd-text-2)">• Scan repo with pcr_lint</text>
          <text x="326" y="236" font-size="11.6" fill="var(--sd-text-2)">• Measure cache misses,</text>
          <text x="336" y="256" font-size="11.6" fill="var(--sd-text-2)">TTFT &amp; PTU exposure</text>
          <rect x="326" y="292" width="126" height="22" rx="6" fill="var(--sd-blue-soft)" stroke="var(--sd-blue)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="389" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-blue-text)">Baseline Report</text>
        </g>

        <path d="M 534 232 H 564" stroke="var(--sd-blue)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-blue')})`" />

        <!-- Step 3 -->
        <g class="sd-shadow">
          <rect x="568" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-vio')})`" stroke="var(--sd-violet)" stroke-width="1.6" />
          <rect x="568" y="134" width="224" height="4" rx="2" fill="var(--sd-violet)" />
          <rect x="584" y="150" width="70" height="19" rx="9.5" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.6" stroke-width="1" />
          <text x="619" y="163" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-violet-text)">WEEK 02</text>
          <text x="584" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">3. Prompt Refactor</text>
          <text x="584" y="216" font-size="11.6" fill="var(--sd-text-2)">• Enforce Pos 1–6 order</text>
          <text x="584" y="236" font-size="11.6" fill="var(--sd-text-2)">• Configure APIM 429</text>
          <text x="594" y="256" font-size="11.6" fill="var(--sd-text-2)">overflow in staging</text>
          <rect x="584" y="292" width="128" height="22" rx="6" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="648" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-violet-text)">Staging Verified</text>
        </g>

        <path d="M 792 232 H 822" stroke="var(--sd-violet)" stroke-width="2" fill="none" :marker-end="`url(#${id('a-vio')})`" />

        <!-- Step 4 -->
        <g class="sd-shadow">
          <rect x="826" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-teal')})`" stroke="var(--sd-teal)" stroke-width="1.6" />
          <rect x="826" y="134" width="224" height="4" rx="2" fill="var(--sd-teal)" />
          <rect x="842" y="150" width="70" height="19" rx="9.5" fill="var(--sd-teal-soft)" stroke="var(--sd-teal)" stroke-opacity="0.6" stroke-width="1" />
          <text x="877" y="163" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-teal-text)">WEEK 03</text>
          <text x="842" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">4. Load Sign-Off</text>
          <text x="842" y="216" font-size="11.6" fill="var(--sd-text-2)">• Load-test peak traffic</text>
          <text x="842" y="236" font-size="11.6" fill="var(--sd-text-2)">• Right-size PTU capacity</text>
          <text x="842" y="256" font-size="11.6" fill="var(--sd-text-2)">• Sign C1–C15 checklist</text>
          <rect x="842" y="292" width="118" height="22" rx="6" fill="var(--sd-teal-soft)" stroke="var(--sd-teal)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="901" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-teal-text)">Cutover Ready</text>
        </g>

        <path d="M 1050 232 H 1080" stroke="var(--sd-emerald)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('a-em')})`" />

        <!-- Step 5 -->
        <g class="sd-shadow">
          <rect x="1084" y="134" width="224" height="196" rx="11" :fill="`url(#${id('c-em')})`" stroke="var(--sd-emerald)" stroke-width="1.75" />
          <rect x="1084" y="134" width="224" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <rect x="1100" y="150" width="84" height="19" rx="9.5" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="1" />
          <text x="1142" y="163" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.65" fill="var(--sd-emerald-text)">STANDING</text>
          <text x="1100" y="191" font-size="15" font-weight="700" fill="var(--sd-text-1)">5. Ongoing Guard</text>
          <text x="1100" y="216" font-size="11.6" fill="var(--sd-text-2)">• Automated CI lint gate</text>
          <text x="1100" y="236" font-size="11.6" fill="var(--sd-text-2)">• Live App Insights KQL</text>
          <text x="1100" y="256" font-size="11.6" fill="var(--sd-text-2)">• Guards every release</text>
          <rect x="1100" y="292" width="132" height="22" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1166" y="307" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-emerald-text)">Protected in Prod</text>
        </g>

        <!-- Footer Strip -->
        <rect x="34" y="362" width="1292" height="38" rx="9" fill="var(--sd-legend-bg)" stroke="var(--sd-legend-border)" stroke-width="1.1" />
        <circle cx="54" cy="381" r="4" fill="var(--sd-emerald)" />
        <text x="68" y="385" font-size="11.4" fill="var(--sd-text-2)">
          Defined workstreams across architecture, application, gateway, and capacity planning keep customer readiness engagements bounded to 3 weeks.
        </text>
      </g>
    </svg>
  </div>
</template>
