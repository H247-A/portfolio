"use client";

const ITEMS = [
  "PYTHON",
  "·",
  "KAFKA",
  "·",
  "PYTORCH",
  "·",
  "KUBERNETES",
  "·",
  "RAG",
  "·",
  "LLMs",
  "·",
  "ANOMALY DETECTION",
  "·",
  "CHROMADB",
  "·",
  "FASTAPI",
  "·",
  "NEXT.JS",
  "·",
  "DOCKER",
  "·",
  "AWS",
  "·",
  "PROMETHEUS",
  "·",
];

export default function Marquee() {
  return (
    <div className="border-y border-rule bg-paper overflow-hidden py-5">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="marquee-track font-mono text-sm text-muted">
            {ITEMS.map((it, i) => (
              <span key={i} className={it === "·" ? "text-accent" : ""}>
                {it}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
