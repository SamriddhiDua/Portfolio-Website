const CROP = { x: 125, y: 48, width: 490, height: 616 }
const SILHOUETTE = 'M 335 87 C 285 88 250 115 232 162 C 221 190 224 221 221 260 C 220 313 207 397 190 477 C 156 488 129 519 114 559 C 92 623 75 784 56 935 L 711 935 C 716 835 716 700 694 581 C 682 523 637 483 565 464 L 531 453 C 509 403 494 350 485 291 C 482 260 482 228 469 190 C 450 129 398 86 335 87 Z'
const PARTICLE_COUNT = 55_000
const STRIDE = 5

export type ParticleCloud = {
  points: Float32Array
  count: number
}

export type CloudInteraction = {
  tiltX: number
  tiltY: number
  lightX: number
  lightY: number
  intensity: number
}

function randomGenerator(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
function smoothstep(a: number, b: number, value: number) {
  const t = clamp((value - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export function samplePortrait(image: HTMLImageElement): ParticleCloud {
  const { width, height, x: cropX, y: cropY } = CROP
  const source = document.createElement('canvas')
  const mask = document.createElement('canvas')
  source.width = mask.width = width
  source.height = mask.height = height
  const context = source.getContext('2d', { willReadFrequently: true })
  const maskContext = mask.getContext('2d', { willReadFrequently: true })
  if (!context || !maskContext) throw new Error('Canvas is unavailable')

  context.drawImage(image, cropX, cropY, width, height, 0, 0, width, height)
  const pixels = context.getImageData(0, 0, width, height).data
  maskContext.translate(-cropX, -cropY)
  maskContext.filter = 'blur(2px)'
  maskContext.fill(new Path2D(SILHOUETTE))
  const maskPixels = maskContext.getImageData(0, 0, width, height).data
  const length = width * height
  const luma = new Float32Array(length)
  const integral = new Float64Array((width + 1) * (height + 1))
  for (let y = 0; y < height; y++) {
    let sum = 0
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      luma[i] = (pixels[i * 4] * 0.2126 + pixels[i * 4 + 1] * 0.7152 + pixels[i * 4 + 2] * 0.0722) / 255
      sum += luma[i]
      integral[(y + 1) * (width + 1) + x + 1] = integral[y * (width + 1) + x + 1] + sum
    }
  }
  function mean(x: number, y: number, radius: number) {
    const x0 = Math.max(0, x - radius)
    const y0 = Math.max(0, y - radius)
    const x1 = Math.min(width, x + radius + 1)
    const y1 = Math.min(height, y + radius + 1)
    const stride = width + 1
    return (integral[y1 * stride + x1] - integral[y0 * stride + x1] -
      integral[y1 * stride + x0] + integral[y0 * stride + x0]) / ((x1 - x0) * (y1 - y0))
  }
  function at(x: number, y: number) {
    return luma[Math.max(0, Math.min(height - 1, y)) * width + Math.max(0, Math.min(width - 1, x))]
  }

  const cumulative = new Float64Array(length)
  const tones = new Float32Array(length)
  const detail = new Float32Array(length)
  let total = 0
  for (let y = 0; y < height; y++) {
    const v = y / height
    const shoulderFade = 1 - smoothstep(0.60, 1, v)
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      const u = x / width
      const alpha = pixels[i * 4 + 3] / 255 * maskPixels[i * 4 + 3] / 255
      const sideFade = 1 - smoothstep(0.47, 0.68, v) * (1 - smoothstep(0, 0.20, Math.min(u, 1 - u)))
      const local = luma[i] - mean(x, y, 3)
      const broad = luma[i] - mean(x, y, 12)
      const gradient = clamp(Math.hypot(at(x + 1, y) - at(x - 1, y), at(x, y + 1) - at(x, y - 1)) * 1.8)
      const tone = clamp(luma[i] + 0.95 * local + 0.18 * broad)
      const face = Math.exp(-((u - 0.47) ** 2 / 0.10 + (v - 0.37) ** 2 / 0.16))
      // Edges receive more samples, while signed local contrast controls their light.
      const weight = alpha * shoulderFade * sideFade *
        (0.12 + 0.80 * tone ** 1.2 + 1.15 * gradient + 0.7 * Math.abs(local)) * (0.72 + 0.90 * face)
      total += weight
      cumulative[i] = total
      tones[i] = tone
      detail[i] = gradient
    }
  }
  if (!total) return { points: new Float32Array(), count: 0 }

  const random = randomGenerator(27028)
  const points = new Float32Array(PARTICLE_COUNT * STRIDE)
  let pixel = 0
  for (let n = 0; n < PARTICLE_COUNT; n++) {
    // Stratified CDF samples distribute a fixed budget across the importance map.
    const target = (n + random()) / PARTICLE_COUNT * total
    while (pixel < length - 1 && cumulative[pixel] < target) pixel++
    const u = (pixel % width + random()) / width
    const v = (Math.floor(pixel / width) + random()) / height
    const nose = Math.exp(-((u - 0.47) ** 2 / 0.009 + (v - 0.38) ** 2 / 0.025))
    const face = Math.exp(-((u - 0.47) ** 2 / 0.10 + (v - 0.37) ** 2 / 0.16))
    const offset = n * STRIDE
    points[offset] = u
    points[offset + 1] = v
    points[offset + 2] = face * 0.12 + nose * 0.10 + (random() - 0.5) * 0.035
    points[offset + 3] = Math.min(0.94, (0.26 + tones[pixel] * 1.16 + detail[pixel] * 0.05) * (0.76 + random() * 0.24))
    points[offset + 4] = 1.08 + random() * 0.65 + tones[pixel] * 0.25
  }
  return { points, count: PARTICLE_COUNT }
}

const VERTEX = `
attribute vec3 a_position;
attribute vec2 a_style;
uniform vec2 u_fit;
uniform vec2 u_tilt;
uniform vec2 u_lightPosition;
uniform float u_lightIntensity;
uniform float u_aspect;
uniform float u_pixelScale;
varying float v_light;
varying float v_influence;
void main() {
  vec2 offset = vec2((u_fit.x - 1.0) * 0.5, (u_fit.y - 1.0) * 0.42);
  vec2 uv = a_position.xy * u_fit - offset;
  vec3 p = vec3((uv.x * 2.0 - 1.0) * u_aspect, 1.0 - uv.y * 2.0, a_position.z);
  float ay = u_tilt.x * 0.045;
  float ax = -u_tilt.y * 0.03;
  p.xz = mat2(cos(ay), -sin(ay), sin(ay), cos(ay)) * p.xz;
  p.yz = mat2(cos(ax), -sin(ax), sin(ax), cos(ax)) * p.yz;
  float perspective = 1.0 / (1.0 - p.z * 0.22);
  vec2 screen = vec2(p.x / u_aspect, p.y) * perspective;
  float distanceToLight = length((screen - u_lightPosition) * vec2(u_aspect, 1.0));
  float influence = (1.0 - smoothstep(0.0, 0.48, distanceToLight)) * u_lightIntensity;
  gl_Position = vec4(screen, 0.0, 1.0);
  gl_PointSize = max(1.0, a_style.y * u_pixelScale * perspective * (1.0 + 0.28 * influence));
  v_light = min(1.0, a_style.x + 0.08 * influence * (0.6 + 0.4 * a_style.x));
  v_influence = influence;
}
`
const FRAGMENT = `
precision mediump float;
varying float v_light;
varying float v_influence;
void main() {
  float radius = length(gl_PointCoord - vec2(0.5));
  float core = 1.0 - smoothstep(0.25, 0.5, radius);
  float halo = (1.0 - smoothstep(0.12, 0.5, radius)) * 0.16 * v_influence;
  gl_FragColor = vec4(vec3(0.90, 0.91, 0.87), min(1.0, v_light * (core + halo)));
}
`

export type CloudRenderer = {
  resize: (width: number, height: number) => void
  draw: (interaction: CloudInteraction) => void
  dispose: () => void
}

export function createWebGLRenderer(canvas: HTMLCanvasElement, cloud: ParticleCloud): CloudRenderer | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true })
  if (!gl) return null
  function shader(type: number, source: string) {
    const result = gl!.createShader(type)
    if (!result) return null
    gl!.shaderSource(result, source)
    gl!.compileShader(result)
    if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) {
      gl!.deleteShader(result)
      return null
    }
    return result
  }
  const vertex = shader(gl.VERTEX_SHADER, VERTEX)
  const fragment = shader(gl.FRAGMENT_SHADER, FRAGMENT)
  const program = gl.createProgram()
  const buffer = gl.createBuffer()
  if (!vertex || !fragment || !program || !buffer) {
    if (vertex) gl.deleteShader(vertex)
    if (fragment) gl.deleteShader(fragment)
    if (program) gl.deleteProgram(program)
    if (buffer) gl.deleteBuffer(buffer)
    return null
  }
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    gl.deleteBuffer(buffer)
    return null
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, cloud.points, gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'a_position')
  const style = gl.getAttribLocation(program, 'a_style')
  gl.enableVertexAttribArray(position)
  gl.enableVertexAttribArray(style)
  gl.vertexAttribPointer(position, 3, gl.FLOAT, false, STRIDE * 4, 0)
  gl.vertexAttribPointer(style, 2, gl.FLOAT, false, STRIDE * 4, 3 * 4)
  const fit = gl.getUniformLocation(program, 'u_fit')
  const tilt = gl.getUniformLocation(program, 'u_tilt')
  const lightPosition = gl.getUniformLocation(program, 'u_lightPosition')
  const lightIntensity = gl.getUniformLocation(program, 'u_lightIntensity')
  const aspect = gl.getUniformLocation(program, 'u_aspect')
  const pixelScale = gl.getUniformLocation(program, 'u_pixelScale')
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)

  return {
    resize(width, height) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      const viewAspect = width / height
      const cropAspect = CROP.width / CROP.height
      gl.uniform2f(fit, Math.min(1, cropAspect / viewAspect), Math.min(1, viewAspect / cropAspect))
      gl.uniform1f(aspect, viewAspect)
      gl.uniform1f(pixelScale, dpr * Math.max(0.75, Math.min(1.2, width / 490)))
    },
    draw(interaction) {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(tilt, interaction.tiltX, interaction.tiltY)
      gl.uniform2f(lightPosition, interaction.lightX, interaction.lightY)
      gl.uniform1f(lightIntensity, interaction.intensity)
      gl.drawArrays(gl.POINTS, 0, cloud.count)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

// Cache the static fallback so pointer updates only redraw nearby illuminated points.
export function createCanvasRenderer(canvas: HTMLCanvasElement, cloud: ParticleCloud): CloudRenderer {
  const context = canvas.getContext('2d')
  const base = document.createElement('canvas')
  const baseContext = base.getContext('2d')
  let width = 0
  let height = 0
  let dpr = 1
  let fitX = 0
  let fitY = 0
  let offsetX = 0
  let offsetY = 0
  let sizeScale = 1
  function pointX(i: number) { return cloud.points[i * STRIDE] * fitX - offsetX }
  function pointY(i: number) { return cloud.points[i * STRIDE + 1] * fitY - offsetY }
  return {
    resize(w, h) {
      width = w
      height = h
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = base.width = Math.round(w * dpr)
      canvas.height = base.height = Math.round(h * dpr)
      const scale = Math.min(width / CROP.width, height / CROP.height)
      fitX = CROP.width * scale
      fitY = CROP.height * scale
      offsetX = (fitX - width) * 0.5
      offsetY = (fitY - height) * 0.42
      sizeScale = Math.max(0.75, Math.min(1.2, width / 490))
      if (!baseContext) return
      baseContext.setTransform(dpr, 0, 0, dpr, 0, 0)
      for (let i = 0; i < cloud.count; i++) {
        const radius = cloud.points[i * STRIDE + 4] * sizeScale * 0.5
        baseContext.fillStyle = 'rgba(230, 232, 222, ' + cloud.points[i * STRIDE + 3] + ')'
        baseContext.fillRect(pointX(i) - radius, pointY(i) - radius, radius * 2, radius * 2)
      }
    },
    draw(interaction) {
      if (!context || !width || !height) return
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(base, 0, 0)
      if (interaction.intensity < 0.001) return
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const lightX = (interaction.lightX + 1) * width * 0.5
      const lightY = (1 - interaction.lightY) * height * 0.5
      const radius = height * 0.24
      for (let i = 0; i < cloud.count; i++) {
        const x = pointX(i)
        const y = pointY(i)
        const influence = (1 - smoothstep(0, radius, Math.hypot(x - lightX, y - lightY))) * interaction.intensity
        if (influence < 0.01) continue
        const size = cloud.points[i * STRIDE + 4] * sizeScale * (1 + 0.28 * influence)
        context.fillStyle = 'rgba(230, 232, 222, ' + (0.08 * influence) + ')'
        context.fillRect(x - size * 0.5, y - size * 0.5, size, size)
      }
    },
    dispose() { base.width = base.height = 0 },
  }
}
