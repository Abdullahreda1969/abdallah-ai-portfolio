import Hero from "@/sections/Hero";
import About from "@/sections/About";
import FeaturedProject from "@/sections/FeaturedProject";
import WhatIBuild from "@/sections/WhatIBuild";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <FeaturedProject />
      <WhatIBuild />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}