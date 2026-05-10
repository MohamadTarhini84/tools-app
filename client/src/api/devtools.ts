import api from "./client";

export const devtoolsApi = {
  beautify: (code: string, language: string) =>
    api.post<{ code: string }>("/devtools/beautify", { code, language }),

  prettierMinify: (code: string, language: string) =>
    api.post<{ code: string }>("/devtools/prettier-minify", { code, language }),

  validateJson: (json: unknown, schema: unknown) =>
    api.post<{ valid: boolean; errors: unknown[] | null }>("/devtools/validate-json", { json, schema }),

  minifyJs: (code: string) =>
    api.post<{ code: string }>("/devtools/minify-js", { code }),

  minifyCss: (code: string) =>
    api.post<{ code: string }>("/devtools/minify-css", { code }),

  minifyHtml: (code: string) =>
    api.post<{ code: string }>("/devtools/minify-html", { code }),
};
