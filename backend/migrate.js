const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function runMigration() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'syra_db',
        multipleStatements: true
    });

    try {
        console.log('📦 Running schema migration...');
        const schemaSQL = fs.readFileSync(path.join(__dirname, 'models/schema.sql'), 'utf8');
        await connection.query(schemaSQL);
        console.log('✅ Schema updated successfully!');

        console.log('🌱 Seeding database...');
        const seedSQL = fs.readFileSync(path.join(__dirname, 'models/seed.sql'), 'utf8');
        await connection.query(seedSQL);
        console.log('✅ Database seeded successfully!');

        console.log('\n🎉 Migration complete! Database is ready.');
    } catch (error) {
        console.error('❌ Migration failed:', error.message);
        process.exit(1);
    } finally {
        await connection.end();
    }
}

runMigration();
