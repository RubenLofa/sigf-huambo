const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os eventos
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM match_events ORDER BY id DESC;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar eventos' });
  }
});

// LISTAR evento por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM match_events WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Evento não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar evento' });
  }
});

// CRIAR evento
router.post('/', async (req, res) => {
  const { match_id, minute, type, description, actor_id } = req.body;
  if (!match_id || !minute || !type) return res.status(400).json({ error: 'Campos obrigatórios: match_id, minute, type' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO match_events (match_id, minute, type, description, actor_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [match_id, minute, type, description || null, actor_id || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar evento' });
  }
});

// ATUALIZAR evento
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { match_id, minute, type, description, actor_id } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE match_events SET match_id=$1, minute=$2, type=$3, description=$4, actor_id=$5 WHERE id=$6 RETURNING *',
      [match_id, minute, type, description || null, actor_id || null, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Evento não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar evento' });
  }
});

// DELETAR evento
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM match_events WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Evento não encontrado' });
    res.json({ message: 'Evento deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar evento' });
  }
});

module.exports = router;
