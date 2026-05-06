const express = require('express');
const db = require('../models/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all journal entries for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM journal_entries WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
    res.json({ entries: result.rows });
  } catch (err) {
    console.error('Get journal error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add new journal entry
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { content, anonymous } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const inserted = await db.query(
      'INSERT INTO journal_entries (user_id, content, anonymous) VALUES ($1, $2, $3) RETURNING id',
      [req.user.id, content, anonymous || false]
    );

    res.status(201).json({
      id: inserted.rows[0].id,
      content,
      anonymous: anonymous || false,
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Add journal entry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update journal entry
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { content, anonymous } = req.body;
    const entryId = req.params.id;

    const result = await db.query(
      'UPDATE journal_entries SET content = $1, anonymous = $2 WHERE id = $3 AND user_id = $4',
      [content, anonymous, entryId, req.user.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Journal entry not found' });
    }

    res.json({ message: 'Journal entry updated successfully' });
  } catch (error) {
    console.error('Update journal entry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete journal entry
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('DELETE FROM journal_entries WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Journal entry not found' });
    }

    res.json({ message: 'Journal entry deleted successfully' });
  } catch (error) {
    console.error('Delete journal entry error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Export journal entries as JSON
router.get('/export', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT content, anonymous, created_at FROM journal_entries WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="journal_export.json"');
    res.json(result.rows);
  } catch (error) {
    console.error('Export journal error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
