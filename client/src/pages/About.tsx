import AboutHero from "../components/about/AboutHero";
import Values from "../components/about/Values";
import TestimonialCarousel from "../components/about/TestimonialCarousel";

export default function About() {
  return (
    <main className="flex-1 flex flex-col">
      <AboutHero />
      <div className="border-t border-white/5" />
      <Values />
      <div className="border-t border-white/5" />
      <TestimonialCarousel />
    </main>
  );
}
