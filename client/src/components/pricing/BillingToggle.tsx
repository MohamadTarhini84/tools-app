interface BillingToggleProps {
  yearly: boolean;
  onChange: (yearly: boolean) => void;
}

function StableLabel({ text, active }: { text: string; active: boolean }) {
  // Grid stacks an invisible bold ghost (reserving max width) over the visible
  // label so font-weight changes never shift surrounding elements.
  return (
    <span className="inline-grid">
      <span
        aria-hidden="true"
        className="text-sm font-medium invisible"
        style={{ gridArea: "1 / 1" }}
      >
        {text}
      </span>
      <span
        className={`text-sm transition-colors duration-300 ${
          active ? "text-white font-medium" : "text-slate-400"
        }`}
        style={{ gridArea: "1 / 1" }}
      >
        {text}
      </span>
    </span>
  );
}

export default function BillingToggle({ yearly, onChange }: BillingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <StableLabel text="Monthly" active={!yearly} />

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

      <StableLabel text="Yearly" active={yearly} />

      {/* Always rendered; opacity + transform keep the row stable */}
      <span
        style={{
          display: "inline-block",
          backgroundColor: "rgb(37 99 235)",
          color: "white",
          fontSize: "0.75rem",
          lineHeight: "1rem",
          fontWeight: 600,
          padding: "0.125rem 0.625rem",
          borderRadius: "9999px",
          opacity: yearly ? 1 : 0,
          transform: yearly ? "translateX(0)" : "translateX(-6px)",
          transition:
            "opacity 0.45s ease, transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
          pointerEvents: yearly ? "auto" : "none",
        }}
      >
        Save 20%
      </span>
    </div>
  );
}
