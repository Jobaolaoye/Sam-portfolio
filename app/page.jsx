"use client";

import { useState } from "react";

const PROJECTS = [
  {
    title: "20FORTE LUXE Storefront",
    category: "Frontend & UI",
    stack: "HTML, Tailwind CSS, JavaScript",
    summary:
      "Mobile-first luxury fashion storefront with category filtering, size selection, cart state, and direct WhatsApp checkout.",
    liveUrl: "https://jobaolaoye.github.io/20forte-luxe/",
    repoUrl: "https://github.com/Jobaolaoye/20forte-luxe",
  },
  {
    title: "Client Mini-Web Catalog",
    category: "Frontend & UI",
    stack: "HTML, CSS, JavaScript",
    summary:
      "WhatsApp-integrated product and pricing catalog designed for local merchants to handle inquiries faster.",
    liveUrl: "https://jobaolaoye.github.io/Client/",
    repoUrl: "https://github.com/Jobaolaoye/Client",
  },
  {
    title: "Task Manager API",
    category: "Backend & API",
    stack: "TypeScript, Node.js",
    summary: "RESTful task management backend API structured in TypeScript.",
    repoUrl: "https://github.com/Jobaolaoye/task-manager-api",
  },
  {
    title: "Customer Support RAG Chatbot",
    category: "AI & Automation",
    stack: "Python, RAG",
    summary:
      "Retrieval-augmented generation support assistant for grounding responses in project docs.",
    repoUrl: "https://github.com/Jobaolaoye/customer-support-rag-chatbot",
  },
  {
    title: "LeadPilot",
    category: "Backend & API",
    stack: "TypeScript (Private Repo)",
    summary: "Lead qualification and workflow tooling built with TypeScript.",
  },
  {
    title: "Node-RED Email Triage Pipeline",
    category: "AI & Automation",
    stack: "Node-RED, IMAP/SMTP, OpenAI API",
    summary:
      "8-node local support email triage pipeline automating classification and routing.",
  },
];

const FILTERS = ["All", "Frontend & UI", "Backend & API", "AI & Automation"];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [copied, setCopied] = useState("");
  const [sent, setSent] = useState(false);

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-5 py-12 max-w-5xl mx-auto space-y-16">
      <section className="space-y-4">
        <p className="text-emerald-400 text-sm font-medium">
          Osogbo, Nigeria · Next.js &amp; Automation
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          Samuel Oluwajoba Olaoye
        </h1>
        <p className="text-zinc-400 max-w-2xl text-base sm:text-lg">
          Web developer and AI workflow automation builder shipping responsive
          storefronts, TypeScript APIs, and practical automation pipelines.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#projects"
            className="px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm"
          >
            View Projects
          </a>
          <a
            href="https://github.com/Jobaolaoye"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg border border-zinc-700 text-sm"
          >
            GitHub Profile
          </a>
        </div>
      </section>

      <section id="projects" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                  activeFilter === filter
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-300 border border-zinc-800"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {visibleProjects.map((project) => (
            <article
              key={project.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-emerald-400">{project.stack}</p>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="text-sm text-zinc-400">{project.summary}</p>
              </div>
              <div className="flex gap-4 text-sm">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline"
                  >
                    Live Demo
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-300 underline"
                  >
                    Repository
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid sm:grid-cols-2 gap-6 border-t border-zinc-800 pt-10">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Education &amp; Background</h2>
          <p className="text-sm text-zinc-300">
            B.S. Applied Technology / Computer Science — Brigham Young University
            (expected 2026)
          </p>
          <p className="text-sm text-zinc-400">
            Operations &amp; Patient Record Management — Ijenwa Fertility Clinic
            (2024–2025)
          </p>
        </div>

        <div id="contact" className="space-y-3">
          <h2 className="text-xl font-semibold">Contact</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => copyText("email", "oluwajoba555@gmail.com")}
              className="px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs"
            >
              {copied === "email" ? "Copied Email" : "Copy Email"}
            </button>
            <button
              type="button"
              onClick={() => copyText("phone", "09166139722")}
              className="px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs"
            >
              {copied === "phone" ? "Copied Phone" : "Copy Phone"}
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-2"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full rounded bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Project details..."
              className="w-full rounded bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded bg-emerald-500 text-zinc-950 font-semibold text-sm"
            >
              {sent ? "Message Noted" : "Send Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

