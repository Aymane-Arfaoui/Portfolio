import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { HERO_CONTENT, CONTACT } from '../constants';
import { EASE, PrimaryButton, GhostButton } from './ui/motion';

// The entrance runs as CSS animations so it starts on the first paint and stays
// smooth while the 3D scene initialises on the main thread.
const enter = (delay) => ({ animationDelay: `${delay}ms` });

const HeroScene = lazy(() => import('./three/HeroScene'));

function Letters({ text, className, delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <span key={i} className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom" aria-hidden>
          <span className="hero-letter" style={enter(delay + i * 22)}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
}

function RotatingRole({ roles }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="relative inline-block overflow-hidden pb-[0.1em] align-bottom">
      <span className="invisible whitespace-nowrap">{longest}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={roles[index]}
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-110%' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="gradient-text-cyan absolute left-0 top-0 whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const Hero = () => {
  const { scrollY } = useScroll();

  // Let the text paint before the 3D scene starts work on the main thread.
  const [sceneReady, setSceneReady] = useState(false);
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSceneReady(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const contentY = useTransform(scrollY, [0, 800], [0, 180]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section id="about" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(34,211,238,0.12),transparent_55%)]" />

      <div className="absolute inset-0 lg:left-[30%]">
        {sceneReady && (
          <Suspense fallback={null}>
            <HeroScene className="h-full w-full" />
          </Suspense>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent lg:via-navy-950/40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-24 pt-32"
      >
        <div style={enter(0)} className="hero-in mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          <span className="font-mono text-xs tracking-wider text-slate-300">{HERO_CONTENT.label}</span>
        </div>

        <h1 className="font-display font-bold leading-[0.9] tracking-tighter">
          <Letters text="Aymane" className="block text-[17vw] sm:text-[13vw] lg:text-[9.5rem] text-slate-50" />
          <Letters text="Arfaoui" delay={80} className="block text-[17vw] sm:text-[13vw] lg:text-[9.5rem] text-outline" />
        </h1>

        <p style={enter(180)} className="hero-in mt-8 font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-slate-200">
          {HERO_CONTENT.headline} <br />
          <span className="text-slate-400">Specializing in</span> <RotatingRole roles={HERO_CONTENT.rotatingRoles} />
        </p>

        <p style={enter(260)} className="hero-in mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-400">
          {HERO_CONTENT.subheadline}
        </p>

        <div style={enter(340)} className="hero-in mt-10 flex flex-wrap gap-4">
          <PrimaryButton href={HERO_CONTENT.cta.primary.href}>{HERO_CONTENT.cta.primary.text}</PrimaryButton>
          <GhostButton href={HERO_CONTENT.cta.secondary.href}>{HERO_CONTENT.cta.secondary.text}</GhostButton>
        </div>

        <div style={enter(420)} className="hero-in mt-14 flex flex-wrap gap-x-8 gap-y-3">
          {HERO_CONTENT.highlights.map((h, i) => (
            <div key={h} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <span className="text-cyan-400">0{i + 1}</span>
              {h}
            </div>
          ))}
        </div>
      </motion.div>

      <div
        style={enter(600)}
        className="hero-in absolute bottom-8 left-6 right-6 z-10 mx-auto flex max-w-7xl items-end justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-[1px] overflow-hidden bg-white/10">
            <motion.div
              className="absolute left-0 top-0 h-4 w-full bg-cyan-400"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          Scroll to explore
        </div>
        <div className="hidden sm:flex gap-6">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">GitHub</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
