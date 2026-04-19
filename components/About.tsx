"use client";

import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "QATASYS",
    type: "Full-time · India",
    period: "Jan 2024 — Dec 2024",
    what: "Financial technology company building ML-powered analytics for financial records processing.",
    bullets: [
      "Built the core ML pipeline processing 500K+ financial records per cycle — classifying transactions and flagging anomalies using scikit-learn, Pandas, and NumPy",
      "Ran 6 rounds of model iteration with cross-validation and hyperparameter tuning, lifting accuracy by 17% and cutting false positives on the anomaly detector",
      "Exposed predictions via a Flask REST API consumed by internal tools at under 120ms p95 latency",
      "Cut mean time-to-resolution on production incidents to under 2 hours by building structured metrics and root-cause analysis workflows",
    ],
    stack: ["Python", "scikit-learn", "Pandas", "Flask", "NumPy"],
  },
  {
    role: "Graduate Research Assistant",
    company: "SJSU Neuroscience Lab",
    type: "Part-time · San Jose, CA",
    period: "2025 — Present",
    what: "Fine-tuning open-source LLMs on clinical neurological datasets for domain-specific downstream tasks.",
    bullets: [
      "Fine-tune LLaMA-3 and Mistral using LoRA / QLoRA adapters on curated neurological datasets — single-GPU budget",
      "Design evaluation harnesses covering factuality, clinical-term recall, and hallucination rate",
      "Engineer the data pipeline for 50K+ clinical records with de-identification, span-level labeling, and leakage-checked splits",
      "Track every experiment in MLflow and Weights & Biases for reproducible cross-run comparison",
    ],
    stack: ["PyTorch", "Hugging Face", "LoRA", "MLflow", "W&B"],
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-rule">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="font-mono text-xs text-muted mb-12 tracking-widest">
          ─── §02 / ABOUT
        </div>

        {/* Two-column split */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="text-xs font-mono text-muted tracking-widest">
              ← SIDE A · THE PAPER
            </div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Research is full of beautiful{" "}
              <span className="italic">ideas</span> that never see a production
              system.
            </h2>
            <p className="text-ink/80 leading-relaxed font-light text-lg">
              Transformer papers. Anomaly-detection benchmarks.
              Retrieval-augmentation evaluation frameworks. The field produces
              breakthroughs every week — but most of them die in a Jupyter
              notebook or a GitHub repo with four stars.
            </p>
            <p className="text-muted leading-relaxed">
              I spend a lot of time reading those papers. Then I spend even
              more time asking:{" "}
              <span className="italic text-ink">
                what would it take to actually ship this?
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 md:pl-8 md:border-l border-rule"
          >
            <div className="text-xs font-mono text-muted tracking-widest">
              SIDE B · THE CODE →
            </div>
            <h2 className="font-mono text-2xl md:text-3xl leading-tight text-ink">
              production == paper +<br />
              <span className="text-accent">scale</span> +
              <span className="text-accent"> latency</span> +
              <span className="text-accent"> observability</span> +<br />
              <span className="text-accent">evaluation</span> +
              <span className="text-accent"> tests</span>
            </h2>
            <div className="font-mono text-sm text-muted space-y-3 leading-relaxed">
              <p>
                <span className="text-codegreen">$</span> the things that make
                a system real rarely appear in the abstract
              </p>
              <p>
                <span className="text-codegreen">$</span> Kafka partitions.
                Cross-encoder rerankers. Chunking strategies. Cold-start
                latency on Render free tier.
              </p>
              <p>
                <span className="text-codegreen">$</span> I build that
                scaffolding end-to-end, with the same care as the model itself.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Experience */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="font-mono text-xs text-muted tracking-widest">
              ─── EXPERIENCE
            </div>
            <div className="flex-1 h-px bg-rule" />
          </div>

          <div className="space-y-6">
            {EXPERIENCE.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>

        <div className="ascii-rule mt-20">
          ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof EXPERIENCE)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group relative border border-rule rounded-sm overflow-hidden hover:border-accent transition-colors duration-300"
    >
      {/* Accent glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-rule group-hover:bg-accent transition-colors duration-300" />

      <div className="pl-8 pr-6 py-8">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-serif text-2xl md:text-3xl text-ink">
                {exp.role}
              </h3>
              <span className="text-muted font-mono text-xs">·</span>
              <span className="font-mono text-sm text-accent font-medium">
                {exp.company}
              </span>
            </div>
            <div className="font-mono text-xs text-muted mt-1">{exp.type}</div>
          </div>
          <div className="font-mono text-xs text-muted border border-rule px-3 py-1.5 rounded-sm shrink-0 self-start">
            {exp.period}
          </div>
        </div>

        {/* What the company does */}
        <p className="text-muted text-sm italic mb-5 border-l-2 border-rule pl-4">
          {exp.what}
        </p>

        {/* Bullets */}
        <ul className="space-y-2.5 mb-6">
          {exp.bullets.map((b, j) => (
            <li key={j} className="flex items-start gap-3 text-sm text-ink/80">
              <span className="text-accent font-mono mt-0.5 shrink-0 text-xs">
                ▸
              </span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        {/* Stack chips */}
        <div className="flex flex-wrap gap-2">
          {exp.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-[11px] text-muted border border-rule px-2 py-1 rounded-sm group-hover:border-accent/40 group-hover:text-ink/70 transition-colors duration-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
