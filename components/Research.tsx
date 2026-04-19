"use client";

import { motion } from "framer-motion";

const INTERESTS = [
  {
    tag: "LLM INFRASTRUCTURE",
    title: "Production RAG & retrieval systems",
    body: "Hybrid retrieval, cross-encoder reranking, hierarchical indexing. The interesting problems start after 'embed the chunks' — evaluation, drift, retrieval quality at scale.",
  },
  {
    tag: "AGENTIC AI",
    title: "LLM agents and tool use",
    body: "Multi-step planning, tool invocation, structured output. Building agents that actually complete tasks reliably — not just demo agents that work once.",
  },
  {
    tag: "ML SYSTEMS",
    title: "Streaming ML and anomaly detection",
    body: "Online learning, feature-windowed pipelines, Isolation Forests. Real-time model serving that catches problems before humans do.",
  },
  {
    tag: "MLOPS",
    title: "Evaluation and observability",
    body: "RAGAS, custom harnesses, Prometheus metrics, MLflow tracking. Shipping ML without evaluation pipelines is shipping blind.",
  },
];

export default function Research() {
  return (
    <section id="research" className="border-b border-rule bg-[#101013]">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="font-mono text-xs text-muted mb-6 tracking-widest">
          ─── §04 / WHAT I'M BUILDING TOWARD
        </div>
        <h2 className="font-serif text-5xl md:text-6xl leading-none mb-4">
          Areas I go <span className="italic">deep</span> on.
        </h2>
        <p className="text-muted max-w-2xl mb-16 text-lg">
          The problems I follow closely, read papers about, and build toward.
          If your team works here, let's talk.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {INTERESTS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-rule rounded-sm p-8 hover:border-accent transition-colors duration-300 group"
            >
              <div className="font-mono text-xs text-accent tracking-widest mb-3">
                {it.tag}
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
