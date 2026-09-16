import Image from "next/image";
export default function Hero() {
    return (
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl text-center">
  
          <p className="text-sm uppercase tracking-widest text-cyan-400 mb-6">
            AI Engineer • Full-Stack Developer • SaaS Builder
          </p>
          <Image
            src="/ar-logo.svg"
            alt="AR Logo"
            width={90}
            height={90}
            className="
              mx-auto
              mb-10
              drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]
            "
          />
  
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Abdullah Reda
          </h1>
  
  
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Building Intelligent Software
            <br />
  
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              With AI Agents & Modern Cloud Architecture
            </span>
          </h2>
  
  
          <p className="max-w-3xl mx-auto text-lg text-zinc-400 leading-relaxed mb-10">
            I design and build AI-powered applications, multi-agent systems,
            SaaS platforms, and scalable backend architectures that transform
            ideas into production-ready products.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm">

            <span>AI Agents</span>

            <span>•</span>

            <span>SaaS Platforms</span>

            <span>•</span>

            <span>FastAPI APIs</span>

            <span>•</span>

            <span>Cloud Architecture</span>

          </div>
  
          <div className="flex flex-wrap gap-4 justify-center">
  
            <a
              href="#projects"
              className="
              px-7 py-3 
              rounded-xl
              bg-white
              text-black
              font-medium
              hover:scale-105
              transition
              "
            >
              View Projects
            </a>
  
  
            <a
              href="#contact"
              className="
              px-7 py-3
              rounded-xl
              border border-zinc-700
              hover:bg-zinc-900
              transition
              "
            >
              Contact Me
            </a>
  
          </div>
  
        </div>
      </section>
    );
  }