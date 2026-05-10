import { useRef, useState, type DragEvent, type ChangeEvent } from "react";

interface DropZoneProps {
  accept?: string;
  multiple?: boolean;
  files: File[];
  onFiles: (files: File[]) => void;
  label?: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export default function DropZone({ accept, multiple, files, onFiles, label }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    onFiles(multiple ? dropped : [dropped[0]]);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) onFiles(Array.from(e.target.files));
  };

  const hasFiles = files.length > 0;

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`
        relative flex flex-col items-center justify-center min-h-44 rounded-2xl cursor-pointer
        border-2 border-dashed transition-all duration-200 select-none
        ${dragging
          ? "border-blue-500 bg-blue-500/10 scale-[1.01]"
          : hasFiles
            ? "border-blue-500/40 bg-blue-500/5"
            : "border-white/10 bg-[#0d1117] hover:border-white/20 hover:bg-white/[0.02]"
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={handleChange}
      />

      {!hasFiles ? (
        <div className="flex flex-col items-center gap-3 p-8 text-center pointer-events-none">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
            <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>
          <div>
            <p className="text-white text-sm font-medium">
              {label ?? (multiple ? "Drop files here, or click to browse" : "Drop file here, or click to browse")}
            </p>
            {accept && <p className="text-slate-600 text-xs mt-1">{accept}</p>}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 p-8 text-center pointer-events-none">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            {files.length === 1 ? (
              <>
                <p className="text-white text-sm font-medium truncate max-w-xs">{files[0].name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{formatSize(files[0].size)}</p>
              </>
            ) : (
              <>
                <p className="text-white text-sm font-medium">{files.length} files selected</p>
                <p className="text-slate-400 text-xs mt-0.5">
                  {formatSize(files.reduce((s, f) => s + f.size, 0))} total
                </p>
              </>
            )}
            <p className="text-blue-400 text-xs mt-2">Click to change</p>
          </div>
        </div>
      )}
    </div>
  );
}
