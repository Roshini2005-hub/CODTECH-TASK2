const { v4: uuidv4 } = require("uuid");
const db = require("../models/database");

// GET /api/books - Get all books
const getAllBooks = (req, res) => {
  try {
    let { genre, author, available, search } = req.query;
    let result = [...db.books];

    if (genre) result = result.filter(b => b.genre.toLowerCase() === genre.toLowerCase());
    if (author) result = result.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
    if (available !== undefined) result = result.filter(b => b.available === (available === "true"));
    if (search) result = result.filter(b =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    );

    res.json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/books/:id - Get single book
const getBookById = (req, res) => {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });
  res.json({ success: true, data: book });
};

// POST /api/books - Create book
const createBook = (req, res) => {
  const { title, author, genre, isbn, year, quantity } = req.body;
  if (!title || !author || !isbn) {
    return res.status(400).json({ success: false, message: "title, author, and isbn are required" });
  }

  const existingBook = db.books.find(b => b.isbn === isbn);
  if (existingBook) {
    return res.status(409).json({ success: false, message: "Book with this ISBN already exists" });
  }

  const newBook = {
    id: uuidv4(),
    title,
    author,
    genre: genre || "General",
    isbn,
    year: year || new Date().getFullYear(),
    quantity: quantity || 1,
    available: (quantity || 1) > 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.books.push(newBook);
  res.status(201).json({ success: true, message: "Book created successfully", data: newBook });
};

// PUT /api/books/:id - Update book
const updateBook = (req, res) => {
  const index = db.books.findIndex(b => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Book not found" });

  const updatedBook = {
    ...db.books[index],
    ...req.body,
    id: db.books[index].id,
    updatedAt: new Date().toISOString()
  };

  if (updatedBook.quantity !== undefined) {
    updatedBook.available = updatedBook.quantity > 0;
  }

  db.books[index] = updatedBook;
  res.json({ success: true, message: "Book updated successfully", data: updatedBook });
};

// DELETE /api/books/:id - Delete book
const deleteBook = (req, res) => {
  const index = db.books.findIndex(b => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Book not found" });

  const deleted = db.books.splice(index, 1)[0];
  res.json({ success: true, message: "Book deleted successfully", data: deleted });
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };