export default function WhatIBuild() {
  const services = [
    {
      title: "Full-Stack Web Apps",
      description:
        "Next.js (App Router) + React + TypeScript + Tailwind, with Supabase Auth, Postgres, and Row Level Security.",
    },
    {
      title: "AI Integrations",
      description:
        "LLM APIs (OpenAI-compatible / Groq) with structured output, extraction, and AI agent workflows.",
    },
    {
      title: "Backends & APIs",
      description:
        "Python/FastAPI and Node.js REST APIs, authentication, role-based access, and clean integrations.",
    },
  ];

  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-cyan-400 uppercase tracking-widest mb-3">
            What I Build
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Services I Deliver
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl border border-zinc-800 bg-zinc-950"
            >
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
