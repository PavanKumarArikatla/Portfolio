import { useEffect, useRef, useState } from 'react'
import resumeData from '../data/resume'

// Updated settings
const PARTICLE_COUNT = 120 // Number of particles generated on explosion
const MAX_PARTICLES = 200 // Upper bound for total particles
const ATTRACTION_RADIUS = 120
const COLLISION_RADIUS = 14
// Minimum age (frames) before a particle participates in attraction/collision to avoid newborn collisions
const MIN_AGE_FOR_INTERACTION = 5
const SPLIT_SPEED = 2.5
const DRIFT_SPEED = 0.4
const DRAG = 0.985
const TOTAL_DURATION = 2000
const INTERACTION_DELAY = 500 // ms after explosion before magnetic/collision kicks in

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  hue: number
  age: number
  prevX: number
  prevY: number
  initial: boolean // true for particles generated at the initial explosion
}

export default function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])
  const explosionStartRef = useRef<number>(0)
  const explosionFiredRef = useRef(false)
  const stageRef = useRef<'rocket' | 'explosion' | 'text' | 'fade'>('rocket')
  const [reducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [stage, setStage] = useState<'rocket' | 'explosion' | 'text' | 'fade'>(
    reducedMotion ? 'fade' : 'rocket'
  )
  const [overlayVisible, setOverlayVisible] = useState(!reducedMotion)

  // Keep stageRef in sync so the animation loop always reads current stage
  useEffect(() => {
    stageRef.current = stage
  }, [stage])

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    const t1 = setTimeout(() => setStage('explosion'), 600)
    const t2 = setTimeout(() => setStage('text'), 900)
    const t3 = setTimeout(() => setStage('fade'), 1600)
    const t4 = setTimeout(() => {
      setOverlayVisible(false)
      onComplete()
    }, TOTAL_DURATION)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [onComplete, reducedMotion])

  // Canvas animation loop — runs once for the component lifetime
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let lastTime = 0

    function loop(timestamp: number) {
      const dt = timestamp - lastTime
      lastTime = timestamp
      const scale = dt / 16

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)

      const particles = particlesRef.current
      const now = Date.now()
      const explosionElapsed = explosionStartRef.current > 0
        ? now - explosionStartRef.current
        : 0

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.age += 1

        p.vx += (Math.random() - 0.5) * 0.05 * scale
        p.vy += (Math.random() - 0.5) * 0.05 * scale

        p.vx *= Math.pow(DRAG, scale)
        p.vy *= Math.pow(DRAG, scale)

        const speed = Math.hypot(p.vx, p.vy)
        if (speed < DRIFT_SPEED * 0.3) {
          const angle = Math.random() * Math.PI * 2
          p.vx = Math.cos(angle) * DRIFT_SPEED * 0.3
          p.vy = Math.sin(angle) * DRIFT_SPEED * 0.3
        }

        p.prevX = p.x
        p.prevY = p.y
        p.x += p.vx * scale
        p.y += p.vy * scale

        if (p.x < 0 || p.x > canvas!.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas!.height) p.vy *= -1
      }

      const toRemove = new Set<number>()
      const spawned: Particle[] = []

      for (let i = 0; i < particles.length; i++) {
        if (toRemove.has(i)) continue
        for (let j = i + 1; j < particles.length; j++) {
          if (toRemove.has(j)) continue
          const a = particles[i]
          const b = particles[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy)

          if (a.age < MIN_AGE_FOR_INTERACTION || b.age < MIN_AGE_FOR_INTERACTION) continue

          // Skip interactions if either particle is an initial explosion particle
          // and the 500ms delay hasn't elapsed yet
          const aReady = !a.initial || explosionElapsed >= INTERACTION_DELAY
          const bReady = !b.initial || explosionElapsed >= INTERACTION_DELAY
          if (!(aReady && bReady)) continue

          if (dist < COLLISION_RADIUS && dist > 0) {
            toRemove.add(i)
            toRemove.add(j)
            const dirs = [
              { vx: SPLIT_SPEED, vy: -SPLIT_SPEED },
              { vx: -SPLIT_SPEED, vy: -SPLIT_SPEED },
              { vx: SPLIT_SPEED, vy: SPLIT_SPEED },
              { vx: -SPLIT_SPEED, vy: SPLIT_SPEED },
            ]
            const midX = (a.x + b.x) / 2
            const midY = (a.y + b.y) / 2
            for (const d of dirs) {
              spawned.push({
                x: midX,
                y: midY,
                vx: d.vx,
                vy: d.vy,
                size: Math.max(a.size, b.size) * 0.7,
                hue: (a.hue + b.hue) / 2,
                age: 0,
                prevX: midX,
                prevY: midY,
                initial: false,
              })
            }
          } else if (dist < ATTRACTION_RADIUS && dist > 0) {
            const force = 0.04 * (1 - dist / ATTRACTION_RADIUS)
            const fx = (dx / dist) * force
            const fy = (dy / dist) * force
            a.vx += fx
            a.vy += fy
            b.vx -= fx
            b.vy -= fy
          }
        }
      }

      const surviving = particles.filter((_, i) => !toRemove.has(i))
      const all = [...surviving, ...spawned]
      if (all.length > MAX_PARTICLES) all.splice(MAX_PARTICLES)
      particlesRef.current = all

      // Use stageRef so the loop always reads current stage
      const currentStage = stageRef.current
      const cx = canvas!.width / 2
      const cy = canvas!.height / 2
      const explosionAge = currentStage === 'explosion' || currentStage === 'text' || currentStage === 'fade'
        ? Math.min(Date.now() - explosionStartRef.current, 500)
        : 0

      if (explosionAge > 0) {
        const flashAlpha = 1 - explosionAge / 500
        const flashSize = 60 + explosionAge * 0.4
        const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, flashSize)
        grad.addColorStop(0, `rgba(255, 255, 200, ${flashAlpha * 0.8})`)
        grad.addColorStop(0.5, `rgba(255, 158, 64, ${flashAlpha * 0.4})`)
        grad.addColorStop(1, 'rgba(255, 158, 64, 0)')
        ctx!.fillStyle = grad
        ctx!.fillRect(cx - flashSize, cy - flashSize, flashSize * 2, flashSize * 2)
      }

      for (const p of particlesRef.current) {
        const life = Math.min(1, p.age / 30)
        const alpha = life * 0.9 + 0.1

        ctx!.save()
        ctx!.globalAlpha = alpha
        ctx!.shadowBlur = 6
        ctx!.shadowColor = `hsl(${p.hue}, 100%, 60%)`

        ctx!.beginPath()
        ctx!.moveTo(p.prevX, p.prevY)
        ctx!.lineTo(p.x, p.y)
        ctx!.strokeStyle = `hsl(${p.hue}, 100%, 70%)`
        ctx!.lineWidth = p.size * 0.6
        ctx!.stroke()

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx!.fillStyle = `hsl(${p.hue}, 100%, 75%)`
        ctx!.fill()
        ctx!.restore()
      }

      animRef.current = requestAnimationFrame(loop)
    }

    animRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  // Explosion effect — fires exactly once using a ref guard
  useEffect(() => {
    if (stage !== 'explosion') return
    if (explosionFiredRef.current) return
    explosionFiredRef.current = true

    const canvas = canvasRef.current
    if (!canvas) return
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    // Compute how far a particle must travel to reach the nearest screen edge
    const halfW = canvas.width / 2
    const halfH = canvas.height / 2
    const edgeDist = Math.min(halfW, halfH)

    // With DRAG = 0.985 per frame (≈60fps), total distance ≈ speed / (1 - DRAG) = speed / 0.015
    // To reach the edge: speed / 0.015 >= edgeDist  =>  speed >= edgeDist * 0.015
    const edgeSpeed = edgeDist * 0.015 * 1.3 // 1.3x margin for random jitter and drag variance
    const farSpeed = edgeSpeed * 0.6 // noticeably far but not to the edge

    explosionStartRef.current = Date.now()

    const next: Particle[] = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const offset = Math.random() * 20

      let speed: number
      if (i < 24) {
        // 20% — edge-reaching particles (high velocity)
        speed = edgeSpeed + Math.random() * edgeSpeed * 0.3
      } else if (i < 60) {
        // 30% — noticeably far particles (medium-high velocity)
        speed = farSpeed + Math.random() * farSpeed * 0.4
      } else {
        // 50% — varied shorter trajectories
        speed = 3 + Math.random() * 5
      }

      next.push({
        x: cx + Math.cos(angle) * offset,
        y: cy + Math.sin(angle) * offset,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 2.5,
        hue: 40 + Math.random() * 40,
        age: 0,
        prevX: cx,
        prevY: cy,
        initial: true,
      })
    }
    particlesRef.current = next
  }, [stage])

  const canvasClass = overlayVisible ? 'intro-canvas-fg' : 'intro-canvas-bg'

  return (
    <div className="intro-wrapper">
      <canvas ref={canvasRef} className={canvasClass} />
      {overlayVisible && (
        <div className="intro-overlay">
          {stage === 'rocket' && (
            <>
              <div className="intro-rocket" />
              <div className="intro-rocket-trail" />
            </>
          )}
          {(stage === 'text' || stage === 'fade') && (
            <div className="intro-text">
              <h1 className="intro-name">{resumeData.personal.name}</h1>
              <p className="intro-title">{resumeData.personal.title}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
