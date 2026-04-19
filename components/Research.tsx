"use client";

import { motion } from "framer-motion";

const INTERESTS = [
  {
    title: "Retrieval-Augmented Generation",
    body: "Hybrid retrieval, cross-encoder reranking, hierarchical indexing, and evaluation methodology. Most LLM tutorials stop at 'embed the chunks' — the interesting problems start afterward.",
  },
  {
    title: "Streaming Anomaly Detection",
    body: "Online learning on feature-windowed log streams. Isolation Forests, statistical detectors, drift handling. Clean alerts beat fancy models.",
  },
  {
    title: "LLM Fine-tuning in Low-Resource Settings",
    body: "LoRA and QLoRA adapters. Pragmatic evaluation. Getting domain-specialized models out of a single-GPU budget — matters for labs and startups more than for FAANG.",
  },
  {
    title: "ML Systems & Observability",
    body: "Production traces, feature-store correctness, evaluation pipelines that actually run in CI. The unsexy scaffolding that decides whether an ML system survives contact with users.",
  },
];

export default function Research() {
  return (
    <section id="research" className="border-b border-rule bg-[#101013]">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="font-mono text-xs text-muted mb-6 tracking-widest">
          ─── §04 / RESEARCH INTERESTS
        </div>
        <h2 className="font-serif text-5xl md:text-6xl leading-none mb-4">
          What I <span className="italic">keep reading about</span>.
        </h2>
        <p className="text-muted max-w-2xl mb-16">
          Four threads I chase across papers, conference talks, and late-night repo
          rabbit holes. If your lab or team works on any of these, let's talk.
        </p>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-14">
          {INTERESTS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              <div className="font-mono text-xs text-accent tracking-widest mb-3">
                0{i + 1}
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-3 leading-tight">
                {it.title}
              </h3>
              <p className="text-muted leading-relaxed">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
