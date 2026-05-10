import api from "./client";

function fd(file: File, fields: Record<string, string | number>): FormData {
  const form = new FormData();
  form.append("file", file);
  for (const [k, v] of Object.entries(fields)) form.append(k, String(v));
  return form;
}

const blob = { responseType: "blob" as const };

export const imageApi = {
  resize: (file: File, width: number, height: number) =>
    api.post("/images/resize", fd(file, { width, height }), blob),

  crop: (file: File, left: number, top: number, width: number, height: number) =>
    api.post("/images/crop", fd(file, { left, top, width, height }), blob),

  compress: (file: File, quality: number) =>
    api.post("/images/compress", fd(file, { quality }), blob),

  rotate: (file: File, angle: number) =>
    api.post("/images/rotate", fd(file, { angle }), blob),

  convertFormat: (file: File, format: string) =>
    api.post("/images/convert-format", fd(file, { format }), blob),

  mirror: (file: File, direction: string) =>
    api.post("/images/mirror", fd(file, { direction }), blob),
};
