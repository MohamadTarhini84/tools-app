import axios from "axios"
import { type FastifyRequest, type FastifyReply } from "fastify"
import { ItemType, BarcodeType } from "../schemas/item.schemas.js"

export const getBarcodeInfo = () =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const payload = request.body as BarcodeType

        try {
            const response = await axios.post(
                "https://api.upcitemdb.com/prod/trial/lookup",
                {
                    upc: payload.barcode,
                }
            )

            const productData = response.data.items[0]

            if (productData) {
                void reply.status(201).send({
                    name: productData.title,
                    price: productData.offers
                        ? productData.offers[0].price
                        : "N/A",
                    description: productData.description,
                } as ItemType)
            }
        } catch (error) {
            void reply.status(400).send(error)
        }
    }
