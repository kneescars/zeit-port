export default function About() {
  return (
    <main className="min-h-screen px-6 py-24 max-w-3xl mx-auto space-y-12">

      <h1 className="text-3xl font-medium">About</h1>

      <p className="text-lg text-gray-300">
        I analyze and design information systems at the intersection of media, infrastructure, and power.
      </p>

      <section className="space-y-4 text-gray-400">
        <p>
          My work focuses on how digital systems shape perception, decision-making, and collective behavior.
        </p>

        <p>
          I operate across infrastructure, platforms, and information ecosystems, with a focus on complexity, control, and systemic risk.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl">Work</h2>

        <ul className="text-gray-400 space-y-2">
          <li>Advisory on information systems and digital ecosystems</li>
          <li>Research and analysis of media and infrastructure dynamics</li>
          <li>Speaking and collaboration with institutions and organizations</li>
        </ul>
      </section>

    </main>
  );
}