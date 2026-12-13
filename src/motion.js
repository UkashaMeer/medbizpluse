import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function usePageMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const header = root.querySelector('[data-motion="header"]')
    const onScroll = () => {
      if (!header) return
      header.classList.toggle('is-compact', window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (reduce) {
      return () => window.removeEventListener('scroll', onScroll)
    }

    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-motion="section"]').forEach((el) => {
        gsap.from(el, {
          y: 16,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, root)

    return () => {
      window.removeEventListener('scroll', onScroll)
      ctx.revert()
    }
  }, [rootRef])
}
