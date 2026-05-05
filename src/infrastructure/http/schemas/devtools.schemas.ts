import { Type, Static } from "@sinclair/typebox"
import { FastifySchema } from "fastify"

//#region shared
const languageEnum = Type.Union([
    Type.Literal("javascript"),
    Type.Literal("typescript"),
    Type.Literal("json"),
    Type.Literal("html"),
    Type.Literal("css"),
])
//#endregion

//#region prettier beautify
export const beautifyDto = Type.Object({
    code: Type.String(),
    language: languageEnum,
})

export type BeautifyType = Static<typeof beautifyDto>

export const beautifySchema: FastifySchema = {
    body: beautifyDto,
    response: { 200: { description: "Formatted code" } },
}
//#endregion

//#region prettier-minify
export const prettierMinifyDto = Type.Object({
    code: Type.String(),
    language: languageEnum,
})

export type PrettierMinifyType = Static<typeof prettierMinifyDto>

export const prettierMinifySchema: FastifySchema = {
    body: prettierMinifyDto,
    response: { 200: { description: "Minified code" } },
}
//#endregion

//#region ajv-validate
export const validateDto = Type.Object({
    json: Type.Any(),
    schema: Type.Object({}),
})

export type ValidateType = Static<typeof validateDto>

export const validateSchema: FastifySchema = {
    body: validateDto,
    response: { 200: { description: "Validation result" } },
}
//#endregion

//#region js-minify
export const jsMinifyDto = Type.Object({
    code: Type.String(),
})

export type JsMinifyType = Static<typeof jsMinifyDto>

export const jsMinifySchema: FastifySchema = {
    body: jsMinifyDto,
    response: { 200: { description: "Minified JS" } },
}
//#endregion

//#region css-minify
export const cssMinifyDto = Type.Object({
    code: Type.String(),
})

export type CssMinifyType = Static<typeof cssMinifyDto>

export const cssMinifySchema: FastifySchema = {
    body: cssMinifyDto,
    response: { 200: { description: "Minified CSS" } },
}
//#endregion

//#region html-minify
export const htmlMinifyDto = Type.Object({
    code: Type.String(),
})

export type HtmlMinifyType = Static<typeof htmlMinifyDto>

export const htmlMinifySchema: FastifySchema = {
    body: htmlMinifyDto,
    response: { 200: { description: "Minified HTML" } },
}
//#endregion
