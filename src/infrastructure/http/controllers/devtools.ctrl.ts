import { FastifyRequest, FastifyReply } from "fastify"
import prettier from "prettier"
import { Ajv } from "ajv"
import ajvFormats from "ajv-formats"
import { minify as terserMin } from "terser"
import cssnano from "cssnano"
import postcss from "postcss"
import { minify as htmlMin } from "html-minifier-terser"
import {
    BeautifyType,
    PrettierMinifyType,
    ValidateType,
    JsMinifyType,
    CssMinifyType,
    HtmlMinifyType,
} from "../schemas/devtools.schemas.js"

//#region beautify
export const beautifyCode =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { code, language } = req.body as BeautifyType

        const parser =
            language === "json"
                ? "json"
                : language === "html"
                  ? "html"
                  : language === "css"
                    ? "css"
                    : "typescript"

        const formatted = prettier.format(code, {
            parser,
            semi: true,
            singleQuote: true,
        })

        reply.send({ code: formatted })
    }
//#endregion

//#region minify
export const minifyCode =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { code, language } = req.body as PrettierMinifyType

        const parser =
            language === "json"
                ? "json"
                : language === "html"
                  ? "html"
                  : language === "css"
                    ? "css"
                    : "typescript"

        const minified = prettier.format(code, {
            parser,
            printWidth: 1,
            semi: false,
            singleQuote: true,
            minify: true,
        })

        reply.send({ code: minified })
    }
//#endregion

//#region validate
const ajv = new Ajv({ allErrors: true })
ajvFormats.default(ajv)

export const validateJson =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { json, schema } = req.body as ValidateType

        const validate = ajv.compile(schema)
        const valid = validate(json)

        reply.send({ valid, errors: validate.errors || null })
    }
//#endregion

//#region js-minify
export const minifyJs =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { code } = req.body as JsMinifyType

        const result = await terserMin(code, {
            compress: true,
            mangle: true,
            format: { comments: false },
        })

        if (result.code) reply.send({ code: result.code })
        else reply.code(400).send({ error: "Terser failed", details: result })
    }
//#endregion

//#region minify-css
export const minifyCss =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { code } = req.body as CssMinifyType

        const res = await postcss([cssnano]).process(code, { from: undefined })
        reply.send({ code: res.css })
    }
//#endregion

//#region html-minifier
export const minifyHtml =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { code } = req.body as HtmlMinifyType

        const min = await htmlMin(code, {
            collapseWhitespace: true,
            removeComments: true,
            removeRedundantAttributes: true,
            removeScriptTypeAttributes: true,
            removeStyleLinkTypeAttributes: true,
            useShortDoctype: true,
            minifyCSS: true,
            minifyJS: true,
        })

        reply.send({ code: min })
    }
//#endregion
