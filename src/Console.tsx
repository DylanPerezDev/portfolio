import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { endpoints, t, type Lang } from './content'

type Json = string | number | boolean | null | Json[] | { [k: string]: Json }

const isPrimitive = (v: unknown) => v === null || ['string', 'number', 'boolean'].includes(typeof v)

// Formatea JSON con sangría, pero deja en una sola línea los arreglos simples: ["PHP", "Symfony"].
function format(value: Json, indent = 0): string {
  const pad = '  '.repeat(indent)
  if (Array.isArray(value)) {
    if (value.every(isPrimitive)) return `[${value.map((v) => JSON.stringify(v)).join(', ')}]`
    return `[\n${value.map((v) => `${pad}  ${format(v, indent + 1)}`).join(',\n')}\n${pad}]`
  }
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value)
    return `{\n${entries.map(([k, v]) => `${pad}  ${JSON.stringify(k)}: ${format(v, indent + 1)}`).join(',\n')}\n${pad}}`
  }
  return JSON.stringify(value)
}

// Colorea una línea de JSON: llaves, textos, valores y signos.
function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([{}[\],])/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    if (m[1] && m[2]) {
      out.push(<span key={i++} className="json-key">{m[1]}</span>, <span key={i++} className="json-punct">{m[2]}</span>)
    } else if (m[1]) {
      out.push(<span key={i++} className="json-str">{m[1]}</span>)
    } else if (m[3] || m[4]) {
      out.push(<span key={i++} className="json-lit">{m[0]}</span>)
    } else {
      out.push(<span key={i++} className="json-punct">{m[0]}</span>)
    }
    last = re.lastIndex
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

export default function Console({ lang }: { lang: Lang }) {
  const list = endpoints[lang]
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paused, setPaused] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  // Se demuestra sola: recorre los endpoints hasta que el visitante la toca.
  useEffect(() => {
    if (!auto || paused) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % list.length), 5200)
    return () => window.clearTimeout(id)
  }, [auto, paused, index, list.length])
  const stop = () => setAuto(false)

  // En celular la lista de endpoints se desliza de lado: mantenemos visible el activo.
  useEffect(() => {
    const el = tabs.current[index]
    const row = el?.parentElement
    if (el && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: row.scrollLeft + el.getBoundingClientRect().left - row.getBoundingClientRect().left - 12, behavior: 'smooth' })
  }, [index])
  const current = list[Math.min(index, list.length - 1)]
  const lines = format(current.body as Json).split('\n')
  const copy = t[lang].console

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    stop()
    const next = (index + keys[e.key] + list.length) % list.length
    setIndex(next)
    tabs.current[next]?.focus()
  }

  return (
    <section
      aria-label={copy.label}
      data-surface="dark"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={stop}
      className="overflow-hidden rounded-2xl bg-navy text-[#dbe6f7] shadow-[0_30px_80px_-30px_rgba(6,17,42,0.65)] ring-1 ring-white/10"
    >
      <div className="grid md:grid-cols-[230px_minmax(0,1fr)]">
        <div className="border-b border-white/10 p-3 md:border-b-0 md:border-r md:p-4">
          <p className="mb-2 px-2 text-sm text-[#9fb3d4]">{copy.hint}</p>
          <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="flex gap-1 overflow-x-auto md:flex-col">
            {list.map((ep, i) => (
              <button
                key={ep.path}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                role="tab"
                id={`tab-${i}`}
                aria-selected={i === index}
                aria-controls="console-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => {
                  stop()
                  setIndex(i)
                }}
                className={`relative flex min-h-11 flex-none items-center gap-3 rounded-lg px-3 text-left font-mono text-[15px] transition-colors ${
                  i === index ? 'bg-white/12 text-white' : 'text-[#b9c9e3] hover:bg-white/6'
                }`}
              >
                <span className="rounded bg-[#1d7a4a] px-1.5 py-0.5 text-[12px] font-medium text-[#d8ffe7]">{ep.method}</span>
                {ep.path}
                {auto && i === index && <span key={`bar-${index}`} className={`tab-progress ${paused ? 'is-paused' : ''}`} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <div id="console-panel" role="tabpanel" aria-labelledby={`tab-${index}`} className="flex min-h-[340px] flex-col">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10 px-5 py-3 font-mono text-[14px]">
            <span className="text-white">
              {current.method} <span className="text-[#8cc8ff]">{current.path}</span>
            </span>
            <span className="flex items-center gap-2 text-[#9fb3d4]">
              <span className="h-2 w-2 rounded-full bg-[#3fdc7c]" aria-hidden="true" />
              <span className="text-[#c8f7d8]">200 OK</span>
              <span>application/json</span>
            </span>
          </div>
          <pre key={`${lang}-${current.path}`} className="m-0 max-h-[420px] flex-1 overflow-auto px-5 py-4 font-mono text-[14px] leading-[1.7]">
            {lines.map((line, i) => (
              <div key={i} className="json-line reveal" style={{ animationDelay: `${i * 22}ms` }}>
                {highlight(line)}
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  )
}
