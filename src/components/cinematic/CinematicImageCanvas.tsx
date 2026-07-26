"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ShaderMaterial, TextureLoader, Vector2 } from "three";
import type { MutableRefObject } from "react";
import type { PerformanceTier } from "./usePerformanceTier";

export type CinematicVisualState = {
  sceneFrom: number;
  sceneTo: number;
  blend: number;
  sceneProgress: number;
  coreProgress: number;
  journeyProgress: number;
  scrollEnergy: number;
  finalFade: number;
};

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform sampler2D uHero;
  uniform sampler2D uOpen;
  uniform sampler2D uSystems;
  uniform sampler2D uAura;
  uniform sampler2D uSites;
  uniform sampler2D uCases;
  uniform sampler2D uFinal;
  uniform float uSceneFrom;
  uniform float uSceneTo;
  uniform float uBlend;
  uniform float uSceneProgress;
  uniform float uCoreProgress;
  uniform float uJourneyProgress;
  uniform float uTime;
  uniform float uScrollEnergy;
  uniform float uFinalFade;
  uniform float uEffectStrength;
  uniform float uViewportAspect;
  uniform float uTextureAspect;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float sceneLuma(vec3 color) {
    return dot(color, vec3(0.2126, 0.7152, 0.0722));
  }

  vec2 coverUv(vec2 uv) {
    vec2 ratio = vec2(
      min(uViewportAspect / uTextureAspect, 1.0),
      min(uTextureAspect / uViewportAspect, 1.0)
    );
    return uv * ratio + (1.0 - ratio) * 0.5;
  }

  vec2 rotateUv(vec2 uv, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    mat2 rotation = mat2(c, -s, s, c);
    return rotation * (uv - 0.5) + 0.5;
  }

  vec2 cameraUv(vec2 uv, float scene) {
    float travel = uSceneProgress;
    float direction = mod(scene, 2.0) < 1.0 ? -1.0 : 1.0;
    float push = mix(1.09, 1.018, smoothstep(0.0, 0.58, travel));
    push = mix(push, 1.055, smoothstep(0.72, 1.0, travel));

    if (scene > 5.5) {
      push = mix(1.14, 1.015, smoothstep(0.0, 0.84, travel));
      uv.y += mix(-0.045, 0.012, travel);
    }

    uv = (uv - 0.5) / push + 0.5;
    uv.x += direction * mix(-0.018, 0.014, travel);
    uv.y += mix(0.012, -0.01, travel);
    uv.x += (uv.y - 0.5) * direction * 0.012;
    uv = rotateUv(uv, direction * mix(-0.012, 0.015, travel));
    uv += uPointer * mix(0.006, 0.0025, travel);
    return uv;
  }

  vec3 textureForScene(float scene, vec2 uv) {
    if (scene < 0.5) return texture2D(uHero, uv).rgb;
    if (scene < 1.5) return texture2D(uOpen, uv).rgb;
    if (scene < 2.5) return texture2D(uSystems, uv).rgb;
    if (scene < 3.5) return texture2D(uAura, uv).rgb;

    if (scene < 4.5) {
      float focus = 0.0016 * sin(uSceneProgress * 3.14159265);
      vec3 sites;
      sites.r = texture2D(uSites, uv + vec2(focus, 0.0)).r;
      sites.g = texture2D(uSites, uv).g;
      sites.b = texture2D(uSites, uv - vec2(focus, 0.0)).b;
      return sites;
    }

    if (scene < 5.5) return texture2D(uCases, uv).rgb;
    return texture2D(uFinal, uv).rgb;
  }

  vec3 energizeScene(vec3 color, vec2 uv, float scene) {
    float brightMaterial = smoothstep(0.2, 0.72, sceneLuma(color));
    float pulse = 0.5 + 0.5 * sin(uTime * 1.08 + uv.x * 3.2 + uv.y * 2.4);
    float systemScene = 1.0 - step(0.5, abs(scene - 2.0));
    float auraScene = 1.0 - step(0.5, abs(scene - 3.0));
    float finalScene = 1.0 - step(0.5, abs(scene - 6.0));

    float conduitSweep = smoothstep(
      0.045,
      0.0,
      abs((uv.x + uv.y * 0.42) - fract(uSceneProgress * 1.28) * 1.42)
    );
    color += vec3(0.16, 0.2, 0.54) *
      conduitSweep *
      brightMaterial *
      systemScene *
      0.34;

    float auraRadius = distance(uv, vec2(0.45, 0.52));
    float auraEnergy = smoothstep(0.42, 0.04, auraRadius) * brightMaterial;
    color += vec3(0.22, 0.12, 0.54) *
      auraEnergy *
      auraScene *
      mix(0.08, 0.19, pulse);

    vec2 specularCenter = vec2(0.5) + vec2(uPointer.x, -uPointer.y) * 0.28;
    float pointerSpecular =
      smoothstep(0.3, 0.02, distance(uv, specularCenter)) *
      brightMaterial *
      uEffectStrength;
    color += vec3(0.16, 0.12, 0.42) *
      pointerSpecular *
      mix(0.018, 0.038, uScrollEnergy);

    float internalEnergy =
      brightMaterial *
      (0.012 + pulse * 0.014 + uScrollEnergy * 0.032) *
      uEffectStrength;
    color += vec3(0.1, 0.055, 0.28) * internalEnergy;

    color *= 1.0 + finalScene * smoothstep(0.2, 0.7, uSceneProgress) * 0.1;
    color *= 1.0 - finalScene * uFinalFade * 0.46;
    return color;
  }

  void main() {
    vec2 baseUv = coverUv(vUv);
    vec2 fromUv = cameraUv(baseUv, uSceneFrom);
    vec2 toUv = cameraUv(baseUv, uSceneTo);

    float transitionRefraction =
      sin((baseUv.y + uBlend) * 42.0) *
      mix(0.0018, 0.00235, uScrollEnergy * uEffectStrength) *
      sin(uBlend * 3.14159265);
    toUv += vec2(transitionRefraction, -transitionRefraction * 0.45);

    vec3 fromColor = energizeScene(
      textureForScene(uSceneFrom, fromUv),
      fromUv,
      uSceneFrom
    );
    vec3 toColor = energizeScene(
      textureForScene(uSceneTo, toUv),
      toUv,
      uSceneTo
    );

    float organicNoise = hash(floor(baseUv * 62.0)) * 0.08;
    float sweep = baseUv.x * 0.48 + baseUv.y * 0.52;
    float transitionMask = smoothstep(
      0.0,
      0.18,
      uBlend * 1.28 - sweep * 0.82 + organicNoise - 0.1
    );
    transitionMask *= smoothstep(0.01, 0.08, uBlend);

    vec3 color = mix(fromColor, toColor, transitionMask);
    float travellingLight = smoothstep(
      0.026,
      0.0,
      abs(sweep - mix(-0.16, 1.2, uBlend))
    );
    color += vec3(0.24, 0.2, 0.6) * travellingLight * 0.2;
    color *= 1.0 + uScrollEnergy * 0.018 * uEffectStrength;

    float edgeVignette = smoothstep(0.92, 0.3, distance(vUv, vec2(0.5)));
    color *= mix(0.78, 1.02, edgeVignette);
    color *= mix(0.9, 1.035, smoothstep(0.0, 0.88, uCoreProgress));

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ImagePlane({
  visualStateRef,
  pointerRef,
  mobile,
  onReady,
}: {
  visualStateRef: MutableRefObject<CinematicVisualState>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  mobile: boolean;
  onReady: () => void;
}) {
  const { viewport } = useThree();
  const suffix = mobile ? "-mobile.webp" : ".webp";
  const [hero, open, systems, aura, sites, cases, final] = useLoader(
    TextureLoader,
    [
      `/cinematic/core-hero${suffix}`,
      `/cinematic/core-open${suffix}`,
      `/cinematic/systems-automation${suffix}`,
      `/cinematic/aura-intelligence${suffix}`,
      `/cinematic/sites-experiences${suffix}`,
      `/cinematic/cases-gallery${suffix}`,
      `/cinematic/final-structure${suffix}`,
    ],
  );

  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uHero: { value: hero },
      uOpen: { value: open },
      uSystems: { value: systems },
      uAura: { value: aura },
      uSites: { value: sites },
      uCases: { value: cases },
      uFinal: { value: final },
      uSceneFrom: { value: 0 },
      uSceneTo: { value: 1 },
      uBlend: { value: 0 },
      uSceneProgress: { value: 0 },
      uCoreProgress: { value: 0 },
      uJourneyProgress: { value: 0 },
      uTime: { value: 0 },
      uScrollEnergy: { value: 0 },
      uFinalFade: { value: 0 },
      uEffectStrength: { value: mobile ? 0.62 : 1 },
      uViewportAspect: { value: viewport.width / viewport.height },
      uTextureAspect: { value: 1672 / 941 },
      uPointer: { value: new Vector2() },
    }),
    [
      aura,
      cases,
      final,
      hero,
      mobile,
      open,
      sites,
      systems,
      viewport.height,
      viewport.width,
    ],
  );
  const elapsedRef = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.webglReady = "true";
    window.dispatchEvent(new Event("dc:webgl-ready"));
    onReady();
  }, [onReady]);

  useFrame((_, delta) => {
    const material = materialRef.current;
    if (!material) return;
    const state = visualStateRef.current;
    const damp = 0.072;
    elapsedRef.current += Math.min(delta, 0.05);

    material.uniforms.uSceneFrom.value = state.sceneFrom;
    material.uniforms.uSceneTo.value = state.sceneTo;
    material.uniforms.uBlend.value +=
      (state.blend - material.uniforms.uBlend.value) * damp;
    material.uniforms.uSceneProgress.value +=
      (state.sceneProgress - material.uniforms.uSceneProgress.value) * damp;
    material.uniforms.uCoreProgress.value +=
      (state.coreProgress - material.uniforms.uCoreProgress.value) * damp;
    material.uniforms.uJourneyProgress.value +=
      (state.journeyProgress - material.uniforms.uJourneyProgress.value) * 0.05;
    material.uniforms.uTime.value = elapsedRef.current;
    material.uniforms.uScrollEnergy.value +=
      (state.scrollEnergy - material.uniforms.uScrollEnergy.value) * 0.12;
    material.uniforms.uFinalFade.value +=
      (state.finalFade - material.uniforms.uFinalFade.value) * 0.1;
    material.uniforms.uPointer.value.x +=
      (pointerRef.current.x - material.uniforms.uPointer.value.x) * 0.06;
    material.uniforms.uPointer.value.y +=
      (pointerRef.current.y - material.uniforms.uPointer.value.y) * 0.06;
    material.uniforms.uViewportAspect.value = viewport.width / viewport.height;
    state.scrollEnergy *= Math.pow(0.045, Math.min(delta, 0.05));
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

function MobileFrameBudget({ enabled }: { enabled: boolean }) {
  const setDpr = useThree((state) => state.setDpr);
  const sampleRef = useRef({ frames: 0, elapsed: 0, dpr: 1 });

  useFrame((_, delta) => {
    if (!enabled) return;

    const sample = sampleRef.current;
    sample.frames += 1;
    sample.elapsed += Math.min(delta, 0.08);
    if (sample.frames < 90) return;

    const averageFrame = sample.elapsed / sample.frames;
    const nextDpr =
      averageFrame > 1 / 38 ? 0.85 : averageFrame < 1 / 52 ? 1 : sample.dpr;

    if (nextDpr !== sample.dpr) {
      sample.dpr = nextDpr;
      setDpr(nextDpr);
    }
    sample.frames = 0;
    sample.elapsed = 0;
  });

  return null;
}

export default function CinematicImageCanvas({
  visualStateRef,
  pointerRef,
  tier,
}: {
  visualStateRef: MutableRefObject<CinematicVisualState>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  tier: PerformanceTier;
}) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []);
  const mobile =
    typeof window !== "undefined" &&
    window.matchMedia(
      "(max-width: 760px), (pointer: coarse) and (max-width: 960px)",
    ).matches;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const updateVisibility = (visible: boolean) => {
      setActive(visible && document.visibilityState === "visible");
    };
    const observer = new IntersectionObserver(
      ([entry]) => updateVisibility(entry.isIntersecting),
      { rootMargin: "20% 0px" },
    );
    const onVisibilityChange = () => {
      updateVisibility(
        document.visibilityState === "visible" &&
          root.getBoundingClientRect().bottom > 0,
      );
    };

    observer.observe(root);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="cinematic-webgl-canvas"
      data-ready={ready}
      aria-hidden="true"
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        dpr={mobile ? [0.85, 1] : tier === "high" ? [1, 1.35] : 1}
        frameloop={active ? "always" : "never"}
        fallback={null}
        gl={{
          alpha: false,
          antialias: tier === "high",
          powerPreference: "high-performance",
        }}
      >
        <MobileFrameBudget enabled={mobile} />
        <Suspense fallback={null}>
          <ImagePlane
            visualStateRef={visualStateRef}
            pointerRef={pointerRef}
            mobile={mobile}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
