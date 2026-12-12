import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { PORTFOLIO_ITEMS } from '../data/siteConfig.ts';
import { createWebGLCardMaterial } from '../lib/webglCardShader.ts';
import { loadPortfolioTextures } from '../lib/webglTextures.ts';
import { KineticHeading } from './KineticHeading.tsx';

type EffectMode = 'off' | 'glow' | 'prism' | 'bend';

const EFFECT_MODES: { id: EffectMode; label: string; shaderId: number }[] = [
  { id: 'off', label: 'Tắt', shaderId: 0 },
  { id: 'glow', label: 'Loé', shaderId: 1 },
  { id: 'prism', label: 'Lăng kính', shaderId: 2 },
  { id: 'bend', label: 'Uốn', shaderId: 3 },
];

export function VisualFXPlayground() {
  const [effect, setEffect] = useState<EffectMode>('bend');
  const [intensity, setIntensity] = useState(110);

  const canvasHostRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<EffectMode>(effect);
  const intensityRef = useRef<number>(intensity);
  effectRef.current = effect;
  intensityRef.current = intensity;

  const showcaseItems = useMemo(
    () => [
      PORTFOLIO_ITEMS[0],
      PORTFOLIO_ITEMS[2],
      PORTFOLIO_ITEMS[4],
      PORTFOLIO_ITEMS[6],
      PORTFOLIO_ITEMS[1],
      PORTFOLIO_ITEMS[5],
    ],
    [],
  );

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'h-full w-full block cursor-grab active:cursor-grabbing touch-pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
    camera.position.set(0, 0, 6.4);

    const textureStore = loadPortfolioTextures(showcaseItems);
    const planeW = 2.04;
    const planeH = planeW / (16 / 9);
    const geometry = new THREE.PlaneGeometry(planeW, planeH, 32, 32);

    const cards = textureStore.entries.map((entry) => {
      const material = createWebGLCardMaterial({
        texture: entry.texture,
        imageAspect: entry.aspect,
        planeWidth: planeW,
        planeHeight: planeH,
        bgColor: entry.bgColor,
        radius: 0.08,
        borderColor: new THREE.Color('#FFFFFF'),
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      return { mesh, material, entry };
    });

    // Drag-to-orbit + inertial velocity state
    let scrollOffset = 0;
    let velocity = 0;
    let isDragging = false;
    let lastClientX = 0;
    let pointerTilt = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerTilt = {
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      };
      if (!isDragging) return;
      const dx = e.clientX - lastClientX;
      lastClientX = e.clientX;
      const delta = dx * 0.011;
      scrollOffset += delta;
      velocity = delta * 8;
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    const handlePointerLeave = () => {
      pointerTilt = { x: 0, y: 0 };
      isDragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointercancel', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    let resizeRaf = 0;
    const handleResize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();

    const resizeObs = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(handleResize);
    });
    resizeObs.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    let rafId = 0;
    let smoothIntensity = intensityRef.current / 100;
    let smoothBend = 0.9;
    let camX = 0;
    let camY = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const spacing = 2.38;
    const totalSpan = cards.length * spacing;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const t = (now - startTime) * 0.001;

      if (!isDragging) {
        scrollOffset += (-0.28 + velocity) * dt;
        velocity *= 0.92;
      } else {
        velocity *= 0.85;
      }

      const modeObj =
        EFFECT_MODES.find((m) => m.id === effectRef.current) ?? EFFECT_MODES[3];
      const targetIntensity = effectRef.current === 'off' ? 0 : intensityRef.current / 100;
      smoothIntensity += (targetIntensity - smoothIntensity) * 0.1;

      const targetBend =
        effectRef.current === 'off'
          ? 0
          : effectRef.current === 'bend'
            ? 0.95 * smoothIntensity
            : effectRef.current === 'prism'
              ? 0.35 * smoothIntensity
              : 0.25 * smoothIntensity;
      smoothBend += (targetBend - smoothBend) * 0.1;

      camX += (pointerTilt.x * 0.5 - camX) * 0.08;
      camY += (-pointerTilt.y * 0.32 - camY) * 0.08;
      camera.position.set(camX, camY, 6.4);
      camera.lookAt(0, 0, 0);

      cards.forEach((card, idx) => {
        // Wrap smoothly around [-totalSpan/2, +totalSpan/2]
        let x = ((idx * spacing + scrollOffset) % totalSpan + totalSpan) % totalSpan;
        if (x > totalSpan * 0.5) x -= totalSpan;

        const arcStrength = effectRef.current === 'off' ? 0 : Math.min(1.4, 0.4 + smoothBend * 0.7);
        const z = -x * x * 0.11 * arcStrength;
        const rotY = -x * 0.19 * arcStrength;
        const y = Math.sin(t * 1.1 + idx * 0.8) * 0.04;

        // Smooth edge fade outside horizontal view
        const edgeFade = Math.max(0, Math.min(1, 1 - Math.abs(x) / (totalSpan * 0.52)));

        card.mesh.position.set(x, y, z);
        card.mesh.rotation.set(0, rotY, 0);

        card.material.uniforms.uTexture.value = card.entry.texture;
        card.material.uniforms.uImageAspect.value = card.entry.aspect;
        card.material.uniforms.uTime.value = t;
        card.material.uniforms.uMode.value = modeObj.shaderId;
        card.material.uniforms.uIntensity.value = smoothIntensity;
        card.material.uniforms.uBend.value = smoothBend;
        card.material.uniforms.uVelocity.value = Math.max(-1.2, Math.min(1.2, velocity * 1.8));
        card.material.uniforms.uOpacity.value = edgeFade;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointercancel', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      resizeObs.disconnect();
      io.disconnect();
      geometry.dispose();
      cards.forEach(({ material }) => material.dispose());
      textureStore.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [showcaseItems]);

  return (
    <section className="border-t border-[#E5E5E7] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              WebGL Shader &amp; Hậu kỳ
            </span>
            <KineticHeading
              as="h2"
              lines={[{ text: 'Uốn theo ý bạn' }]}
              className="mt-3 text-4xl font-bold text-[#111111] sm:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#71717A]">
            Kéo ngang dải thẻ 3D hoặc chuyển đổi trực tiếp giữa các hiệu ứng quang học WebGL thời gian thực ngay bên dưới.
          </p>
        </div>

        {/* 3D Interactive WebGL Shader Showcase Container */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#E5E5E7] bg-[#111111]">
          {/* Radial dark ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                effect === 'glow'
                  ? 'radial-gradient(circle at 50% 45%, rgba(96,165,250,0.28), rgba(139,92,246,0.16) 45%, transparent 72%)'
                  : effect === 'prism'
                    ? 'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.22), rgba(217,70,239,0.14) 45%, transparent 72%)'
                    : 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), transparent 65%)',
            }}
          />

          <div
            ref={canvasHostRef}
            className="relative z-10 h-[360px] w-full sm:h-[430px]"
          />

          {/* Floating Frosted Control Bar */}
          <div className="relative z-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 bg-black/35 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:px-8">
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 backdrop-blur-md">
              {EFFECT_MODES.map((m) => {
                const active = effect === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEffect(m.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-[#111111]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}

              <div className="flex items-center gap-2.5 px-3 text-xs text-white/85">
                <span className="tabular-nums whitespace-nowrap">Mức độ {intensity}%</span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={intensity}
                  disabled={effect === 'off'}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  aria-label="Điều chỉnh cường độ hiệu ứng"
                  className="h-1.5 w-24 cursor-pointer accent-white disabled:opacity-40"
                />
              </div>
            </div>

            <span className="text-xs text-white/60">
              Kéo ngang để xoay dải thẻ 3D · Chọn chế độ và kéo thanh mức độ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
