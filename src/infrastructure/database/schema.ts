import { mysqlTable, varchar } from "drizzle-orm/mysql-core"
import crypto from 'crypto'

export default mysqlTable("user", {    
    id: varchar('id', { length: 255 }).$defaultFn(() => crypto.randomUUID()).primaryKey(),
    firstname: varchar("first_name", {length:255}).notNull(),
    lastname: varchar("last_name", {length:255}).notNull(),
    phoneNumber: varchar("phone_number", {length:255}).notNull(),
    email: varchar("email", {length:255}).notNull(),
    password: varchar("password", {length:255}).notNull(),
    role: varchar("role", {length:255}).notNull(),
})