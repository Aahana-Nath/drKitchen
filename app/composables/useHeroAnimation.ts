import type { Ref } from 'vue'

interface HeroRefs {
  bg: Ref<HTMLElement | null>
  eyebrow: Ref<HTMLElement | null>
  line1: Ref<HTMLElement | null>
  line2: Ref<HTMLElement | null>
  divider: Ref<HTMLElement | null>
  desc: Ref<HTMLElement | null>
  ctaWrap: Ref<HTMLElement | null>
}

export function useHeroAnimation(refs: HeroRefs) {
  let scrollCleanup: (() => void) | null = null

  onMounted(async () => {
    const { gsap } = await import('gsap')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768

    const contentEls = [
      refs.eyebrow.value,
      refs.line1.value,
      refs.line2.value,
      refs.divider.value,
      refs.desc.value,
      refs.ctaWrap.value,
    ].filter(Boolean) as HTMLElement[]

    if (prefersReduced) {
      gsap.fromTo(contentEls, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.06 })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    // Background: subtle scale + fade
    tl.fromTo(
      refs.bg.value,
      { scale: 1.04, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4, ease: 'power2.out' },
      0
    )

    // Eyebrow: "Pure Spices. Rich Flavors."
    tl.fromTo(
      refs.eyebrow.value,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7 },
      0.35
    )

    // Headline line 1: "Turns Every Meal"
    tl.fromTo(
      refs.line1.value,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.65 },
      0.55
    )

    // Headline line 2: "into Celebration" — slightly more expressive
    tl.fromTo(
      refs.line2.value,
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      0.72
    )

    // Ornamental divider
    tl.fromTo(
      refs.divider.value,
      { opacity: 0, scaleX: 0.3 },
      { opacity: 1, scaleX: 1, duration: 0.5, transformOrigin: 'left center' },
      0.9
    )

    // Description paragraph
    tl.fromTo(
      refs.desc.value,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6 },
      0.96
    )

    // CTA button
    tl.fromTo(
      refs.ctaWrap.value,
      { opacity: 0, y: 14, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55 },
      1.12
    )

    // Scroll parallax — text fades + rises as hero is scrolled past
    if (!isMobile) {
      const opacitySetters = contentEls.map(el => gsap.quickSetter(el, 'opacity'))
      const ySetters = contentEls.map(el => gsap.quickSetter(el, 'y', 'px'))

      let animationComplete = false
      tl.call(() => { animationComplete = true })

      let rafPending = false
      const handler = () => {
        if (!animationComplete || rafPending) return
        rafPending = true
        requestAnimationFrame(() => {
          const sy = window.scrollY
          const progress = Math.min(sy / 480, 1)
          const yOffset = sy * 0.2
          const opacity = Math.max(0, 1 - progress * 1.35)
          ySetters.forEach(set => set(yOffset))
          opacitySetters.forEach(set => set(opacity))
          rafPending = false
        })
      }

      window.addEventListener('scroll', handler, { passive: true })
      scrollCleanup = () => window.removeEventListener('scroll', handler)
    }
  })

  onUnmounted(() => {
    scrollCleanup?.()
  })
}
