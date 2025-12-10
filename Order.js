const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    price: Number
  }],
  total: Number,
  paymentIntentId: String,
  status: { type: String, default: 'created' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);