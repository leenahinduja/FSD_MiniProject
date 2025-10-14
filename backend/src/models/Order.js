const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [{ productId: String, name: String, qty: Number, price: Number }],
  total: Number,
  status: { type: String, enum: ['Pending','Preparing','Ready','Completed'], default: 'Pending' }
}, { timestamps: true });
module.exports = mongoose.model('Order', schema);
