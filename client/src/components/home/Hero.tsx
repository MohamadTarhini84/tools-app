import Button from "../ui/Button";

const highlights = [
  {
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Time Efficient",
    desc: "Get More Done in Less Time",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Stress Free",
    desc: "Simplify Your Daily Workflow",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Pro Results",
    desc: "Reduce Errors and Improve Accuracy",
  },
];

export default function Hero() {
  return (
    <section className="section-radial pt-28 pb-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
            One Platform.<br />
            Dozens of Online<br />
            Tools.
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-4 max-w-md">
            Work faster, save time, and get things done with our collection of powerful
            online tools for PDFs, images, text, productivity, coding, and more.
          </p>
          <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-md">
            Whether you're editing documents, compressing images, generating random data,
            fixing PDFs, cleaning text, or processing barcodes — everything you need is
            right here in one place.
          </p>
          <div className="flex flex-wrap gap-3 mb-12">
            <Button href="/tools" variant="primary" size="lg">
              Get started
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="flex items-start gap-3">
                <div className="mt-0.5">{h.icon}</div>
                <div>
                  <p className="text-white text-sm font-semibold">{h.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — placeholder visual */}
        <div className="hidden md:flex items-center justify-center">
          <div className="w-full aspect-[4/3] bg-[#111827] rounded-2xl border border-white/5 flex items-center justify-center">
            <svg width="160" height="110" viewBox="0 0 160 110" fill="none" className="opacity-15">
              <circle cx="50" cy="55" r="28" fill="#94a3b8" />
              <path d="M78 20 L130 20 L130 90 L78 90 Z" fill="#94a3b8" />
              <rect x="86" y="28" width="36" height="54" fill="#0d1117" rx="3" />
            </svg>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
