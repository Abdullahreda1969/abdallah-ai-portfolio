export default function About() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <p className="text-lg text-zinc-400 leading-relaxed">
          I&apos;m an engineer first — mechanical engineering background, working
          from low-level languages up to modern stacks. That means I can read
          unfamiliar code, spot what&apos;s wrong, and ship fixes fast.
        </p>

        <p className="text-lg text-zinc-400 leading-relaxed mt-6">
          I use AI coding tools daily (Claude Code, Cursor-style assistants) and
          review every generated line before it ships — type checks, auth paths,
          edge cases, and a full manual end-to-end test.
        </p>

        <p className="text-lg text-zinc-400 leading-relaxed mt-6">
          I prefer a demo-first workflow: a small working slice you can click
          before any big commitment.
        </p>
      </div>
    </section>
  );
}
