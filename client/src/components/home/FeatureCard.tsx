import { Link } from "react-router-dom";
import type { CategoryConfig } from "../../data/toolsConfig";

interface FeatureCardProps {
  category?: CategoryConfig;
  large?: boolean;
  wide?: boolean;
  comingSoon?: boolean;
}

const chipColor: Record<string, string> = {
  blue: "bg-blue-500/15 text-blue-300 hover:bg-blue-500/30",
  rose: "bg-rose-500/15 text-rose-300 hover:bg-rose-500/30",
  violet: "bg-violet-500/15 text-violet-300 hover:bg-violet-500/30",
};

const arrowColor: Record<string, string> = {
  blue: "text-blue-400 hover:text-blue-300",
  rose: "text-rose-400 hover:text-rose-300",
  violet: "text-violet-400 hover:text-violet-300",
};

const badgeColor: Record<string, string> = {
  blue: "text-blue-400 bg-blue-400/10",
  rose: "text-rose-400 bg-rose-400/10",
  violet: "text-violet-400 bg-violet-400/10",
};

const iconBg: Record<string, string> = {
  blue: "bg-blue-500/10",
  rose: "bg-rose-500/10",
  violet: "bg-violet-500/10",
};

const iconStroke: Record<string, string> = {
  blue: "text-blue-400",
  rose: "text-rose-400",
  violet: "text-violet-400",
};

export default function FeatureCard({ category, large = false, wide = false, comingSoon = false }: FeatureCardProps) {
  const colSpan = large ? "md:col-span-2 md:row-span-2" : wide ? "md:col-span-2" : "";

  if (comingSoon) {
    return (
      <div className={`relative bg-[#111827] border border-white/5 rounded-2xl overflow-hidden flex flex-col ${colSpan}`}>
        <div className="flex-1 flex items-center justify-center bg-[#0f172a] min-h-32">
          <PlaceholderSvg small />
        </div>
        <div className="p-5">
          <span className="text-slate-600 font-medium text-sm">Coming Soon</span>
        </div>
      </div>
    );
  }

  if (!category) return null;

  const color = category.color;
  const visibleTools = category.tools.slice(0, large ? 6 : wide ? 5 : 4);

  return (
    <div className={`group relative bg-[#111827] border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${colSpan}`}>
      {/* Image / hover overlay area */}
      <div className={`relative flex-1 flex items-center justify-center bg-[#0f172a] overflow-hidden ${large ? "min-h-48" : wide ? "min-h-36" : "min-h-28"}`}>
        {/* Default placeholder */}
        <div className="transition-opacity duration-300 group-hover:opacity-0 absolute inset-0 flex items-center justify-center">
          <PlaceholderSvg large={large} />
        </div>

        {/* Hover overlay — shows tool chips */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[#0d1117]/90 backdrop-blur-sm">
          <div className={`flex flex-wrap justify-center gap-2 "max-w-sm"`}>
            {visibleTools.map((tool) => (
              <Link
                key={tool.slug}
                to={`${category.basePath}/${tool.slug}`}
                onClick={(e) => e.stopPropagation()}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors ${chipColor[color]}`}
              >
                <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} />
                </svg>
                {tool.name}
              </Link>
            ))}
          </div>
          <Link
            to={category.basePath}
            onClick={(e) => e.stopPropagation()}
            className={`text-xs font-medium transition-colors ${arrowColor[color]}`}
          >
            All {category.tools.length} tools →
          </Link>
        </div>
      </div>

      {/* Text area — always clickable to category listing */}
      <Link to={category.basePath} className="block p-5 group/link">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <h3 className="text-white font-semibold text-base">{category.title}</h3>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badgeColor[color]}`}>
                {category.tools.length}
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{category.shortDesc}</p>
          </div>
          <div className={`flex-shrink-0 w-7 h-7 rounded-full ${iconBg[color]} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
            <svg className={`w-3.5 h-3.5 ${iconStroke[color]}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </div>
  );
}

function PlaceholderSvg({ large = false, small = false }: { large?: boolean; small?: boolean }) {
  const w = small ? 60 : large ? 100 : 70;
  const h = small ? 42 : large ? 70 : 48;
  return (
    <svg width={w} height={h} viewBox="0 0 100 70" fill="none" className="opacity-10">
      <circle cx="30" cy="35" r="18" fill="#94a3b8" />
      <path d="M48 12 L85 12 L85 58 L48 58 Z" fill="#94a3b8" />
      <rect x="54" y="18" width="25" height="34" fill="#0d1117" rx="2" />
    </svg>
  );
}
