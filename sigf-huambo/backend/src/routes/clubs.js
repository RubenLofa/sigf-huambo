const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os clubes
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM clubs ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar clubes' });
  }
});

// LISTAR clube por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM clubs WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Clube não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar clube' });
  }
});

// CRIAR clube
router.post('/', async (req, res) => {
  const { name, country, city, stadium_id, founded_at } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO clubs (name, country, city, stadium_id, founded_at) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [name, country || null, city || null, stadium_id || null, founded_at || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar clube' });
  }
});

// ATUALIZAR clube
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, country, city, stadium_id, founded_at } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE clubs SET name=$1, country=$2, city=$3, stadium_id=$4, founded_at=$5 WHERE id=$6 RETURNING *',
      [name, country || null, city || null, stadium_id || null, founded_at || null, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Clube não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar clube' });
  }
});

// DELETAR clube
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM clubs WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Clube não encontrado' });
    res.json({ message: 'Clube deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar clube' });
  }
});

module.exports = router;