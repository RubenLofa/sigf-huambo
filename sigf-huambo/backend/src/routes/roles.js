const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todas as roles
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM roles ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar roles' });
  }
});

// LISTAR role por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM roles WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Role não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar role' });
  }
});

// CRIAR role
router.post('/', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });
  try {
    const { rows } = await pool.query('INSERT INTO roles (name) VALUES ($1) RETURNING *', [name]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar role' });
  }
});

// ATUALIZAR role
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const { rows } = await pool.query('UPDATE roles SET name=$1 WHERE id=$2 RETURNING *', [name, id]);
    if (!rows.length) return res.status(404).json({ error: 'Role não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar role' });
  }
});

// DELETAR role
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM roles WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Role não encontrada' });
    res.json({ message: 'Role deletada com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar role' });
  }
});

module.exports = router;
