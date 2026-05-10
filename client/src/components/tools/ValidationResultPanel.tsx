interface ValidationResult {
  valid: boolean;
  errors: Array<{ message?: string; instancePath?: string }> | null;
}

export default function ValidationResultPanel({ result }: { result: ValidationResult }) {
  return (
    <div className={`rounded-xl p-5 border ${result.valid ? "bg-green-500/5 border-green-500/20" : "bg-red-500/5 border-red-500/20"}`}>
      <div className="flex items-center gap-3 mb-3">
        {result.valid ? (
          <>
            <div className="w-9 h-9 rounded-full bg-green-500/15 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-green-400 font-semibold">Valid JSON</span>
          </>
        ) : (
          <>
            <div className="w-9 h-9 rounded-full bg-red-500/15 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <span className="text-red-400 font-semibold">Invalid JSON</span>
          </>
        )}
      </div>
      {result.errors && result.errors.length > 0 && (
        <div className="space-y-1.5">
          {result.errors.map((err, i) => (
            <div key={i} className="text-xs text-red-300/80 font-mono bg-red-500/5 rounded-lg px-3 py-2">
              {err.instancePath && <span className="text-red-300">{err.instancePath} </span>}
              {err.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
