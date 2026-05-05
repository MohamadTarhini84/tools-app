import { User } from "../../../core/entities/user.js"
import { IUserService } from "../../../core/services/user.svc.js"
import { type FastifyRequest, type FastifyReply } from "fastify"
import { type UserPayload } from "../../../core/entities/user.payload.js"

export const createUser = (userService: IUserService) =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const payload = request.body as UserPayload
        const user = await userService.createUser(new User(payload))

        const token = request.serverInstance.jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
            password: user.password
        })

        void reply.status(201).send(token)
    }

export const getUser = () =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const user = request.user
        void reply.status(201).send(user)
    }
