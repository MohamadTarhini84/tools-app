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
        {/* Fixed-height slot — top reserved for struck original, bottom holds the main price */}
        <div
          style={{
            position: "relative",
            height: "4.25rem",
            flex: 1,
            minWidth: 0,
          }}
        >
          {/* Small struck original — fades/slides into the top slot */}
          <div
            className="text-base font-semibold text-slate-500"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              opacity: showDiscount ? 1 : 0,
              transform: showDiscount ? "translateY(0)" : "translateY(0.5rem)",
              transition:
                "opacity 0.35s ease, transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              pointerEvents: "none",
            }}
          >
            <span style={{ position: "relative", display: "inline-block" }}>
              ${price}
              {/* Strikethrough grows left-to-right after the label appears */}
              <span
                className="bg-slate-500"
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  height: "2px",
                  borderRadius: "1px",
                  width: showDiscount ? "100%" : "0%",
                  transform: "translateY(-50%)",
                  transition: "width 0.3s ease 0.18s",
                }}
              />
            </span>
          </div>

          {/* Big price slot — fixed at bottom; original and discounted cross-fade in the same spot */}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              height: "3rem",
              lineHeight: "3rem",
              width: "100%",
            }}
          >
            <span
              className="text-5xl font-bold text-white whitespace-nowrap"
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                lineHeight: "3rem",
                opacity: showDiscount ? 0 : 1,
                transform: showDiscount
                  ? "translateY(-0.25rem)"
                  : "translateY(0)",
                transition:
                  "opacity 0.3s ease, transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              ${price}
            </span>
            <span
              className="text-5xl font-bold text-white whitespace-nowrap"
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                lineHeight: "3rem",
                opacity: showDiscount ? 1 : 0,
                transform: showDiscount
                  ? "translateY(0)"
                  : "translateY(0.35rem)",
                transition:
                  "opacity 0.3s ease, transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              ${discountedPrice}
            </span>
          </div>
        </div>

        {/* Star icon — same row, pinned right */}
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 mt-1">
          <svg className="w-5 h-5 text-white!" fill="currentColor" viewBox="0 0 20 20">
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
