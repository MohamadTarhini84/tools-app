import { useParams, Link, useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../data/toolsConfig";

const colorMap = {
  blue: {
    badge: "text-blue-400 bg-blue-400/10",
    icon: "bg-blue-500/10",
    stroke: "text-blue-400",
    border: "group-hover:border-blue-500/30",
    glow: "group-hover:shadow-[0_0_0_1px_rgba(59,130,246,0.15)]",
    chip: "bg-blue-500/10 text-blue-300 hover:bg-blue-500/20",
    btn: "bg-blue-600 hover:bg-blue-700",
  },
  rose: {
    badge: "text-rose-400 bg-rose-400/10",
    icon: "bg-rose-500/10",
    stroke: "text-rose-400",
    border: "group-hover:border-rose-500/30",
    glow: "group-hover:shadow-[0_0_0_1px_rgba(244,63,94,0.15)]",
    chip: "bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
    btn: "bg-rose-600 hover:bg-rose-700",
  },
  violet: {
    badge: "text-violet-400 bg-violet-400/10",
    icon: "bg-violet-500/10",
    stroke: "text-violet-400",
    border: "group-hover:border-violet-500/30",
    glow: "group-hover:shadow-[0_0_0_1px_rgba(139,92,246,0.15)]",
    chip: "bg-violet-500/10 text-violet-300 hover:bg-violet-500/20",
    btn: "bg-violet-600 hover:bg-violet-700",
  },
};

export default function ToolsCategory() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();

  const cat = CATEGORIES.find((c) => c.key === category);

  if (!cat) {
    return (
      <main className="flex-1 flex items-center justify-center pt-28 pb-20">
        <div className="text-center space-y-3">
          <p className="text-slate-400">Category not found.</p>
          <button onClick={() => navigate("/")} className="text-blue-400 hover:text-blue-300 text-sm">
            Back to home
          </button>
        </div>
      </main>
    );
  }

  const c = colorMap[cat.color];

  return (
    <main className="flex-1 pt-20 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="pt-10 mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-white text-sm transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className={`text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full ${c.badge}`}>
              Tools
            </span>
            <span className="text-slate-600 text-xs">{cat.tools.length} tools available</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{cat.title}</h1>
          <p className="text-slate-400 text-base max-w-2xl leading-relaxed">{cat.fullDesc}</p>
        </div>

        {/* Tool grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cat.tools.map((tool) => (
            <Link
              key={tool.slug}
              to={`${cat.basePath}/${tool.slug}`}
              className={`group relative bg-[#111827] border border-white/5 rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200 ${c.border} ${c.glow}`}
            >
              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon} transition-transform duration-200 group-hover:scale-110`}>
                <svg
                  className={`w-5 h-5 ${c.stroke}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} />
                </svg>
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base mb-1.5">{tool.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{tool.desc}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-1">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${c.chip}`}>
                  Use tool
                </span>
                <svg
                  className="w-4 h-4 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-150"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
