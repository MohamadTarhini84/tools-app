export default function AboutHero() {
  return (
    <section className="section-radial pt-28 pb-16">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
            Your Online Toolbox —{" "}
            <span className="text-slate-300">Designed for Everyone</span>
          </h1>
          <p className="text-slate-400 text-base leading-relaxed mb-4">
            We created this platform to solve a simple problem: everyday digital
            tasks shouldn't be complicated.
          </p>
          <p className="text-slate-400 text-base leading-relaxed">
            From students and freelancers to office workers and developers, everyone
            needs quick tools to convert, edit, compress, format, and organize their
            files or text. Instead of searching the internet for multiple websites,
            we brought everything together in one clean, reliable, and fast platform.
          </p>
        </div>

        {/* Image placeholder */}
        <div className="w-full aspect-[4/3] bg-[#111827] rounded-2xl border border-white/5 flex items-center justify-center">
          <svg width="140" height="100" viewBox="0 0 140 100" fill="none" className="opacity-15">
            <circle cx="44" cy="50" r="25" fill="#94a3b8" />
            <path d="M69 18 L118 18 L118 82 L69 82 Z" fill="#94a3b8" />
            <rect x="76" y="25" width="34" height="50" fill="#0d1117" rx="3" />
          </svg>
        </div>
      </div>
      </div>
    </section>
  );
}
