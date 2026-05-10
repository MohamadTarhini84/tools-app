import { type RouteOptions } from "fastify"
import { createUser, loginUser, getUser, getAllUsers } from "../controllers/user.ctrl.js"
import { type IUserService } from "../../../core/services/user.svc.js"
import { postUserSchema, loginSchema } from "../schemas/user.schemas.js"

export const userRoutes = (userService: IUserService): RouteOptions[] => {
    const routes: RouteOptions[] = [
        {
            method: "POST",
            url: "/users/create",
            schema: postUserSchema,
            handler: createUser(userService),
            protected: false,
        },
        {
            method: "POST",
            url: "/users/login",
            schema: loginSchema,
            handler: loginUser(userService),
            protected: false,
        },
        {
            method: "GET",
            url: "/users/me",
            handler: getUser(),
        },
        {
            method: "GET",
            url: "/users/get",
            handler: getAllUsers(userService),
        },
    ]

    routes.forEach((route) => {
        if (!route.schema) route.schema = {}

        route.schema.tags = ["Users"]
    })

    return routes
}
