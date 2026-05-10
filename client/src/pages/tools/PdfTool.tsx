import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, type FormEvent } from "react";
import DropZone from "../../components/tools/DropZone";
import ToolPageHeader from "../../components/tools/ToolPageHeader";
import ToolField, { type FieldDef, INPUT_CLS, LABEL_CLS } from "../../components/tools/ToolField";
import StatusPanel from "../../components/tools/StatusPanel";
import PdfResultPanel from "../../components/tools/PdfResultPanel";
import { pdfApi } from "../../api/pdf";

type Status = "idle" | "processing" | "done" | "error";
type KvPair = { k: string; v: string };

interface ToolConfig {
  title: string;
  desc: string;
  multipleFiles: boolean;
  fields: FieldDef[];
  special?: "keyvalue";
  call: ((files: File[], p: Record<string, string>, kv: KvPair[]) => Promise<{ data: Blob }>) | null;
}

const TOOLS: Record<string, ToolConfig> = {
  merge: {
    title: "Merge PDFs",
    desc: "Combine multiple PDF files into a single document.",
    multipleFiles: true,
    fields: [],
    call: (files) => pdfApi.merge(files),
  },
  split: {
    title: "Split PDF",
    desc: "Extract specific pages into a separate PDF file.",
    multipleFiles: false,
    fields: [
      { name: "pages", label: "Pages to extract (comma-separated)", type: "text", placeholder: "1, 2, 3" },
    ],
    call: (files, p) =>
      pdfApi.split(files[0], p.pages.split(",").map((s) => parseInt(s.trim(), 10)).filter(Boolean)),
  },
  rotate: {
    title: "Rotate PDF Pages",
    desc: "Rotate specific pages in your PDF by a chosen angle.",
    multipleFiles: false,
    fields: [
      { name: "pages", label: "Pages to rotate (comma-separated)", type: "text", placeholder: "1, 2" },
      { name: "degree", label: "Rotation", type: "select", options: ["90", "180", "270"], suffix: "°" },
    ],
    call: (files, p) =>
      pdfApi.rotate(
        files[0],
        p.pages.split(",").map((s) => parseInt(s.trim(), 10)).filter(Boolean),
        Number(p.degree || 90),
      ),
  },
  extract: {
    title: "Extract Pages",
    desc: "Extract a contiguous page range from your PDF.",
    multipleFiles: false,
    fields: [
      { name: "start", label: "Start page", type: "number", min: 1, placeholder: "1" },
      { name: "end", label: "End page", type: "number", min: 1, placeholder: "5" },
    ],
    call: (files, p) => pdfApi.extract(files[0], Number(p.start), Number(p.end)),
  },
  metadata: {
    title: "Edit Metadata",
    desc: "Update title, author, and other metadata fields in your PDF.",
    multipleFiles: false,
    fields: [
      { name: "title", label: "Title", type: "text", placeholder: "My Document" },
      { name: "author", label: "Author", type: "text", placeholder: "John Doe" },
      { name: "subject", label: "Subject", type: "text", placeholder: "Annual Report" },
      { name: "creator", label: "Creator", type: "text", placeholder: "My App" },
      { name: "producer", label: "Producer", type: "text", placeholder: "PDF Engine" },
    ],
    call: (files, p) =>
      pdfApi.metadata(files[0], {
        title: p.title || undefined,
        author: p.author || undefined,
        subject: p.subject || undefined,
        creator: p.creator || undefined,
        producer: p.producer || undefined,
      } as Parameters<typeof pdfApi.metadata>[1]),
  },
  "fill-form": {
    title: "Fill PDF Form",
    desc: "Fill in named form fields in a PDF programmatically.",
    multipleFiles: false,
    fields: [],
    special: "keyvalue",
    call: (files, _p, kv) => {
      const fields: Record<string, string> = {};
      kv.forEach(({ k, v }) => { if (k) fields[k] = v; });
      return pdfApi.fillForm(files[0], fields);
    },
  },
  "add-image-text": {
    title: "Add Text to PDF",
    desc: "Stamp text onto the first page of your PDF at a chosen position.",
    multipleFiles: false,
    fields: [
      { name: "text", label: "Text to add", type: "text", placeholder: "Confidential" },
      { name: "textX", label: "X position (pt)", type: "number", placeholder: "100" },
      { name: "textY", label: "Y position (pt)", type: "number", placeholder: "100" },
      { name: "textSize", label: "Font size", type: "number", placeholder: "14" },
    ],
    call: (files, p) => pdfApi.addImageText(files[0], p),
  },
};

