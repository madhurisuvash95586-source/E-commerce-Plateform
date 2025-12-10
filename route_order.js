const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Create Payment Intent and order
router.post('/checkout', auth, async (req, res) => {
  const { items } = req.body; // [{ productId, quantity }]
  // calculate total server-side
  let total = 0;
  const lineItems = [];
  for (const it of items) {
    const p = await Product.findById(it.productId);
    if (!p) return res.status(400).json({ message: 'Product not found' });
    total += p.price * it.quantity;
    lineItems.push({ product: p._id, quantity: it.quantity, price: p.price });
  }
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // rupees/dollars -> cents/paise as per currency
      currency: 'usd'
    });
    const order = await Order.create({
      user: req.user._id,
      items: lineItems,
      total,
      paymentIntentId: paymentIntent.id,
      status: 'pending'
    });
    res.json({ clientSecret: paymentIntent.client_secret, orderId: order._id });
  } catch (err) {
    res.status(500).json({ message: 'Stripe error', error: err.message });
  }
});

module.exports = router;