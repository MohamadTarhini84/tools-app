import api from "./client";

const blob = { responseType: "blob" as const };

export const pdfApi = {
  merge: (files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append("files", f));
    return api.post("/pdf/merge", form, blob);
  },

  split: (file: File, pages: number[]) => {
    const form = new FormData();
    form.append("file", file);
    form.append("pages", JSON.stringify(pages));
    return api.post("/pdf/split", form, blob);
  },

  rotate: (file: File, pages: number[], degree: number) => {
    const form = new FormData();
    form.append("file", file);
    form.append("pages", JSON.stringify(pages));
    form.append("degree", String(degree));
    return api.post("/pdf/rotate", form, blob);
  },

  extract: (file: File, start: number, end: number) => {
    const form = new FormData();
    form.append("file", file);
    form.append("start", String(start));
    form.append("end", String(end));
    return api.post("/pdf/extract", form, blob);
  },

  metadata: (file: File, meta: Partial<Record<"title" | "author" | "subject" | "creator" | "producer", string>>) => {
    const form = new FormData();
    form.append("file", file);
    for (const [k, v] of Object.entries(meta)) if (v) form.append(k, v);
    return api.post("/pdf/metadata", form, blob);
  },

  fillForm: (file: File, fields: Record<string, string>) => {
    const form = new FormData();
    form.append("file", file);
    form.append("fields", JSON.stringify(fields));
    return api.post("/pdf/fill-form", form, blob);
  },

  addImageText: (file: File, params: Record<string, string | number>) => {
    const form = new FormData();
    form.append("file", file);
    for (const [k, v] of Object.entries(params)) if (v !== "") form.append(k, String(v));
    return api.post("/pdf/add-image-text", form, blob);
  },
};
