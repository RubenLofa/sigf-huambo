const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// LISTAR todos os atletas
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM athletes ORDER BY first_name;');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar atletas' });
  }
});

// LISTAR atleta por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM athletes WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Atleta não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar atleta' });
  }
});

// CRIAR atleta
router.post('/', async (req, res) => {
  const { first_name, last_name, birth_date, nationality, club_id, team_id, position, shirt_number, status, photo_url } = req.body;
  if (!first_name || !last_name || !team_id) return res.status(400).json({ error: 'first_name, last_name e team_id são obrigatórios' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO athletes
      (first_name, last_name, birth_date, nationality, club_id, team_id, position, shirt_number, status, photo_url)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [first_name, last_name, birth_date || null, nationality || null, club_id || null, team_id, position || null, shirt_number || null, status || 'active', photo_url || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar atleta' });
  }
});

// ATUALIZAR atleta
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, birth_date, nationality, club_id, team_id, position, shirt_number, status, photo_url } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE athletes SET
      first_name=$1, last_name=$2, birth_date=$3, nationality=$4, club_id=$5, team_id=$6, position=$7, shirt_number=$8, status=$9, photo_url=$10
      WHERE id=$11 RETURNING *`,
      [first_name, last_name, birth_date || null, nationality || null, club_id || null, team_id, position || null, shirt_number || null, status || 'active', photo_url || null, id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Atleta não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar atleta' });
  }
});

// DELETAR atleta
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM athletes WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Atleta não encontrado' });
    res.json({ message: 'Atleta deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar atleta' });
  }
});

module.exports = router;
