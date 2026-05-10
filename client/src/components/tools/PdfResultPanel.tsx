interface PdfResultPanelProps {
  resultUrl: string;
}

export default function PdfResultPanel({ resultUrl }: PdfResultPanelProps) {
  return (
    <div className="flex flex-col gap-4 flex-1">
      <div className="flex-1 bg-[#0d1117] border border-white/5 rounded-xl p-8 flex flex-col items-center justify-center gap-4 min-h-52">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-white font-medium text-sm">PDF ready</p>
          <p className="text-slate-500 text-xs mt-1">Click below to download</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-green-400 text-sm flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Complete
        </span>
        <a
          href={resultUrl}
          download="result.pdf"
          className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download PDF
        </a>
      </div>
    </div>
  );
}
