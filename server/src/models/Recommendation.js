const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment' },
  careers: [{
    careerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Career' },
    matchPercentage: { type: Number },
    matchReason: { type: String }
  }],
  aiExplanation: { type: String }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
