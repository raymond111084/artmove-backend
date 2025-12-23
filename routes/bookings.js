const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// 獲取預約 (支援 ?start=...&end=... 篩選)
router.get('/', async (req, res) => {
  try {
    let query = {};
    const { start, end } = req.query;

    // 如果有日期範圍，就加篩選條件
    if (start && end) {
      query.date = {
        $gte: new Date(start),
        $lte: new Date(end)
      };
    }

    const bookings = await Booking.find(query);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 新增預約
router.post('/', async (req, res) => {
  const booking = new Booking(req.body);
  try {
    const newBooking = await booking.save();
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 刪除預約
router.delete('/:id', async (req, res) => {
  try {
    await Booking.findOneAndDelete({ id: req.params.id });
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
