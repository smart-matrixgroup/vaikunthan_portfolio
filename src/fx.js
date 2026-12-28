// Site-wide motion: smooth scroll, scroll reveals, magnetic buttons, progress, parallax.
// Everything is skipped when the visitor prefers reduced motion.
import Lenis from 'lenis'

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(pointer: fine)').matches

export let lenis = null

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  // desktop has a fixed 72px top bar; phones have none
  const top = window.innerWidth >= 1000 ? -72 : -8
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? 0 : top, duration: 1.4 })
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
}

export function initFx() {
  const root = document.documentElement
  const offs = []

  // 1. Scroll reveals, in both directions: [data-reveal] gets .in when it comes into view
  // and loses it only once it is fully off screen, so it plays again whichever way the
  // visitor scrolls (or after a refresh mid-page). data-from says which edge it enters
  // from, so the slide follows the scroll direction.
  const els = [...document.querySelectorAll('[data-reveal]')]
  if (reduced()) els.forEach(el => el.classList.add('in'))
  else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0, rootMargin: '-7% 0px -7% 0px' })
    const out = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) return
        e.target.dataset.from = e.boundingClientRect.top < 0 ? 'top' : 'bottom'
        e.target.classList.remove('in')
      })
    }, { threshold: 0 })
    els.forEach(el => { io.observe(el); out.observe(el) })
    offs.push(() => { io.disconnect(); out.disconnect() })
  }

  if (reduced()) return () => offs.forEach(f => f())
  root.classList.add('fx')

  // 2. Smooth scroll
  lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4) })
  let raf
  const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
  offs.push(() => { cancelAnimationFrame(raf); lenis.destroy(); lenis = null })

  // 3. Scroll progress bar. Written straight to the bar's transform, once per frame:
  // a custom property on <html> would restyle the whole page on every scroll tick.
  const bar = document.querySelector('.progress')
  let ticking = false
  const paint = () => {
    ticking = false
    const max = root.scrollHeight - window.innerHeight
    if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint) } }
  paint()
  window.addEventListener('scroll', onScroll, { passive: true })
  offs.push(() => window.removeEventListener('scroll', onScroll))

  // 4. Pause looping animations (CSS and SVG) in sections that are off screen
  const zones = document.querySelectorAll('.hero, main > section, .stats-box, .foot')
  const idle = new IntersectionObserver(entries => entries.forEach(e => {
    const off = !e.isIntersecting
    e.target.classList.toggle('idle', off)
    e.target.querySelectorAll('svg').forEach(s => { if (s.pauseAnimations) off ? s.pauseAnimations() : s.unpauseAnimations() })
  }), { rootMargin: '120px 0px' })
  zones.forEach(z => idle.observe(z))
  offs.push(() => idle.disconnect())

  if (!finePointer()) return () => offs.forEach(f => f())

  // 4. Magnetic buttons: .btn leans toward the pointer
  const mag = e => {
    const b = e.target.closest('.pill-btn,.btn-dark,.btn-light,.send')
    document.querySelectorAll('.pull').forEach(x => { if (x !== b) { x.classList.remove('pull'); x.style.translate = '' } })
    if (!b) return
    const r = b.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height
    b.classList.add('pull'); b.style.translate = `${dx * 10}px ${dy * 8}px`
  }
  window.addEventListener('pointermove', mag)
  offs.push(() => window.removeEventListener('pointermove', mag))

  return () => offs.forEach(f => f())
}

// Pointer position inside an element as CSS vars (--px, --py in %, --tx, --ty in -1..1)
// Coalesced to one style write per element per frame.
const pending = new Map()
export function trackPointer(e) {
  const el = e.currentTarget
  const first = !pending.has(el)
  pending.set(el, [e.clientX, e.clientY])
  if (!first) return
  requestAnimationFrame(() => {
    const v = pending.get(el); if (!v) return
    const [cx, cy] = v; pending.delete(el)
    const r = el.getBoundingClientRect()
    const x = (cx - r.left) / r.width, y = (cy - r.top) / r.height
    el.style.setProperty('--px', `${x * 100}%`); el.style.setProperty('--py', `${y * 100}%`)
    el.style.setProperty('--tx', (x - 0.5) * 2); el.style.setProperty('--ty', (y - 0.5) * 2)
  })
}
export function resetPointer(e) {
  const el = e.currentTarget
  pending.delete(el)
  el.style.setProperty('--tx', 0); el.style.setProperty('--ty', 0)
}
