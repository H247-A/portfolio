"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Download } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="font-mono text-xs text-muted mb-6 tracking-widest">
          ─── §05 / ELSEWHERE
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-6xl md:text-8xl leading-[0.95] mb-12"
        >
          Let's build
          <br />
          <span className="italic text-accent">something</span>.
        </motion.h2>

        <p className="text-ink/80 text-lg md:text-xl max-w-2xl leading-relaxed mb-12 font-light">
          Looking for Summer/Fall 2026 internships in applied ML, ML infrastructure,
          or LLM engineering. Also interested in research assistant positions with
          labs working on retrieval, evaluation, or domain-specialized LLMs.
        </p>

        {/* Contact links — each one a meaningful row */}
        <div className="border-t border-rule">
          <ContactRow
            icon={<Mail size={18} />}
            label="EMAIL"
            value="harshavardhanbadithaboina@gmail.com"
            href="mailto:harshavardhanbadithaboina@gmail.com"
          />
          <ContactRow
            icon={<Github size={18} />}
            label="GITHUB"
            value="github.com/H247-A"
            href="https://github.com/H247-A"
          />
          <ContactRow
            icon={<Linkedin size={18} />}
            label="LINKEDIN"
            value="linkedin.com/in/harsha-vardhan-badithaboina"
            href="https://www.linkedin.com/in/harsha-vardhan-badithaboina-40a22825a/"
          />
          <ContactRow
            icon={<Phone size={18} />}
            label="PHONE"
            value="+1 (408) 569-5440"
            href="tel:+14085695440"
          />
          <ContactRow
            icon={<Download size={18} />}
            label="RESUME"
            value="Harsha_Vardhan_Resume.pdf"
            href="/Harsha_Vardhan_Resume.pdf"
            download
          />
        </div>

        {/* Footer line */}
        <div className="mt-20 pt-8 border-t border-rule flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-muted">
          <span>
            © 2026 HARSHA VARDHAN BADITHABOINA · BUILT WITH NEXT.JS · DEPLOYED ON VERCEL
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-blink" />
            STATUS: SHIPPING
          </span>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  download,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between py-6 border-b border-rule hover:bg-paper/50 transition-colors px-2 -mx-2"
    >
      <div className="flex items-center gap-5 min-w-0">
        <span className="text-accent shrink-0">{icon}</span>
        <span className="font-mono text-[11px] text-muted tracking-widest w-20 shrink-0">
          {label}
        </span>
        <span className="text-ink text-base md:text-xl truncate group-hover:text-accent transition-colors">
          {value}
        </span>
      </div>
      <span className="font-mono text-xs text-muted group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0 ml-4">
        →
      </span>
    </a>
  );
}
