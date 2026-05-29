import fastify, {
    type FastifyInstance,
    type FastifyServerOptions,
} from "fastify"
import { type TypeBoxTypeProvider } from "@fastify/type-provider-typebox"
import multipart from "../plugins/multipart.js"
import routes from "../routes/index.js"
import { UserService } from "../../services/user.svc.js"
import config from "../plugins/config.js"
import jwt from "../plugins/jwt.js"
import docs from "../plugins/docs.js"
import staticPlugin from "../plugins/static.js"
import "dotenv/config"

export const createServer = async (): Promise<FastifyInstance> => {
    const envToLogger: any = {
        development: {
            transport: {
                target: "pino-pretty",
                options: {
                    translateTime: "HH:MM:ss Z",
                    ignore: "pid,hostname",
                },
            },
        },
        production: true,
        test: false,
    }

    const environment = process.env.NODE_ENV ?? "production"

    const serverOptions: FastifyServerOptions = {
        ajv: {
            customOptions: {
                removeAdditional: "all",
                coerceTypes: true,
                useDefaults: true,
                keywords: ["kind", "modifier"],
            },
        },
        logger: envToLogger[environment] ?? true,
    }
    const server =
        fastify(serverOptions).withTypeProvider<TypeBoxTypeProvider>()

    await server.register(multipart)
    await server.register(config)
    await server.register(jwt)
    await server.register(docs)

    server.decorateRequest('serverInstance');
    server.addHook("preHandler", async (request, reply) => {
        request.serverInstance = server
    })

    const userService = new UserService()

    await server.register(async (api) => {
        const applicationRoutes = routes(userService)
        applicationRoutes.forEach((route) => {
            if (route.protected != false)
                route.preValidation = [server.authenticate]

            api.route(route)
        })
    }, { prefix: "/api" })

    await server.register(staticPlugin)

    await server.ready()
    return server
}
