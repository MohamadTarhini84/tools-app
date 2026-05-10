interface BillingToggleProps {
  yearly: boolean;
  onChange: (yearly: boolean) => void;
}

export default function BillingToggle({ yearly, onChange }: BillingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`text-sm transition-colors duration-300 ${
          !yearly ? "text-white font-medium" : "text-slate-400"
        }`}
      >
        Monthly
      </span>

      <button
        role="switch"
        aria-checked={yearly}
        onClick={() => onChange(!yearly)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
          yearly ? "bg-blue-600" : "bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
            yearly ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>

      <span
        className={`text-sm transition-colors duration-300 ${
          yearly ? "text-white font-medium" : "text-slate-400"
        }`}
      >
        Yearly
      </span>

      {/* Always rendered — opacity transition prevents layout shift */}
      <span
        className={`bg-blue-600 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full transition-all duration-300 ${
          yearly ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        Save 20%
      </span>
    </div>
  );
}
