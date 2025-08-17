require('dotenv').config();
const { Pool } = require('pg');

console.log('URL de conexão:', process.env.DATABASE_URL); // 👈 debug

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;