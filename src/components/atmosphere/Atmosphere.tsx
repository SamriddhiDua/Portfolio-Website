import { useEffect, useRef } from 'react'
import { createVisibilityObserver } from '../../motion/visibilityObserver'

type AtmosphereProps = {
  density?: 'low' | 'medium'
}

type Node = { x: number; y: number; phase: number; depth: number }

const vertexSource = `
attribute vec2 a_position;
uniform vec2 u_resolution;
uniform float u_size;
void main() {
  vec2 p = a_position / u_resolution;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  gl_PointSize = u_size;
}`
const fragmentSource = `
precision mediump float;
uniform float u_alpha;
uniform float u_points;
void main() {
  float coverage = 1.0;
  if (u_points > 0.5) {
    coverage = 1.0 - smoothstep(0.25, 0.5, length(gl_PointCoord - vec2(0.5)));
  }
  gl_FragColor = vec4(0.60, 0.69, 0.68, u_alpha * coverage);
}`

function makeShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

// One renderer serves the page. Positions are in CSS pixels to keep links consistent across DPRs.
export function Atmosphere({ density = 'low' }: AtmosphereProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' })
    if (!gl) return
    const vertex = makeShader(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = makeShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
    const program = gl.createProgram()
    const buffer = gl.createBuffer()
    if (!vertex || !fragment || !program || !buffer) {
      if (vertex) gl.deleteShader(vertex)
      if (fragment) gl.deleteShader(fragment)
      if (program) gl.deleteProgram(program)
      if (buffer) gl.deleteBuffer(buffer)
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteBuffer(buffer)
      return
    }
    gl.useProgram(program)
    const position = gl.getAttribLocation(program, 'a_position')
    const resolution = gl.getUniformLocation(program, 'u_resolution')
    const size = gl.getUniformLocation(program, 'u_size')
    const alpha = gl.getUniformLocation(program, 'u_alpha')
    const points = gl.getUniformLocation(program, 'u_points')
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let nodes: Node[] = []
    let width = 1
    let height = 1
    let dpr = 1
    let frame = 0
    let visible = true
    let lost = false
    let lastDraw = 0
    let seed = 27183
    function random() {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    function draw(time: number) {
      if (!gl || lost) return
      const t = time * 0.00018
      const coords = nodes.map(n => ({
        x: n.x + Math.sin(t + n.phase) * 9 * n.depth,
        y: n.y + Math.cos(t * 0.8 + n.phase) * 7 * n.depth,
      }))
      const vertices: number[] = []
      const cells = new Map<string, number[]>()
      const radius = width < 650 ? 84 : 112
      for (let i = 0; i < coords.length; i++) {
        const p = coords[i]
        const cx = Math.floor(p.x / radius)
        const cy = Math.floor(p.y / radius)
        let links = 0
        for (let dx = -1; dx <= 1 && links < 2; dx++) {
          for (let dy = -1; dy <= 1 && links < 2; dy++) {
            for (const j of cells.get(`${cx + dx},${cy + dy}`) ?? []) {
              const q = coords[j]
              if ((p.x - q.x) ** 2 + (p.y - q.y) ** 2 < radius ** 2 && links < 2) {
                vertices.push(p.x, p.y, q.x, q.y)
                links++
              }
            }
          }
        }
        const key = `${cx},${cy}`
        const cell = cells.get(key) ?? []
        cell.push(i)
        cells.set(key, cell)
      }
      gl.viewport(0, 0, canvas!.width, canvas!.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(resolution, width, height)
      gl.uniform1f(size, 2 * dpr)
      gl.uniform1f(points, 0)
      gl.uniform1f(alpha, 0.025)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW)
      gl.drawArrays(gl.LINES, 0, vertices.length / 2)
      gl.uniform1f(points, 1)
      gl.uniform1f(alpha, 0.18)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(coords.flatMap(p => [p.x, p.y])), gl.DYNAMIC_DRAW)
      gl.drawArrays(gl.POINTS, 0, coords.length)
      host!.dataset.ready = 'true'
    }
    function tick(time: number) {
      frame = 0
      if (!visible || document.hidden || lost || motion.matches) return
      // 24 fps is sufficient for the slow drift.
      if (time - lastDraw >= 42) {
        draw(time)
        lastDraw = time
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (!visible || document.hidden || lost) return
      if (motion.matches) draw(0)
      else frame = requestAnimationFrame(tick)
    }
    function resize() {
      const rect = host!.getBoundingClientRect()
      const nextWidth = Math.max(1, rect.width)
      const nextHeight = Math.max(1, rect.height)
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
      if (width === nextWidth && height === nextHeight && dpr === nextDpr) return
      width = nextWidth
      height = nextHeight
      dpr = nextDpr
      canvas!.width = Math.round(width * dpr)
      canvas!.height = Math.round(height * dpr)
      seed = 27183
      const count = Math.min(density === 'medium' ? 120 : 80, Math.max(24, Math.round(width * height / (density === 'medium' ? 9000 : 18000))))
      nodes = Array.from({ length: count }, () => ({
        x: random() * width, y: random() * height, phase: random() * Math.PI * 2, depth: 0.4 + random() * 0.6,
      }))
      if (!lost && visible && !document.hidden) draw(motion.matches ? 0 : performance.now())
      sync()
    }
    function onLost(event: Event) {
      event.preventDefault()
      lost = true
      delete host!.dataset.ready
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
    // A restored context requires new GPU resources. Leave the static fallback until remount.
    const observer = new ResizeObserver(resize)
    const intersection = createVisibilityObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true
      sync()
    })
    observer.observe(host)
    intersection?.observe(host)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    canvas.addEventListener('webglcontextlost', onLost)
    resize()
    return () => {
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
      intersection?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
      canvas.removeEventListener('webglcontextlost', onLost)
      delete host.dataset.ready
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [density])

  return <div className="atmosphere" ref={hostRef} aria-hidden="true"><canvas ref={canvasRef} /></div>
}
