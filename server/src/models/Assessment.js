const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  interests: [{ type: String }],
  skills: [{ type: String }],
  constraints: [{ type: String }], 
  preferredWork: { type: String, enum: ['Remote', 'Office', 'Freelance'] },
  urgency: { type: String }, 
  aiSummary: { type: String }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Assessment', assessmentSchema);
