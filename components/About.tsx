"use client";

import { motion } from "framer-motion";

const SKILLS = [
  {
    category: "ML & AI",
    items: ["PyTorch", "scikit-learn", "Hugging Face", "LangChain", "LangGraph", "RAG", "LoRA / QLoRA", "RAGAS", "Isolation Forest", "TensorFlow"],
  },
  {
    category: "Backend & APIs",
    items: ["Python", "FastAPI", "Flask", "REST APIs", "SQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Data & Streaming",
    items: ["Kafka", "Spark", "Pandas", "NumPy", "Airflow", "Prometheus", "Grafana", "ChromaDB"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "Kubernetes", "AWS (EC2, S3, SageMaker, Lambda)", "GitHub Actions", "CI/CD", "MLflow", "Weights & Biases"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Languages",
    items: ["Python", "Java", "C++", "SQL", "JavaScript / TypeScript", "Bash"],
  },
];

const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "QATASYS",
    type: "Full-time · India",
    period: "Jan 2024 — Dec 2024",
    what: "Financial technology company — ML-powered analytics for financial records processing.",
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
    what: "Fine-tuning open-source LLMs on clinical neurological datasets.",
    bullets: [
      "Fine-tune LLaMA-3 and Mistral using LoRA / QLoRA adapters on curated neurological datasets on a single-GPU budget",
      "Design evaluation harnesses covering factuality, clinical-term recall, and hallucination rate",
      "Engineer data pipelines for 50K+ clinical records with de-identification, span-level labeling, and leakage-checked splits",
      "Track experiments in MLflow and Weights & Biases for reproducible cross-run comparison",
    ],
    stack: ["PyTorch", "Hugging Face", "LoRA", "MLflow", "W&B"],
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-rule">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="font-mono text-xs text-muted mb-12 tracking-widest">
          ─── §02 / SKILLS & EXPERIENCE
        </div>

        {/* Skills grid */}
        <div className="mb-24">
          <h2 className="font-serif text-4xl md:text-5xl mb-12">
            What I <span className="italic">work with</span>.
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="border border-rule rounded-sm p-6 hover:border-accent transition-colors duration-300 group"
              >
                <div className="font-mono text-xs text-accent tracking-widest mb-4">
                  {group.category.toUpperCase()}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-muted border border-rule px-2 py-1 rounded-sm group-hover:text-ink/80 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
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

function ExperienceCard({ exp, index }: { exp: (typeof EXPERIENCE)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group relative border border-rule rounded-sm overflow-hidden hover:border-accent transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-rule group-hover:bg-accent transition-colors duration-300" />

      <div className="pl-8 pr-6 py-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-serif text-2xl md:text-3xl text-ink">{exp.role}</h3>
              <span className="text-muted font-mono text-xs">·</span>
              <span className="font-mono text-sm text-accent font-medium">{exp.company}</span>
            </div>
            <div className="font-mono text-xs text-muted mt-1">{exp.type}</div>
          </div>
          <div className="font-mono text-xs text-muted border border-rule px-3 py-1.5 rounded-sm shrink-0 self-start">
            {exp.period}
          </div>
        </div>

        <p className="text-muted text-sm italic mb-5 border-l-2 border-rule pl-4">{exp.what}</p>

        <ul className="space-y-2.5 mb-6">
          {exp.bullets.map((b, j) => (
            <li key={j} className="flex items-start gap-3 text-sm text-ink/80">
              <span className="text-accent font-mono mt-0.5 shrink-0 text-xs">▸</span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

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
