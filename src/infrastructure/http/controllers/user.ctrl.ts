import { User } from "../../../core/entities/user.js"
import { IUserService } from "../../../core/services/user.svc.js"
import { type FastifyRequest, type FastifyReply } from "fastify"
import { type UserPayload } from "../../../core/entities/user.payload.js"
import { type LoginBodyType } from "../schemas/user.schemas.js"
import { VerifyPassword } from "../../../utils/hash.js"

export const createUser = (userService: IUserService) =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const payload = request.body as UserPayload
        const user = await userService.createUser(new User(payload))

        void reply.status(201).send(user)
    }

export const loginUser = (userService: IUserService) =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const { email, password } = request.body as LoginBodyType
        const user = await userService.getUserByEmail(email)

        if (!user || !VerifyPassword({ password, hash: user.password })) {
            return reply.status(401).send({ message: "Invalid email or password" })
        }

        const token = request.serverInstance.jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        })

        void reply.status(200).send({ token })
    }

export const getUser = () =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const user = request.user
        void reply.status(200).send(user)
    }

export const getAllUsers = (userService: IUserService) =>
    async function (request: FastifyRequest, reply: FastifyReply) {
        const users = await userService.getAllUsers()
        void reply.status(200).send(users)
    }
