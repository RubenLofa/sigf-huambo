const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todas as competições
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM competitions ORDER BY name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar competições' });
  }
});

// LISTAR competição por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM competitions WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Competição não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar competição' });
  }
});

// CRIAR competição
router.post('/', async (req, res) => {
  const { name, country, level, status, start_date, end_date } = req.body;
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO competitions (name, country, level, status, start_date, end_date) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name, country || null, level || null, status || null, start_date || null, end_date || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar competição' });
  }
});

// ATUALIZAR competição
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, country, level, status, start_date, end_date } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE competitions SET name=$1, country=$2, level=$3, status=$4, start_date=$5, end_date=$6 WHERE id=$7 RETURNING *',
      [name, country || null, level || null, status || null, start_date || null, end_date || null, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Competição não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar competição' });
  }
});

// DELETAR competição
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM competitions WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Competição não encontrada' });
    res.json({ message: 'Competição deletada com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar competição' });
  }
});

module.exports = router;
