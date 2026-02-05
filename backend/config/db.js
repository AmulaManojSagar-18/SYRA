const mysql = require('mysql2/promise');
require('dotenv').config();

// Clean password - remove quotes if present
const cleanPassword = (pass) => {
    if (!pass) return '';
    return pass.replace(/^["']|["']$/g, '');
};

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: cleanPassword(process.env.DB_PASS),
    database: process.env.DB_NAME || 'syra_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
    }
};

module.exports = { pool, testConnection };
