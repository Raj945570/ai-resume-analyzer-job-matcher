const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: false }, // Using false for name since we only have email for some simulated users
  email: { type: String, required: true },
  phone: { type: String, required: false },
  password: { type: String, required: true }, // Simple string for now as requested
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
