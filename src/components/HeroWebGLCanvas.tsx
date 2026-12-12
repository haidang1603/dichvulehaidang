import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MotionValue } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '../data/siteConfig.ts';
import { createWebGLCardMaterial } from '../lib/webglCardShader.ts';
import { loadPortfolioTextures } from '../lib/webglTextures.ts';

interface HeroWebGLCanvasProps {
  scrollProgress: MotionValue<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface HeroSlot {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotZ: number;
  rotX: number;
  scale: number;
}

const HERO_SLOTS: HeroSlot[] = [
  // Upper arc (4 cards)
  { x: -2.95, y: 1.56, z: -0.35, rotY: 0.24, rotZ: 0.14, rotX: 0.08, scale: 0.88 },
  { x: -1.02, y: 1.78, z: -0.75, rotY: 0.09, rotZ: 0.05, rotX: 0.1, scale: 0.82 },
  { x: 1.02, y: 1.78, z: -0.75, rotY: -0.09, rotZ: -0.05, rotX: 0.1, scale: 0.82 },
  { x: 2.95, y: 1.56, z: -0.35, rotY: -0.24, rotZ: -0.14, rotX: 0.08, scale: 0.88 },
  // Lower arc (4 cards)
  { x: -2.98, y: -1.52, z: -0.25, rotY: 0.26, rotZ: -0.12, rotX: -0.08, scale: 0.88 },
  { x: -1.05, y: -1.76, z: -0.68, rotY: 0.1, rotZ: -0.05, rotX: -0.1, scale: 0.82 },
  { x: 1.05, y: -1.76, z: -0.68, rotY: -0.1, rotZ: 0.05, rotX: -0.1, scale: 0.82 },
  { x: 2.98, y: -1.52, z: -0.25, rotY: -0.26, rotZ: 0.12, rotX: -0.08, scale: 0.88 },
];

export function HeroWebGLCanvas({ scrollProgress, pointerRef }: HeroWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'h-full w-full pointer-events-none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
    camera.position.set(0, 0, 7.2);

    const items = PORTFOLIO_ITEMS.slice(0, 8);
    const textureStore = loadPortfolioTextures(items);

    const planeW = 1.68;
    const planeH = planeW / (16 / 9);
    const geometry = new THREE.PlaneGeometry(planeW, planeH, 24, 24);

    const meshes = textureStore.entries.map((entry, idx) => {
      const material = createWebGLCardMaterial({
        texture: entry.texture,
        imageAspect: entry.aspect,
        planeWidth: planeW,
        planeHeight: planeH,
        bgColor: entry.bgColor,
        radius: 0.08,
      });
      const mesh = new THREE.Mesh(geometry, material);
      const slot = HERO_SLOTS[idx];
      mesh.position.set(slot.x, slot.y, slot.z);
      mesh.rotation.set(slot.rotX, slot.rotY, slot.rotZ);
      mesh.scale.setScalar(slot.scale);
      scene.add(mesh);
      return { mesh, material, entry, slot };
    });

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
    let smoothScroll = 0;
    let smoothPx = 0;
    let smoothPy = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = (performance.now() - startTime) * 0.001;
      const targetScroll = scrollProgress.get();
      smoothScroll += (targetScroll - smoothScroll) * 0.1;

      smoothPx += (pointerRef.current.x - smoothPx) * 0.08;
      smoothPy += (pointerRef.current.y - smoothPy) * 0.08;

      camera.position.x = smoothPx * 0.55;
      camera.position.y = -smoothPy * 0.35;
      camera.position.z = 7.2 - smoothScroll * 1.4;
      camera.lookAt(0, 0, 0);

      meshes.forEach(({ mesh, material, entry, slot }, idx) => {
        const floatY = Math.sin(t * 1.15 + idx * 0.9) * 0.065;
        const floatRot = Math.cos(t * 0.9 + idx * 0.7) * 0.025;

        const burst = smoothScroll * 1.45;
        mesh.position.x = slot.x * (1 + burst * 0.72);
        mesh.position.y = slot.y * (1 + burst * 0.55) + floatY;
        mesh.position.z = slot.z + burst * (idx % 2 === 0 ? 1.8 : 1.15);

        mesh.rotation.x = slot.rotX + smoothPy * 0.08;
        mesh.rotation.y = slot.rotY - smoothPx * 0.1;
        mesh.rotation.z = slot.rotZ + floatRot + smoothScroll * (slot.rotZ * 0.6);

        const s = slot.scale * (1 + burst * 0.14);
        mesh.scale.setScalar(s);

        material.uniforms.uTexture.value = entry.texture;
        material.uniforms.uImageAspect.value = entry.aspect;
        material.uniforms.uTime.value = t;
        material.uniforms.uBend.value = 0.25 + smoothScroll * 0.6;
        material.uniforms.uMode.value = smoothScroll > 0.1 ? 2.0 : 3.0;
        material.uniforms.uIntensity.value =
          smoothScroll > 0.1 ? Math.min(1.1, smoothScroll * 1.4) : 0.55;
        material.uniforms.uOpacity.value = Math.max(0.08, 1.0 - smoothScroll * 0.95);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      resizeObs.disconnect();
      io.disconnect();
      geometry.dispose();
      meshes.forEach(({ material }) => material.dispose());
      textureStore.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef, scrollProgress]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden lg:block"
    />
  );
}
