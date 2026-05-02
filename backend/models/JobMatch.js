const mongoose = require('mongoose');

const jobMatchSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Storing the local auth context user's email or ID
  jobTitle: { type: String, required: true },
  matchScore: { type: Number, required: true },
  matchedSkills: { type: [String], default: [] },
  missingSkills: { type: [String], default: [] },
  insights: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobMatch', jobMatchSchema);
