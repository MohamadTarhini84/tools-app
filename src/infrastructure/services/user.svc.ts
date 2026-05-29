import { IUserService } from "../../core/services/user.svc.js"
import { User } from "../../core/entities/user.js"
import users from "../database/schema.js"
import { eq } from 'drizzle-orm/expressions';
import { db } from "../database/db.js"

export class UserService implements IUserService {
    async createUser(data: User): Promise<User> {
        return new Promise(async (resolve, reject) => {
            const user = await db.insert(users).values(data).returning({ id: users.id });
            const response = await db.select().from(users).where(eq(users.id, user[0].id));

            if (response.length > 0) {
                resolve(response[0] as User);
            } else {
                reject('User not found');
            }
        })
    }

    async getUserByEmail(email: string): Promise<User | null> {
        const response = await db.select().from(users).where(eq(users.email, email));
        return response.length > 0 ? (response[0] as User) : null;
    }

    async getAllUsers(): Promise<User[]> {
        const response = await db.select().from(users);
        return response as User[];
    }
}
