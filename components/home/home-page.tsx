'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import HeroScroll from '@/components/home/hero-scroll';
import {
  ArrowRight, Award, Bird, BookOpen, Bot, Check,
  CheckCircle, DollarSign, Facebook, FileText, Globe, Heart,
  Instagram, Lightbulb, Mail, MapPin, MessageCircle, PenTool,
  Search, Shield, ShoppingCart, Sparkles, TrendingUp, Users,
  Zap, type LucideIcon,
} from 'lucide-react';

const LINKS = {
  website: 'https://www.poultrymarket.app',
  aiWriter: 'https://aiblogwriter.poultrymarket.app',
  poultryAI: 'https://poultrymarket.app/chatbot',
  whatsappCommunity: 'https://chat.whatsapp.com/HXLnMynGXW9HAd538Fi2tn',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbDMjnXEVccPHlHan52g',
  instagram: 'https://www.instagram.com/poultymarketkenya?igsh=eXkwNW1maDA1ZGxp',
  facebook: 'https://www.facebook.com/share/1HHTXLYaCt/',
  threads: 'https://www.threads.com/@poultymarketkenya',
  tiktok: 'https://www.tiktok.com/@poultrymarket.app?_r=1&_t=ZS-97oGn2cijDx',
  register: '/auth/register',
  products: '/products',
  blog: '/blog',
  becomeBlogger: '/auth/register?role=blogger',
  bloggerEmail:
    'mailto:blog@poultrymarket.app?subject=Apply%20to%20Blog%20on%20Poultry%20Market%20Kenya',
};

const STATS = [
  { label: 'Active Farmers', value: '1,200+' },
  { label: 'Products Listed', value: '48+' },
  { label: 'Articles Published', value: '100+' },
  { label: 'Community Members', value: '300+' },
];

const FEATURES: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  accent: string;
  cta?: { label: string; href: string };
}> = [
  {
    icon: ShoppingCart,
    title: 'Poultry Marketplace',
    description: 'Trade eggs, chicks, chicken, feed, and farm tools across Kenya.',
    tags: ['Eggs', 'Chicks', 'Broilers', 'Layers', 'Feed', 'Equipment'],
    accent: 'green',
  },
  {
    icon: PenTool,
    title: 'AI Blog Writer',
    description: 'Write poultry articles and help more buyers find your farm.',
    tags: ['Articles', 'Google', 'Farm stories'],
    accent: 'mint',
    cta: { label: 'Start Writing', href: LINKS.aiWriter },
  },
  {
    icon: Bot,
    title: 'Poultry Market AI',
    description: 'Ask about chicken health, feed, vaccines, and farm care.',
    tags: ['Health', 'Feed', 'Vaccines'],
    accent: 'cream',
    cta: { label: 'Ask Poultry AI', href: LINKS.poultryAI },
  },
  {
    icon: BookOpen,
    title: 'Poultry Learning Hub',
    description: 'Learn better ways to raise healthy poultry in Kenya.',
    tags: ['Guides', 'Health', 'Farm skills'],
    accent: 'leaf',
  },
  {
    icon: Users,
    title: 'Farmer Community',
    description: 'Meet farmers, vets, students, and poultry suppliers.',
    tags: ['Farmers', 'Vets', 'Suppliers'],
    accent: 'green',
  },
];

const WHY_CHOOSE = [
  { icon: Shield, title: 'Trade with Care', desc: 'Find poultry sellers across Kenya.' },
  { icon: Sparkles, title: 'Helpful AI Tools', desc: 'Get writing and farm support.' },
  { icon: ShoppingCart, title: 'Fresh Listings', desc: 'Find chicken, eggs, and supplies.' },
  { icon: BookOpen, title: 'Learn as You Grow', desc: 'Read guides for better poultry care.' },
  { icon: Globe, title: 'Get Found Online', desc: 'Share your work with more buyers.' },
  { icon: Users, title: 'Meet Your People', desc: 'Connect with farmers and experts.' },
  { icon: Heart, title: 'Join the Community', desc: 'Share tips and farm wins.' },
  { icon: Zap, title: 'Made for Mobile', desc: 'Use the marketplace on your phone.' },
  { icon: MapPin, title: 'Made for Kenya', desc: 'Find buyers and sellers near you.' },
  { icon: Award, title: 'Share Good Advice', desc: 'Learn from poultry professionals.' },
  { icon: TrendingUp, title: 'Grow Your Farm', desc: 'Reach new buyers and customers.' },
  { icon: Lightbulb, title: 'Built with Farmers', desc: 'New tools follow farmer needs.' },
];

