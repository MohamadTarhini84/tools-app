import { type FastifySchema } from 'fastify'
import { Type, type Static } from '@sinclair/typebox'

export const User = Type.Object({
  id: Type.Optional(Type.String()),
  firstname: Type.String(),
  lastname: Type.String(),
  phoneNumber: Type.Number(),
  email: Type.String(),
  password: Type.String(),
  role:Type.String()
})

export type UserType = Static<typeof User>

export const postUserSchema: FastifySchema = {
  body: User,
  response: {
    201: { ...User, description: 'Success' }
  }
}
