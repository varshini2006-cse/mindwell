const express = require('express');
const db = require('../models/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all bookings for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM bookings WHERE user_id = $1 ORDER BY date DESC, time DESC', [req.user.id]);
    res.json({ bookings: result.rows });
  } catch (err) {
    console.error('Get bookings error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new booking
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { counselorName, date, time } = req.body;

    if (!counselorName || !date || !time) {
      return res.status(400).json({ error: 'Counselor name, date, and time are required' });
    }

    const inserted = await db.query(
      'INSERT INTO bookings (user_id, counselor_name, date, time) VALUES ($1, $2, $3, $4) RETURNING id',
      [req.user.id, counselorName, date, time]
    );

    res.status(201).json({
      id: inserted.rows[0].id,
      counselorName,
      date,
      time,
      status: 'confirmed',
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update booking
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { counselorName, date, time, status } = req.body;
    const bookingId = req.params.id;

    const result = await db.query(
      'UPDATE bookings SET counselor_name = $1, date = $2, time = $3, status = $4 WHERE id = $5 AND user_id = $6',
      [counselorName, date, time, status, bookingId, req.user.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ message: 'Booking updated successfully' });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Cancel/Delete booking
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('DELETE FROM bookings WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
