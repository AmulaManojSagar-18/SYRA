const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
    try {
        console.log('Attempting to connect with:');
        console.log('Host:', process.env.DB_HOST);
        console.log('User:', process.env.DB_USER);
        console.log('Password:', process.env.DB_PASS);
        console.log('Database:', process.env.DB_NAME);
        console.log('');

        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        console.log('✅ Connection successful!');

        const [rows] = await connection.execute('SELECT COUNT(*) as count FROM products');
        console.log('✅ Products in database:', rows[0].count);

        await connection.end();
    } catch (error) {
        console.error('❌ Connection failed:');
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        console.error('SQL State:', error.sqlState);
    }
}

testConnection();
