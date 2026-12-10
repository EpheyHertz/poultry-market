'use client';

import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import {
  heroTransitionFragmentShader,
  heroTransitionVertexShader,
} from '@/components/home/shaders/hero-transition';

type HeroCanvasProps = {
  active: boolean;
  dark: boolean;
  imageSrc: string;
  nextImageSrc?: string;
  transitionProgress: MotionValue<number>;
  transitionVariant: number;
  onReady: () => void;
  onFailure: () => void;
};

type CanvasApi = {
  setSources: (imageSrc: string, nextImageSrc?: string) => void;
  setVariant: (variant: number) => void;
};

export default function HeroCanvas(props: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<CanvasApi | null>(null);
  const latestProps = useRef(props);
  latestProps.current = props;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !props.active) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.error('Unable to create the hero WebGL renderer.', error);
      latestProps.current.onFailure();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(latestProps.current.dark ? '#14291c' : '#e6f4df', 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const placeholder = new THREE.DataTexture(
      new Uint8Array([0, 0, 0, 255]),
      1,
      1,
      THREE.RGBAFormat,
    );
    placeholder.needsUpdate = true;

    const uniforms = {
      uTextureA: { value: placeholder as THREE.Texture },
      uTextureB: { value: placeholder as THREE.Texture },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTextureSizeA: { value: new THREE.Vector2(1, 1) },
      uTextureSizeB: { value: new THREE.Vector2(1, 1) },
      uGrid: { value: new THREE.Vector2(24, 14) },
      uOrigin: { value: new THREE.Vector2(0.5, 0.5) },
      uProgress: { value: 0 },
      uVariant: { value: 0 },
      uTransitionEnabled: { value: 0 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: heroTransitionVertexShader,
      fragmentShader: heroTransitionFragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const geometry = new THREE.PlaneGeometry(1, 1);
    const photo = new THREE.Mesh(geometry, material);
    photo.renderOrder = -100;
    scene.add(photo);

    let currentTexture: THREE.Texture | null = null;
    let nextTexture: THREE.Texture | null = null;
    let currentSource = '';
    let nextSource: string | undefined;
    let loadedCurrentSource = '';
    let loadedNextSource: string | undefined;
    let currentRequest = 0;
    let nextRequest = 0;
    let animationFrame = 0;
    let lastFrameTime = performance.now();
    let disposed = false;

    const textureSize = (texture: THREE.Texture | null) => {
      const image = texture?.image as { width: number; height: number } | undefined;
      return [image?.width ?? 1, image?.height ?? 1] as const;
    };

    const syncTextureUniforms = () => {
      const currentReady = loadedCurrentSource === currentSource;
      const nextReady = Boolean(nextSource && loadedNextSource === nextSource);
      const textureA = currentTexture ?? placeholder;
      const textureB = nextReady && nextTexture ? nextTexture : textureA;
      const [widthA, heightA] = textureSize(currentTexture);
      const [widthB, heightB] = textureSize(nextReady ? nextTexture : currentTexture);

      uniforms.uTextureA.value = textureA;
      uniforms.uTextureB.value = textureB;
      uniforms.uTextureSizeA.value.set(widthA, heightA);
      uniforms.uTextureSizeB.value.set(widthB, heightB);
      uniforms.uTransitionEnabled.value = currentReady && nextReady ? 1 : 0;
    };

    const loadTexture = (src: string, slot: 'current' | 'next', request: number) => {
      new THREE.TextureLoader().load(
        src,
        (texture) => {
          const currentRequestId = slot === 'current' ? currentRequest : nextRequest;
          if (disposed || request !== currentRequestId) {
            texture.dispose();
            return;
          }

          texture.colorSpace = THREE.SRGBColorSpace;
          if (slot === 'current') {
            currentTexture?.dispose();
            currentTexture = texture;
            loadedCurrentSource = src;
            syncTextureUniforms();
            if (src === latestProps.current.imageSrc) latestProps.current.onReady();
          } else {
            nextTexture?.dispose();
            nextTexture = texture;
            loadedNextSource = src;
            syncTextureUniforms();
          }
        },
        undefined,
        (error) => {
          if (disposed || request !== (slot === 'current' ? currentRequest : nextRequest)) return;
          console.error(`Unable to load hero background image: ${src}`, error);
          latestProps.current.onFailure();
        },
      );
    };

    const setSources = (imageSrc: string, nextImageSrc?: string) => {
      if (imageSrc !== currentSource) {
        currentSource = imageSrc;
        loadedCurrentSource = '';
        currentRequest += 1;
        loadTexture(imageSrc, 'current', currentRequest);
      }

      if (nextImageSrc !== nextSource) {
        nextSource = nextImageSrc;
        loadedNextSource = undefined;
        nextRequest += 1;
        if (nextSource) {
          loadTexture(nextSource, 'next', nextRequest);
        } else {
          nextTexture?.dispose();
          nextTexture = null;
        }
        syncTextureUniforms();
      }
    };

    const setVariant = (variant: number) => {
      uniforms.uVariant.value = variant;
      uniforms.uOrigin.value.set(
        variant === 2 ? 0.55 : 0.5,
        variant === 2 ? 0.5 : 0.5,
      );
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const mobile = width < 640;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);

      camera.aspect = width / height;
      camera.fov = mobile ? 48 : 40;
      camera.position.set(mobile ? 0 : -0.9, 0, mobile ? 13 : 8.5);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();

      const direction = camera.getWorldDirection(new THREE.Vector3());
      const distance = (camera.position.z + 5) / Math.max(-direction.z, 0.001);
      const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * distance;
      const viewWidth = viewHeight * camera.aspect;
      photo.position.copy(camera.position).addScaledVector(direction, distance);
      photo.quaternion.copy(camera.quaternion);
      photo.scale.set(viewWidth, viewHeight, 1);

      uniforms.uResolution.value.set(width, height);
      uniforms.uGrid.value.set(mobile ? 12 : 24, mobile ? 8 : 14);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      latestProps.current.onFailure();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const api: CanvasApi = { setSources, setVariant };
    apiRef.current = api;
    setSources(latestProps.current.imageSrc, latestProps.current.nextImageSrc);
    setVariant(latestProps.current.transitionVariant);

    const renderFrame = (time: number) => {
      if (disposed) return;
      animationFrame = window.requestAnimationFrame(renderFrame);

      const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      const latest = latestProps.current;
      const targetProgress = latest.nextImageSrc ? latest.transitionProgress.get() : 0;
      uniforms.uProgress.value = THREE.MathUtils.damp(
        uniforms.uProgress.value,
        targetProgress,
        9,
        delta,
      );
      setVariant(latest.transitionVariant);
      renderer.render(scene, camera);
    };
    animationFrame = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      if (apiRef.current === api) apiRef.current = null;
      currentTexture?.dispose();
      nextTexture?.dispose();
      geometry.dispose();
      material.dispose();
      placeholder.dispose();
      renderer.dispose();
    };
  }, [props.active]);

  useEffect(() => {
    apiRef.current?.setSources(props.imageSrc, props.nextImageSrc);
  }, [props.imageSrc, props.nextImageSrc]);

  useEffect(() => {
    apiRef.current?.setVariant(props.transitionVariant);
  }, [props.transitionVariant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="!absolute inset-0 h-full w-full"
    />
  );
}
