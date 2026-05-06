const express = require('express');
const db = require('../models/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all moods for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM moods WHERE user_id = $1 ORDER BY date DESC', [req.user.id]);
    res.json({ moods: result.rows });
  } catch (err) {
    console.error('Get moods error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add new mood
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { mood, note, date } = req.body;

    if (!mood || !date) {
      return res.status(400).json({ error: 'Mood and date are required' });
    }

    const inserted = await db.query(
      'INSERT INTO moods (user_id, mood, note, date) VALUES ($1, $2, $3, $4) RETURNING id',
      [req.user.id, mood, note || '', date]
    );

    res.status(201).json({
      id: inserted.rows[0].id,
      mood,
      note: note || '',
      date,
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Add mood error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update mood
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { mood, note } = req.body;
    const moodId = req.params.id;

    const result = await db.query(
      'UPDATE moods SET mood = $1, note = $2 WHERE id = $3 AND user_id = $4',
      [mood, note, moodId, req.user.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Mood not found' });
    }

    res.json({ message: 'Mood updated successfully' });
  } catch (error) {
    console.error('Update mood error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete mood
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('DELETE FROM moods WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Mood not found' });
    }

    res.json({ message: 'Mood deleted successfully' });
  } catch (error) {
    console.error('Delete mood error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
