const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os jogos
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM matches ORDER BY scheduled_at DESC;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar jogos' });
  }
});

// LISTAR jogo por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM matches WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Jogo não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar jogo' });
  }
});

// CRIAR jogo
router.post('/', async (req, res) => {
  const { competition_id, home_club, away_club, stadium_id, scheduled_at, home_score, away_score, status } = req.body;
  if (!competition_id || !home_club || !away_club || !stadium_id || !scheduled_at) {
    return res.status(400).json({ error: 'Campos obrigatórios: competition_id, home_club, away_club, stadium_id, scheduled_at' });
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO matches (competition_id, home_club, away_club, stadium_id, scheduled_at, home_score, away_score, status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [competition_id, home_club, away_club, stadium_id, scheduled_at, home_score || 0, away_score || 0, status || 'scheduled']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar jogo' });
  }
});

// ATUALIZAR jogo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { competition_id, home_club, away_club, stadium_id, scheduled_at, home_score, away_score, status } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE matches SET competition_id=$1, home_club=$2, away_club=$3, stadium_id=$4, scheduled_at=$5, home_score=$6, away_score=$7, status=$8 WHERE id=$9 RETURNING *',
      [competition_id, home_club, away_club, stadium_id, scheduled_at, home_score || 0, away_score || 0, status || 'scheduled', id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Jogo não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar jogo' });
  }
});

// DELETAR jogo
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM matches WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Jogo não encontrado' });
    res.json({ message: 'Jogo deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar jogo' });
  }
});

module.exports = router;