const SOCIAL_CHANNELS = [
  {
    name: 'WhatsApp Community',
    description: 'Share poultry tips and market news with Kenyan farmers.',
    icon: MessageCircle,
    href: LINKS.whatsappCommunity,
    btn: 'Join Community',
    bg: 'bg-[#25834a]',
    members: '300+ members',
  },
  {
    name: 'WhatsApp Channel',
    description: 'Get poultry tips and market updates each week.',
    icon: MessageCircle,
    href: LINKS.whatsappChannel,
    btn: 'Follow Channel',
    bg: 'bg-[#25834a]',
    members: 'Weekly updates',
  },
  {
    name: 'Instagram',
    description: 'See farm photos, short videos, and farmer stories.',
    icon: Instagram,
    href: LINKS.instagram,
    btn: 'Follow Instagram',
    bg: 'bg-[#a94f68]',
    members: 'Farm stories',
  },
  {
    name: 'Facebook Page',
    description: 'Read news, poultry listings, and community posts.',
    icon: Facebook,
    href: LINKS.facebook,
    btn: 'Like Facebook',
    bg: 'bg-[#315e9d]',
    members: 'News and updates',
  },
  {
    name: 'Threads',
    description: 'Get quick tips and poultry market updates.',
    icon: MessageCircle,
    href: LINKS.threads,
    btn: 'Follow Threads',
    bg: 'bg-[#3e5645]',
    members: 'Quick tips',
  },
  {
    name: 'TikTok',
    description: 'Watch short videos about poultry and farm life.',
    icon: MessageCircle,
    href: LINKS.tiktok,
    btn: 'Follow TikTok',
    bg: 'bg-[#3e5645]',
    members: 'Farm videos',
  },
];

function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'light' | 'outline';
  className?: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`pm-button pm-button-${variant} ${className}`}
    >
      {children}
    </motion.a>
  );
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionPhoto({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="pm-card group relative isolate aspect-[16/10] overflow-hidden"
    >
      <motion.div
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#102019]/75 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-bold text-white sm:p-5">
        {title}
      </figcaption>
    </motion.figure>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <span className="pm-eyebrow">{eyebrow}</span>
      <h2 className="pm-heading mt-4">{title}</h2>
      <p className="pm-muted mx-auto mt-3 max-w-xl">{description}</p>
    </Reveal>
  );
}

