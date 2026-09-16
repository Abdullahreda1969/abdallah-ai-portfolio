export default function Navbar() {
    return (
      <header className="fixed top-0 w-full z-50 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="font-bold text-xl">Abdullah Reda</h1>
  
          <nav className="hidden md:flex gap-8">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
    );
  }