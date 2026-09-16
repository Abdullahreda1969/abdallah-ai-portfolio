const projects = [
    
    {
      title: "ProjectMaster Pro",
      description:
        "Project management and workflow platform designed for productivity and scalability.",
      github: "https://github.com/Abdullahreda1969/ProjectMaster-Pro",
      tech: ["React", "Node.js", "PostgreSQL"],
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
  
    {
      title: "Plant AI Colors",
      description:
        "Plant health analysis using image color detection and AI models.",
      github: "https://github.com/Abdullahreda1969/plant-ai-colors",
      tech: ["AI", "Python"],
    },
  
    {
      title: "BodyAcademy Tools",
      description:
        "Utility tools and productivity features for fitness and academy management.",
      github: "https://github.com/Abdullahreda1969/BodyAcademy_Tools",
      tech: ["Full Stack"],
    },
  
    {
      title: "Mahran Shipping",
      description:
        "Shipping and logistics management platform.",
      github: "https://github.com/Abdullahreda1969/mahran-shipping",
      tech: ["Business", "Web App"],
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
              Other Projects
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
                "
              >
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
  
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  View on GitHub →
                </a>
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }