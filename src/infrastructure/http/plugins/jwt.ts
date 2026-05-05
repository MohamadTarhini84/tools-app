import jwt from "@fastify/jwt"
import fp from "fastify-plugin"
import {
    FastifyReply,
    FastifyRequest,
    type FastifyPluginAsync
} from "fastify"

declare module "fastify" {
    interface FastifyInstance {
        authenticate: (
            request: FastifyRequest,
            reply: FastifyReply
        ) => Promise<void>
    }

    interface FastifyRequest {
        serverInstance: FastifyInstance
    }

    interface RouteOptions {
        protected?: boolean
    }
}

const jwtPlugin: FastifyPluginAsync = async (server) => {
    const config = {
        secret: "m8dk2ocmso1lcuwl15fysi39q0nwk12h8dq920wda0",
    }
    
    server.register(jwt, config)
    server.decorate(
        "authenticate",
        async (request: FastifyRequest, reply: FastifyReply) => {
            try {
                await request.jwtVerify()
            } catch (e) {
                return reply.send(e)
            }
        }
    )
}

export default fp(jwtPlugin)
