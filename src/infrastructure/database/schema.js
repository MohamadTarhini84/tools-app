"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mysql_core_1 = require("drizzle-orm/mysql-core");
var crypto_1 = require("crypto");
exports.default = (0, mysql_core_1.mysqlTable)("user", {
    id: (0, mysql_core_1.varchar)('id', { length: 255 }).$defaultFn(function () { return crypto_1.default.randomUUID(); }).primaryKey(),
    firstname: (0, mysql_core_1.varchar)("first_name", { length: 255 }).notNull(),
    lastname: (0, mysql_core_1.varchar)("last_name", { length: 255 }).notNull(),
    phoneNumber: (0, mysql_core_1.varchar)("phone_number", { length: 255 }).notNull(),
    email: (0, mysql_core_1.varchar)("email", { length: 255 }).notNull(),
    password: (0, mysql_core_1.varchar)("email", { length: 255 }).notNull(),
    role: (0, mysql_core_1.varchar)("email", { length: 255 }).notNull(),
});
