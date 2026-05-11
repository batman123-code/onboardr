"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

interface ShaderAnimationProps {
  className?: string;
  height?: string;
  /**
   * Tints of the wave field. Provide hex colors.
   */
  palette?: [string, string, string];
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;

  varying vec2 vUv;

  // Hash + value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(in vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(
      mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
      mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x),
      u.y
    );
  }
  float fbm(in vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (vUv - 0.5);
    uv.x *= uResolution.x / uResolution.y;

    float t = uTime * 0.18;

    vec2 p = uv * 2.4;
    p += 0.6 * vec2(sin(t * 0.7), cos(t * 0.5));
    p += (uMouse - 0.5) * 0.7;

    float n = fbm(p + vec2(t, -t * 0.7));
    float n2 = fbm(p * 1.6 - vec2(t * 0.4, t * 0.6) + n);
    float ridges = pow(abs(sin(n2 * 6.2831 + t * 1.4)), 2.0);

    float core = smoothstep(0.65, 0.0, length(uv) - 0.05);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.85, n2));
    col = mix(col, uColorC, ridges * 0.55);
    col += vec3(0.6, 0.5, 1.0) * core * 0.4;

    // soft vignette
    float v = smoothstep(1.05, 0.0, length(uv));
    col *= mix(0.55, 1.0, v);

    // subtle scanlines
    col -= 0.025 * sin((vUv.y) * uResolution.y * 1.4);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  const m = hex.replace("#", "");
  const v = parseInt(
    m.length === 3
      ? m.split("").map((c) => c + c).join("")
      : m,
    16
  );
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

export function ShaderAnimation({
  className,
  height = "h-[60vh]",
  palette = ["#6366f1", "#d946ef", "#22d3ee"],
}: ShaderAnimationProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const [a, b, c] = palette;
    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(mount.clientWidth, mount.clientHeight),
      },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uColorA: { value: new THREE.Vector3(...hexToRgb(a)) },
      uColorB: { value: new THREE.Vector3(...hexToRgb(b)) },
      uColorC: { value: new THREE.Vector3(...hexToRgb(c)) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let raf = 0;
    const start = performance.now();

    const onMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      uniforms.uMouse.value.set(
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height
      );
    };

    const tick = (t: number) => {
      uniforms.uTime.value = (t - start) * 0.001;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(mount);
    mount.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mount.removeEventListener("mousemove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [palette]);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-white/[0.06]",
        height,
        className
      )}
    />
  );
}
