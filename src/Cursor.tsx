import { useEffect, useRef, useState } from 'react'
import type { Lang } from './content'

// Cursor propio: un cuadrito que, sobre enlaces y botones, muestra la petición que harías.
// Solo se activa con mouse (no en celulares ni tabletas) y respeta "reducir movimiento".

const verbs: Record<Lang, Record<string, string>> = {
  es: { button: 'POST', tab: 'GET' },
  en: { button: 'POST', tab: 'GET' },
}

function labelFor(el: HTMLElement, lang: Lang): string {
  if (el.dataset.cursor) return el.dataset.cursor
  if (el.getAttribute('role') === 'tab') return `${verbs[lang].tab} ${el.textContent?.replace(/^GET/, '').trim() ?? ''}`
  if (el.tagName === 'A') {
    const href = el.getAttribute('href') ?? ''
    if (href.startsWith('#')) return `GET /${href.slice(1) || 'inicio'}`
    if (href.startsWith('mailto:')) return 'POST /correo'
    try {
      return `GET ${new URL(href, location.href).hostname.replace(/^www\./, '')}`
    } catch {
      return 'GET'
    }
  }
  return verbs[lang].button
}

export default function Cursor({ lang }: { lang: Lang }) {
  const dot = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pos = { x: -100, y: -100 }
    const lag = { x: -100, y: -100 }
    let raf = 0
    let shown = false

    const tick = () => {
      const k = reduce ? 1 : 0.22
      lag.x += (pos.x - lag.x) * k
      lag.y += (pos.y - lag.y) * k
      if (pill.current) pill.current.style.transform = `translate3d(${lag.x + 16}px, ${lag.y + 18}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pos.x = e.clientX
      pos.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x - 5}px, ${pos.y - 5}px, 0)`
      if (!shown) {
        shown = true
        lag.x = pos.x
        lag.y = pos.y
        root.classList.add('cursor-on')
      }
      const target = e.target as HTMLElement
      const dark = !!target.closest('[data-surface="dark"]')
      root.classList.toggle('cursor-dark', dark)
      const hit = target.closest<HTMLElement>('a, button, [data-cursor]')
      if (hit && pill.current) {
        pill.current.textContent = labelFor(hit, lang)
        root.classList.add('cursor-hover')
      } else {
        root.classList.remove('cursor-hover')
      }
    }
    const onLeave = () => {
      shown = false
      root.classList.remove('cursor-on', 'cursor-hover')
    }
    const onDown = () => root.classList.add('cursor-press')
    const onUp = () => root.classList.remove('cursor-press')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor', 'cursor-on', 'cursor-hover', 'cursor-dark', 'cursor-press')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled, lang])

  if (!enabled) return null
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={pill} className="cursor-pill" aria-hidden="true" />
    </>
  )
}
