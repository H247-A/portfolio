"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] border-b border-rule overflow-hidden">
      {/* Scanline effect */}
      <div className="scanline" />

      {/* Top status bar — observability aesthetic */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-rule text-xs font-mono text-muted">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-blink" />
          <span>HARSHA.VARDHAN — STATUS: AVAILABLE FOR INTERNSHIPS</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span>SJSU · MS SOFTWARE ENGINEERING</span>
          <span>GPA 3.5/4.0</span>
          <span>GRAD DEC 2026</span>
        </div>
      </div>

      {/* Main hero content */}
      <div className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto">
        {/* Numbered chapter heading */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-muted mb-8 tracking-widest"
        >
          ─── §01 / INTRODUCTION
        </motion.div>

        {/* Name — the big statement. Instrument Serif, italic. */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8 tracking-tight"
        >
          Harsha
          <br />
          <span className="italic text-muted">Vardhan Badithaboina.</span>
        </motion.h1>

        {/* The bio — large, declarative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-3xl"
        >
          <p className="text-xl md:text-2xl text-ink/90 leading-relaxed font-light">
            Fascinated by the <span className="italic font-serif">ugly gap</span> between
            research papers and production code —
            <span className="text-accent"> I build in that gap</span>.
          </p>

          <p className="mt-6 text-base md:text-lg text-muted leading-relaxed max-w-2xl">
            Real-time anomaly detection pipelines one day, retrieval-augmented LLMs the next,
            static-analysis security tools somewhere in between. Whatever the domain, the
            project is usually the same: take an idea that works in a notebook and make it
            work at scale, with tests, with metrics, with a story behind every choice.
          </p>
        </motion.div>

        {/* Quick stats row — monospace, understated */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs"
        >
          <Stat label="PROJECTS SHIPPED" value="6" />
          <Stat label="NVIDIA HACKATHON" value="1st / 18" />
          <Stat label="AWS CERTIFIED" value="SAA-C03" />
          <Stat label="OPEN SOURCE" value="∞" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-rule pl-4">
      <div className="text-muted text-[10px] tracking-widest mb-1">{label}</div>
      <div className="text-ink text-2xl font-serif">{value}</div>
    </div>
  );
}
