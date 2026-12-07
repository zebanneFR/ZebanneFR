// Composants animés dans l'esprit de React Bits (reactbits.dev) : SplitText, TextType,
// ShinyText, CountUp, SpotlightCard (avec inclinaison 3D), Magnet, Marquee, FadeContent, Particles.
import { useEffect, useRef, useState } from 'react'

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function useInView(opts = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, opts)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}

export function FadeContent({ children, id, className = '' }) {
  const [ref, seen] = useInView()
  return <section id={id} ref={ref} className={'rv ' + (seen ? 'on ' : '') + className}>{children}</section>
}

export function SplitText({ text, delay = 55 }) {
  return (
    <span aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden="true" className="ch" style={{ animationDelay: i * delay + 'ms' }}>{c === ' ' ? '\u00A0' : c}</span>
      ))}
    </span>
  )
}

export function TextType({ texts, typing = 70, deleting = 35, pause = 1500 }) {
  const [txt, setTxt] = useState('')
  useEffect(() => {
    let i = 0, c = 0, del = false, t
    const tick = () => {
      const w = texts[i]
      setTxt(w.slice(0, c))
      let d
      if (!del && c < w.length) { c++; d = typing }
      else if (!del) { del = true; d = pause }
      else if (c > 0) { c--; d = deleting }
      else { del = false; i = (i + 1) % texts.length; d = 300 }
      t = setTimeout(tick, d)
    }
    tick()
    return () => clearTimeout(t)
  }, [])
  return <span>{txt}<span className="cur">▌</span></span>
}

export function ShinyText({ children }) {
  return <span className="shiny">{children}</span>
}

export function CountUp({ to, duration = 1200 }) {
  const [ref, seen] = useInView({ threshold: 0.4 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    let s = null, raf
    const f = (ts) => {
      if (s === null) s = ts
      const p = Math.min((ts - s) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [seen])
  return <span ref={ref}>{n}</span>
}

export function SpotlightCard({ as: Tag = 'div', className = '', tilt = 8, children, ...rest }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', e.clientX - r.left + 'px')
    el.style.setProperty('--my', e.clientY - r.top + 'px')
    if (!reduced() && tilt) {
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(700px) rotateX(${-py * tilt}deg) rotateY(${px * tilt}deg) translateY(-4px)`
    }
  }
  const leave = () => { ref.current.style.transform = '' }
  return <Tag ref={ref} className={'spot ' + className} onMouseMove={move} onMouseLeave={leave} {...rest}>{children}</Tag>
}

export function Magnet({ children, strength = 0.3 }) {
  const ref = useRef(null)
  const move = (e) => {
    if (reduced()) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  return (
    <span ref={ref} className="magnet" onMouseMove={move} onMouseLeave={() => { ref.current.style.transform = '' }}>{children}</span>
  )
}

export function Marquee({ items }) {
  const all = [...items, ...items, ...items, ...items]
  return (
    <div className="mq" aria-hidden="true">
      <div className="mqi">{all.map((t, i) => <span key={i}>{t}<em>◆</em></span>)}</div>
    </div>
  )
}

export function Particles({ count = 60 }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const x = c.getContext('2d')
    let W, H, mx = -999, my = -999, raf
    const P = Array.from({ length: count }, () => ({ x: Math.random() * 2000, y: Math.random() * 1200, v: 0.2 + Math.random() * 0.6, r: 1 + Math.random() * 2 }))
    const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight }
    const mm = (e) => { mx = e.clientX; my = e.clientY }
    rs()
    addEventListener('resize', rs)
    addEventListener('mousemove', mm)
    const f = () => {
      const g = x.createRadialGradient(W * 0.2, 0, 0, W * 0.2, 0, W)
      g.addColorStop(0, '#0a1b45'); g.addColorStop(1, '#04091a')
      x.fillStyle = g; x.fillRect(0, 0, W, H)
      P.forEach((p) => {
        p.y -= p.v
        if (p.y < 0) { p.y = H; p.x = Math.random() * W }
        const dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy)
        if (d < 130 && d > 0) { p.x += (dx / d) * 2.5; p.y += (dy / d) * 2.5 }
        if (p.x < 0) p.x += W
        x.beginPath(); x.arc(p.x % W, p.y, p.r, 0, 7); x.fillStyle = 'rgba(80,180,255,.45)'; x.fill()
      })
      raf = requestAnimationFrame(f)
    }
    f()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('mousemove', mm) }
  }, [])
  return <canvas id="bg" ref={ref} />
}
