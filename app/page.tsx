import Image from "next/image";

export default function Home() {
  const passions = [
    "Full-Stack AI Apps",
    "Cloud Architecture",
    "Open Source",
  ];

  const projects = [
    {
      title: "AI-Powered Knowledge Hub",
      description:
        "High-performance retrieval and vector search platform for enterprise data.",
      tags: ["Next.js", "Python", "Vector DB", "TailwindCSS"],
      link: "#",
    },
    {
      title: "Cloud Infrastructure Automator",
      description:
        "Infrastructure-as-Code tooling for multi-cloud serverless deployments.",
      tags: ["TypeScript", "AWS", "Docker", "Terraform"],
      link: "#",
    },
    {
      title: "Open Source UI Framework",
      description:
        "Modern accessible design system components built for speed and aesthetics.",
      tags: ["React", "TypeScript", "TailwindCSS"],
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black font-sans antialiased relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-indigo-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-cyan-600/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-6 py-20 relative z-10 flex flex-col gap-20">
        
        {/* Hero Section */}
        <section className="flex flex-col items-start gap-8 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-400 text-xs font-mono tracking-wide backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            AVAILABLE FOR NEW OPPORTUNITIES
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
              Sachin Goswami
            </h1>
            <p className="text-xl sm:text-2xl font-light text-zinc-400 max-w-2xl leading-relaxed">
              Software Engineer crafting high-impact digital experiences, intelligent systems, and scalable infrastructure.
            </p>
          </div>

          {/* Passions Badge List */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest font-mono text-zinc-500">
              Core Passions & Focus
            </span>
            <div className="flex flex-wrap gap-3">
              {passions.map((passion, index) => (
                <div
                  key={index}
                  className="group relative px-4 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/50 transition-all duration-300 shadow-lg shadow-black/50 hover:shadow-cyan-500/10 flex items-center gap-2.5 cursor-default"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform duration-300" />
                  <span className="text-sm font-medium text-zinc-200 group-hover:text-cyan-300 transition-colors">
                    {passion}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              Featured Work
              <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                03
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-950/20 backdrop-blur-sm"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Footer */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-zinc-800/80 pt-8 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Sachin Goswami. All rights reserved.</p>
          <div className="flex items-center gap-6 text-zinc-400">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:contact@example.com"
              className="hover:text-cyan-400 transition-colors"
            >
              Email
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}

