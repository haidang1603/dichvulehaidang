import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MotionValue } from 'framer-motion';
import type { PortfolioItem } from '../data/siteConfig.ts';
import { createWebGLCardMaterial } from '../lib/webglCardShader.ts';
import { loadPortfolioTextures } from '../lib/webglTextures.ts';

interface PortfolioWebGLStageProps {
  items: PortfolioItem[];
  scrollProgress: MotionValue<number>;
  onSelectItem: (item: PortfolioItem) => void;
}

interface Pose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  bend: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function getPoseForProgress(idx: number, p: number): Pose {
  const centered = idx - 2.5;

  // Phase 1: Curved 3D Cylindrical Ribbon
  const p1: Pose = {
    x: centered * 1.56 + (0.18 - Math.min(p, 0.36)) * 2.1,
    y: -centered * centered * 0.08 + 0.25,
    z: -centered * centered * 0.22,
    rotX: 0.04,
    rotY: -centered * 0.16,
    rotZ: -centered * 0.03,
    scale: 0.94,
    bend: 0.65,
  };

  // Phase 2: Angled 3x2 Isometric Wall
  const col = idx % 3;
  const row = Math.floor(idx / 3);
  const p2: Pose = {
    x: (col - 1) * 2.15 + (row === 1 ? 0.2 : -0.2),
    y: (0.5 - row) * 1.32 + 0.1,
    z: (col - 1) * -0.14 + (row === 0 ? 0.12 : -0.12),
    rotX: 0.14,
    rotY: -0.2,
    rotZ: -0.04,
    scale: 0.92,
    bend: 0.14,
  };

  // Phase 3: Centered 3D Fanned Card Deck (clean stepped z prevents plane slicing)
  const p3: Pose = {
    x: centered * 0.56,
    y: -Math.abs(centered) * 0.1 + 0.18,
    z: idx * 0.09,
    rotX: 0,
    rotY: 0,
    rotZ: -centered * 0.12,
    scale: 0.98,
    bend: 0.06,
  };

  if (p < 0.38) {
    const t = smoothstep(0.18, 0.38, p);
    return {
      x: lerp(p1.x, p2.x, t),
      y: lerp(p1.y, p2.y, t),
      z: lerp(p1.z, p2.z, t),
      rotX: lerp(p1.rotX, p2.rotX, t),
      rotY: lerp(p1.rotY, p2.rotY, t),
      rotZ: lerp(p1.rotZ, p2.rotZ, t),
      scale: lerp(p1.scale, p2.scale, t),
      bend: lerp(p1.bend, p2.bend, t),
    };
  }

  const t = smoothstep(0.55, 0.78, p);
  return {
    x: lerp(p2.x, p3.x, t),
    y: lerp(p2.y, p3.y, t),
    z: lerp(p2.z, p3.z, t),
    rotX: lerp(p2.rotX, p3.rotX, t),
    rotY: lerp(p2.rotY, p3.rotY, t),
    rotZ: lerp(p2.rotZ, p3.rotZ, t),
    scale: lerp(p2.scale, p3.scale, t),
    bend: lerp(p2.bend, p3.bend, t),
  };
}

export function PortfolioWebGLStage({
  items,
  scrollProgress,
  onSelectItem,
}: PortfolioWebGLStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectItem);
  onSelectRef.current = onSelectItem;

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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
    camera.position.set(0, 0, 7.0);

    const textureStore = loadPortfolioTextures(items);
    const planeW = 1.92;
    const planeH = planeW / (16 / 9);
    const geometry = new THREE.PlaneGeometry(planeW, planeH, 28, 28);

    const cards = textureStore.entries.map((entry, idx) => {
      const material = createWebGLCardMaterial({
        texture: entry.texture,
        imageAspect: entry.aspect,
        planeWidth: planeW,
        planeHeight: planeH,
        bgColor: entry.bgColor,
        radius: 0.08,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.index = idx;
      scene.add(mesh);
      return { mesh, material, entry, hover: 0 };
    });

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    let hoveredIdx = -1;
    let pointerOffset = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(nx, ny);
      pointerOffset = { x: nx * 0.5, y: ny * 0.5 };
    };

    const handlePointerLeave = () => {
      pointerNdc.set(99, 99);
      hoveredIdx = -1;
      renderer.domElement.style.cursor = 'default';
    };

    const handleClick = () => {
      if (hoveredIdx >= 0 && items[hoveredIdx]) {
        onSelectRef.current(items[hoveredIdx]);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('click', handleClick);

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
    let smoothP = scrollProgress.get();
    let lastP = smoothP;
    let smoothCamX = 0;
    let smoothCamY = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = (performance.now() - startTime) * 0.001;
      const targetP = scrollProgress.get();
      smoothP += (targetP - smoothP) * 0.1;
      const vel = Math.max(-1.2, Math.min(1.2, (smoothP - lastP) * 40));
      lastP = smoothP;

      smoothCamX += (pointerOffset.x * 0.45 - smoothCamX) * 0.08;
      smoothCamY += (pointerOffset.y * 0.25 - smoothCamY) * 0.08;
      camera.position.set(smoothCamX, smoothCamY, 7.0);
      camera.lookAt(0, 0, 0);

      // Raycast hover check
      if (Math.abs(pointerNdc.x) <= 1 && Math.abs(pointerNdc.y) <= 1) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh));
        hoveredIdx = hits.length > 0 ? (hits[0].object.userData.index as number) : -1;
        renderer.domElement.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default';
      }

      cards.forEach((card, idx) => {
        const pose = getPoseForProgress(idx, smoothP);
        const isHov = idx === hoveredIdx ? 1 : 0;
        card.hover += (isHov - card.hover) * 0.14;

        card.mesh.position.set(pose.x, pose.y + card.hover * 0.1, pose.z + card.hover * 0.18);
        card.mesh.rotation.set(pose.rotX, pose.rotY, pose.rotZ);
        card.mesh.scale.setScalar(pose.scale + card.hover * 0.06);

        card.material.uniforms.uTexture.value = card.entry.texture;
        card.material.uniforms.uImageAspect.value = card.entry.aspect;
        card.material.uniforms.uTime.value = t;
        card.material.uniforms.uBend.value = pose.bend;
        card.material.uniforms.uVelocity.value = vel;
        card.material.uniforms.uHover.value = card.hover;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('click', handleClick);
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
  }, [items, scrollProgress]);

  return <div ref={containerRef} className="relative h-full w-full" />;
}
