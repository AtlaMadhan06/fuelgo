const express = require('express');
const path = require('path');
const app = express();

const crypto = require('crypto');

// Serve static files from the current directory
app.use(express.static(__dirname));

// Parse JSON bodies (for API endpoints)
app.use(express.json());

// Razorpay payment verification endpoint
app.post('/api/payment/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const secret = 'YOUR_RAZORPAY_SECRET'; // Replace with your Razorpay secret
  const generated_signature = crypto.createHmac('sha256', secret)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
  if (generated_signature === razorpay_signature) {
    // Payment is verified
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false, message: 'Invalid signature' });
  }
});

// Example API endpoint (health check)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
