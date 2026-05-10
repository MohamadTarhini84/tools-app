import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, type FormEvent } from "react";
import DropZone from "../../components/tools/DropZone";
import ToolPageHeader from "../../components/tools/ToolPageHeader";
import ToolField, { type FieldDef } from "../../components/tools/ToolField";
import StatusPanel from "../../components/tools/StatusPanel";
import ImageResultPanel from "../../components/tools/ImageResultPanel";
import { imageApi } from "../../api/images";

type Status = "idle" | "processing" | "done" | "error";

interface ToolConfig {
  title: string;
  desc: string;
  fields: FieldDef[];
  resultMime: string | ((p: Record<string, string>) => string);
  resultExt: string | ((p: Record<string, string>) => string);
  call: (file: File, p: Record<string, string>) => Promise<{ data: Blob }>;
}

const TOOLS: Record<string, ToolConfig> = {
  resize: {
    title: "Resize Image",
    desc: "Scale your image to exact pixel dimensions.",
    fields: [
      { name: "width", label: "Width (px)", type: "number", min: 1, placeholder: "800" },
      { name: "height", label: "Height (px)", type: "number", min: 1, placeholder: "600" },
    ],
    resultMime: "image/png",
    resultExt: "png",
    call: (f, p) => imageApi.resize(f, Number(p.width), Number(p.height)),
  },
  crop: {
    title: "Crop Image",
    desc: "Extract a specific rectangular region from your image.",
    fields: [
      { name: "left", label: "Left (px)", type: "number", min: 0, placeholder: "0" },
      { name: "top", label: "Top (px)", type: "number", min: 0, placeholder: "0" },
      { name: "width", label: "Width (px)", type: "number", min: 1, placeholder: "400" },
      { name: "height", label: "Height (px)", type: "number", min: 1, placeholder: "300" },
    ],
    resultMime: "image/png",
    resultExt: "png",
    call: (f, p) => imageApi.crop(f, Number(p.left), Number(p.top), Number(p.width), Number(p.height)),
  },
  compress: {
    title: "Compress Image",
    desc: "Reduce file size while preserving visual quality.",
    fields: [
      { name: "quality", label: "Quality (1–100)", type: "number", min: 1, max: 100, placeholder: "80" },
    ],
    resultMime: "image/jpeg",
    resultExt: "jpg",
    call: (f, p) => imageApi.compress(f, Number(p.quality)),
  },
  rotate: {
    title: "Rotate Image",
    desc: "Rotate your image clockwise by 90°, 180°, or 270°.",
    fields: [
      { name: "angle", label: "Angle", type: "select", options: ["90", "180", "270"], suffix: "°" },
    ],
    resultMime: "image/png",
    resultExt: "png",
    call: (f, p) => imageApi.rotate(f, Number(p.angle || "90")),
  },
  "convert-format": {
    title: "Convert Format",
    desc: "Convert your image to JPEG, PNG, WebP, or AVIF.",
    fields: [
      { name: "format", label: "Output Format", type: "select", options: ["jpeg", "png", "webp", "avif"] },
    ],
    resultMime: (p) => `image/${p.format || "png"}`,
    resultExt: (p) => (p.format === "jpeg" ? "jpg" : p.format || "png"),
    call: (f, p) => imageApi.convertFormat(f, p.format || "png"),
  },
  mirror: {
    title: "Mirror Image",
    desc: "Flip your image horizontally or vertically.",
    fields: [
      { name: "direction", label: "Direction", type: "select", options: ["horizontal", "vertical"] },
    ],
    resultMime: "image/png",
    resultExt: "png",
    call: (f, p) => imageApi.mirror(f, p.direction || "horizontal"),
  },
};

const IDLE_ICON = (
  <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

export default function ImageTool() {
  const { tool } = useParams<{ tool: string }>();
  const navigate = useNavigate();
  const config = tool ? TOOLS[tool] : null;

  const [files, setFiles] = useState<File[]>([]);
  const [params, setParams] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setFiles([]);
    setParams({});
    setStatus("idle");
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);
    setError("");
  }, [tool]);

  useEffect(() => () => { if (resultUrl) URL.revokeObjectURL(resultUrl); }, [resultUrl]);

  if (!config) {
    return (
      <main className="flex-1 flex items-center justify-center pt-28 pb-20">
        <div className="text-center space-y-3">
          <p className="text-slate-400">Tool not found.</p>
          <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 text-sm">
            Go back
          </button>
        </div>
      </main>
    );
  }

  const setParam = (name: string, value: string) => setParams((p) => ({ ...p, [name]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!files[0]) return;
    setStatus("processing");
    setResultUrl(null);
    setError("");
    try {
      const res = await config.call(files[0], params);
      const mime = typeof config.resultMime === "function" ? config.resultMime(params) : config.resultMime;
      const url = URL.createObjectURL(new Blob([res.data], { type: mime }));
      setResultUrl(url);
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Processing failed. Check your inputs and try again.");
    }
  };

  const ext = typeof config.resultExt === "function" ? config.resultExt(params) : config.resultExt;
  const canSubmit = files.length > 0 && status !== "processing";

  return (
    <main className="flex-1 pt-20 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <ToolPageHeader
          category="Image Tools"
          categoryColor="blue"
          title={config.title}
          desc={config.desc}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-[#111827] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-white font-semibold text-sm uppercase tracking-wide">Input</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <DropZone accept="image/*" files={files} onFiles={setFiles} />

              {config.fields.length > 0 && (
                <div className={`grid gap-3 ${config.fields.length >= 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                  {config.fields.map((f) => (
                    <ToolField key={f.name} field={f} value={params[f.name] ?? ""} onChange={setParam} />
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
              >
                {status === "processing" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Processing…
                  </>
                ) : "Process Image"}
              </button>
            </form>
          </div>

          {/* Result */}
          <div className="bg-[#111827] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-white font-semibold text-sm uppercase tracking-wide">Result</h2>
            {status !== "done" ? (
              <StatusPanel
                status={status as "idle" | "processing" | "error"}
                error={error}
                accentColor="blue"
                idleIcon={IDLE_ICON}
                idleMessage="Your processed image will appear here"
                onRetry={() => setStatus("idle")}
              />
            ) : resultUrl ? (
              <ImageResultPanel resultUrl={resultUrl} ext={ext} />
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
