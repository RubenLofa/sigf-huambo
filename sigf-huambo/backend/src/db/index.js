require('dotenv').config();
const { Pool } = require('pg');

// Cria a conexão com o banco usando a URL do .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Exporta uma função para fazer queries mais facilmente
module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};