interface ImageResultPanelProps {
  resultUrl: string;
  ext: string;
}

export default function ImageResultPanel({ resultUrl, ext }: ImageResultPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl overflow-hidden bg-[#0d1117] border border-white/5 flex items-center justify-center p-4 min-h-52">
        <img
          src={resultUrl}
          alt="Processed result"
          className="max-w-full max-h-72 object-contain rounded-lg"
        />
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
          download={`result.${ext}`}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download .{ext}
        </a>
      </div>
    </div>
  );
}
