import { Link } from "react-router-dom";

interface ToolPageHeaderProps {
  category: string;
  categoryColor: "blue" | "violet" | "rose";
  title: string;
  desc: string;
}

const colorMap = {
  blue: "text-blue-400 bg-blue-400/10",
  violet: "text-violet-400 bg-violet-400/10",
  rose: "text-rose-400 bg-rose-400/10",
};

export default function ToolPageHeader({ category, categoryColor, title, desc }: ToolPageHeaderProps) {
  return (
    <div className="pt-8 mb-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-white text-sm transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to home
      </Link>
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full ${colorMap[categoryColor]}`}>
          {category}
        </span>
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{title}</h1>
      <p className="text-slate-400 text-base">{desc}</p>
    </div>
  );
}
