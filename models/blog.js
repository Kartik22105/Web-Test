const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  blogContent: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Blog', blogSchema);