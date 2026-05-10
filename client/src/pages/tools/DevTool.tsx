import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, type FormEvent } from "react";
import ToolPageHeader from "../../components/tools/ToolPageHeader";
import StatusPanel from "../../components/tools/StatusPanel";
import CodeResultPanel from "../../components/tools/CodeResultPanel";
import ValidationResultPanel from "../../components/tools/ValidationResultPanel";
import { devtoolsApi } from "../../api/devtools";

type Status = "idle" | "processing" | "done" | "error";
type ValidationResult = { valid: boolean; errors: Array<{ message?: string; instancePath?: string }> | null };

interface ToolConfig {
  title: string;
  desc: string;
  placeholder: string;
  hasLanguage: boolean;
  isValidate: boolean;
  downloadExt?: string;
}

const TOOLS: Record<string, ToolConfig> = {
  beautify: {
    title: "Beautify Code",
    desc: "Format and prettify your code with Prettier.",
    placeholder: "// Paste your code here…",
    hasLanguage: true,
    isValidate: false,
  },
  "prettier-minify": {
    title: "Minify Code",
    desc: "Compress code by removing whitespace using Prettier.",
    placeholder: "// Paste your code here…",
    hasLanguage: true,
    isValidate: false,
  },
  "validate-json": {
    title: "Validate JSON",
    desc: "Validate a JSON object against a JSON Schema.",
    placeholder: '{\n  "name": "John",\n  "age": 30\n}',
    hasLanguage: false,
    isValidate: true,
  },
  "minify-js": {
    title: "Minify JavaScript",
    desc: "Compress JavaScript with Terser — full mangle and compress.",
    placeholder: "// Paste your JavaScript here…",
    hasLanguage: false,
    isValidate: false,
    downloadExt: "js",
  },
  "minify-css": {
    title: "Minify CSS",
    desc: "Compress CSS using cssnano for optimal bundle size.",
    placeholder: "/* Paste your CSS here… */",
    hasLanguage: false,
    isValidate: false,
    downloadExt: "css",
  },
  "minify-html": {
    title: "Minify HTML",
    desc: "Compress HTML by removing whitespace and comments.",
    placeholder: "<!-- Paste your HTML here… -->",
    hasLanguage: false,
    isValidate: false,
    downloadExt: "html",
  },
};

const LANGUAGES = ["javascript", "typescript", "json", "html", "css"];
const TEXTAREA_CLS =
  "w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-mono placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors resize-none leading-relaxed";
const SELECT_CLS =
  "bg-[#0d1117] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors";
const LABEL_CLS = "block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide";

const IDLE_ICON = (
  <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

export default function DevTool() {
  const { tool } = useParams<{ tool: string }>();
  const navigate = useNavigate();
  const config = tool ? TOOLS[tool] : null;

  const [code, setCode] = useState("");
  const [schema, setSchema] = useState('{\n  "type": "object",\n  "properties": {\n    "name": { "type": "string" }\n  }\n}');
  const [language, setLanguage] = useState("javascript");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<string | null>(null);
  const [validResult, setValidResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setCode("");
    setStatus("idle");
    setResult(null);
    setValidResult(null);
    setError("");
  }, [tool]);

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus("processing");
    setResult(null);
    setValidResult(null);
    setError("");

    try {
      if (tool === "validate-json") {
        let parsedJson: unknown;
        let parsedSchema: unknown;
        try { parsedJson = JSON.parse(code); parsedSchema = JSON.parse(schema); }
        catch { setStatus("error"); setError("Invalid JSON — check both fields."); return; }
        const res = await devtoolsApi.validateJson(parsedJson, parsedSchema);
        setValidResult(res.data as ValidationResult);
        setStatus("done");
        return;
      }

      let res: { data: { code: string } };
      switch (tool) {
        case "beautify": res = await devtoolsApi.beautify(code, language); break;
        case "prettier-minify": res = await devtoolsApi.prettierMinify(code, language); break;
        case "minify-js": res = await devtoolsApi.minifyJs(code); break;
        case "minify-css": res = await devtoolsApi.minifyCss(code); break;
        case "minify-html": res = await devtoolsApi.minifyHtml(code); break;
        default: throw new Error("Unknown tool");
      }
      setResult(res.data.code);
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Processing failed. Check your code and try again.");
    }
  };

  const downloadExt = config.downloadExt ?? (language === "css" ? "css" : language === "html" ? "html" : "js");
  const canSubmit = code.trim().length > 0 && status !== "processing";

  return (
    <main className="flex-1 pt-20 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <ToolPageHeader
          category="Dev Tools"
          categoryColor="violet"
          title={config.title}
          desc={config.desc}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-[#111827] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-semibold text-sm uppercase tracking-wide">Input</h2>
              {config.hasLanguage && (
                <select className={SELECT_CLS} value={language} onChange={(e) => setLanguage(e.target.value)}>
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l} className="bg-[#111827]">{l}</option>
                  ))}
                </select>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className={LABEL_CLS}>{config.isValidate ? "JSON to validate" : "Code"}</label>
                <textarea
                  rows={config.isValidate ? 8 : 14}
                  placeholder={config.placeholder}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className={TEXTAREA_CLS}
                  spellCheck={false}
                  required
                />
              </div>

              {config.isValidate && (
                <div>
                  <label className={LABEL_CLS}>JSON Schema</label>
                  <textarea
                    rows={6}
                    placeholder={'{\n  "type": "object"\n}'}
                    value={schema}
                    onChange={(e) => setSchema(e.target.value)}
                    className={TEXTAREA_CLS}
                    spellCheck={false}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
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
                accentColor="violet"
                idleIcon={IDLE_ICON}
                idleMessage="Your result will appear here"
                onRetry={() => setStatus("idle")}
              />
            ) : validResult ? (
              <ValidationResultPanel result={validResult} />
            ) : result !== null ? (
              <CodeResultPanel result={result} downloadExt={downloadExt} />
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
