import SectionLabel from "../components/ui/SectionLabel";
import FeatureCard from "../components/home/FeatureCard";
import { CATEGORIES } from "../data/toolsConfig";

export default function Tools() {
  return (
    <main className="section-radial flex-1 pt-28 pb-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <SectionLabel>Tools</SectionLabel>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Tools Categories</h1>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Save your time, effort, and energy every day with a wide array of tools for different tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          {CATEGORIES.map((cat) => (
            <FeatureCard key={cat.key} category={cat} />
          ))}
          {[0, 1, 2].map((i) => (
            <FeatureCard key={`cs-${i}`} comingSoon />
          ))}
        </div>
      </div>
    </main>
  );
}
