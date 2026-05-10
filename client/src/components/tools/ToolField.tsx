const INPUT_CLS =
  "w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors";
const LABEL_CLS = "block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide";

type FieldDef =
  | { name: string; label: string; type: "number"; min?: number; max?: number; placeholder?: string }
  | { name: string; label: string; type: "select"; options: string[]; suffix?: string }
  | { name: string; label: string; type: "text"; placeholder?: string };

interface ToolFieldProps {
  field: FieldDef;
  value: string;
  onChange: (name: string, value: string) => void;
}

export default function ToolField({ field, value, onChange }: ToolFieldProps) {
  const defaultVal = field.type === "select" ? field.options[0] : "";

  return (
    <div>
      <label className={LABEL_CLS}>{field.label}</label>
      {field.type === "select" ? (
        <select
          className={INPUT_CLS}
          value={value || defaultVal}
          onChange={(e) => onChange(field.name, e.target.value)}
        >
          {field.options.map((o) => (
            <option key={o} value={o} className="bg-[#111827]">
              {o}{field.suffix ?? ""}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type === "number" ? "number" : "text"}
          min={field.type === "number" ? field.min : undefined}
          max={field.type === "number" ? field.max : undefined}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={INPUT_CLS}
        />
      )}
    </div>
  );
}

export type { FieldDef };
export { LABEL_CLS, INPUT_CLS };
