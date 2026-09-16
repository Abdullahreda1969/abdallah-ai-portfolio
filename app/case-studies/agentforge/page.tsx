import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AgentForge AI Engine | Case Study",
  description:
    "Case study of AgentForge AI Engine, an agent-based application generation platform built with Python, FastAPI, Gemini, Ollama, and Streamlit.",
};

export default function AgentForgeCaseStudy() {
    return (
      <main className="min-h-screen bg-black text-white">
        {/* Hero */}
        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-zinc-400 hover:text-cyan-400 transition mb-8"
        >
            ← Back to Portfolio
          </Link>
            <p className="text-cyan-400 uppercase tracking-widest mb-4">
              Case Study
            </p>
  
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              AgentForge AI Engine
            </h1>
  
            <p className="text-2xl md:text-3xl text-zinc-300 mb-8">
              Agent-Based Application Generation Platform
            </p>
  
            <p className="max-w-3xl text-lg text-zinc-400 leading-relaxed">
              A modular application-generation platform that transforms
              natural-language requirements into structured, runnable Streamlit
              projects using AI generation, validation, automated correction,
              and project packaging.
            </p>
          </div>
        </section>
  
        {/* Overview */}
        <section className="px-6 py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Project Overview
            </h2>
  
            <p className="max-w-4xl text-zinc-400 leading-relaxed text-lg">
              AgentForge supports multiple generation modes, including Smart
              Templates, cloud-based Gemini generation, and local Ollama-based
              generation. The Gemini workflow adds structured planning,
              validation, targeted correction, and re-validation before delivery.
            </p>
          </div>
        </section>
  
        {/* Problem */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-cyan-400 uppercase tracking-widest mb-3">
                Challenge
              </p>
  
              <h2 className="text-3xl md:text-4xl font-bold">
                Repetitive Application Development
              </h2>
            </div>
  
            <div>
              <p className="text-zinc-400 leading-relaxed">
                Building small applications repeatedly involves project setup,
                boilerplate code, database configuration, and integration work.
                AgentForge focuses on automating these repetitive early-stage
                development tasks while keeping the generated projects
                structured and runnable.
              </p>
            </div>
          </div>
        </section>
  
        {/* Architecture */}
        <section className="px-6 py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto">
            <p className="text-cyan-400 uppercase tracking-widest mb-3">
              Architecture
            </p>
  
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Modular Generation Pipeline
            </h2>
  
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 overflow-x-auto">
              <pre className="text-sm md:text-base text-zinc-300 leading-relaxed">
  {`User Requirements
         │
         ▼
  Generation Engine
         │
   ┌─────┼──────────────┐
   │     │              │
   ▼     ▼              ▼
  Templates Ollama    Gemini
                        │
                        ▼
                  Planner Agent
                        │
                        ▼
                    Generator
                        │
                        ▼
                  JSON Parsing
                        │
                        ▼
                 Validator Agent
                        │
                   Errors?
                   /     \\
                 No       Yes
                  │         │
                  │         ▼
                  │   Corrector Agent
                  │         │
                  │         ▼
                  │   Re-validation
                  └────┬────┘
                       ▼
                Generated Project
                       │
                       ▼
                   ZIP Output`}
              </pre>
            </div>
          </div>
        </section>
  
        {/* AI Engines */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Generation Engines
            </h2>
  
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Smart Templates",
                  description:
                    "Deterministic generation for common application patterns without requiring an AI model.",
                },
                {
                  title: "Ollama",
                  description:
                    "Local AI generation using the Gemma 3 model without relying on a cloud AI provider.",
                },
                {
                  title: "Gemini",
                  description:
                    "Cloud-based generation with planning, validation, correction, and re-validation.",
                },
              ].map((engine) => (
                <div
                  key={engine.title}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
                >
                  <h3 className="text-xl font-bold mb-4">{engine.title}</h3>
  
                  <p className="text-zinc-400 leading-relaxed">
                    {engine.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Engineering */}
        <section className="px-6 py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Key Engineering Decisions
            </h2>
  
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Modular generation architecture",
                "Independent validation from generation",
                "Targeted automated correction",
                "Structured JSON generation output",
                "FastAPI programmatic access",
                "Multiple AI provider support",
              ].map((decision, index) => (
                <div
                  key={decision}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
                >
                  <span className="text-cyan-400 text-sm">
                    0{index + 1}
                  </span>
  
                  <h3 className="text-xl font-semibold mt-3">
                    {decision}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Stack */}
        <section className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-10">
              Technology Stack
            </h2>
  
            <div className="flex flex-wrap gap-3">
              {[
                "Python",
                "FastAPI",
                "Pydantic",
                "Google Gemini",
                "Ollama",
                "Gemma 3",
                "Streamlit",
                "SQLite",
                "REST API",
                "Swagger / OpenAPI",
                "RapidAPI",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
  
        {/* Links */}
        <section className="px-6 py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Project Links
            </h2>
  
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/Abdullahreda1969/AgentForge-API"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
              >
                GitHub →
              </a>
  
              <a
                href="https://rapidapi.com/abdullahreda1969/api/agentforge-ai-engine"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-zinc-700 hover:border-cyan-500 transition"
              >
                RapidAPI →
              </a>
  
              <a
                href="https://my-dev--agentforge-f0bc.diploi.me"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-zinc-700 hover:border-cyan-500 transition"
              >
                Hosted API →
              </a>
            </div>
          </div>
        </section>
      </main>
    );
  }