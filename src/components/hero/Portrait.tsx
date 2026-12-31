import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  createCanvasRenderer,
  createWebGLRenderer,
  samplePortrait,
  type CloudInteraction,
  type CloudRenderer,
} from './portraitParticles'

const PORTRAIT_SRC = '/images/portrait.webp'

export function Portrait() {
  const reducedMotion = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const webglRef = useRef<HTMLCanvasElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    const webgl = webglRef.current
    const canvas = canvasRef.current
    if (!frame || !webgl || !canvas) return

    let cancelled = false
    let animation = 0
    let lastWidth = 0
    let lastHeight = 0
    let renderer: CloudRenderer | null = null
    let cloud: ReturnType<typeof samplePortrait> | null = null
    const current: CloudInteraction = { tiltX: 0, tiltY: 0, lightX: 0, lightY: 0, intensity: 0 }
    const target: CloudInteraction = { ...current }
    const keys = Object.keys(current) as (keyof CloudInteraction)[]

    function render() {
      animation = 0
      if (!renderer) return
      if (document.hidden) return
      let moving = false
      for (const key of keys) {
        current[key] += (target[key] - current[key]) * 0.14
        if (Math.abs(target[key] - current[key]) < 0.001) current[key] = target[key]
        else moving = true
      }
      renderer.draw(current)
      if (moving) schedule()
    }
    function schedule() {
      if (!animation) animation = requestAnimationFrame(render)
    }
    function resize() {
      if (!renderer || !frame) return
      const { width, height } = frame.getBoundingClientRect()
      if (!width || !height || (width === lastWidth && height === lastHeight)) return
      lastWidth = width
      lastHeight = height
      renderer.resize(width, height)
      schedule()
    }
    function useFallback() {
      if (!cloud || !canvas) return
      renderer?.dispose()
      renderer = createCanvasRenderer(canvas, cloud)
      setFallback(true)
      lastWidth = lastHeight = 0
      resize()
    }
    function onContextLost(event: Event) {
      event.preventDefault()
      useFallback()
    }
    function onPointerMove(event: PointerEvent) {
      if (reducedMotion || !frame || event.pointerType === 'touch') return
      const rect = frame.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const y = (0.5 - (event.clientY - rect.top) / rect.height) * 2
      if (current.intensity < 0.01) {
        current.lightX = x
        current.lightY = y
      }
      target.lightX = x
      target.lightY = y
      target.tiltX = x
      target.tiltY = -y
      target.intensity = 1
      schedule()
    }
    function onPointerLeave() {
      target.intensity = 0
      target.tiltX = target.tiltY = 0
      schedule()
    }

    function onVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(animation)
        animation = 0
      } else schedule()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    const observer = new ResizeObserver(resize)
    observer.observe(frame)
    webgl.addEventListener('webglcontextlost', onContextLost)
    frame.addEventListener('pointermove', onPointerMove)
    frame.addEventListener('pointerleave', onPointerLeave)
    frame.addEventListener('pointercancel', onPointerLeave)

    const image = new Image()
    image.onload = () => {
      if (cancelled) return
      try {
        cloud = samplePortrait(image)
        renderer = createWebGLRenderer(webgl, cloud)
        if (!renderer) useFallback()
        else resize()
      } catch {
        if (cloud) useFallback()
      }
    }
    image.src = PORTRAIT_SRC

    return () => {
      cancelled = true
      image.onload = null
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      cancelAnimationFrame(animation)
      webgl.removeEventListener('webglcontextlost', onContextLost)
      frame.removeEventListener('pointermove', onPointerMove)
      frame.removeEventListener('pointerleave', onPointerLeave)
      frame.removeEventListener('pointercancel', onPointerLeave)
      renderer?.dispose()
    }
  }, [reducedMotion])

  return (
    <motion.div
      className="portrait"
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={frameRef}
        className="portrait-image"
        role="img"
        aria-label="Particle portrait of the portfolio owner"
        data-renderer={fallback ? 'canvas' : 'webgl'}
      >
        <canvas ref={webglRef} aria-hidden="true" hidden={fallback} />
        <canvas ref={canvasRef} aria-hidden="true" hidden={!fallback} />
      </div>
    </motion.div>
  )
}
