const mongoose = require('mongoose');

const jobListingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String },
  city: { type: String },
  salary: { type: String },
  type: { type: String, enum: ['Full-time', 'Internship', 'Freelance', 'Contract'] },
  applyUrl: { type: String },
  source: { type: String },
  category: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobListing', jobListingSchema);
