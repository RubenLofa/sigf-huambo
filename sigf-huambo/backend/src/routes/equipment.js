const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os equipamentos
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM equipment ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar equipamentos' });
  }
});

// LISTAR equipamento por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM equipment WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Equipamento não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar equipamento' });
  }
});

// CRIAR equipamento
router.post('/', async (req, res) => {
  const { name, quantity, location, status } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO equipment (name, quantity, location, status) VALUES ($1,$2,$3,$4) RETURNING *',
      [name, quantity || null, location || null, status || 'available']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar equipamento' });
  }
});

// ATUALIZAR equipamento
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, quantity, location, status } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE equipment SET name=$1, quantity=$2, location=$3, status=$4 WHERE id=$5 RETURNING *',
      [name, quantity || null, location || null, status || 'available', id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Equipamento não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar equipamento' });
  }
});

// DELETAR equipamento
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM equipment WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Equipamento não encontrado' });
    res.json({ message: 'Equipamento deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar equipamento' });
  }
});

module.exports = router;
