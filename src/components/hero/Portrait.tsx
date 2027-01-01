import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { createVisibilityObserver } from '../../motion/visibilityObserver'
import {
  createCanvasRenderer,
  createWebGLRenderer,
  samplePortrait,
  type CloudInteraction,
  type CloudRenderer,
} from './portraitParticles'

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}images/portrait.webp`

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
    let visible = true
    let rect: DOMRect | null = null
    let lastTime = 0
    let renderer: CloudRenderer | null = null
    let cloud: ReturnType<typeof samplePortrait> | null = null
    const current: CloudInteraction = { tiltX: 0, tiltY: 0, lightX: 0, lightY: 0, intensity: 0 }
    const target: CloudInteraction = { ...current }
    const keys = Object.keys(current) as (keyof CloudInteraction)[]

    function render(time: number) {
      animation = 0
      if (!renderer || document.hidden || !visible) return
      const step = 1 - Math.pow(0.86, Math.min(50, lastTime ? time - lastTime : 16.67) / 16.67)
      lastTime = time
      let moving = false
      for (const key of keys) {
        current[key] += (target[key] - current[key]) * step
        if (Math.abs(target[key] - current[key]) < 0.001) current[key] = target[key]
        else moving = true
      }
      renderer.draw(current)
      if (moving) schedule()
      else lastTime = 0
    }
    function schedule() {
      if (!animation && visible && !document.hidden) animation = requestAnimationFrame(render)
    }
    function resize() {
      rect = null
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
      rect ??= frame.getBoundingClientRect()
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
    function invalidateRect() { rect = null }

    function onVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(animation)
        animation = 0
      } else schedule()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    const observer = new ResizeObserver(resize)
    observer.observe(frame)
    const intersection = createVisibilityObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (!visible) {
        cancelAnimationFrame(animation)
        animation = lastTime = 0
        current.intensity = target.intensity = 0
        current.tiltX = current.tiltY = target.tiltX = target.tiltY = 0
      } else schedule()
    })
    intersection?.observe(frame)
    window.addEventListener('scroll', invalidateRect, { passive: true })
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
      intersection?.disconnect()
      window.removeEventListener('scroll', invalidateRect)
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
    <div className="portrait">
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
    </div>
  )
}
