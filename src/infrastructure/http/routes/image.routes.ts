import { type RouteOptions } from "fastify"
import {
    resizeImage,
    cropImage,
    compressImage,
    rotateImage,
    formatImage,
    mirrorImage,
} from "../controllers/image.ctrl.js"
import {
    resizeSchema,
    cropSchema,
    compressSchema,
    rotateSchema,
    formatSchema,
    mirrorSchema,
} from "../schemas/image.schemas.js"

export const imageRoutes = (): RouteOptions[] => {
    const routes: RouteOptions[] = [
        {
            method: "POST",
            url: "/images/resize",
            handler: resizeImage(),
            schema: resizeSchema
        },
        {
            method: "POST",
            url: "/images/crop",
            handler: cropImage(),
            schema: cropSchema
        },
        {
            method: "POST",
            url: "/images/compress",
            handler: compressImage(),
            schema: compressSchema
        },
        {
            method: "POST",
            url: "/images/rotate",
            handler: rotateImage(),
            schema: rotateSchema
        },
        {
            method: "POST",
            url: "/images/convert-format",
            handler: formatImage(),
            schema: formatSchema
        },
        {
            method: "POST",
            url: "/images/mirror",
            handler: mirrorImage(),
            schema: mirrorSchema
        },
    ]

    routes.forEach((route) => {
        route.protected = false
        route.validatorCompiler = () => () => true

        if (!route.schema) route.schema = {}
        route.schema.tags = ["Images"]
    })

    return routes
}
