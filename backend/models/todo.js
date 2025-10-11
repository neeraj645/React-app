const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
  status: { type: Boolean, default: true },
});

module.exports = mongoose.model('Todo', todoSchema);
