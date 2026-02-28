const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"]
  },
  content: {
    type: String,
    required: [true, "Content is required"]
  },
  author: {
    type: String,
    required: [true, "Author is required"]
  },
  tags: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ["Draft", "Published"],
    default: "Draft"
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Blog", blogSchema);