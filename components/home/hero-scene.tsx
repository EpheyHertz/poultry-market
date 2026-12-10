'use client';

import dynamic from 'next/dynamic';
import type { MotionValue } from 'framer-motion';
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';

const HeroCanvas = dynamic(() => import('@/components/home/hero-canvas'), {
  ssr: false,
  loading: () => null,
});

type BoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
  onError: () => void;
};

class SceneErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error('Unable to render the decorative poultry scene.', error);
    this.props.onError();
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function HeroScene({
  dark,
  imageSrc,
  nextImageSrc,
  transitionProgress,
  transitionVariant,
  onReady,
  onFailure,
}: {
  dark: boolean;
  imageSrc: string;
  nextImageSrc?: string;
  transitionProgress: MotionValue<number>;
  transitionVariant: number;
  onReady: () => void;
  onFailure: () => void;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [failed, setFailed] = useState(false);

  const handleFailure = useCallback(() => {
    setFailed(true);
    onFailure();
  }, [onFailure]);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const device = navigator as Navigator & { deviceMemory?: number };
    const lowEndDevice =
      (device.deviceMemory !== undefined && device.deviceMemory <= 2) ||
      (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4);
    const testCanvas = document.createElement('canvas');
    let webglAvailable = false;

    try {
      webglAvailable = Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
    } catch (error) {
      console.warn('WebGL is unavailable for the decorative poultry scene.', error);
    }

    const updateSupport = () => setSupported(!motionPreference.matches && !lowEndDevice && webglAvailable);
    updateSupport();
    motionPreference.addEventListener('change', updateSupport);
    return () => motionPreference.removeEventListener('change', updateSupport);
  }, []);

  useEffect(() => {
    const node = sceneRef.current;
    if (!node || !supported) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [supported]);

  useEffect(() => {
    const updateVisibility = () => setTabVisible(document.visibilityState === 'visible');
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  const active = supported && inView && tabVisible && !failed;

  useEffect(() => {
    if (!active) onFailure();
  }, [active, onFailure]);

  return (
    <div ref={sceneRef} className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      {active ? (
        <SceneErrorBoundary fallback={null} onError={handleFailure}>
          <HeroCanvas
            active={active}
            dark={dark}
            imageSrc={imageSrc}
            nextImageSrc={nextImageSrc}
            transitionProgress={transitionProgress}
            transitionVariant={transitionVariant}
            onReady={onReady}
            onFailure={handleFailure}
          />
        </SceneErrorBoundary>
      ) : null}
    </div>
  );
}
