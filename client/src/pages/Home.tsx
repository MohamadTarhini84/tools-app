import Hero from "../components/home/Hero";
import FeatureGrid from "../components/home/FeatureGrid";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <Hero />
      <div className="border-t border-white/5" />
      <FeatureGrid />
      <div className="border-t border-white/5" />
      <Testimonials />
    </main>
  );
}
