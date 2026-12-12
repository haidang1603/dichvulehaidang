import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { PortfolioItem } from '../data/siteConfig.ts';
import { createWebGLCardMaterial } from '../lib/webglCardShader.ts';
import { loadPortfolioTextures } from '../lib/webglTextures.ts';

type ClusterMode = 'ring' | 'ribbon' | 'stack' | 'grid' | 'fan' | 'orbit';

interface ProcessWebGLWheelProps {
  items: PortfolioItem[];
  mode: ClusterMode;
}

interface TargetPose {
  x: number;
  y: number;
  z: number;
  rotZ: number;
  scale: number;
  bend: number;
}

function getTargetPose(mode: ClusterMode, idx: number, t: number): TargetPose {
  switch (mode) {
    case 'ring': {
      const a = (idx / 4) * Math.PI * 2 + t * 0.35;
      return {
        x: Math.cos(a) * 1.18,
        y: Math.sin(a) * 0.85,
        z: idx * 0.14,
        rotZ: Math.sin(a) * 0.08,
        scale: 0.88,
        bend: 0.18,
      };
    }
    case 'ribbon': {
      const c = idx - 1.5;
      return {
        x: c * 0.92,
        y: Math.sin(c * 1.1 + t * 0.9) * 0.42,
        z: idx * 0.14,
        rotZ: c * 0.09,
        scale: 0.88,
        bend: 0.42,
      };
    }
    case 'stack': {
      const c = idx - 1.5;
      return {
        x: c * 0.32,
        y: -c * 0.24,
        z: idx * 0.18,
        rotZ: c * 0.05,
        scale: 0.96 - idx * 0.03,
        bend: 0.08,
      };
    }
    case 'grid': {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      return {
        x: (col === 0 ? -1 : 1) * 1.12,
        y: (row === 0 ? 1 : -1) * 0.72,
        z: idx * 0.1,
        rotZ: 0,
        scale: 0.9,
        bend: 0.1,
      };
    }
    case 'fan': {
      const c = idx - 1.5;
      return {
        x: c * 0.65,
        y: -Math.abs(c) * 0.14 + 0.08,
        z: idx * 0.16,
        rotZ: -c * 0.16,
        scale: 0.9,
        bend: 0.06,
      };
    }
    case 'orbit': {
      if (idx === 0) {
        return { x: 0, y: 0, z: 0.45, rotZ: 0, scale: 1.02, bend: 0.08 };
      }
      const a = ((idx - 1) / 3) * Math.PI * 2 + t * 0.42;
      return {
        x: Math.cos(a) * 1.32,
        y: Math.sin(a) * 0.94,
        z: idx * 0.08,
        rotZ: Math.cos(a) * 0.08,
        scale: 0.8,
        bend: 0.18,
      };
    }
  }
}

export function ProcessWebGLWheel({ items, mode }: ProcessWebGLWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<ClusterMode>(mode);
  modeRef.current = mode;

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
    renderer.domElement.className = 'h-full w-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 25);
    camera.position.set(0, 0, 5.6);

    const textureStore = loadPortfolioTextures(items);
    const planeW = 1.76;
    const planeH = planeW / (16 / 9);
    const geometry = new THREE.PlaneGeometry(planeW, planeH, 20, 20);

    const cards = textureStore.entries.map((entry) => {
      const material = createWebGLCardMaterial({
        texture: entry.texture,
        imageAspect: entry.aspect,
        planeWidth: planeW,
        planeHeight: planeH,
        bgColor: entry.bgColor,
        radius: 0.08,
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      return {
        mesh,
        material,
        entry,
        cur: { x: 0, y: 0, z: 0, rotZ: 0, scale: 0.9, bend: 0.1 },
      };
    });

    let pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer = {
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      };
    };
    const handlePointerLeave = () => {
      pointer = { x: 0, y: 0 };
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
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
    let camX = 0;
    let camY = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = (performance.now() - startTime) * 0.001;
      camX += (pointer.x * 0.4 - camX) * 0.08;
      camY += (-pointer.y * 0.3 - camY) * 0.08;
      camera.position.set(camX, camY, 5.6);
      camera.lookAt(0, 0, 0);

      cards.forEach((card, idx) => {
        const target = getTargetPose(modeRef.current, idx, t);
        card.cur.x += (target.x - card.cur.x) * 0.09;
        card.cur.y += (target.y - card.cur.y) * 0.09;
        card.cur.z += (target.z - card.cur.z) * 0.09;
        card.cur.rotZ += (target.rotZ - card.cur.rotZ) * 0.09;
        card.cur.scale += (target.scale - card.cur.scale) * 0.09;
        card.cur.bend += (target.bend - card.cur.bend) * 0.09;

        card.mesh.position.set(card.cur.x, card.cur.y, card.cur.z);
        card.mesh.rotation.set(0, 0, card.cur.rotZ);
        card.mesh.scale.setScalar(card.cur.scale);

        card.material.uniforms.uTexture.value = card.entry.texture;
        card.material.uniforms.uImageAspect.value = card.entry.aspect;
        card.material.uniforms.uTime.value = t;
        card.material.uniforms.uBend.value = card.cur.bend;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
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
  }, [items]);

  return <div ref={containerRef} className="h-full w-full" />;
}
