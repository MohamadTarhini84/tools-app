import { useState, useEffect } from "react";
import SectionLabel from "../ui/SectionLabel";

const reviews = [
  {
    quote: "From UI to saved us weeks of design work. The components are expertly crafted and easy to plug in.",
    name: "Alex Carter",
    role: "Product Designer",
  },
  {
    quote: "I've tried dozens of UI kits — this is by far the cleanest and most versatile one I've tried yet.",
    name: "Samantha Lee",
    role: "Frontend Developer",
  },
  {
    quote: "The design quality is top-tier. It gave our MVP a polished feel right from day one.",
    name: "Jordan Kim",
    role: "Startup Founder",
  },
  {
    quote: "It's rare to find a UI kit that fits perfectly out of the box. This one gets it right.",
    name: "Daniel White",
    role: "UX Engineer",
  },
];

const PAGES = 2;
const groups = [reviews.slice(0, 2), reviews.slice(2, 4)];

function ReviewCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 h-full">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-slate-300 text-sm leading-relaxed flex-1">"{quote}"</p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
          {name[0]}
        </div>
        <div>
          <p className="text-white text-sm font-medium">{name}</p>
          <p className="text-slate-500 text-xs">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPage((p) => (p + 1) % PAGES), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setPage((p) => (p - 1 + PAGES) % PAGES);
  const next = () => setPage((p) => (p + 1) % PAGES);

  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-12">
        <SectionLabel>Testimonials</SectionLabel>
        <h2 className="text-lg font-semibold text-white mb-3">Our customer reviews</h2>
        <p className="text-slate-400 text-base">
          See what users are saying about their experience with us.
        </p>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {groups.map((group, gi) => (
            <div key={gi} className="w-full flex-shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {group.map((r) => (
                <ReviewCard key={r.name} {...r} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          aria-label="Previous"
          className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex gap-2">
          {Array.from({ length: PAGES }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              aria-label={`Go to page ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === page ? "w-6 bg-blue-400" : "w-2 bg-slate-600 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next"
          className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      </div>
    </section>
  );
}
