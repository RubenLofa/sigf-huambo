const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os times
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM teams ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar times' });
  }
});

// LISTAR time por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM teams WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Time não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar time' });
  }
});

// CRIAR time
router.post('/', async (req, res) => {
  const { name, category_id, club_id } = req.body;
  if (!name || !category_id || !club_id) return res.status(400).json({ error: 'name, category_id e club_id são obrigatórios' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO teams (name, category_id, club_id) VALUES ($1, $2, $3) RETURNING *',
      [name, category_id, club_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar time' });
  }
});

// ATUALIZAR time
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category_id, club_id } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE teams SET name=$1, category_id=$2, club_id=$3 WHERE id=$4 RETURNING *',
      [name, category_id, club_id, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Time não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar time' });
  }
});

// DELETAR time
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM teams WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Time não encontrado' });
    res.json({ message: 'Time deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar time' });
  }
});

module.exports = router;