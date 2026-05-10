type AccentColor = "blue" | "violet" | "rose";

interface StatusPanelProps {
  status: "idle" | "processing" | "error";
  error?: string;
  accentColor: AccentColor;
  idleIcon: React.ReactNode;
  idleMessage: string;
  onRetry?: () => void;
}

const spinnerColor: Record<AccentColor, string> = {
  blue: "border-t-blue-500",
  violet: "border-t-violet-500",
  rose: "border-t-rose-500",
};
const pulseColor: Record<AccentColor, string> = {
  blue: "bg-blue-500/10",
  violet: "bg-violet-500/10",
  rose: "bg-rose-500/10",
};

export default function StatusPanel({ status, error, accentColor, idleIcon, idleMessage, onRetry }: StatusPanelProps) {
  if (status === "idle") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 min-h-52 text-center">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          {idleIcon}
        </div>
        <p className="text-slate-600 text-sm">{idleMessage}</p>
      </div>
    );
  }

  if (status === "processing") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-5 min-h-52">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-white/5" />
          <div className={`absolute inset-0 rounded-full border-4 border-transparent animate-spin ${spinnerColor[accentColor]}`} />
          <div className={`absolute inset-3 rounded-full animate-pulse ${pulseColor[accentColor]}`} />
        </div>
        <div className="text-center">
          <p className="text-white text-sm font-medium">Processing…</p>
          <p className="text-slate-500 text-xs mt-1">This may take a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-3 min-h-52">
      <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
        <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>
      <p className="text-red-400 text-sm text-center max-w-xs">{error}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-xs text-slate-500 hover:text-white transition-colors">
          Try again
        </button>
      )}
    </div>
  );
}
