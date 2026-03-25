const sql = require('mssql');
require('dotenv').config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    options: {
        encrypt: true
    }
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log('Conectado a Azure SQL');
    } catch (err) {
        console.error(err);
    }
}

module.exports = { sql, connectDB };