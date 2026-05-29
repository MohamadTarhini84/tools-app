import fp from "fastify-plugin"
import fastifyStatic from "@fastify/static"
import { type FastifyPluginAsync } from "fastify"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const clientDist = path.resolve(__dirname, "../../../../client/dist")

const staticPlugin: FastifyPluginAsync = async (server) => {
    await server.register(fastifyStatic, {
        root: clientDist,
        wildcard: false,
    })

    server.setNotFoundHandler((request, reply) => {
        if (request.method !== "GET" || request.url.startsWith("/api")) {
            reply.code(404).send({ message: "Not Found" })
            return
        }
        reply.type("text/html").sendFile("index.html")
    })
}

export default fp(staticPlugin)
