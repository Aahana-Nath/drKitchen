interface RevealConfig {
  trigger: HTMLElement
  elements: HTMLElement[]
  y?: number
  duration?: number
  stagger?: number
  start?: string
  delay?: number
}

export async function useScrollReveal(config: RevealConfig): Promise<void> {
  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const {
    trigger,
    elements,
    y = 30,
    duration = 0.7,
    stagger = 0.1,
    start = 'top 82%',
    delay = 0,
  } = config

  if (!elements.length || !trigger) return

  gsap.set(elements, { opacity: 0, y: prefersReduced ? 0 : y })

  ScrollTrigger.create({
    trigger,
    start,
    once: true,
    onEnter: () => {
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        duration: prefersReduced ? 0.3 : duration,
        stagger: prefersReduced ? 0 : stagger,
        delay,
        ease: 'power3.out',
      })
    },
  })
}
