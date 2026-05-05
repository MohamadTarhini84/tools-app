import { HashPassword } from "../../utils/hash.js"
import { UserPayload } from "./user.payload.js"
import crypto from 'crypto'

export class User {
    id: string
    firstname: string
    lastname: string
    phoneNumber: string
    email: string
    password: string
    role: string

    constructor(userPayload: UserPayload) {
        this.id = crypto.randomUUID()
        this.firstname = userPayload.firstname
        this.lastname = userPayload.lastname
        this.phoneNumber = userPayload.phoneNumber
        this.email = userPayload.email
        this.password = HashPassword(userPayload.password)
        this.role = userPayload.role
    }
}
