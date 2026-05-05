import { type User } from './user.js'

export type UserPayload = Omit<User, 'id'>
