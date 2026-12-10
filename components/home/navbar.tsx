'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Bird, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';

const LINKS = {
  website: 'https://www.poultrymarket.app',
  aiWriter: 'https://aiblogwriter.poultrymarket.app',
  register: '/auth/register',
};

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'AI Blogging', href: '#ai-blogging' },
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Community', href: '#community' },
];

type NavbarProps = {
  dark: boolean;
  toggleDark: () => void;
};

export default function Navbar({ dark, toggleDark }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const drawerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 40);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktopQuery.addEventListener('change', closeOnDesktop);
    if (desktopQuery.matches) setOpen(false);

    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        const closestToReadingLine = visibleSections.reduce((closest, entry) =>
          Math.abs(entry.boundingClientRect.top - window.innerHeight * 0.3) <
          Math.abs(closest.boundingClientRect.top - window.innerHeight * 0.3)
            ? entry
            : closest,
        );
        setActiveLink(`#${closestToReadingLine.target.id}`);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const fallbackFocusTarget = logoRef.current;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => {
      drawerRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (previouslyFocused?.isConnected && previouslyFocused.getClientRects().length > 0) {
        previouslyFocused.focus();
      } else {
        fallbackFocusTarget?.focus();
      }
    };
  }, [open]);

  const handleAnchorClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    window.history.pushState(null, '', href);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    setOpen(false);
  };

  const sectionLink = (link: (typeof NAV_LINKS)[number], mobile = false) => (
    <a
      key={link.href}
      href={link.href}
      aria-current={activeLink === link.href ? 'location' : undefined}
      onClick={(event) => {
        handleAnchorClick(event, link.href);
        if (mobile) setOpen(false);
      }}
      style={activeLink === link.href
        ? { color: dark ? '#A7DDA9' : '#216533' }
        : undefined}
      className={`relative min-h-11 items-center rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40] ${
        mobile
          ? 'flex px-4 py-3 text-base text-[var(--pm-text)] hover:bg-[var(--pm-soft)] hover:text-[var(--pm-accent-text)]'
          : 'inline-flex px-1 text-[.85rem] font-semibold text-[var(--pm-muted-text)] hover:text-[var(--pm-accent-text)]'
      }`}
    >
      {link.label}
      {!mobile && activeLink === link.href && (
        <motion.span
          layoutId="home-nav-active-indicator"
          className={`absolute inset-x-1 -bottom-1 h-0.5 rounded-full ${dark ? 'bg-[#8FCE8A]' : 'bg-[#287A40]'}`}
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
    </a>
  );

  const headerSurface = scrolled
    ? dark
      ? 'border-[#31513a] bg-[#102019]/95 shadow-lg shadow-black/20'
      : 'border-[#c9dfc4] bg-white/95 shadow-lg shadow-[#1f3a26]/10'
    : dark
      ? 'border-[#31513a]/70 bg-[#102019]/75 shadow-md shadow-black/10'
      : 'border-[#d1e4cc]/70 bg-white/70 shadow-md shadow-[#1f3a26]/5';

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`sticky top-3 z-50 mx-auto -mb-16 w-[calc(100%-1rem)] max-w-7xl rounded-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${headerSurface}`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-6"
          aria-label="Main navigation"
        >
          <a
            ref={logoRef}
            href={LINKS.website}
            className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287A40]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#287A40] text-white">
              <Bird className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-sm font-bold text-[var(--pm-text)] sm:text-[15px]">
              Poultry Market <span className="text-[var(--pm-accent-text)]">Kenya</span>
            </span>
          </a>

          <ul className="hidden items-center gap-3 lg:flex xl:gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>{sectionLink(link)}</li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={toggleDark}
              aria-label="Toggle dark mode"
              className="pm-icon-button inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl transition-colors hover:bg-[var(--pm-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? 'light' : 'dark'}
                  initial={{ opacity: 0, rotate: -25, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 25, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={LINKS.aiWriter}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-nav-cta rounded-xl px-3 py-2"
              >
                AI Writer
              </a>
              <a
                href={LINKS.register}
                className={`pm-button min-h-11 rounded-xl px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40] ${
                  dark
                    ? 'bg-[#62BE76] text-[#0F1F16] hover:bg-[#79D08A]'
                    : 'bg-[#287A40] text-white hover:bg-[#216533]'
                }`}
              >
                Join Free
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOpen((isOpen) => !isOpen)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="home-mobile-navigation"
              aria-haspopup="dialog"
              className="pm-icon-button inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl transition-colors hover:bg-[var(--pm-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'menu'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      <div
        id="home-mobile-navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] lg:hidden ${open ? '' : 'pointer-events-none'}`}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              key="home-mobile-navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => setOpen(false)}
                className={`absolute inset-0 h-full w-full cursor-default backdrop-blur-[2px] ${dark ? 'bg-black/60' : 'bg-black/40'}`}
              />
              <motion.aside
                ref={drawerRef}
                role="dialog"
                aria-label="Mobile navigation"
                aria-modal="true"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 right-0 flex h-[100svh] w-[min(88vw,24rem)] flex-col border-l border-[var(--pm-border)] bg-[var(--pm-bg)] text-[var(--pm-text)] shadow-2xl"
              >
                <div className="flex min-h-16 items-center justify-between border-b border-[var(--pm-border)] px-5">
                  <span className="text-sm font-bold text-[var(--pm-text)]">Explore Poultry Market</span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl hover:bg-[var(--pm-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile navigation">
                  <ul className="space-y-1">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>{sectionLink(link, true)}</li>
                    ))}
                  </ul>
                  <a
                    href={LINKS.aiWriter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-11 items-center rounded-lg px-4 py-3 text-[var(--pm-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40]"
                  >
                    AI Writer
                  </a>
                </nav>

                <div className="mt-auto border-t border-[var(--pm-border)] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <a
                    href={LINKS.register}
                    onClick={() => setOpen(false)}
                    className={`pm-button flex min-h-12 w-full rounded-xl px-5 py-3 text-center text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287A40] ${
                      dark
                        ? 'bg-[#62BE76] text-[#0F1F16] hover:bg-[#79D08A]'
                        : 'bg-[#287A40] text-white hover:bg-[#216533]'
                    }`}
                  >
                    Join Free
                  </a>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
