import { useEffect, useRef } from 'react'

// Fondo animado: una red fija de "servicios" (nodos) unidos por conexiones,
// por donde viajan peticiones (puntos con estela). El mouse actúa como un cliente:
// se conecta a los nodos cercanos y les envía peticiones; un clic lanza una ráfaga.

type Node = { x: number; y: number; r: number; hub: boolean; adj: number[]; glow: number }
type Packet = { a: number; b: number; t: number; v: number; hops: number }
type Shot = { x: number; y: number; to: number; t: number }
type Ripple = { x: number; y: number; t: number }

type Props = { rgb: string; density?: number; className?: string }

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

export default function NetworkCanvas({ rgb, density = 1, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const host = canvas.parentElement as HTMLElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let nodes: Node[] = []
    let packets: Packet[] = []
    let shots: Shot[] = []
    let ripples: Ripple[] = []
    let raf = 0
    let visible = true
    let last = performance.now()
    let lastShot = 0
    const mouse = { x: -9999, y: -9999, inside: false }
    const col = (a: number) => `rgba(${rgb},${a})`

    const build = () => {
      const rect = host.getBoundingClientRect()
      W = rect.width
      H = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const rand = seeded(7)
      const s = Math.max(84, Math.min(140, W / (13 * density)))
      const cols = Math.ceil(W / s) + 1
      const rows = Math.ceil(H / s) + 1
      const grid: (number | null)[][] = []
      nodes = []
      for (let r = 0; r < rows; r++) {
        grid[r] = []
        for (let c = 0; c < cols; c++) {
          if (rand() < 0.22) {
            grid[r][c] = null
            continue
          }
          const hub = rand() < 0.1
          nodes.push({
            x: c * s + (rand() - 0.5) * s * 0.28,
            y: r * s + (rand() - 0.5) * s * 0.28,
            r: hub ? 3.2 : 1.5 + rand() * 1.1,
            hub,
            adj: [],
            glow: 0,
          })
          grid[r][c] = nodes.length - 1
        }
      }
      const link = (a: number | null, b: number | null) => {
        if (a == null || b == null) return
        nodes[a].adj.push(b)
        nodes[b].adj.push(a)
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const n = grid[r][c]
          if (n == null) continue
          if (c + 1 < cols && rand() < 0.78) link(n, grid[r][c + 1])
          if (r + 1 < rows && rand() < 0.66) link(n, grid[r + 1][c])
          if (r + 1 < rows && c + 1 < cols && rand() < 0.14) link(n, grid[r + 1][c + 1])
        }
      }
      packets = []
      shots = []
      ripples = []
    }

    const spawn = () => {
      const a = Math.floor(Math.random() * nodes.length)
      const n = nodes[a]
      if (!n || n.adj.length === 0) return
      const b = n.adj[Math.floor(Math.random() * n.adj.length)]
      packets.push({ a, b, t: 0, v: 0.35 + Math.random() * 0.45, hops: 0 })
    }

    const nearest = (x: number, y: number, k: number, max: number) =>
      nodes
        .map((n, i) => ({ i, d: Math.hypot(n.x - x, n.y - y) }))
        .filter((o) => o.d < max)
        .sort((p, q) => p.d - q.d)
        .slice(0, k)

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, W, H)

      // Conexiones
      ctx.lineWidth = 1
      ctx.strokeStyle = col(0.13)
      ctx.beginPath()
      nodes.forEach((n, i) => {
        n.adj.forEach((j) => {
          if (j > i) {
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
          }
        })
      })
      ctx.stroke()

      // Cliente (mouse) conectado a los nodos cercanos
      const near = mouse.inside ? nearest(mouse.x, mouse.y, 3, 230) : []
      near.forEach(({ i, d }) => {
        const n = nodes[i]
        n.glow = Math.max(n.glow, 1 - d / 230)
        ctx.strokeStyle = col(0.5 * (1 - d / 230))
        ctx.setLineDash([4, 5])
        ctx.beginPath()
        ctx.moveTo(mouse.x, mouse.y)
        ctx.lineTo(n.x, n.y)
        ctx.stroke()
        ctx.setLineDash([])
      })
      if (!reduce && near.length && now - lastShot > 520) {
        lastShot = now
        const target = near[Math.floor(Math.random() * near.length)].i
        shots.push({ x: mouse.x, y: mouse.y, to: target, t: 0 })
      }

      // Nodos
      nodes.forEach((n) => {
        n.glow *= 0.94
        const a = (n.hub ? 0.55 : 0.38) + n.glow * 0.6
        ctx.fillStyle = col(Math.min(1, a))
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + n.glow * 2.2, 0, Math.PI * 2)
        ctx.fill()
        if (n.hub) {
          ctx.strokeStyle = col(0.22 + n.glow * 0.4)
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2)
          ctx.stroke()
        }
      })

      if (reduce) return

      // Peticiones que viajan por la red
      const target = Math.round(((W * H) / 38000) * density)
      if (packets.length < target && Math.random() < 0.4) spawn()
      packets = packets.filter((p) => {
        const A = nodes[p.a]
        const B = nodes[p.b]
        const len = Math.hypot(B.x - A.x, B.y - A.y) || 1
        p.t += (p.v * 140 * dt) / len
        if (p.t >= 1) {
          B.glow = Math.max(B.glow, 0.7)
          const next = B.adj.filter((j) => j !== p.a)
          if (next.length && p.hops < 6 && Math.random() < 0.7) {
            p.a = p.b
            p.b = next[Math.floor(Math.random() * next.length)]
            p.t = 0
            p.hops++
            return true
          }
          return false
        }
        const x = A.x + (B.x - A.x) * p.t
        const y = A.y + (B.y - A.y) * p.t
        const tail = Math.min(p.t, 18 / len)
        const tx = A.x + (B.x - A.x) * (p.t - tail)
        const ty = A.y + (B.y - A.y) * (p.t - tail)
        const g = ctx.createLinearGradient(tx, ty, x, y)
        g.addColorStop(0, col(0))
        g.addColorStop(1, col(0.85))
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(x, y)
        ctx.stroke()
        ctx.fillStyle = col(0.95)
        ctx.beginPath()
        ctx.arc(x, y, 1.9, 0, Math.PI * 2)
        ctx.fill()
        return true
      })
      ctx.lineWidth = 1

      // Peticiones enviadas desde el mouse
      shots = shots.filter((s) => {
        const B = nodes[s.to]
        const len = Math.hypot(B.x - s.x, B.y - s.y) || 1
        s.t += (300 * dt) / len
        if (s.t >= 1) {
          B.glow = 1
          if (B.adj.length) packets.push({ a: s.to, b: B.adj[Math.floor(Math.random() * B.adj.length)], t: 0, v: 0.7, hops: 0 })
          return false
        }
        ctx.fillStyle = col(1)
        ctx.beginPath()
        ctx.arc(s.x + (B.x - s.x) * s.t, s.y + (B.y - s.y) * s.t, 2.4, 0, Math.PI * 2)
        ctx.fill()
        return true
      })

      // Ondas del clic
      ripples = ripples.filter((rp) => {
        rp.t += dt * 1.4
        if (rp.t >= 1) return false
        ctx.strokeStyle = col(0.45 * (1 - rp.t))
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, 12 + rp.t * 170, 0, Math.PI * 2)
        ctx.stroke()
        ctx.lineWidth = 1
        return true
      })
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduce) {
        draw(performance.now())
        return
      }
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.inside = e.pointerType === 'mouse' && mouse.x >= 0 && mouse.y >= 0 && mouse.x <= rect.width && mouse.y <= rect.height
      if (reduce) draw(performance.now())
    }
    const onLeave = () => {
      mouse.inside = false
    }
    const onDown = (e: PointerEvent) => {
      if (reduce || (e.target as HTMLElement).closest('a,button,[role=tab],pre')) return
      const rect = host.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      ripples.push({ x, y, t: 0 })
      nearest(x, y, 7, 320).forEach(({ i }) => shots.push({ x, y, to: i, t: 0 }))
    }

    build()
    start()
    const ro = new ResizeObserver(() => {
      build()
      if (reduce) draw(performance.now())
    })
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(host)
    const onVis = () => {
      if (!document.hidden) start()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [rgb, density])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />
}
