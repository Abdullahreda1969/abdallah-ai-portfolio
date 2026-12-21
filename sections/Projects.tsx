type Project = {
  title: string;
  description: string;
  github: string;
  tech: string[];
  live?: string;
  caseStudy?: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "AI Items — AI-Assisted Full-Stack Demo",
    description:
      "Next.js 15 + Supabase + LLM demo that turns free-text notes into structured records, with per-user isolation via Row Level Security.",
    github: "https://github.com/Abdullahreda1969/ai-items-demo",
    live: "https://ai-items-demo.vercel.app",
    image: "/ai-items-demo.png",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Tailwind",
      "Supabase Auth",
      "Postgres RLS",
      "LLM (Groq)",
      "Vercel",
    ],
  },

  {
    title: "AgentForge AI Engine",
    description:
      "Agent-based platform that generates runnable applications from natural-language prompts, with validation and automated correction.",
    github: "https://github.com/Abdullahreda1969/AgentForge-API",
    live: "https://rapidapi.com/abdullahreda1969/api/agentforge-ai-engine",
    caseStudy: "/case-studies/agentforge",
    tech: ["Python", "FastAPI", "LLM", "Multi-Agent", "Streamlit", "RapidAPI"],
  },

  {
    title: "Plant Scanner",
    description:
      "AI-powered plant analysis and identification application.",
    github: "https://github.com/AI-Experiments-1969/plant-scanner-3",
    tech: ["AI", "Computer Vision"],
  },

  {
    title: "Potato Quality System",
    description:
      "Machine learning solution for potato quality classification and inspection.",
    github: "https://github.com/Abdullahreda1969/potato-quality-system",
    tech: ["AI", "Image Processing"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-cyan-400 uppercase tracking-widest mb-3">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
              bg-zinc-950
              border border-zinc-800
              rounded-2xl
              p-6
              hover:border-cyan-500/40
              transition
              flex flex-col
              "
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-48 object-cover rounded-xl mb-5 border border-zinc-800"
                />
              )}

              <h3 className="text-xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-zinc-400 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                    text-xs
                    px-3
                    py-1
                    rounded-full
                    bg-zinc-900
                    border
                    border-zinc-800
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-4 flex-wrap">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    Live Demo →
                  </a>
                )}

                {project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    Case Study →
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  GitHub →
                </a>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
