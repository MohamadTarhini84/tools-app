import { type User } from '../entities/user.js'

export interface IUserService {
  createUser: (user: User) => Promise<User>
  getUserByEmail: (email: string) => Promise<User | null>
  getAllUsers: () => Promise<User[]>
}
