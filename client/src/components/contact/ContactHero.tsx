import { useState, type FormEvent } from "react";
import SectionLabel from "../ui/SectionLabel";
import Button from "../ui/Button";

export default function ContactHero() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section-radial pt-28 pb-16">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-12">
        <SectionLabel>Contact Us</SectionLabel>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          How can we help you?
        </h1>
        <p className="text-slate-400 text-base">
          We're here to help. Reach out to learn more about Tools.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Image placeholder */}
        <div className="w-full aspect-[4/3] bg-[#111827] rounded-2xl border border-white/5 flex items-center justify-center">
          <svg width="140" height="100" viewBox="0 0 140 100" fill="none" className="opacity-15">
            <circle cx="44" cy="50" r="25" fill="#94a3b8" />
            <path d="M69 18 L118 18 L118 82 L69 82 Z" fill="#94a3b8" />
            <rect x="76" y="25" width="34" height="50" fill="#0d1117" rx="3" />
          </svg>
        </div>

        {/* Form */}
        {sent ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
            <div className="w-14 h-14 rounded-full bg-blue-600/20 flex items-center justify-center">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-white text-xl font-semibold">Message sent!</h3>
            <p className="text-slate-400 text-sm text-center">
              Thank you for reaching out. We'll get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help?"
                className="w-full bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>
            <Button type="submit" variant="outline" size="md" className="self-start">
              Send a message
            </Button>
          </form>
        )}
      </div>
      </div>
    </section>
  );
}
