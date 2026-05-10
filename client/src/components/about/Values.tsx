import SectionLabel from "../ui/SectionLabel";

const values = [
  {
    title: "Simplicity",
    description:
      "Stop switching between dozens of websites. all you need is here.",
  },
  {
    title: "Speed",
    description:
      "All tools run instantly in your browser. No complicated steps.",
  },
  {
    title: "Low-cost",
    description: "Affordable plans for freelancers and students.",
  },
  {
    title: "Privacy",
    description:
      "Your files are processed safely and automatically deleted after use.",
  },
];

export default function Values() {
  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-12">
        <SectionLabel>Our Values</SectionLabel>
        <h2 className="text-lg font-semibold text-white mb-4">
          What we aim for?
        </h2>
        <p className="text-slate-400 text-base max-w-2xl mx-auto">
          To provide the most complete and user-friendly online toolkit for users
          across the world — especially the Arab world — with localized support and
          affordable pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {values.map((v) => (
          <div
            key={v.title}
            className="bg-[#111827] border border-white/5 rounded-2xl p-7 flex flex-col justify-between min-h-[220px] hover:border-blue-500/30 transition-colors"
          >
            <h3 className="text-white text-2xl font-bold">{v.title}</h3>
            <div>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {v.description}
              </p>
              <button className="text-sm border border-white/20 text-white px-4 py-1.5 rounded-full hover:bg-white/10 transition-colors">
                Read more
              </button>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
