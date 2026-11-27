'use client'
import { useEffect, useRef } from 'react'

/* The hero's water: a small fragment shader, drawn at low resolution and stretched, in the
   site's own blues. No library. It stops when off screen, draws one still frame under reduced
   motion, and if WebGL is missing the dotted chart behind it simply stays visible. */
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a*n(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / r; vec2 p = uv * vec2(r.x / r.y, 1.0) * 1.1;
  vec2 q = vec2(fbm(p + t*0.05), fbm(p + vec2(5.2, 1.3) - t*0.04));
  float f = fbm(p + 2.2*q + vec2(t*0.03, -t*0.02));
  vec3 paper = vec3(0.984, 0.976, 0.957), soft = vec3(0.863, 0.933, 1.0), sky = vec3(0.655, 0.843, 1.0), sand = vec3(0.984, 0.922, 0.863);
  vec3 c = mix(paper, soft, smoothstep(0.28, 0.62, f));
  c = mix(c, sky, smoothstep(0.5, 0.85, f) * 0.9);
  c = mix(c, sand, smoothstep(0.35, 0.9, q.y) * 0.4);
  gl_FragColor = vec4(c, 1.0);
}`

export default function TideCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }'))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(prog, 'r'), uT = gl.getUniformLocation(prog, 't')

    const size = () => {
      const w = Math.max(2, Math.round(cv.clientWidth / 3)), hgt = Math.max(2, Math.round(cv.clientHeight / 3))
      if (cv.width !== w || cv.height !== hgt) { cv.width = w; cv.height = hgt; gl.viewport(0, 0, w, hgt) }
      gl.uniform2f(uR, w, hgt)
    }
    const draw = (ms: number) => { size(); gl.uniform1f(uT, ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3) }
    draw(40000)
    cv.style.opacity = '1'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0, last = 0, live = false
    const loop = (ms: number) => {
      raf = live ? requestAnimationFrame(loop) : 0
      if (ms - last < 33) return
      last = ms
      draw(40000 + ms)
    }
    const set = (on: boolean) => { live = on && !document.hidden; if (live && !raf) raf = requestAnimationFrame(loop) }
    let seen = false
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; set(seen) })
    io.observe(cv)
    const vis = () => set(seen)
    document.addEventListener('visibilitychange', vis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); if (raf) cancelAnimationFrame(raf); live = false }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={`opacity-0 transition-opacity duration-1000 ${className}`} />
}
