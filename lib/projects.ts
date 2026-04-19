export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  github: string;
  demo?: string;
  status: "shipped" | "in-progress" | "archived";
};

export const projects: Project[] = [
  {
    slug: "scichat",
    index: "001",
    title: "SciChat",
    tagline: "Research-paper assistant with production-grade RAG.",
    description:
      "A full-stack RAG system for research papers. Routes questions to specialized pipelines — hybrid retrieval for specific facts, pre-computed summaries for whole-paper questions. Evaluated end-to-end with RAGAS on faithfulness, relevance, and context precision.",
    stack: ["Python", "FastAPI", "Next.js", "ChromaDB", "sentence-transformers", "Groq", "BM25", "RAGAS"],
    highlights: [
      "Hybrid retrieval (semantic + BM25) fused with RRF, reranked by cross-encoder — measurably higher faithfulness than naive vector search",
      "Question classifier (regex fast-path + LLM fallback) routes to specific, whole-paper, or multi-section pipelines",
      "Provider-agnostic LLM layer — Groq, OpenAI, Anthropic, Ollama swappable via one env var",
      "End-to-end RAGAS evaluation harness with curated Q&A test set on 'Attention Is All You Need'",
    ],
    github: "https://github.com/H247-A/scichat",
    status: "shipped",
  },
  {
    slug: "log-anomaly-platform",
    index: "002",
    title: "Log Anomaly Platform",
    tagline: "Real-time ML anomaly detection over a distributed log stream.",
    description:
      "Distributed microservices pipeline ingesting 500K log events/min, detecting anomalies with Isolation Forest + rolling z-scores, and alerting downstream. Built end-to-end with Kafka, Docker, Kubernetes, Prometheus, and Grafana — with CI/CD and production-style deployment.",
    stack: ["Python", "Kafka", "scikit-learn", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    highlights: [
      "500K events/min sustained throughput — Kafka partitioned, detector scales horizontally via K8s HPA",
      "Sub-second alert latency from window close to alert publish",
      "Two-detector architecture: Isolation Forest (multivariate) + z-score (interpretable) — catches both subtle and obvious anomalies",
      "1st place out of 18 teams at the NVIDIA-hosted hackathon (Nov 2025)",
    ],
    github: "https://github.com/H247-A/log-anomaly-platform",
    status: "shipped",
  },
  {
    slug: "sast-tool",
    index: "003",
    title: "Static Application Security Testing Tool",
    tagline: "AST-based Python source code vulnerability scanner.",
    description:
      "Python static analysis tool that scans source code for security vulnerabilities without executing it. Detects 20 vulnerability types across 12 CWE categories with a browser-based interface for reviewing findings.",
    stack: ["Python", "AST", "Flask", "CWE"],
    highlights: [
      "20 distinct vulnerability detectors across 12 CWE categories",
      "AST-based — no code execution required, safe to run on untrusted code",
      "Browser UI for reviewing findings, severity levels, and remediation hints",
    ],
    github: "https://github.com/H247-A/Static-Application-Security-Testing-Tool",
    status: "shipped",
  },
  {
    slug: "ai-agent-assistant",
    index: "004",
    title: "AI Agent Assistant",
    tagline: "Multi-step autonomous agent with tool use.",
    description:
      "Experimental AI agent combining LLM reasoning with tool use to complete multi-step tasks autonomously. Covers planning, tool invocation, and response synthesis across tool outputs.",
    stack: ["Python", "LLM APIs", "Agent frameworks"],
    highlights: [
      "Multi-step planning with tool use and structured outputs",
      "Modular tool integration — add new tools without changing the core loop",
      "Response synthesis across multiple tool call results",
    ],
    github: "https://github.com/H247-A/ai-agent-assistant",
    status: "in-progress",
  },
  {
    slug: "autonomous-shipping-trucks",
    index: "005",
    title: "Autonomous Shipping Trucks",
    tagline: "Distributed backend for autonomous logistics simulation.",
    description:
      "Distributed backend simulating autonomous shipping trucks with real-time telemetry, fault injection, and CI/CD-gated deployment. Team capstone with 10 structured metrics and 7 automated alert rules.",
    stack: ["Python", "Flask", "MongoDB", "AWS", "Docker"],
    highlights: [
      "Real-time telemetry pipeline — 10 metrics, 7 alert rules, 60% faster fault detection vs polling",
      "25+ parameterized test scenarios including fault injection and recovery",
      "CI/CD gates with automated health checks before every deployment",
    ],
    github: "https://github.com/H247-A/Autonomous-Shipping-Trucks",
    status: "shipped",
  },
  {
    slug: "ansible-webserver",
    index: "006",
    title: "Ansible Webserver",
    tagline: "Idempotent infrastructure-as-code provisioning.",
    description:
      "Ansible playbooks for provisioning, configuring, and deploying web servers across dev and production environments. Infrastructure-as-code fundamentals.",
    stack: ["Ansible", "YAML", "Linux"],
    highlights: [
      "Idempotent provisioning — same playbook works across fresh and existing servers",
      "Environment-aware configuration management",
    ],
    github: "https://github.com/H247-A/ansible-webserver",
    status: "shipped",
  },
];
