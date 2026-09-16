export default function Skills() {
    const categories = [
      {
        title: "AI & Agents",
        skills: [
          "AI Agents",
          "LLM Integration",
          "Prompt Engineering",
          "Automation Systems",
        ],
      },
      {
        title: "Frontend",
        skills: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
        ],
      },
      {
        title: "Backend",
        skills: [
          "Node.js",
          "Express",
          "REST APIs",
          "C#",
        ],
      },
      {
        title: "Database & Cloud",
        skills: [
          "PostgreSQL",
          "SQL Server",
          "Supabase",
          "Vercel",
        ],
      },
    ];
  
    return (
      <section id="skills" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
  
          <div className="text-center mb-14">
            <p className="text-cyan-400 uppercase tracking-widest mb-3">
              Skills
            </p>
  
            <h2 className="text-4xl md:text-5xl font-bold">
              Technologies & Expertise
            </h2>
          </div>
  
          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <div
                key={category.title}
                className="p-8 rounded-2xl border border-zinc-800 bg-zinc-950"
              >
                <h3 className="text-2xl font-bold mb-6">
                  {category.title}
                </h3>
  
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }