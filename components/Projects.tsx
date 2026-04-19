"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "../lib/projects";

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="border-b border-rule">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="font-mono text-xs text-muted mb-4 tracking-widest">
              ─── §03 / SELECTED WORK
            </div>
            <h2 className="font-serif text-5xl md:text-6xl leading-none">
              Things I've <span className="italic">built</span>.
            </h2>
          </div>
          <div className="hidden md:block font-mono text-xs text-muted">
            {projects.length.toString().padStart(2, "0")} / {projects.length.toString().padStart(2, "0")}
          </div>
        </div>

        {/* Featured — full-width hero card */}
        <FeaturedProject project={featured} />

        {/* Remaining projects in a two-column grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="project-card block border border-rule rounded-sm p-8 md:p-12 bg-paper group"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="font-mono text-xs text-accent tracking-widest">
          FEATURED · {project.index}
        </div>
        <ArrowUpRight
          className="text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
          size={22}
        />
      </div>

      <h3 className="font-serif text-4xl md:text-6xl leading-[1.05] mb-4">
        {project.title}
      </h3>
      <p className="text-ink/70 text-lg md:text-xl font-light mb-8 max-w-3xl">
        {project.tagline}
      </p>

      <p className="text-muted leading-relaxed max-w-3xl mb-8">
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="space-y-2 mb-8 max-w-3xl">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3 text-sm text-ink/80">
            <span className="text-accent font-mono mt-0.5 shrink-0">●</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      {/* Stack */}
      <div className="flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[11px] text-muted border border-rule px-2 py-1 rounded-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <motion.a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="project-card block border border-rule rounded-sm p-8 bg-paper group"
    >
      <div className="flex items-start justify-between mb-5">
        <span className="font-mono text-xs text-muted tracking-widest">
          {project.index}
          {project.status === "in-progress" && (
            <span className="ml-3 text-accent">· WIP</span>
          )}
        </span>
        <Github size={16} className="text-muted group-hover:text-accent transition-colors" />
      </div>

      <h3 className="font-serif text-3xl leading-tight mb-2">{project.title}</h3>
      <p className="text-ink/70 text-sm mb-5">{project.tagline}</p>

      <p className="text-muted text-sm leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((s) => (
          <span
            key={s}
            className="font-mono text-[10px] text-muted border border-rule px-1.5 py-0.5 rounded-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.a>
  );
}
