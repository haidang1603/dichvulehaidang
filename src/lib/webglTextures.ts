import * as THREE from 'three';
import type { CoreServiceType, PortfolioItem } from '../data/siteConfig.ts';

export interface PortfolioTextureEntry {
  id: string;
  texture: THREE.Texture;
  aspect: number;
  isVideo: boolean;
  bgColor: THREE.Color;
}

export interface PortfolioTextureStore {
  entries: PortfolioTextureEntry[];
  dispose: () => void;
}

function createPlaceholderTexture(
  category: CoreServiceType,
  accentHex: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    if (category === 'video') {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, 640, 360);

      const grad = ctx.createRadialGradient(440, 120, 10, 440, 120, 220);
      grad.addColorStop(0, `${accentHex}55`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 640, 360);

      // Center play circle
      ctx.beginPath();
      ctx.arc(320, 170, 38, 0, Math.PI * 2);
      ctx.fillStyle = accentHex;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(310, 152);
      ctx.lineTo(340, 170);
      ctx.lineTo(310, 188);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Timeline bars
      ctx.fillStyle = accentHex;
      ctx.fillRect(48, 304, 180, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(238, 304, 240, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(488, 304, 104, 10);
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 640, 360);
      ctx.fillStyle = '#F5F5F7';
      ctx.fillRect(24, 24, 592, 312);

      // Minimal wireframe bars
      ctx.fillStyle = '#111111';
      ctx.fillRect(60, 88, 280, 22);
      ctx.fillStyle = '#D4D4D8';
      ctx.fillRect(60, 128, 190, 16);

      ctx.fillStyle = accentHex;
      ctx.fillRect(60, 184, 340, 96);
      ctx.fillStyle = '#E5E5E7';
      ctx.fillRect(420, 184, 150, 96);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

/**
 * Loads real images and muted looping MP4 videos as Three.js textures,
 * preserving natural aspect ratios and cleaning up all GPU/DOM handles on dispose.
 */
export function loadPortfolioTextures(items: PortfolioItem[]): PortfolioTextureStore {
  const loader = new THREE.TextureLoader();
  const createdVideos: HTMLVideoElement[] = [];
  const disposableTextures = new Set<THREE.Texture>();

  const entries: PortfolioTextureEntry[] = items.map((item) => {
    const fallbackTex = createPlaceholderTexture(item.category, item.accentColor);
    disposableTextures.add(fallbackTex);

    const entry: PortfolioTextureEntry = {
      id: item.id,
      texture: fallbackTex,
      aspect: 16 / 9,
      isVideo: Boolean(item.videoUrl),
      bgColor: new THREE.Color(item.videoUrl ? '#111111' : '#F5F5F7'),
    };

    if (item.videoUrl) {
      const video = document.createElement('video');
      video.src = item.videoUrl;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = 'auto';
      video.crossOrigin = 'anonymous';
      createdVideos.push(video);

      const attachVideoTexture = () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          entry.aspect = video.videoWidth / video.videoHeight;
        }
        const vTex = new THREE.VideoTexture(video);
        vTex.colorSpace = THREE.SRGBColorSpace;
        vTex.minFilter = THREE.LinearFilter;
        vTex.magFilter = THREE.LinearFilter;
        vTex.generateMipmaps = false;
        disposableTextures.add(vTex);
        entry.texture = vTex;
        video.play().catch(() => {
          // Ignore autoplay restriction if triggered silently
        });
      };

      video.addEventListener('loadeddata', attachVideoTexture, { once: true });
      video.load();
    } else if (item.imageUrl) {
      loader.load(
        item.imageUrl,
        (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = THREE.LinearFilter;
          loadedTex.magFilter = THREE.LinearFilter;
          loadedTex.generateMipmaps = false;
          const img = loadedTex.image as { width?: number; height?: number } | undefined;
          if (img?.width && img?.height) {
            entry.aspect = img.width / img.height;
          }
          disposableTextures.add(loadedTex);
          entry.texture = loadedTex;
        },
        undefined,
        () => {
          // Keep clean fallback placeholder on error
        },
      );
    }

    return entry;
  });

  const dispose = () => {
    createdVideos.forEach((video) => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
    disposableTextures.forEach((tex) => tex.dispose());
    disposableTextures.clear();
  };

  return { entries, dispose };
}
