export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-cyan-400 uppercase tracking-widest mb-3">
          Contact
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let&apos;s Build Something That Ships
        </h2>

        <p className="text-zinc-400 max-w-2xl mx-auto mb-12">
          Available for freelance projects: full-stack web apps, AI integrations,
          and backend APIs. Happy to start with a small paid test task.
        </p>

        <div className="flex flex-col gap-4 items-center">
          <a
            href="https://www.freelancer.com/u/abdallahreda1969"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-cyan-500/50 hover:bg-zinc-900 transition"
          >
            💼 Hire me on Freelancer
          </a>

          <a
            href="mailto:abdallahreda1969@gmail.com"
            className="px-6 py-3 rounded-xl border border-zinc-800 hover:bg-zinc-900 transition"
          >
            📧 abdallahreda1969@gmail.com
          </a>

          <a
            href="https://wa.me/9647502694581"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-zinc-800 hover:bg-zinc-900 transition"
          >
            💬 WhatsApp
          </a>

          <a
            href="https://github.com/Abdullahreda1969"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-zinc-800 hover:bg-zinc-900 transition"
          >
            🐙 GitHub
          </a>
        </div>

        <p className="text-xs text-zinc-500 mt-10">
          Erbil, Iraq (GMT+3) · 4h daily overlap with US Eastern
        </p>
      </div>
    </section>
  );
}
