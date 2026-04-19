export type Project = {
  slug: string;
  index: string;           // monospace index like "001" — decorative
  title: string;
  tagline: string;         // one-liner under the title
  description: string;     // 2-3 sentences
  stack: string[];
  highlights: string[];    // bullet points, achievement-oriented
  github: string;
  demo?: string;
  status: "shipped" | "in-progress" | "archived";
};

export const projects: Project[] = [
  {
    slug: "log-anomaly-platform",
    index: "001",
    title: "Log Anomaly Platform",
    tagline: "Real-time anomaly detection over a distributed log stream.",
    description:
      "Distributed microservices pipeline that ingests 500K log events/min, detects anomalies with Isolation Forest plus rolling z-scores, and alerts downstream. Built end-to-end with Kafka, Docker, Kubernetes, Prometheus, and Grafana — with a working CI pipeline and production-style deployment.",
    stack: ["Python", "Kafka", "scikit-learn", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    highlights: [
      "500K events/min sustained throughput on commodity hardware",
      "Sub-second alert latency from window close to alert publish",
      "Combined statistical + ML detectors for interpretability AND coverage",
      "Won 1st place (18 teams) at the NVIDIA-hosted hackathon",
    ],
    github: "https://github.com/H247-A/log-anomaly-platform",
    status: "shipped",
  },
  {
    slug: "scichat",
    index: "002",
    title: "SciChat",
    tagline: "Research-paper assistant with hierarchical RAG.",
    description:
      "A RAG system for research papers that routes questions into three strategies — hybrid retrieval for specific facts, pre-computed summaries for whole-paper questions, section summaries for multi-section ones. Evaluated with RAGAS on faithfulness, relevance, and context precision.",
    stack: ["Python", "FastAPI", "Next.js", "ChromaDB", "sentence-transformers", "Groq", "RAGAS"],
    highlights: [
      "Hybrid retrieval (semantic + BM25) fused with RRF, reranked by cross-encoder",
      "Question-type classifier (regex fast-path + LLM fallback) routes to specialized pipelines",
      "Provider-agnostic LLM layer — Groq, OpenAI, Anthropic, Ollama swap via one env var",
      "End-to-end evaluation harness with a curated Q&A test set",
    ],
    github: "https://github.com/H247-A/scichat",
    status: "shipped",
  },
  {
    slug: "sast-tool",
    index: "003",
    title: "Static Application Security Testing Tool",
    tagline: "Browser-based Python source code scanner.",
    description:
      "Python-based static analysis tool that scans source code for security vulnerabilities without executing it. Detects 20 vulnerability types across 12 CWE categories, with a browser-based interface for viewing results.",
    stack: ["Python", "AST", "CWE", "Flask"],
    highlights: [
      "20 distinct vulnerability detectors across 12 CWE categories",
      "AST-based analysis — no execution required",
      "Browser UI for reviewing findings and severity levels",
    ],
    github: "https://github.com/H247-A/Static-Application-Security-Testing-Tool",
    status: "shipped",
  },
  {
    slug: "ai-agent-assistant",
    index: "004",
    title: "AI Agent Assistant",
    tagline: "Autonomous task-handling agent.",
    description:
      "Experimental AI agent that combines LLM reasoning with tool use to complete multi-step tasks autonomously. Covers planning, tool invocation, and response synthesis.",
    stack: ["Python", "LLM APIs", "Agent frameworks"],
    highlights: [
      "Multi-step planning with tool use",
      "Modular tool integration",
      "Response synthesis across tool outputs",
    ],
    github: "https://github.com/H247-A/ai-agent-assistant",
    status: "in-progress",
  },
  {
    slug: "autonomous-shipping-trucks",
    index: "005",
    title: "Autonomous Shipping Trucks",
    tagline: "Capstone simulation for autonomous logistics.",
    description:
      "Distributed backend platform simulating autonomous shipping trucks with real-time telemetry, fault injection, and CI/CD-gated deployment. Team capstone with 10 structured metrics and 7 automated alert rules.",
    stack: ["Python", "Flask", "MongoDB", "AWS", "Docker"],
    highlights: [
      "Real-time telemetry pipeline with 10 metrics and 7 alert rules",
      "60% reduction in fault-detection time vs polling baseline",
      "25+ parameterized test scenarios including fault injection and recovery",
    ],
    github: "https://github.com/H247-A/Autonomous-Shipping-Trucks",
    status: "shipped",
  },
  {
    slug: "ansible-webserver",
    index: "006",
    title: "Ansible Webserver",
    tagline: "Automated provisioning playbooks.",
    description:
      "Ansible playbooks for provisioning, configuring, and deploying web servers across development and production environments. Infrastructure-as-code fundamentals.",
    stack: ["Ansible", "YAML", "Linux"],
    highlights: [
      "Idempotent provisioning across environments",
      "Configuration management patterns",
    ],
    github: "https://github.com/H247-A/ansible-webserver",
    status: "shipped",
  },
];
