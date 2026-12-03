import React, { Suspense, lazy, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AEROSPACE } from '../constants';
import { EASE, SectionHeader, TiltCard, fadeUp, stagger } from './ui/motion';
import DeferredScene from './three/DeferredScene';

const TurbineScene = lazy(() => import('./three/TurbineScene'));

function StepCard({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.15 }}
      className="relative"
    >
      <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/50 bg-navy-950 font-mono text-sm text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.35)]">
        0{index + 1}
      </div>
      <TiltCard intensity={6} className="overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8">
        <div style={{ transform: 'translateZ(30px)' }}>
          <span className="font-display text-4xl font-bold gradient-text">{step.step}.</span>
          <h3 className="mt-3 font-display text-xl font-semibold text-slate-100">{step.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{step.body}</p>
          <ul className="mt-6 space-y-2">
            {step.proof.map((p) => (
              <li key={p} className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <span className="h-1 w-1 rounded-full bg-cyan-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </TiltCard>
    </motion.div>
  );
}

const Aerospace = () => {
  const stepsRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 80%', 'center 50%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="aerospace" className="relative overflow-hidden py-32">
      <div className="pointer-events-none absolute right-0 top-20 h-[600px] w-[600px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeader index="01" label="Aerospace" title="From raw aerospace data" accent="to AI engineers trust." />
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="-mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
            >
              {AEROSPACE.intro}
            </motion.p>
          </div>
          <div className="relative aspect-square w-full max-w-[520px] justify-self-center">
            <div className="absolute inset-[18%] rounded-full bg-cyan-400/10 blur-[70px]" />
            <DeferredScene className="absolute inset-0">
              <Suspense fallback={null}>
                <TurbineScene className="h-full w-full" />
              </Suspense>
            </DeferredScene>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-slate-600">
              Scroll to spool up
            </span>
          </div>
        </div>

        <div ref={stepsRef} className="relative mt-20 grid gap-8 md:grid-cols-3">
          <div className="absolute left-6 right-6 top-6 hidden h-px bg-white/10 md:block" />
          <motion.div
            style={{ scaleX: lineScale }}
            className="absolute left-6 right-6 top-6 hidden h-px origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_10px_rgba(34,211,238,0.8)] md:block"
          />
          {AEROSPACE.steps.map((s, i) => (
            <StepCard key={s.step} step={s} index={i} />
          ))}
        </div>

        <motion.div
          className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {AEROSPACE.principles.map((p) => (
            <motion.div key={p.title} variants={fadeUp} className="group bg-navy-950 p-7 transition-colors duration-500 hover:bg-navy-800">
              <h4 className="font-display text-lg font-semibold text-slate-100">{p.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Aerospace;
