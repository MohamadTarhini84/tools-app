import SectionLabel from "../ui/SectionLabel";
import FeatureCard from "./FeatureCard";
import { CATEGORIES } from "../../data/toolsConfig";

const [images, pdf, devtools] = CATEGORIES;

const GRID = [
  { category: images, large: true },
  { category: pdf, wide: true },
  { category: devtools, wide: true },
  { comingSoon: true, wide: false },
  { comingSoon: true, wide: true }
] as const;

export default function FeatureGrid() {
  return (
    <section id="tools" className="section-radial py-20">
      <div className="px-6 max-w-7xl mx-auto w-full">
      <div className="text-center mb-12">
        <SectionLabel>Tool Categories</SectionLabel>
        <h2 className="text-lg font-semibold text-white mb-3">
          Featured Tools
        </h2>
        <p className="text-slate-400 text-base max-w-lg mx-auto">
          Save your time, effort, and energy every day with a wide array of tools
          for different tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
        {GRID.map((item, i) => (
          <FeatureCard
            key={i}
            category={"category" in item ? item.category : undefined}
            large={"large" in item ? item.large : false}
            wide={"wide" in item ? item.wide : false}
            comingSoon={"comingSoon" in item ? item.comingSoon : false}
          />
        ))}
      </div>
      </div>
    </section>
  );
}
