const express = require("express");
const Book = require("../models/Book");
const bookRouter = express.Router();

//!Create new book
bookRouter.post("", async (req, res) => {
  // req.body == the data user wants to save
  try {
    const { title, author, publishedYear, isAvailable } = req.body;
    //check for duplication
    const existingBook = await Book.findOne({ title, author });
    if (existingBook) {
      return res.status(409).json({ error: "Book already exists" });
    }

    //Save new book
    const book = await Book.create({
      title,
      author,
      publishedYear,
      isAvailable,
    });
    //Send response
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//! Fetch all books
bookRouter.get("", async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

//! fetch a book
bookRouter.get("/:bookId", async (req, res) => {
  try {
    const books = await Book.findById(req.params.bookId);
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

//! delete a book
bookRouter.delete("/:bookId", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.bookId);
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

//! updating a book
bookRouter.put("/:bookId", async (req, res) => {
  try {
    const { title, author, publishedYear, isAvailable } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.bookId,
      { title, author, publishedYear, isAvailable },
      { new: true }
    );
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

module.exports = bookRouter;
