export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] flex flex-col items-center justify-center px-6">
    <nav className="absolute top-6 left-6 text-sm text-gray-500">
      <a href="/about" className="hover:text-white">About</a>
    </nav>  
      {/* ENTRY */}
      <section className="max-w-3xl text-center space-y-6">
        <h1 className="text-3xl md:text-5xl font-medium leading-tight">
          Information systems shape reality. <br />
          Most people still think in tools.
        </h1>

        <p className="text-sm uppercase tracking-widest text-gray-500">
          Cassiano Gobbet
        </p>
        <p className="text-base text-gray-400">
          Systems thinker • Media systems • Information infrastructure
        </p>
      </section>

      {/* SYSTEM MAP */}
      <section className="mt-16 flex flex-wrap gap-6 justify-center text-sm text-gray-400">
        {[
          "Media Systems",
          "Disinformation Ecosystems",
          "Information Infrastructure",
          "AI & Knowledge Work",
          "Power & Control"
        ].map((item) => (
          <button
            key={item}
            className="hover:text-white transition duration-300"
          >
            {item}
          </button>
        ))}
      </section>

    </main>
  );
}