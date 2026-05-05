import { type RouteOptions } from "fastify"
import { getBarcodeInfo } from "../controllers/item.ctrl.js"
import { postBarcodeSchema } from "../schemas/item.schemas.js"

export const itemRoutes = (): RouteOptions[] => {
    const routes: RouteOptions[] = [
        {
            method: "POST",
            url: "/items/barcode",
            schema: postBarcodeSchema,
            handler: getBarcodeInfo(),
            protected: false,
        }
    ]

    routes.forEach((route) => {
        if (!route.schema) route.schema = {}

        route.schema.tags = ["Items"]
    })

    return routes
}