const IDLE_ICON = (
  <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

export default function PdfTool() {
  const { tool } = useParams<{ tool: string }>();
  const navigate = useNavigate();
  const config = tool ? TOOLS[tool] : null;

  const [files, setFiles] = useState<File[]>([]);
  const [params, setParams] = useState<Record<string, string>>({});
  const [kvPairs, setKvPairs] = useState<KvPair[]>([{ k: "", v: "" }]);
  const [status, setStatus] = useState<Status>("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setFiles([]);
    setParams({});
    setKvPairs([{ k: "", v: "" }]);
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
          <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 text-sm">Go back</button>
        </div>
      </main>
    );
  }

  const setParam = (name: string, value: string) => setParams((p) => ({ ...p, [name]: value }));
  const addKv = () => setKvPairs((r) => [...r, { k: "", v: "" }]);
  const removeKv = (i: number) => setKvPairs((r) => r.filter((_, idx) => idx !== i));
  const setKv = (i: number, f: "k" | "v", v: string) =>
    setKvPairs((r) => r.map((row, idx) => (idx === i ? { ...row, [f]: v } : row)));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const hasFile = config.multipleFiles ? files.length >= 2 : files.length > 0;
    if (!hasFile || !config.call) return;
    setStatus("processing");
    setResultUrl(null);
    setError("");
    try {
      const res = await config.call(files, params, kvPairs);
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      setResultUrl(url);
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Processing failed. Check your inputs and try again.");
    }
  };

  const filesReady = config.multipleFiles ? files.length >= 2 : files.length > 0;
  const canSubmit = filesReady && status !== "processing" && config.call !== null;

  return (
    <main className="flex-1 pt-20 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <ToolPageHeader
          category="PDF Tools"
          categoryColor="rose"
          title={config.title}
          desc={config.desc}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-[#111827] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-white font-semibold text-sm uppercase tracking-wide">Input</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <DropZone
                accept="application/pdf,.pdf"
                multiple={config.multipleFiles}
                files={files}
                onFiles={setFiles}
                label={config.multipleFiles ? "Drop 2+ PDF files here, or click to browse" : undefined}
              />
              {config.multipleFiles && files.length === 1 && (
                <p className="text-amber-400/80 text-xs text-center -mt-2">Add at least 2 files to merge.</p>
              )}

              {config.fields.length > 0 && (
                <div className={`grid gap-3 ${config.fields.length >= 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                  {config.fields.map((f) => (
                    <ToolField key={f.name} field={f} value={params[f.name] ?? ""} onChange={setParam} />
                  ))}
                </div>
              )}

              {/* Key-value editor */}
              {config.special === "keyvalue" && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className={LABEL_CLS}>Form Fields</label>
                    <button type="button" onClick={addKv} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                      + Add field
                    </button>
                  </div>
                  {kvPairs.map((row, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <input type="text" placeholder="Field name" value={row.k} onChange={(e) => setKv(i, "k", e.target.value)} className={`${INPUT_CLS} flex-1`} />
                      <input type="text" placeholder="Value" value={row.v} onChange={(e) => setKv(i, "v", e.target.value)} className={`${INPUT_CLS} flex-1`} />
                      {kvPairs.length > 1 && (
                        <button type="button" onClick={() => removeKv(i)} className="text-slate-600 hover:text-red-400 transition-colors flex-shrink-0">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full bg-rose-600 hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
              >
                {status === "processing" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Processing…
                  </>
                ) : config.title}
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
                accentColor="rose"
                idleIcon={IDLE_ICON}
                idleMessage="Your processed PDF will appear here"
                onRetry={() => setStatus("idle")}
              />
            ) : resultUrl ? (
              <PdfResultPanel resultUrl={resultUrl} />
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
