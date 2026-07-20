import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Start buttery smooth scrolling. No-op when the user prefers reduced motion. */
export function initSmoothScroll(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 })

  let frame: number
  const raf = (time: number) => {
    lenis?.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)

  return () => {
    cancelAnimationFrame(frame)
    lenis?.destroy()
    lenis = null
  }
}

/** Scroll to an element id ("#work") through Lenis when active, natively otherwise. */
export function scrollToSection(hash: string) {
  const el = document.querySelector(hash)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
