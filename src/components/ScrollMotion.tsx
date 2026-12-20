import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const spotlight = document.querySelector<HTMLElement>('.cursor-spotlight')
      let handlePointerMove: ((event: PointerEvent) => void) | undefined
      let handlePointerLeave: (() => void) | undefined
      if (finePointer && spotlight) {
        gsap.set(spotlight, { autoAlpha: 0, x: -700, y: -700 })
        const moveX = gsap.quickTo(spotlight, 'x', { duration: 0.42, ease: 'power3.out' })
        const moveY = gsap.quickTo(spotlight, 'y', { duration: 0.42, ease: 'power3.out' })
        const changeOpacity = gsap.quickTo(spotlight, 'autoAlpha', { duration: 0.24, ease: 'power2.out' })
        handlePointerMove = (event) => {
          moveX(event.clientX - 170)
          moveY(event.clientY - 170)
          changeOpacity(1)
        }
        handlePointerLeave = () => changeOpacity(0)
        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerleave', handlePointerLeave)
      }
      const context = gsap.context(() => {
        gsap.from('.hero .reveal-item', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.15,
        })

        gsap.to('.hero-art', {
          yPercent: 13,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 30,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 86%', once: true },
          })
        })

        gsap.from('.project-card', {
          y: 42,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.project-grid', start: 'top 82%', once: true },
        })

        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
          gsap.from(group.children, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.075,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 87%', once: true },
          })
        })

        gsap.fromTo('.project-art', { scale: 1.045 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        })

        gsap.to('.scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
        })

        gsap.utils.toArray<HTMLElement>('[data-text-reveal]').forEach((element) => {
          gsap.from(element, {
            yPercent: 110,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })
      })
      return () => {
        if (handlePointerMove) window.removeEventListener('pointermove', handlePointerMove)
        if (handlePointerLeave) window.removeEventListener('pointerleave', handlePointerLeave)
        context.revert()
      }
    })

    return () => media.revert()
  }, [])

  return <><div className="scroll-progress" aria-hidden="true" /><div className="cursor-spotlight" aria-hidden="true" /></>
}
