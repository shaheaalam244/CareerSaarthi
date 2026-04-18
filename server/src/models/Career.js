const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  category: { type: String },
  description: { type: String },
  requiredSkills: [{ type: String }],
  beginnerSalary: { type: String },
  experiencedSalary: { type: String },
  demandLevel: { type: String, enum: ['Low', 'Medium', 'High'] },
  remoteAvailable: { type: Boolean, default: false },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Hard'] },
  roadmap: {
    months6: [{ type: String }],
    year1: [{ type: String }],
    year2: [{ type: String }]
  },
  resources: [{ 
    title: { type: String }, 
    url: { type: String }, 
    type: { type: String } 
  }],
  tags: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Career', careerSchema);
