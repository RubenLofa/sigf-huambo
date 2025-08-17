const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os estádios
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM stadiums ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar estádios' });
  }
});

// LISTAR estádio por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM stadiums WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Estádio não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar estádio' });
  }
});

// CRIAR estádio
router.post('/', async (req, res) => {
  const { name, location, capacity, condition } = req.body;
  if (!name || !location) return res.status(400).json({ error: 'name e location são obrigatórios' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO stadiums (name, location, capacity, condition) VALUES ($1,$2,$3,$4) RETURNING *',
      [name, location, capacity || null, condition || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar estádio' });
  }
});

// ATUALIZAR estádio
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, location, capacity, condition } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE stadiums SET name=$1, location=$2, capacity=$3, condition=$4 WHERE id=$5 RETURNING *',
      [name, location, capacity || null, condition || null, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Estádio não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar estádio' });
  }
});

// DELETAR estádio
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM stadiums WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Estádio não encontrado' });
    res.json({ message: 'Estádio deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar estádio' });
  }
});

module.exports = router;
