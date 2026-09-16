export default function FeaturedProject() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-cyan-400 uppercase tracking-widest mb-3">
            Featured Project
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            AgentForge AI Engine
          </h2>
        </div>

        <div
          className="
          rounded-3xl
          border border-zinc-800
          bg-zinc-950
          p-8 md:p-12
          "
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <h3 className="text-3xl font-bold mb-6">
                Agent-Based Application Generation Platform
              </h3>

              <p className="text-zinc-400 leading-relaxed mb-8">
                AgentForge transforms natural-language application
                requirements into structured, runnable Streamlit projects
                using AI generation, modular generation engines, validation,
                automated correction, and project packaging.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "AI Agents",
                  "Python",
                  "FastAPI",
                  "Gemini",
                  "Ollama",
                  "Streamlit",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
                    px-3 py-2
                    rounded-lg
                    bg-zinc-900
                    border border-zinc-800
                    text-sm
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 mb-8">

  <a
    href="/case-studies/agentforge"
    className="
    px-5 py-3
    rounded-xl
    bg-cyan-500
    text-black
    font-medium
    "
  >
    View Case Study
  </a>

  <a
    href="https://github.com/abdullahreda1969/AgentForge-API"
    target="_blank"
    rel="noopener noreferrer"
    className="
    px-5 py-3
    rounded-xl
    border border-zinc-700
    hover:border-cyan-500/50
    "
  >
    GitHub
  </a>

  <a
    href="https://rapidapi.com/abdullahreda1969/api/agentforge-ai-engine"
    target="_blank"
    rel="noopener noreferrer"
    className="
    px-5 py-3
    rounded-xl
    border border-zinc-700
    hover:border-cyan-500/50
    "
  >
    RapidAPI
  </a>

</div>
            </div>

            <div
              className="
              h-[350px]
              rounded-2xl
              border border-zinc-800
              bg-gradient-to-br
              from-cyan-500/10
              via-indigo-500/10
              to-purple-500/10
              flex
              items-center
              justify-center
              "
            >
              <div className="flex flex-col items-center gap-3">
                <h4 className="text-xl font-semibold mb-6">
                  Agent Workflow
                </h4>
                <div className="px-5 py-3 rounded-xl bg-blue-500/10 border-blue-500/30">
                  Planner Agent
                </div>

                <div className="text-cyan-400">↓</div>

                <div className="px-5 py-3 rounded-xl bg-purple-500/10 border-purple-500/30">
                  Generator
                </div>

                <div className="text-cyan-400">↓</div>

                <div className="px-5 py-3 rounded-xl bg-yellow-500/10 border-yellow-500/30">
                  Validator
                </div>

                <div className="text-yellow-400 text-xl">
  ↺
                </div>
                <div className="px-5 py-3 rounded-xl bg-green-500/10 border-green-500/30">
                  Corrector
                </div>

                <div className="text-cyan-400">↓</div>

                <div className="px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                  Generated Project
                </div>

                </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}