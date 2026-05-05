import { type RouteOptions } from "fastify"
import {
    beautifyCode,
    minifyCode,
    validateJson,
    minifyJs,
    minifyCss,
    minifyHtml,
} from "../controllers/devtools.ctrl.js"
import {
    beautifySchema,
    prettierMinifySchema,
    validateSchema,
    jsMinifySchema,
    cssMinifySchema,
    htmlMinifySchema,
} from "../schemas/devtools.schemas.js"

export const devtoolsRoutes = (): RouteOptions[] => {
    const routes: RouteOptions[] = [
        {
            method: "POST",
            url: "/devtools/beautify",
            handler: beautifyCode(),
            schema: beautifySchema,
        },
        {
            method: "POST",
            url: "/devtools/prettier-minify",
            handler: minifyCode(),
            schema: prettierMinifySchema,
        },
        {
            method: "POST",
            url: "/devtools/validate-json",
            handler: validateJson(),
            schema: validateSchema,
        },
        {
            method: "POST",
            url: "/devtools/minify-js",
            handler: minifyJs(),
            schema: jsMinifySchema,
        },
        {
            method: "POST",
            url: "/devtools/minify-css",
            handler: minifyCss(),
            schema: cssMinifySchema,
        },
        {
            method: "POST",
            url: "/devtools/minify-html",
            handler: minifyHtml(),
            schema: htmlMinifySchema,
        },
    ]

    routes.forEach((route) => {
        route.protected = false
        route.validatorCompiler = () => () => true

        if (!route.schema) route.schema = {}
        route.schema.tags = ["Devtools"]
    })

    return routes
}
