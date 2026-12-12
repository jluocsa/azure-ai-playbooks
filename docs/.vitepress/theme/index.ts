import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ExecutiveOverview from './components/ExecutiveOverview.vue'
import ExecutiveStoryDiagrams from './components/ExecutiveStoryDiagrams.vue'
import HomeShowcase from './components/HomeShowcase.vue'
import IndustrializationFactoryDiagram from './components/IndustrializationFactoryDiagram.vue'
import IntakeScorecard from './components/IntakeScorecard.vue'
import IntroVideoShowcase from './components/IntroVideoShowcase.vue'
import PageBrief from './components/PageBrief.vue'
import PlaybookMeta from './components/PlaybookMeta.vue'
import PtuCalculator from './components/PtuCalculator.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component('ExecutiveOverview', ExecutiveOverview)
    app.component('ExecutiveStoryDiagrams', ExecutiveStoryDiagrams)
    app.component('HomeShowcase', HomeShowcase)
    app.component('IndustrializationFactoryDiagram', IndustrializationFactoryDiagram)
    app.component('IntakeScorecard', IntakeScorecard)
    app.component('IntroVideoShowcase', IntroVideoShowcase)
    app.component('PageBrief', PageBrief)
    app.component('PlaybookMeta', PlaybookMeta)
    app.component('PtuCalculator', PtuCalculator)

    if (typeof window !== 'undefined') {
      let lastTrackedPath = window.location.pathname
      const prevAfterRouteChange = router.onAfterRouteChange
      router.onAfterRouteChange = (to: string) => {
        prevAfterRouteChange?.(to)
        const nextPath = new URL(to, window.location.origin).pathname
        if (nextPath !== lastTrackedPath) {
          lastTrackedPath = nextPath
          const gc = (window as Window & { goatcounter?: { count?: (vars?: Record<string, unknown>) => void } })
            .goatcounter
          gc?.count?.({ path: nextPath })
        }
      }
    }
  },
} satisfies Theme
