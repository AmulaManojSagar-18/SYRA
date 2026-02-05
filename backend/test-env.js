require('dotenv').config();

console.log('=== Environment Variables Debug ===');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASS:', process.env.DB_PASS);
console.log('DB_PASS length:', process.env.DB_PASS?.length);
console.log('DB_PASS chars:', process.env.DB_PASS?.split('').map((c, i) => `[${i}]='${c}' (${c.charCodeAt(0)})`).join(', '));
console.log('DB_NAME:', process.env.DB_NAME);
