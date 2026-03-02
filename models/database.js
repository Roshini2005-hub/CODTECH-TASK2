// In-memory database (no external DB needed)
let books = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    isbn: "978-0743273565",
    year: 1925,
    available: true,
    quantity: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    isbn: "978-0061935466",
    year: 1960,
    available: true,
    quantity: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    isbn: "978-0451524935",
    year: 1949,
    available: false,
    quantity: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let members = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "9876543210",
    membershipType: "Premium",
    booksIssued: [],
    joinedAt: new Date().toISOString()
  }
];

let transactions = [];

module.exports = { books, members, transactions };