function TrustBadges() {
  const badges = [
    { icon: Shield, label: 'Careful trading' },
    { icon: CheckCircle, label: 'Seller checks' },
    { icon: Zap, label: 'Quick connections' },
    { icon: Award, label: 'Trusted by farmers' },
  ];

  return (
    <section className="pm-alt-section py-7" aria-label="Poultry marketplace trust">
      <p className="sr-only">Kenyan poultry farmers find buyers, sellers, and trusted farm supplies here.</p>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-9 gap-y-4 px-4 sm:px-6">
        {badges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-sm font-medium text-[var(--pm-muted-text)]">
            <Icon className="h-4 w-4 text-[var(--pm-accent-text)]" /> {label}
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: 'Join', description: 'Create a free account for your poultry work.' },
    { title: 'Post', description: 'List chicken, eggs, feed, or farm tools.' },
    { title: 'Trade', description: 'Talk with buyers and sellers across Kenya.' },
  ];

  return (
    <section className="pm-section py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How it works" title="Start in Three Steps" description="Kenyan poultry farmers can start trading in a few simple steps." />
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <motion.article whileHover={{ y: -4 }} className="pm-card h-full p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fff6e0] text-[#795d20]">
                  {index === 0 ? <Users className="h-6 w-6" /> : index === 1 ? <PenTool className="h-6 w-6" /> : <ShoppingCart className="h-6 w-6" />}
                </div>
                <span className="pm-eyebrow">Step {index + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-[var(--pm-text)]">{step.title}</h3>
                <p className="pm-muted mt-2 text-sm">{step.description}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const pillars = [
    { icon: ShoppingCart, text: 'Buy and sell products' },
    { icon: BookOpen, text: 'Learn poultry farming' },
    { icon: PenTool, text: 'Share farm stories' },
    { icon: Search, text: 'Reach more buyers' },
    { icon: Users, text: 'Meet poultry experts' },
    { icon: TrendingUp, text: 'Grow your farm' },
  ];

  return (
    <section id="about" className="pm-alt-section scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <span className="pm-eyebrow">About Poultry Market Kenya</span>
          <h2 className="pm-heading mt-4">A Home for Poultry Farmers</h2>
          <p className="pm-muted mt-4 leading-relaxed">
            Kenyan poultry farmers can sell, learn, and meet buyers here. Find chicken, eggs, suppliers, and farm advice.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {pillars.map(({ icon: Icon, text }) => (
              <div key={text} className="pm-soft-card flex items-center gap-2.5 rounded-xl p-3 text-sm font-medium text-[var(--pm-text)]">
                <Icon className="h-4 w-4 shrink-0 text-[var(--pm-accent-text)]" /> {text}
              </div>
            ))}
          </div>
          <div className="mt-7"><ButtonLink href={LINKS.website} variant="outline">Explore</ButtonLink></div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="pm-card p-5 sm:p-7">
            <SectionPhoto
              src="/images/home-hero/07-farmer-collecting-eggs.webp"
              alt="A farmer collecting eggs beside poultry cages."
              title="Farm work. Real connections."
            />
            <h3 className="text-sm font-semibold text-[var(--pm-muted-text)]">Poultry Market Kenya at a glance</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {STATS.map((stat) => (
                <div key={stat.label} className="pm-stat rounded-xl p-4 text-center">
                  <p className="text-2xl font-extrabold text-[var(--pm-accent-text)]">{stat.value}</p>
                  <p className="mt-1 text-xs text-[var(--pm-muted-text)]">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {[
                { label: 'All 47 counties', value: '100%' },
                { label: 'Phone friendly', value: '78%' },
                { label: 'Farm connections', value: '62%' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs text-[var(--pm-muted-text)]"><span>{item.label}</span><span>{item.value}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-[var(--pm-border)]"><div className="h-full w-4/5 rounded-full bg-[var(--pm-accent)]" /></div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="pm-section scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What you can do" title="Tools for Poultry Farmers" description="Buy, sell, and learn with one poultry marketplace in Kenya." />
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <SectionPhoto
            src="/images/home-hero/02-hen-flock.webp"
            alt="A flock of brown hens in a poultry house."
            title="Healthier flocks"
          />
          <SectionPhoto
            src="/images/home-hero/06-chick-on-grass.webp"
            alt="A young chick standing in bright green grass."
            title="Room to grow"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description, tags, accent, cta }, index) => (
            <Reveal key={title} delay={index * 0.04}>
              <motion.article whileHover={{ y: -4 }} className="pm-card flex h-full flex-col p-5 sm:p-6">
                <span className={`pm-feature-icon pm-feature-${accent}`}><Icon className="h-5 w-5" /></span>
                <h3 className="mt-4 font-bold text-[var(--pm-text)]">{title}</h3>
                <p className="pm-muted mt-2 flex-1 text-sm leading-relaxed">{description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag) => <span key={tag} className="pm-chip">{tag}</span>)}
                </div>
                {cta && <ButtonLink href={cta.href} className="mt-5 self-start">{cta.label}<ArrowRight className="h-4 w-4" /></ButtonLink>}
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TryProduct() {
  return (
    <section className="pm-alt-section py-14 sm:py-20">
      <Reveal className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="pm-eyebrow">Try it now</span>
        <h2 className="pm-heading mt-4">Write Poultry Blogs Faster</h2>
        <p className="pm-muted mx-auto mt-3 max-w-xl">Tell your farm story. Help more people learn about poultry in Kenya.</p>
        <div className="mt-6"><ButtonLink href={LINKS.aiWriter}>Start Writing<ArrowRight className="h-4 w-4" /></ButtonLink></div>
      </Reveal>
    </section>
  );
}

function AIBlogging() {
  const benefits = [
    'Write a poultry article in minutes.',
    'Share clear advice with other farmers.',
    'Help buyers find your farm online.',
    'Build trust with useful stories.',
    'Grow your audience on Google and AI search.',
    'Share your work on social media.',
    'Keep your farm story in one place.',
  ];

  return (
    <section id="ai-blogging" className="pm-dark-panel scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <span className="pm-eyebrow">AI Blog Writer</span>
          <h2 className="pm-heading mt-4">Share Your Poultry Story</h2>
          <p className="pm-muted mt-4 leading-relaxed">Kenyan poultry farmers can write useful articles, even without writing experience.</p>
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-[var(--pm-text)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pm-accent-text)]" /> {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-7"><ButtonLink href={LINKS.aiWriter}>Start Writing<ArrowRight className="h-4 w-4" /></ButtonLink></div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="pm-card p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--pm-border)] pb-3">
              <span className="text-sm font-semibold text-[var(--pm-text)]">Poultry Blog Writer</span>
              <span className="pm-mini-badge">Ready</span>
            </div>
            <div className="mt-4">
              <SectionPhoto
                src="/images/home-hero/03-hen-closeup.webp"
                alt="Close view of brown hens with red combs."
                title="Share what you know"
              />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--pm-muted-text)]">Article idea</p>
            <p className="mt-2 rounded-xl bg-[var(--pm-soft)] p-3 text-sm font-medium text-[var(--pm-text)]">How to care for healthy layers</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--pm-muted-text)]">Your article</p>
            <div className="mt-2 space-y-2 rounded-xl bg-[var(--pm-soft)] p-4" aria-hidden="true">
              {[100, 84, 69, 92, 75].map((width, index) => (
                <motion.div key={index} initial={{ width: 0 }} whileInView={{ width: `${width}%` }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="h-2 rounded-full bg-[#9bc99b]" />
              ))}
            </div>
            <div className="pm-soft-card mt-4 flex items-center justify-between rounded-xl p-3 text-sm">
              <span className="text-[var(--pm-text)]">Clear and ready to share</span>
              <CheckCircle className="h-4 w-4 text-[var(--pm-accent-text)]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BloggersWanted() {
  const perks = [
    { icon: DollarSign, title: 'Earn from writing', desc: 'Get paid for useful poultry articles.' },
    { icon: Award, title: 'Share your name', desc: 'Build your voice in Kenya’s poultry community.' },
    { icon: TrendingUp, title: 'Reach more people', desc: 'Help farmers and buyers find your work.' },
    { icon: Users, title: 'Meet 1,200+ farmers', desc: 'Share knowledge with readers across Kenya.' },
  ];
  const requirements = [
    'Know layers, broilers, kienyeji, or poultry business.',
    'Write clearly or learn with our AI Blog Writer.',
    'Write two to four articles each month.',
    'Listen to feedback and meet deadlines.',
  ];

  return (
    <section className="pm-section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Join our team" title="Write About Poultry" description="Help Kenyan poultry farmers learn with clear, useful stories." />
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="pm-card p-5">
              <Icon className="h-5 w-5 text-[var(--pm-accent-text)]" />
              <h3 className="mt-3 text-sm font-bold text-[var(--pm-text)]">{title}</h3>
              <p className="pm-muted mt-1 text-sm">{desc}</p>
            </article>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="pm-card p-5 sm:p-7">
            <h3 className="font-bold text-[var(--pm-text)]">What we need</h3>
            <ul className="mt-4 space-y-3">
              {requirements.map((item) => <li key={item} className="flex gap-2 text-sm text-[var(--pm-muted-text)]"><CheckCircle className="h-4 w-4 shrink-0 text-[var(--pm-accent-text)]" />{item}</li>)}
            </ul>
            <p className="pm-muted mt-5 text-xs">Remote · Part-time · Flexible hours · Kenya-wide</p>
          </div>
          <div className="pm-apply-card p-5 sm:p-7">
            <h3 className="text-2xl font-extrabold">Ready to write?</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed">Farmers, vets, and students can share what they know.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={LINKS.becomeBlogger} className="pm-button pm-button-light"><Users className="h-4 w-4" />Apply to Blog</a>
              <a href={LINKS.bloggerEmail} className="pm-button pm-button-outline"><Mail className="h-4 w-4" />Email Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PoultryAI() {
  const examples = [
    { question: 'Which vaccines do broilers need?', answer: 'Get a simple schedule for your flock.' },
    { question: 'Why are my hens laying less?', answer: 'Check feed, heat, light, and health.' },
    { question: 'What should kienyeji growers eat?', answer: 'Learn about balanced feed choices.' },
  ];

  return (
    <section className="pm-alt-section py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <div className="pm-card overflow-hidden">
            <div className="flex items-center gap-3 bg-[var(--pm-accent-text)] px-5 py-4 text-white">
              <Bot className="h-5 w-5" />
              <div><p className="text-sm font-bold">Poultry Market AI</p><p className="text-xs text-white/80">Here to help, day or night</p></div>
            </div>
            <div className="space-y-4 p-4">
              {examples.map((item) => (
                <div key={item.question} className="space-y-2">
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl bg-[var(--pm-soft)] px-3 py-2 text-xs text-[var(--pm-text)]">{item.question}</p>
                  <p className="max-w-[85%] rounded-2xl border border-[var(--pm-border)] px-3 py-2 text-xs text-[var(--pm-muted-text)]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="pm-eyebrow">Poultry Market AI</span>
          <h2 className="pm-heading mt-4">Ask Poultry AI</h2>
          <p className="pm-muted mt-4 leading-relaxed">Ask about poultry health, chicken feed, vaccines, and farm care.</p>
          <ul className="mt-5 space-y-3 text-sm text-[var(--pm-muted-text)]">
            <li className="flex gap-2"><Zap className="h-4 w-4 text-[var(--pm-accent-text)]" />Get health tips for your flock.</li>
            <li className="flex gap-2"><BookOpen className="h-4 w-4 text-[var(--pm-accent-text)]" />Find feed ideas for your birds.</li>
            <li className="flex gap-2"><Shield className="h-4 w-4 text-[var(--pm-accent-text)]" />Learn about vaccines and biosecurity.</li>
            <li className="flex gap-2"><TrendingUp className="h-4 w-4 text-[var(--pm-accent-text)]" />Plan a stronger poultry business.</li>
          </ul>
          <div className="mt-7"><ButtonLink href={LINKS.poultryAI}>Ask Poultry AI<ArrowRight className="h-4 w-4" /></ButtonLink></div>
        </Reveal>
      </div>
    </section>
  );
}

function Marketplace() {
  const categories = [
    { label: 'Eggs', desc: 'Fresh, fertilized, and hatching eggs.' },
    { label: 'Day-Old Chicks', desc: 'Broiler, layer, and kienyeji chicks.' },
    { label: 'Broilers', desc: 'Live and dressed chicken.' },
    { label: 'Layer Hens', desc: 'Layers ready to start laying.' },
    { label: 'Poultry Feeds', desc: 'Starter, grower, layer, and broiler feed.' },
    { label: 'Equipment', desc: 'Drinkers, feeders, incubators, and cages.' },
  ];

  return (
    <section id="marketplace" className="pm-section scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <SectionPhoto
                src="/images/home-hero/02-hen-flock.webp"
                alt="A flock of brown hens in a poultry house."
                title="Healthy hens"
              />
              <SectionPhoto
                src="/images/home-hero/07-farmer-collecting-eggs.webp"
                alt="A farmer collecting eggs beside poultry cages."
                title="Farm-fresh eggs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <div key={category.label} className="pm-card p-4 sm:p-5">
                  <h3 className="text-sm font-bold text-[var(--pm-text)]">{category.label}</h3>
                  <p className="pm-muted mt-1 text-xs leading-relaxed">{category.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="pm-eyebrow">Poultry Marketplace</span>
          <h2 className="pm-heading mt-4">Kenya’s Poultry Marketplace</h2>
          <p className="pm-muted mt-4 leading-relaxed">Find chicken, eggs, livestock, feed, and tools from farmers across Kenya.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="pm-stat rounded-xl p-3">
                <p className="text-xl font-extrabold text-[var(--pm-accent-text)]">{stat.value}</p>
                <p className="pm-muted mt-1 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={LINKS.products} external={false}>Browse Market<ArrowRight className="h-4 w-4" /></ButtonLink>
            <ButtonLink href={LINKS.products} external={false} variant="outline">List Product</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="pm-alt-section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why farmers choose us" title="Why Farmers Choose Us" description="Poultry farmers across Kenya can trade, learn, and grow here." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {WHY_CHOOSE.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="pm-soft-card rounded-xl p-4">
              <Icon className="h-4 w-4 text-[var(--pm-accent-text)]" />
              <h3 className="mt-3 text-sm font-bold text-[var(--pm-text)]">{title}</h3>
              <p className="pm-muted mt-1 text-xs leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="pm-section scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Community" title="Meet Kenya’s Poultry Community" description="Join farmers, vets, and poultry buyers on your favourite channels." />
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <SectionPhoto
            src="/images/home-hero/01-cage-aisle.webp"
            alt="Rows of poultry cages along a long farm aisle."
            title="A community built around real farms"
          />
          <SectionPhoto
            src="/images/home-hero/04-farm-aisle.webp"
            alt="A long poultry-farm aisle between rows of cages."
            title="Share ideas. Grow together."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_CHANNELS.map(({ name, description, icon: Icon, href, btn, bg, members }) => (
            <article key={name} className="pm-card flex flex-col p-5">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${bg}`}><Icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-[var(--pm-text)]">{name}</h3>
              <p className="pm-muted mt-2 flex-1 text-sm">{description}</p>
              <span className="pm-mini-badge mt-3 self-start">{members}</span>
              <a href={href} target="_blank" rel="noopener noreferrer" className={`pm-social-link mt-4 ${bg}`}>
                {btn}<ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="pm-cta-band relative overflow-hidden py-16 sm:py-24">
      <Reveal className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="pm-eyebrow pm-eyebrow-light">Free to join</span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Grow Your Poultry Business</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          Join Kenyan farmers who trade poultry and grow their business.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={LINKS.website} target="_blank" rel="noopener noreferrer" className="pm-button pm-button-light"><Bird className="h-4 w-4" />Join Market</a>
          <a href={LINKS.aiWriter} target="_blank" rel="noopener noreferrer" className="pm-button pm-button-cta-outline"><PenTool className="h-4 w-4" />Start Writing</a>
          <a href={LINKS.whatsappCommunity} target="_blank" rel="noopener noreferrer" className="pm-button pm-button-whatsapp"><MessageCircle className="h-4 w-4" />Join WhatsApp</a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const cols = {
    Platform: [
      { label: 'About', href: '#about' },
      { label: 'Marketplace', href: '#marketplace' },
      { label: 'AI Blog Writer', href: LINKS.aiWriter },
      { label: 'Poultry AI', href: LINKS.poultryAI },
      { label: 'Community', href: '#community' },
    ],
    Resources: [
      { label: 'Poultry Guides', href: LINKS.blog },
      { label: 'Disease Prevention', href: LINKS.blog },
      { label: 'Feed Formulation', href: LINKS.blog },
      { label: 'Vaccination Schedules', href: LINKS.blog },
      { label: 'Business Tips', href: LINKS.blog },
    ],
    Legal: [{ label: 'Terms of Service', href: '/terms' }],
  };

  return (
    <footer className="pm-footer">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href={LINKS.website} className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--pm-accent-text)] text-white"><Bird className="h-5 w-5" /></span>
              <span className="font-bold text-white">Poultry Market <span className="text-[#8fce8a]">Kenya</span></span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-white/70">A poultry marketplace for Kenyan farmers, buyers, and suppliers.</p>
            <div className="mt-4 flex gap-2">
              {[
                { Icon: MessageCircle, href: LINKS.whatsappCommunity, label: 'WhatsApp' },
                { Icon: Instagram, href: LINKS.instagram, label: 'Instagram' },
                { Icon: Facebook, href: LINKS.facebook, label: 'Facebook' },
                { Icon: Globe, href: LINKS.website, label: 'Website' },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="pm-footer-icon"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          {Object.entries(cols).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">{group}</h3>
              <ul className="mt-3 space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="pm-footer-link">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/15 pt-7">
          <h3 className="text-sm font-bold text-white">Subscribe to Poultry Tips</h3>
          <p className="mt-1 text-sm text-white/70">Get poultry tips, market prices, and news.</p>
          <form onSubmit={(event) => event.preventDefault()} className="mt-3 flex max-w-md gap-2">
            <label htmlFor="poultry-tips-email" className="sr-only">Email address</label>
            <input id="poultry-tips-email" type="email" placeholder="Enter your email" className="pm-email-input min-w-0 flex-1" />
            <button type="submit" className="pm-button pm-button-primary shrink-0">Subscribe</button>
          </form>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row">
          <p>&copy; {year} Poultry Market Kenya. All rights reserved.</p>
          <p className="flex items-center gap-1.5">Made with <Heart className="h-3 w-3 fill-[#e88787] text-[#e88787]" /> for Kenya’s poultry farmers</p>
        </div>
      </div>
    </footer>
  );
}

function StickyCTA() {
  return (
    <motion.div
      initial={{ y: 72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4 }}
      className="pm-sticky-cta"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--pm-accent-text)] text-white"><Bird className="h-5 w-5" /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-[var(--pm-text)]">Join Poultry Market Kenya</p>
        <p className="truncate text-xs text-[var(--pm-muted-text)]">For farmers and buyers</p>
      </div>
      <a href={LINKS.register} className="pm-button pm-button-primary shrink-0 px-4 py-2">Join Now</a>
    </motion.div>
  );
}

export default function HomePage({ dark, navbar }: { dark: boolean; navbar: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`home-page ${dark ? 'dark' : ''}`} style={{ colorScheme: dark ? 'dark' : 'light' }}>
        <style>{`
          .home-page {
            --pm-bg: #F4FAF1;
            --pm-alt: #E6F4DF;
            --pm-soft: #EDF6E9;
            --pm-card: rgba(255,255,255,.78);
            --pm-border: #D1E4CC;
            --pm-accent: #3FA45B;
            --pm-accent-hover: #2F8A49;
            --pm-accent-text: #287A40;
            --pm-text: #1F3A26;
            --pm-muted: #5B7A63;
            --pm-muted-text: #526E58;
            min-height: 100vh;
            background: var(--pm-bg);
            color: var(--pm-text);
          }
          .home-page.dark {
            --pm-bg: #0F1F16;
            --pm-alt: #14291C;
            --pm-soft: #1B3425;
            --pm-card: rgba(27,52,37,.9);
            --pm-border: #31513A;
            --pm-accent: #62BE76;
            --pm-accent-hover: #79D08A;
            --pm-accent-text: #8FCE8A;
            --pm-text: #E8F4E8;
            --pm-muted: #B2CCB5;
            --pm-muted-text: #B2CCB5;
          }
          .pm-hero-poster { background: radial-gradient(ellipse at 68% 48%,#d7edce 0%,#edf6e9 42%,#f4faf1 100%); }
          .dark .pm-hero-poster { background: radial-gradient(ellipse at 68% 48%,#1b3425 0%,#14291c 48%,#0f1f16 100%); }
          .dark .pm-hero-poster img { opacity: .14; mix-blend-mode: screen; }
          .dark .hero-glow-left, .dark .hero-glow-right { background-color: rgba(63,164,91,.12); }
          .dark .hero-soft-light { background: radial-gradient(ellipse at 70% 40%,rgba(52,95,60,.18),transparent 60%); }
          .home-page *, .home-page *::before, .home-page *::after { box-sizing: border-box; }
          .pm-section { background: var(--pm-bg); }
          .pm-alt-section { background: var(--pm-alt); }
          .pm-card, .pm-soft-card {
            border: 1px solid var(--pm-border);
            background: var(--pm-card);
            border-radius: 1.25rem;
            box-shadow: 0 8px 26px rgba(31,58,38,.045);
          }
          .dark .pm-card, .dark .pm-soft-card { box-shadow: 0 8px 26px rgba(0,0,0,.12); }
          .pm-heading { color: var(--pm-text); font-size: clamp(1.75rem,4vw,2.7rem); font-weight: 800; line-height: 1.12; letter-spacing: -.035em; }
          .pm-muted { color: var(--pm-muted-text); }
          .pm-eyebrow, .pm-mini-badge {
            display: inline-flex; align-items: center; gap: .4rem; border: 1px solid var(--pm-border);
            border-radius: 9999px; background: var(--pm-card); padding: .35rem .75rem;
            color: var(--pm-accent-text); font-size: .72rem; font-weight: 700; letter-spacing: .04em;
          }
          .pm-eyebrow-light { color: #fff; border-color: rgba(255,255,255,.35); background: rgba(255,255,255,.12); }
          .pm-button {
            display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
            min-height: 2.75rem; border-radius: .85rem; padding: .7rem 1.1rem;
            font-size: .875rem; font-weight: 700; transition: background-color .18s ease, color .18s ease, border-color .18s ease, transform .18s ease;
          }
          .pm-button:focus-visible, .pm-nav-link:focus-visible, .pm-footer-link:focus-visible, .pm-icon-button:focus-visible, .pm-mobile-link:focus-visible {
            outline: 3px solid #3FA45B; outline-offset: 3px;
          }
          .pm-button-primary { background: var(--pm-accent); color: #fff; font-size: 1.2rem; }
          .pm-button-primary:hover { background: var(--pm-accent-hover); }
          .dark .pm-button-primary { background: var(--pm-accent); color: #0F1F16; }
          .dark .pm-button-primary:hover { background: var(--pm-accent-hover); }
          .pm-button-light { border: 1px solid var(--pm-border); background: #fff; color: #1F3A26; }
          .pm-button-light:hover { background: #F4FAF1; }
          .pm-button-outline { border: 1px solid var(--pm-accent); background: transparent; color: var(--pm-accent-text); }
          .pm-button-outline:hover { background: rgba(63,164,91,.09); }
          .pm-button-cta-outline { border: 1px solid rgba(255,255,255,.55); background: rgba(255,255,255,.1); color: #fff; }
          .pm-button-whatsapp { background: #287c49; color: #fff; }
          .pm-button-whatsapp:hover { background: #206b3e; }
          .pm-nav-scrolled { border-color: var(--pm-border); background: color-mix(in srgb, var(--pm-bg) 92%, transparent); backdrop-filter: blur(14px); }
          .pm-nav-link { color: var(--pm-muted-text); font-size: .85rem; font-weight: 600; transition: color .18s ease; }
          .pm-nav-link:hover, .pm-footer-link:hover { color: var(--pm-accent-text); }
          .pm-nav-cta { border: 1px solid var(--pm-border); border-radius: .65rem; padding: .5rem .85rem; color: var(--pm-accent-text); font-size: .85rem; font-weight: 700; }
          .pm-nav-cta:hover { background: var(--pm-soft); }
          .pm-icon-button { height: 2.4rem; width: 2.4rem; align-items: center; justify-content: center; border-radius: .7rem; color: var(--pm-muted-text); }
          .pm-icon-button:hover { background: var(--pm-soft); color: var(--pm-accent-text); }
          .pm-mobile-menu { border-bottom: 1px solid var(--pm-border); background: var(--pm-bg); }
          .pm-mobile-link { display: block; border-radius: .7rem; padding: .7rem .8rem; color: var(--pm-text); font-size: .9rem; font-weight: 600; }
          .pm-mobile-link:hover { background: var(--pm-soft); color: var(--pm-accent-text); }
          .pm-chip { display: inline-flex; border: 1px solid var(--pm-border); border-radius: 9999px; background: var(--pm-card); padding: .35rem .7rem; color: var(--pm-muted-text); font-size: .75rem; font-weight: 600; }
          .pm-stat { border: 1px solid var(--pm-border); background: var(--pm-soft); }
          .pm-feature-icon { display: flex; height: 2.8rem; width: 2.8rem; align-items: center; justify-content: center; border-radius: .9rem; color: var(--pm-accent-text); background: #e5f3e1; }
          .dark .pm-feature-icon { background: #284833; }
          .pm-feature-mint, .pm-feature-leaf { color: #2F8A49; background: #e5f3e1; }
          .pm-feature-cream { color: #795d20; background: #fff6e0; }
          .pm-dark-panel { background: var(--pm-alt); }
          .pm-apply-card { border-radius: 1.25rem; background: var(--pm-accent-text); color: #fff; }
          .dark .pm-apply-card { border: 1px solid var(--pm-border); background: var(--pm-soft); color: var(--pm-text); }
          .pm-apply-card .pm-button-outline { border-color: rgba(255,255,255,.7); color: #fff; }
          .dark .pm-apply-card .pm-button-outline { border-color: var(--pm-border); color: var(--pm-text); }
          .pm-apply-card .pm-button-outline:hover { background: rgba(255,255,255,.15); }
          .pm-social-link { display: inline-flex; align-items: center; justify-content: space-between; gap: .6rem; border-radius: .8rem; padding: .7rem .9rem; color: #fff; font-size: .8rem; font-weight: 700; }
          .pm-cta-band { background: linear-gradient(130deg,#287A40,#2D8345 55%,#287A40); }
          .pm-footer { background: #14291c; }
          .pm-footer-icon { display: flex; height: 2rem; width: 2rem; align-items: center; justify-content: center; border-radius: .6rem; background: rgba(255,255,255,.1); color: #d3ead3; }
          .pm-footer-icon:hover { background: var(--pm-accent-text); color: #fff; }
          .pm-footer-link { color: rgba(255,255,255,.7); font-size: .85rem; transition: color .18s ease; }
          .pm-email-input { border: 1px solid rgba(255,255,255,.28); border-radius: .8rem; background: rgba(0,0,0,.15); padding: .7rem .9rem; color: #fff; font-size: .85rem; }
          .pm-email-input::placeholder { color: rgba(255,255,255,.55); }
          .pm-email-input:focus { outline: 2px solid #8fce8a; outline-offset: 2px; }
          .pm-sticky-cta { position: fixed; z-index: 40; bottom: max(1rem,env(safe-area-inset-bottom)); left: 50%; display: flex; width: min(92vw,34rem); transform: translateX(-50%); align-items: center; gap: .7rem; border: 1px solid var(--pm-border); border-radius: 1rem; background: var(--pm-card); padding: .65rem; box-shadow: 0 8px 28px rgba(31,58,38,.12); backdrop-filter: blur(14px); }
        `}</style>
        <div className="min-h-screen bg-[var(--pm-bg)] text-[var(--pm-text)]">
          {navbar}
          <HeroScroll dark={dark} />
          <TrustBadges />
          <HowItWorks />
          <About />
          <Features />
          <TryProduct />
          <AIBlogging />
          <BloggersWanted />
          <PoultryAI />
          <Marketplace />
          <WhyChoose />
          <Community />
          <CTA />
          <Footer />
          <StickyCTA />
        </div>
      </div>
    </MotionConfig>
  );
}
