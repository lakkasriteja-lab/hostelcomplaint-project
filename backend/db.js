const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "hostel_db",
    password: "070807@Teja",
    port: 5432
});

module.exports = pool;