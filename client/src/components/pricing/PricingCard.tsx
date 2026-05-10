import { Link } from "react-router-dom";

interface PricingCardProps {
  price: number;
  period: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
  yearly: boolean;
}

export default function PricingCard({
  price,
  period,
  tagline,
  features,
  highlighted = false,
  yearly,
}: PricingCardProps) {
  const showDiscount = yearly && price > 0;
  const discountedPrice = Math.round(price * 0.8);

  return (
    <div
      className={`flex flex-col rounded-2xl p-8 border transition-colors duration-300 ${
        highlighted
          ? "bg-[#0f172a] border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.1)]"
          : "bg-[#111827] border-white/5 hover:border-white/10"
      }`}
    >
      {/* Price row + icon */}
      <div className="flex items-start justify-between gap-4 mb-1">
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", minHeight: "3rem" }}>
          {/* Original price — shrinks in place and gets a strikethrough drawn over it */}
          <span
            style={{
              display: "inline-block",
              position: "relative",
              fontSize: showDiscount ? "1.5rem" : "3rem",
              lineHeight: showDiscount ? "2rem" : "3rem",
              fontWeight: 700,
              color: showDiscount ? "rgb(100 116 139)" : "white",
              transition:
                "font-size 0.35s cubic-bezier(0.4,0,0.2,1), line-height 0.35s ease, color 0.35s ease",
            }}
          >
            ${price}
            {/* Strikethrough line grows left-to-right with a slight delay */}
            <span
              style={{
                position: "absolute",
                left: 0,
                top: "50%",
                height: "2px",
                borderRadius: "1px",
                backgroundColor: "rgb(100 116 139)",
                width: showDiscount ? "100%" : "0%",
                transform: "translateY(-50%)",
                transition: "width 0.28s ease 0.12s",
              }}
            />
          </span>

          {/* Discounted price — slides in horizontally and fades in */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: showDiscount ? "1fr" : "0fr",
              opacity: showDiscount ? 1 : 0,
              transition: "grid-template-columns 0.35s ease, opacity 0.3s ease",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <span className="text-5xl font-bold text-white">
                ${discountedPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Star icon — same row, pinned right */}
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      </div>

      <p className="text-slate-500 text-sm mb-6">{period}</p>

      <p className="text-slate-300 text-sm font-medium mb-6">{tagline}</p>

      <ul className="flex flex-col gap-0 flex-1 mb-8">
        {features.map((f) => (
          <li key={f} className="py-3 border-b border-white/5 text-slate-300 text-sm">
            {f}
          </li>
        ))}
      </ul>

      <Link
        to="/register"
        className={`w-full text-center py-3 rounded-full text-sm font-medium transition-colors ${
          highlighted
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "border border-white/20 text-white hover:bg-white/10"
        }`}
      >
        Get started
      </Link>
    </div>
  );
}
