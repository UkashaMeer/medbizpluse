import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePageMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    const header = root.querySelector('header')
    const compact = () => header.classList.toggle('compact', window.scrollY > 32)
    compact()
    window.addEventListener('scroll', compact, { passive: true })

    // Keep section navigation available even with reduced motion.
    const sections = Array.from(header.querySelectorAll('.nav > a[href^="#"], [data-section]'), link =>
      ScrollTrigger.create({
        trigger: link.dataset.section ? '#' + link.dataset.section : link.hash,
        start: 'top 26%', end: 'bottom 26%',
        onToggle: ({ isActive }) => {
          if (isActive) link.setAttribute('aria-current', 'location')
          else link.removeAttribute('aria-current')
        },
      })
    )

    const motion = gsap.matchMedia()
    motion.add({
      animate: '(prefers-reduced-motion: no-preference)',
      stack: '(min-height: 691px)',
      wide: '(min-width: 761px)',
    }, ({ conditions }) => {
      if (!conditions.animate) return
      const all = selector => Array.from(root.querySelectorAll(selector))
      const cards = all('.desk-card')
      const times = all('.desk-intro li')
      const phases = all('.phase-list article')
      const photos = all('.phase-image > div')

      // Keep a single companion image or timestamp active, including on reverse scroll.
      function follow(items, companions, start) {
        const select = index => {
          items.forEach((item, i) => {
            item.classList.toggle('active', i === index)
            companions[i].classList.toggle('active', i === index)
          })
        }
        select(0)
        items.forEach((trigger, index) => {
          if (!index) return
          ScrollTrigger.create({
            trigger, start, end: 'max',
            onEnter: () => select(index),
            onLeaveBack: () => select(index - 1),
          })
        })
      }
      follow(cards, times, 'top 53%')
      follow(phases, photos, 'top 48%')

      if (conditions.stack) {
        cards.slice(1).forEach((next, i) => {
          gsap.to(cards[i], {
            scale: .955, backgroundColor: '#bee2d9', ease: 'none',
            scrollTrigger: { trigger: next, start: 'top 76%', end: 'top 24%', scrub: true },
          })
        })
      }
      if (conditions.wide) {
        gsap.to('.scenery img', {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 },
        })
      }
      all('.service-art, .desk-demo').forEach(trigger => {
        ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', toggleClass: 'playing' })
      })
      all('[data-reveal]').forEach(trigger => {
        gsap.from(trigger, {
          y: 22, opacity: .35, duration: .65, ease: 'power3.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger, start: 'top 96%', once: true },
        })
      })
      gsap.from('.wordmark', {
        yPercent: 32, ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'center bottom', end: 'bottom bottom', scrub: true },
      })
      return () => {
        all('.active').forEach(item => item.classList.remove('active'))
        all('.playing').forEach(item => item.classList.remove('playing'))
      }
    }, root)

    // FAQ disclosures and web fonts can move trigger locations after initial layout.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(root)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', compact)
      sections.forEach(trigger => trigger.kill())
      motion.revert()
    }
  }, [rootRef])
}
