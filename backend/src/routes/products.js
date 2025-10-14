const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { authenticate, authorize } = require('../middlewares/auth');

router.get('/', async (req, res, next) => {
  try {
    const list = await Product.find();
    res.json(list);
  } catch (err) { next(err); }
});

// admin create
router.post('/', authenticate, authorize(['admin']), async (req, res, next) => {
  try {
    const p = await Product.create(req.body);
    res.status(201).json(p);
  } catch (err) { next(err); }
});

module.exports = router;
