import { useState } from "react";
import SectionLabel from "../ui/SectionLabel";

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit amet.",
    name: "Alex Carter",
    role: "Product Designer, Base",
  },
  {
    quote:
      "This platform transformed how I handle everyday digital tasks. Fast, simple, and reliable.",
    name: "Samantha Lee",
    role: "Freelance Developer",
  },
  {
    quote:
      "I use it daily for PDF editing and image compression. Can't imagine working without it now.",
    name: "Jordan Kim",
    role: "Content Creator",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-10">
        <SectionLabel>Testimonials</SectionLabel>
        <h2 className="text-lg font-semibold text-white">
          Our customer reviews
        </h2>
        <p className="text-slate-400 text-base mt-2">
          See what users are saying about their experience with us.
        </p>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-10 md:p-14 relative">
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <blockquote className="text-white text-xl md:text-2xl text-center font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
          "{t.quote}"
        </blockquote>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-base font-bold text-white">
            {t.name[0]}
          </div>
          <p className="text-white font-semibold">{t.name}</p>
          <p className="text-blue-400 text-sm">{t.role}</p>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-colors"
          aria-label="Previous"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-colors"
          aria-label="Next"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      </div>
    </section>
  );
}
