const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  provider: { type: String },
  url: { type: String },
  level: { type: String },
  careerSlug: { type: String }
});

module.exports = mongoose.model('Course', courseSchema);
