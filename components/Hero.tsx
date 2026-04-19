"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText } from "lucide-react";

const STACK = [
  "Python", "PyTorch", "LangChain", "RAG",
  "Kafka", "FastAPI", "Docker", "Kubernetes",
  "scikit-learn", "Next.js", "AWS", "Groq",
];

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] border-b border-rule overflow-hidden flex flex-col">
      {/* Scanline effect */}
      <div className="scanline" />

      {/* Top status bar */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-rule text-xs font-mono text-muted">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-blink" />
          <span>OPEN TO INTERNSHIPS · ML · LLM · BACKEND · SWE</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span>SJSU · MS SOFTWARE ENGINEERING</span>
          <span>GPA 3.5 · DEC 2026</span>
        </div>
      </div>

      {/* Main hero */}
      <div className="flex-1 px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto w-full flex flex-col justify-between">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs text-muted mb-8 tracking-widest"
          >
            ─── §01 / INTRODUCTION
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-10 tracking-tight"
          >
            Harsha
            <br />
            <span className="italic text-muted">Vardhan Badithaboina.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-xl md:text-2xl text-ink/90 leading-relaxed font-light">
              I build <span className="text-accent font-medium">ML systems</span> that
              ship — RAG pipelines, streaming anomaly detectors, LLM fine-tuning
              infrastructure, and the APIs that tie them together.
            </p>
            <p className="text-base md:text-lg text-muted leading-relaxed max-w-2xl">
              MS Software Engineering @ SJSU. Previously shipped ML pipelines at
              QATASYS processing 500K+ financial records per cycle. Won 1st place at
              the NVIDIA hackathon out of 18 teams. AWS Certified Solutions Architect.
            </p>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-3 mt-10"
          >
            <a
              href="#projects"
              className="px-5 py-2.5 bg-accent hover:bg-accent/90 text-paper text-sm font-medium rounded-sm transition-colors"
            >
              View Projects
            </a>
            <a
              href="/Harsha_Vardhan_Resume.pdf"
              download
              className="px-5 py-2.5 border border-rule hover:border-accent text-ink text-sm font-medium rounded-sm transition-colors flex items-center gap-2"
            >
              <FileText size={14} /> Resume
            </a>
          </motion.div>
        </div>

        {/* Bottom row — stats + social */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
            <Stat label="PROJECTS" value="6" />
            <Stat label="NVIDIA HACKATHON" value="1st / 18" />
            <Stat label="AWS CERT" value="SAA-C03" />
            <Stat label="STACK SIZE" value="15+" />
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">
            <SocialLink href="https://github.com/H247-A" icon={<Github size={18} />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/harsha-vardhan-badithaboina-40a22825a/" icon={<Linkedin size={18} />} label="LinkedIn" />
            <SocialLink href="mailto:harshavardhanbadithaboina@gmail.com" icon={<Mail size={18} />} label="Email" />
          </div>
        </motion.div>

        {/* Scrolling stack strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-2"
        >
          {STACK.map((s) => (
            <span
              key={s}
              className="font-mono text-[11px] text-muted border border-rule px-2.5 py-1 rounded-sm"
            >
              {s}
            </span>
          ))}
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

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm font-mono"
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </a>
  );
}
