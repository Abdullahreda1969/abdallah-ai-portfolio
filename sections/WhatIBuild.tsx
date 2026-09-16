export default function WhatIBuild() {
  const services = [
    {
      title: "AI Agents",
      description:
        "Building intelligent multi-agent systems powered by modern LLM technologies.",
    },
    {
      title: "SaaS Platforms",
      description:
        "Designing and developing scalable SaaS products with modern web technologies.",
    },
    {
      title: "Backend Architecture",
      description:
        "Creating secure APIs, databases, and cloud-ready backend systems.",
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
            Solutions I Deliver
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl border border-zinc-800 bg-zinc-950"
            >
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-zinc-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}