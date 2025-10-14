const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { authenticate, authorize } = require('../middlewares/auth');
const socket = require('../socket');

router.post('/', authenticate, async (req, res, next) => {
  try {
    const { items, total } = req.body;
    const order = await Order.create({ userId: req.user.sub, items, total });
    res.status(201).json(order);
  } catch (err) { next(err); }
});

router.get('/', authenticate, async (req, res, next) => {
  try {
    const list = await Order.find();
    res.json(list);
  } catch (err) { next(err); }
});

// update status (admin)
router.put('/:id/status', authenticate, authorize(['admin']), async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    // emit to order room
    socket.emitOrderUpdate(order._id.toString(), order);
    res.json(order);
  } catch (err) { next(err); }
});

module.exports = router;
