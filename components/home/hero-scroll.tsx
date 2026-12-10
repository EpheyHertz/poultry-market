'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Bot, ChevronDown, Sparkles, Star, Users } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

const LazyHeroScene = dynamic(() => import('@/components/home/hero-scene'), {
  ssr: false,
  loading: () => null,
});

const HERO_STEPS = [
  {
    src: '/images/home-hero/01-cage-aisle.webp',
    alt: 'Rows of poultry cages along a long farm aisle.',
    headline: 'A better start',
    caption: 'Start with the right information, tools, and people.',
    position: 'center',
  },
  {
    src: '/images/home-hero/02-hen-flock.webp',
    alt: 'A healthy flock of brown hens in a poultry house.',
    headline: 'Healthy flocks',
    caption: 'Find the essentials for raising healthy poultry.',
    position: 'center',
  },
  {
    src: '/images/home-hero/03-hen-closeup.webp',
    alt: 'Close view of brown hens with red combs.',
    headline: 'Local know-how',
    caption: 'Learn from the experience of poultry keepers.',
    position: 'center',
  },
  {
    src: '/images/home-hero/04-farm-aisle.webp',
    alt: 'A poultry farm aisle seen between rows of cages.',
    headline: 'Work that grows',
    caption: 'Share your products and reach more buyers.',
    position: 'center',
  },
  {
    src: '/images/home-hero/05-black-chick.webp',
    alt: 'A small black-and-white chick standing on a farm floor.',
    headline: 'Small beginnings',
    caption: 'Every strong poultry business starts somewhere.',
    position: 'center',
  },
  {
    src: '/images/home-hero/07-farmer-collecting-eggs.webp',
    alt: 'A farmer collecting eggs beside poultry cages.',
    headline: 'Your work, seen',
    caption: 'Bring your farm closer to the people who need it.',
    position: 'center',
  },
] as const;

function HeroPhotoSequence({
  wrapperRef,
  reducedMotion,
  dark,
  activeIndex,
  canvasReady,
  onCanvasReady,
  onCanvasFailure,
}: {
  wrapperRef: RefObject<HTMLElement>;
  reducedMotion: boolean;
  dark: boolean;
  activeIndex: number;
  canvasReady: boolean;
  onCanvasReady: () => void;
  onCanvasFailure: () => void;
}) {
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion ? '0%' : '7%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 1.08]);
  const segmentTransitionProgress = useTransform(
    scrollYProgress,
    [activeIndex / HERO_STEPS.length, (activeIndex + 1) / HERO_STEPS.length],
    [0, 1],
    { clamp: true },
  );

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#102019]">
      {HERO_STEPS.map((step, index) => (
        <motion.div
          key={step.src}
          className="home-hero-photo-frame absolute inset-0 z-[2]"
          aria-hidden={activeIndex !== index}
          initial={false}
          animate={{
            opacity: activeIndex === index && !canvasReady ? 1 : 0,
            scale: 1,
          }}
          transition={{ duration: reducedMotion ? 0.18 : 0.7, ease: 'easeOut' }}
        >
          <motion.div
            className="absolute inset-0"
            style={!reducedMotion ? { y: translateY, scale } : undefined}
          >
            <Image
              src={step.src}
              alt={step.alt}
              fill
              priority={index === 0}
              preload={index === 1}
              loading={index > 1 ? 'lazy' : undefined}
              sizes="100vw"
              quality={75}
              className="object-cover"
              style={{ objectPosition: step.position }}
            />
          </motion.div>
        </motion.div>
      ))}

      {!reducedMotion && (
        <LazyHeroScene
          dark={dark}
          imageSrc={HERO_STEPS[activeIndex].src}
          nextImageSrc={HERO_STEPS[activeIndex + 1]?.src}
          transitionProgress={segmentTransitionProgress}
          transitionVariant={activeIndex % 3}
          onReady={onCanvasReady}
          onFailure={onCanvasFailure}
        />
      )}

      <div className="home-hero-photo-overlay pointer-events-none absolute inset-0 z-[3]" />
      <div
        className={`pointer-events-none absolute inset-0 z-[4] ${
          dark
            ? 'bg-[linear-gradient(0deg,rgba(15,31,22,.48),transparent_38%,rgba(15,31,22,.16))]'
            : 'bg-[linear-gradient(0deg,rgba(244,250,241,.38),transparent_35%,rgba(244,250,241,.1))]'
        }`}
      />
    </div>
  );
}

