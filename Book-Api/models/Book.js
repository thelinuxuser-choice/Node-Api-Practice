const mongoose = require("mongoose");

//!book schema
const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Book Title required"] },
    author: { type: String, required: [true, "Author Name required"] },
    publishedYear: {
      type: Number,
      required: [true, "Published Year required"],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

//! compile schema to model
const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
