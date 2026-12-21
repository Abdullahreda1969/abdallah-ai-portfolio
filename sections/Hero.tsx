import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl text-center">
        <p className="text-sm uppercase tracking-widest text-cyan-400 mb-6">
          Full-Stack &amp; AI Engineer · Available for freelance
        </p>

        <Image
          src="/ar-logo.svg"
          alt="AR Logo"
          width={90}
          height={90}
          className="mx-auto mb-10 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]"
        />

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Abdullah Reda
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          Production-ready web apps with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Next.js, Supabase &amp; LLM APIs
          </span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-zinc-400 leading-relaxed mb-10">
          I build full-stack web applications and AI integrations — auth, Postgres
          with Row Level Security, LLM endpoints, and clean deployments on Vercel.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-zinc-400">
          <span>Next.js 15</span>
          <span>·</span>
          <span>TypeScript</span>
          <span>·</span>
          <span>Supabase</span>
          <span>·</span>
          <span>Postgres RLS</span>
          <span>·</span>
          <span>LLM APIs</span>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <a
            href="https://ai-items-demo.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition"
          >
            See Live Demo
          </a>

          <a
            href="https://www.freelancer.com/u/abdallahreda1969"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-xl border border-zinc-700 hover:bg-zinc-900 transition"
          >
            Hire Me on Freelancer
          </a>
        </div>

        <p className="text-xs text-zinc-500">
          Erbil, Iraq (GMT+3) · 4h daily overlap with US Eastern · Paid test task friendly
        </p>
      </div>
    </section>
  );
}
