// WebGL hero: photo slideshow with a noise-driven liquid transition,
// a soft ripple + chromatic shift around the pointer, and scroll zoom.
import * as THREE from 'three';

const vert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex1;
uniform sampler2D uTex2;
uniform vec2 uImg1;
uniform vec2 uImg2;
uniform vec2 uRes;
uniform float uProgress;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uZoom;

vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
  float rs = res.x / res.y, ri = img.x / img.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  vec2 o = (1.0 - s) * vec2(0.5, 0.42);
  return uv * s + o;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; } return v; }

void main() {
  vec2 uv = vUv;
  // scroll zoom toward the centre
  uv = (uv - 0.5) / (1.0 + uZoom * 0.12) + 0.5;

  // pointer ripple
  float aspect = uRes.x / uRes.y;
  vec2 d = (uv - uMouse) * vec2(aspect, 1.0);
  float dist = length(d);
  float ripple = sin(dist * 28.0 - uTime * 3.0) * smoothstep(0.32, 0.0, dist) * 0.012 * uHover;
  uv += normalize(d + 1e-5) * ripple;

  // liquid transition
  float n = fbm(vUv * 3.0 + uTime * 0.05);
  float t = smoothstep(0.0, 1.0, (uProgress * 1.6 - 0.3) + (n - 0.5) * 0.9);
  t = clamp(t, 0.0, 1.0);

  vec2 uv1 = coverUv(uv + vec2(t * 0.08 * n, 0.0), uRes, uImg1);
  vec2 uv2 = coverUv(uv - vec2((1.0 - t) * 0.08 * n, 0.0), uRes, uImg2);

  float split = 0.004 * uHover * smoothstep(0.35, 0.0, dist) + 0.006 * sin(t * 3.14159);
  vec4 a = vec4(texture2D(uTex1, uv1 + vec2(split, 0.0)).r, texture2D(uTex1, uv1).g, texture2D(uTex1, uv1 - vec2(split, 0.0)).b, 1.0);
  vec4 b = vec4(texture2D(uTex2, uv2 + vec2(split, 0.0)).r, texture2D(uTex2, uv2).g, texture2D(uTex2, uv2 - vec2(split, 0.0)).b, 1.0);
  vec4 col = mix(a, b, t);

  // subtle vignette
  float v = smoothstep(1.25, 0.35, length(vUv - 0.5));
  col.rgb *= mix(1.0, 1.0, v);
  gl_FragColor = col;
}
`;

export type HeroGLHandle = { destroy: () => void; setZoom: (z: number) => void };

export function createHeroGL(container: HTMLElement, urls: string[], onFirstFrame?: () => void): HeroGLHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTex1: { value: null as THREE.Texture | null },
    uTex2: { value: null as THREE.Texture | null },
    uImg1: { value: new THREE.Vector2(1, 1) },
    uImg2: { value: new THREE.Vector2(1, 1) },
    uRes: { value: new THREE.Vector2(1, 1) },
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uHover: { value: 0 },
    uZoom: { value: 0 },
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms }));
  scene.add(mesh);

  const loader = new THREE.TextureLoader();
  const textures: THREE.Texture[] = [];
  let current = 0;
  let started = false;

  const size = () => {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(container);

  const imgSize = (t: THREE.Texture) => new THREE.Vector2((t.image as HTMLImageElement).width, (t.image as HTMLImageElement).height);
  const setPair = (a: number, b: number) => {
    uniforms.uTex1.value = textures[a]; uniforms.uImg1.value = imgSize(textures[a]);
    uniforms.uTex2.value = textures[b]; uniforms.uImg2.value = imgSize(textures[b]);
  };

  urls.forEach((u, i) =>
    loader.load(u, (t) => {
      t.colorSpace = THREE.NoColorSpace; // sample raw sRGB so photos show exactly as shot
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      textures[i] = t;
      if (i === 0 && !started) {
        started = true;
        setPair(0, 0);
        onFirstFrame?.();
      }
    })
  );

  // slideshow
  let transitioning = false;
  const next = () => {
    const n = (current + 1) % urls.length;
    if (!textures[n] || transitioning) return;
    transitioning = true;
    setPair(current, n);
    const start = performance.now();
    const dur = 1800;
    const anim = () => {
      const p = Math.min((performance.now() - start) / dur, 1);
      uniforms.uProgress.value = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      if (p < 1) requestAnimationFrame(anim);
      else { current = n; setPair(n, n); uniforms.uProgress.value = 0; transitioning = false; }
    };
    anim();
  };
  const slideTimer = window.setInterval(next, 5200);

  // pointer
  const target = new THREE.Vector2(0.5, 0.5);
  let hoverTarget = 0;
  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    hoverTarget = 1;
  };
  const onLeave = () => { hoverTarget = 0; };
  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerleave', onLeave);

  // render only while visible
  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(container);

  let raf = 0;
  const clock = new THREE.Clock();
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible || !uniforms.uTex1.value) return;
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouse.value.lerp(target, 0.08);
    uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.05;
    renderer.render(scene, camera);
  };
  loop();

  return {
    setZoom: (z: number) => { uniforms.uZoom.value = z; },
    destroy: () => {
      cancelAnimationFrame(raf);
      clearInterval(slideTimer);
      ro.disconnect(); io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      textures.forEach((t) => t?.dispose());
      mesh.geometry.dispose(); (mesh.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
