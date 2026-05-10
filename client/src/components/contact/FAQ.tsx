import { useState } from "react";
import SectionLabel from "../ui/SectionLabel";

const faqs = [
  {
    q: "Do I need to create an account to use the tools?",
    a: "You can use most of our tools completely free without creating an account. An account is only needed if you want access to premium features like batch processing or higher file limits.",
  },
  {
    q: "Are my files safe? Do you store anything?",
    a: "Your files are processed securely and automatically deleted from our servers after processing. We never store or share your files.",
  },
  {
    q: "Are the tools really free to use?",
    a: "Yes! Our core tools are completely free. Premium features like batch processing, higher limits, and priority speed are available on paid plans.",
  },
  {
    q: "What types of tools can I find on this website?",
    a: "We offer image tools (resize, crop, compress, convert), PDF tools (merge, split, rotate, fill forms), coding tools (format, minify, validate), and more coming soon.",
  },
  {
    q: "Can I process multiple files at once?",
    a: "Batch processing is available on our Pro and Business plans. Free users can process one file at a time.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
          {q}
        </span>
        <svg
          className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 text-slate-400 text-sm leading-relaxed">{a}</div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-lg font-semibold text-white mb-3">
            Latest blog posts
          </h2>
          <p className="text-slate-400 text-base">
            Discover stories, tips, and resources to inspire your next big idea.
          </p>
        </div>
        <div className="divide-y-0">
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
