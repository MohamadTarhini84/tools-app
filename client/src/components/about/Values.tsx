import { useEffect, useState } from "react";
import SectionLabel from "../ui/SectionLabel";

const values = [
  {
    title: "Simplicity",
    description:
      "Stop switching between dozens of websites. all you need is here.",
    details:
      "We bundle commonly used tools into one intuitive interface so you can finish tasks faster. Each tool is designed to be straightforward — no setup, no confusing options."
  },
  {
    title: "Speed",
    description:
      "All tools run instantly in your browser. No complicated steps.",
    details:
      "Our client-side implementations avoid unnecessary uploads and server roundtrips where possible, giving near-instant feedback. This reduces waiting time and preserves a smooth workflow."
  },
  {
    title: "Low-cost",
    description: "Affordable plans for freelancers and students.",
    details:
      "We offer tiered plans with generous free usage for light users and budget-friendly paid plans for professionals, keeping the platform accessible to students and freelancers."
  },
  {
    title: "Privacy",
    description:
      "Your files are processed safely and automatically deleted after use.",
    details:
      "Files are processed with privacy-first defaults: ephemeral storage, encrypted transfers, and automatic deletion after processing. We never use your data for training."
  },
];

export default function Values() {
  const [selected, setSelected] = useState<null | (typeof values)[0]>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <SectionLabel>Our Values</SectionLabel>
          <h2 className="text-lg font-semibold text-white mb-4">What we aim for?</h2>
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
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{v.description}</p>
                <button
                  onClick={() => setSelected(v)}
                  className="text-sm border border-white/20 text-white px-4 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  Read more
                </button>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="bg-[#0b1220] text-white rounded-lg p-6 max-w-xl w-full border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold">{selected.title}</h3>
                <button
                  aria-label="Close"
                  onClick={() => setSelected(null)}
                  className="text-slate-300 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <p className="text-slate-300 mb-4">{selected.description}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{selected.details}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