function HeroProgress({
  wrapperRef,
  activeIndex,
  reducedMotion,
  dark,
  progress,
}: {
  wrapperRef: RefObject<HTMLElement>;
  activeIndex: number;
  reducedMotion: boolean;
  dark: boolean;
  progress: MotionValue<number>;
}) {
  const scrollToStep = (index: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const wrapperTop = window.scrollY + wrapper.getBoundingClientRect().top;
    const scrollDistance = Math.max(0, wrapper.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: wrapperTop + scrollDistance * (index / HERO_STEPS.length),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <nav
      aria-label="Hero story progress"
      className="pointer-events-auto absolute right-1 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-0 sm:right-4 sm:gap-3 lg:right-8"
    >
      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[22px] left-1/2 top-[22px] w-px -translate-x-1/2 ${
            dark ? 'bg-white/25' : 'bg-[#287A40]/25'
          }`}
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className={`pointer-events-none absolute bottom-[22px] left-1/2 top-[22px] w-[2px] origin-top -translate-x-1/2 ${
            dark ? 'bg-[#8FCE8A]' : 'bg-[#287A40]'
          }`}
        />
        {HERO_STEPS.map((step, index) => (
          <button
            key={step.src}
            type="button"
            aria-label={`Go to story ${index + 1}: ${step.headline}`}
            aria-current={activeIndex === index ? 'step' : undefined}
            onClick={() => scrollToStep(index)}
            className="group relative grid min-h-11 min-w-11 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40]"
          >
            <motion.span
              animate={
                activeIndex === index
                  ? { scale: [1, 1.18, 1] }
                  : { scale: 1 }
              }
              transition={
                activeIndex === index
                  ? { duration: 1.8, ease: 'easeInOut', repeat: Infinity }
                  : { duration: 0.2 }
              }
              className={`h-2.5 rounded-full transition-all duration-300 group-hover:bg-[#287A40] ${
                activeIndex === index
                  ? `w-7 ${dark ? 'bg-[#8FCE8A]' : 'bg-[#287A40]'}`
                  : `w-2.5 ${dark ? 'bg-white/60' : 'bg-[#287A40]/45'}`
              }`}
            />
          </button>
        ))}
      </div>
      <span className={`mt-1 text-xs font-bold tabular-nums ${dark ? 'text-[#E8F4E8]' : 'text-[#1F3A26]'}`}>
        {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_STEPS.length).padStart(2, '0')}
      </span>
    </nav>
  );
}

export default function HeroScroll({ dark }: { dark: boolean }) {
  const wrapperRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion ?? false;
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);
  const handleCanvasFailure = useCallback(() => setCanvasReady(false), []);

  useEffect(() => {
    if (reducedMotion) return;

    return scrollYProgress.on('change', (progress) => {
      setActiveIndex(Math.min(
        HERO_STEPS.length - 1,
        Math.floor(progress * HERO_STEPS.length),
      ));
    });
  }, [reducedMotion, scrollYProgress]);

  useEffect(() => {
    setCanvasReady(false);
  }, [activeIndex]);

  const activeStep = HERO_STEPS[activeIndex];
  const textColor = dark ? '#E8F4E8' : '#1F3A26';
  const mutedColor = dark ? '#D0E0D0' : '#334E38';

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className={`home-hero-scroll relative isolate h-[700svh] ${dark ? 'bg-[#0F1F16]' : 'bg-[#F4FAF1]'}`}
      aria-label="Poultry Market Kenya"
    >
      <style>{`
        .home-hero-photo-overlay {
          background: linear-gradient(90deg, rgba(244,250,241,.97) 0%, rgba(244,250,241,.88) 34%, rgba(244,250,241,.44) 64%, rgba(244,250,241,.08) 100%);
        }
        .home-page.dark .home-hero-photo-overlay {
          background: linear-gradient(90deg, rgba(15,31,22,.96) 0%, rgba(15,31,22,.88) 36%, rgba(15,31,22,.5) 68%, rgba(15,31,22,.14) 100%);
        }
        @media (max-width: 640px) {
          .home-hero-photo-overlay {
            background: linear-gradient(90deg, rgba(244,250,241,.97), rgba(244,250,241,.94));
          }
          .home-page.dark .home-hero-photo-overlay {
            background: linear-gradient(90deg, rgba(15,31,22,.97), rgba(15,31,22,.94));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .home-hero-scroll { height: auto; }
          .home-hero-panel {
            position: relative;
            height: auto;
            min-height: 100svh;
          }
          .home-hero-photo-frame { transform: none !important; }
        }
      `}</style>
      <div className="home-hero-panel sticky top-0 h-[100svh] min-h-[100svh] overflow-hidden">
        <HeroPhotoSequence
          wrapperRef={wrapperRef}
          reducedMotion={reducedMotion}
          dark={dark}
          activeIndex={activeIndex}
          canvasReady={canvasReady}
          onCanvasReady={handleCanvasReady}
          onCanvasFailure={handleCanvasFailure}
        />

        <div className="pointer-events-none absolute inset-0 z-[5]">
          <div className="hero-glow-left absolute -left-36 top-10 h-96 w-96 rounded-full bg-[#a7d69c]/20 blur-[90px]" />
          <div className="hero-glow-right absolute -right-20 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#d6eccc]/35 blur-[100px]" />
          <div className="hero-soft-light absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,255,255,.18),transparent_60%)]" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-[max(5rem,12svh)] z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStep.headline}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : -14 }}
              transition={{ duration: reducedMotion ? 0.16 : 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={`max-w-[calc(100%-2.5rem)] rounded-2xl border p-4 shadow-lg backdrop-blur-md sm:max-w-md sm:p-5 ${
                dark
                  ? 'border-white/10 bg-[#102019]/80 shadow-black/20'
                  : 'border-white/60 bg-white/80 shadow-[#1f3a26]/10'
              }`}
            >
              <p className={`text-xs font-bold uppercase tracking-[.16em] ${dark ? 'text-[#A7DDA9]' : 'text-[#287A40]'}`}>
                {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_STEPS.length).padStart(2, '0')}
              </p>
              <div className="mt-1 overflow-hidden">
                <motion.h2
                  initial={{ y: reducedMotion ? 0 : '105%' }}
                  animate={{ y: 0 }}
                  exit={{ y: reducedMotion ? 0 : '-105%' }}
                  transition={{ duration: reducedMotion ? 0.16 : 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className={`text-base font-bold leading-tight sm:text-lg ${dark ? 'text-[#E8F4E8]' : 'text-[#1F3A26]'}`}
                >
                  {activeStep.headline}
                </motion.h2>
              </div>
              <div className="mt-1 overflow-hidden">
                <motion.p
                  initial={{ opacity: 0, y: reducedMotion ? 0 : '105%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : '-105%' }}
                  transition={{ duration: reducedMotion ? 0.16 : 0.52, delay: reducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`text-sm font-medium leading-relaxed sm:text-base ${dark ? 'text-[#D0E0D0]' : 'text-[#334E38]'}`}
                >
                  {activeStep.caption}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-4 pr-11 pb-20 pt-[max(10rem,22svh)] sm:px-6 lg:px-8">
          <div className="w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="pm-eyebrow mb-5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Kenyan poultry. One marketplace.
            </motion.div>
            <h1 className="max-w-[12ch] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: textColor }}>
              Poultry Trading, <span className="text-[var(--pm-accent-text)]">Made Easy</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: mutedColor }}>
              Buy and sell chicken, eggs, and livestock from Kenyan farmers.
            </p>
            <div className="pointer-events-auto mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://www.poultrymarket.app"
                target="_blank"
                rel="noopener noreferrer"
                className="pm-button pm-button-primary"
              >
                Join Free <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://aiblogwriter.poultrymarket.app"
                target="_blank"
                rel="noopener noreferrer"
                className="pm-button pm-button-outline"
              >
                Start Writing
              </a>
              <a
                href="https://poultrymarket.app/chatbot"
                target="_blank"
                rel="noopener noreferrer"
                className="pm-button pm-button-light"
              >
                <Bot className="h-4 w-4" /> Ask Poultry AI
              </a>
            </div>
            <div className="mt-6 hidden flex-wrap gap-2 sm:flex">
              {['Eggs', 'Broilers', 'Layers', 'Chicks', 'Feed', 'Farm tools'].map((category) => (
                <span key={category} className="pm-chip">{category}</span>
              ))}
            </div>
            <div className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm sm:mt-8 ${dark ? 'text-[#D0E0D0]' : 'text-[#334E38]'}`}>
              <span className="flex items-center gap-2"><Users className={`h-4 w-4 ${dark ? 'text-[#A7DDA9]' : 'text-[#287A40]'}`} /> 300+ members</span>
              <span className="flex items-center gap-1" aria-label="Five star rating">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-[#f2c14e] text-[#c2911b]" />
                ))}
                <span className="ml-1">Farmers across Kenya</span>
              </span>
            </div>
          </div>
        </div>

        {!reducedMotion && (
          <div className="pointer-events-none absolute inset-0 z-[6]">
            <HeroProgress
              wrapperRef={wrapperRef}
              activeIndex={activeIndex}
              reducedMotion={reducedMotion}
              dark={dark}
              progress={scrollYProgress}
            />
          </div>
        )}

        <div className={`pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center ${dark ? 'text-[#E8F4E8]' : 'text-[#1F3A26]'}`} aria-hidden="true">
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        Story {activeIndex + 1} of {HERO_STEPS.length}: {activeStep.headline}. {activeStep.caption}
      </div>
    </section>
  );
}
