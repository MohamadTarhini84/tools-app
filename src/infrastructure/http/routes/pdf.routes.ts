import { type RouteOptions } from "fastify"
import {
    mergePdfs,
    splitPdf,
    rotatePdf,
    extractPages,
    editMetadata,
    fillForm,
    addImageText,
} from "../controllers/pdf.ctrl.js"
import {
    mergeSchema,
    splitSchema,
    rotateSchema,
    extractSchema,
    metadataSchema,
    fillFormSchema,
    addImageTextSchema,
} from "../schemas/pdf.schemas.js"

export const pdfRoutes = (): RouteOptions[] => {
    const routes: RouteOptions[] = [
        {
            method: "POST",
            url: "/pdf/merge",
            handler: mergePdfs(),
            schema: mergeSchema,
        },
        {
            method: "POST",
            url: "/pdf/split",
            handler: splitPdf(),
            schema: splitSchema,
        },
        {
            method: "POST",
            url: "/pdf/rotate",
            handler: rotatePdf(),
            schema: rotateSchema,
        },
        {
            method: "POST",
            url: "/pdf/extract",
            handler: extractPages(),
            schema: extractSchema,
        },
        {
            method: "POST",
            url: "/pdf/metadata",
            handler: editMetadata(),
            schema: metadataSchema,
        },
        {
            method: "POST",
            url: "/pdf/fill-form",
            handler: fillForm(),
            schema: fillFormSchema,
        },
        {
            method: "POST",
            url: "/pdf/add-image-text",
            handler: addImageText(),
            schema: addImageTextSchema,
        },
    ]

    routes.forEach((route) => {
        route.protected = false
        route.validatorCompiler = () => () => true

        if (!route.schema) route.schema = {}
        route.schema.tags = ["PDFs"]
    })

    return routes
}
