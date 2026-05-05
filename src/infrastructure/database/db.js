"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.connection = void 0;
var mysql2_1 = require("drizzle-orm/mysql2");
var promise_1 = require("mysql2/promise");
require("dotenv/config");
exports.connection = await promise_1.default.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE,
});
exports.db = (0, mysql2_1.drizzle)(exports.connection);
