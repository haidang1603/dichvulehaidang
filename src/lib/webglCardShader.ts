import * as THREE from 'three';

export interface WebGLCardMaterialOptions {
  texture: THREE.Texture;
  imageAspect: number;
  planeWidth: number;
  planeHeight: number;
  bgColor?: THREE.Color;
  radius?: number;
  borderColor?: THREE.Color;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uBend;
  uniform float uVelocity;
  uniform float uPlaneWidth;
  uniform float uPlaneHeight;
  uniform float uTime;

  varying vec2 vUv;
  varying float vCurve;
  varying float vEdge;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float nx = pos.x / max(uPlaneWidth * 0.5, 0.001);
    float ny = pos.y / max(uPlaneHeight * 0.5, 0.001);

    // Cylindrical arc bend along horizontal axis + gentle barrel bow on top/bottom edges
    float quadX = nx * nx;
    pos.z -= uBend * quadX * 0.34;
    pos.y += uBend * quadX * ny * 0.075;

    // Velocity-responsive tilt & ribbon curve during drag/scroll
    pos.z -= uVelocity * nx * 0.14;
    pos.y += uVelocity * nx * ny * 0.03;

    vCurve = quadX;
    vEdge = abs(nx);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  uniform float uRadius;
  uniform float uMode;       // 0 = Tắt, 1 = Loé, 2 = Lăng kính, 3 = Uốn
  uniform float uIntensity;  // 0.0 -> 1.8
  uniform float uTime;
  uniform float uOpacity;
  uniform float uHover;
  uniform vec3 uBgColor;
  uniform vec3 uBorderColor;

  varying vec2 vUv;
  varying float vCurve;
  varying float vEdge;

  float roundedBoxSDF(vec2 centerPos, vec2 halfSize, float radius) {
    vec2 q = abs(centerPos) - halfSize + radius;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
  }

  vec4 sampleContained(vec2 uv) {
    vec2 cUv = uv - 0.5;
    if (uImageAspect > uPlaneAspect) {
      cUv.y *= (uImageAspect / max(uPlaneAspect, 0.001));
    } else {
      cUv.x *= (uPlaneAspect / max(uImageAspect, 0.001));
    }
    vec2 finalUv = cUv + 0.5;

    if (finalUv.x < 0.0 || finalUv.x > 1.0 || finalUv.y < 0.0 || finalUv.y > 1.0) {
      return vec4(uBgColor, 1.0);
    }
    return texture2D(uTexture, finalUv);
  }

  void main() {
    // Aspect-corrected rounded corner mask
    vec2 p = (vUv - 0.5) * vec2(uPlaneAspect, 1.0);
    vec2 halfBox = vec2(uPlaneAspect * 0.5, 0.5);
    float dist = roundedBoxSDF(p, halfBox, uRadius);

    float aa = 0.008;
    float alpha = 1.0 - smoothstep(-aa, aa, dist);
    if (alpha < 0.01) discard;

    vec2 uv = vUv;
    vec3 color = sampleContained(uv).rgb;

    // Mode 2: Lăng kính (RGB Chromatic Aberration + Barrel Warp + Prism Fresnel)
    if (uMode > 1.5 && uMode < 2.5) {
      vec2 centered = uv - 0.5;
      float r2 = dot(centered, centered);
      float k = 0.09 * uIntensity;
      vec2 warpedUv = 0.5 + centered * (1.0 + k * r2);
      vec2 shift = centered * (0.022 * uIntensity) + vec2(0.004 * uIntensity, 0.0);

      float rCh = sampleContained(warpedUv + shift).r;
      float gCh = sampleContained(warpedUv).g;
      float bCh = sampleContained(warpedUv - shift).b;
      color = vec3(rCh, gCh, bCh);

      // Iridescent prism rim reflection
      float sweep = sin((uv.x * 3.5 + uv.y * 2.0) - uTime * 1.4) * 0.5 + 0.5;
      vec3 prismTint = mix(vec3(0.15, 0.82, 0.98), vec3(0.75, 0.35, 0.98), sweep);
      float rim = smoothstep(0.28, 0.72, r2 * 2.4) * 0.38 * uIntensity;
      color = mix(color, color + prismTint * 0.55, clamp(rim, 0.0, 0.65));
    }
    // Mode 1: Loé (Volumetric Glare Sweep + Specular Bloom)
    else if (uMode > 0.5 && uMode < 1.5) {
      float lum = dot(color, vec3(0.299, 0.587, 0.114));
      float bloom = smoothstep(0.45, 0.95, lum) * 0.28 * uIntensity;
      color += color * bloom + vec3(0.10, 0.14, 0.22) * bloom;

      // Animated diagonal light sweep
      float beamPos = fract(uTime * 0.26) * 2.4 - 0.7;
      float diag = (uv.x * 0.8 + uv.y * 0.35);
      float beam = exp(-pow((diag - beamPos) * 5.0, 2.0));
      color += vec3(0.82, 0.91, 1.0) * beam * 0.30 * uIntensity;
    }
    // Mode 3: Uốn (Cylindrical Curve Shading)
    else if (uMode > 2.5) {
      float curveShade = 1.0 - vCurve * 0.12 * min(uIntensity, 1.5);
      float highlight = (1.0 - vEdge) * 0.06 * min(uIntensity, 1.5);
      color = color * curveShade + vec3(highlight);
    }

    // Subtle hover brightness lift
    color += vec3(0.04) * uHover;

    // Crisp hairline border along SDF perimeter
    float borderMask = smoothstep(-0.016, -0.004, dist) * (1.0 - smoothstep(-0.004, 0.006, dist));
    vec3 borderCol = uBorderColor;
    if (uMode > 1.5 && uMode < 2.5) {
      borderCol = mix(vec3(0.22, 0.85, 0.98), vec3(0.92, 0.35, 0.88), vUv.x);
    }
    color = mix(color, borderCol, borderMask * 0.45);

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;

export function createWebGLCardMaterial({
  texture,
  imageAspect,
  planeWidth,
  planeHeight,
  bgColor = new THREE.Color('#F5F5F7'),
  radius = 0.075,
  borderColor = new THREE.Color('#111111'),
}: WebGLCardMaterialOptions): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: true,
    uniforms: {
      uTexture: { value: texture },
      uImageAspect: { value: imageAspect },
      uPlaneAspect: { value: planeWidth / planeHeight },
      uPlaneWidth: { value: planeWidth },
      uPlaneHeight: { value: planeHeight },
      uRadius: { value: radius },
      uBend: { value: 0 },
      uVelocity: { value: 0 },
      uMode: { value: 0 },
      uIntensity: { value: 1 },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uHover: { value: 0 },
      uBgColor: { value: bgColor },
      uBorderColor: { value: borderColor },
    },
  });
}
