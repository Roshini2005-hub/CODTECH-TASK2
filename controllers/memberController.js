const { v4: uuidv4 } = require("uuid");
const db = require("../models/database");

// GET /api/members
const getAllMembers = (req, res) => {
  res.json({ success: true, count: db.members.length, data: db.members });
};

// GET /api/members/:id
const getMemberById = (req, res) => {
  const member = db.members.find(m => m.id === req.params.id);
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });
  res.json({ success: true, data: member });
};

// POST /api/members
const createMember = (req, res) => {
  const { name, email, phone, membershipType } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, message: "name and email are required" });
  }

  const existing = db.members.find(m => m.email === email);
  if (existing) return res.status(409).json({ success: false, message: "Member with this email already exists" });

  const newMember = {
    id: uuidv4(),
    name,
    email,
    phone: phone || "",
    membershipType: membershipType || "Standard",
    booksIssued: [],
    joinedAt: new Date().toISOString()
  };

  db.members.push(newMember);
  res.status(201).json({ success: true, message: "Member registered successfully", data: newMember });
};

// PUT /api/members/:id
const updateMember = (req, res) => {
  const index = db.members.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Member not found" });

  db.members[index] = { ...db.members[index], ...req.body, id: db.members[index].id };
  res.json({ success: true, message: "Member updated successfully", data: db.members[index] });
};

// DELETE /api/members/:id
const deleteMember = (req, res) => {
  const index = db.members.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Member not found" });

  const deleted = db.members.splice(index, 1)[0];
  res.json({ success: true, message: "Member deleted successfully", data: deleted });
};

// POST /api/members/:id/issue - Issue a book to a member
const issueBook = (req, res) => {
  const member = db.members.find(m => m.id === req.params.id);
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });

  const { bookId } = req.body;
  const book = db.books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });
  if (!book.available) return res.status(400).json({ success: false, message: "Book is not available" });

  book.quantity -= 1;
  book.available = book.quantity > 0;
  member.booksIssued.push({ bookId, issuedAt: new Date().toISOString(), dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString() });

  const transaction = {
    id: uuidv4(),
    type: "ISSUE",
    memberId: member.id,
    bookId,
    date: new Date().toISOString()
  };
  db.transactions.push(transaction);

  res.json({ success: true, message: "Book issued successfully", data: { member, book } });
};

// POST /api/members/:id/return - Return a book
const returnBook = (req, res) => {
  const member = db.members.find(m => m.id === req.params.id);
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });

  const { bookId } = req.body;
  const issueIndex = member.booksIssued.findIndex(b => b.bookId === bookId);
  if (issueIndex === -1) return res.status(400).json({ success: false, message: "This member has not issued this book" });

  member.booksIssued.splice(issueIndex, 1);

  const book = db.books.find(b => b.id === bookId);
  if (book) { book.quantity += 1; book.available = true; }

  const transaction = {
    id: uuidv4(),
    type: "RETURN",
    memberId: member.id,
    bookId,
    date: new Date().toISOString()
  };
  db.transactions.push(transaction);

  res.json({ success: true, message: "Book returned successfully" });
};

module.exports = { getAllMembers, getMemberById, createMember, updateMember, deleteMember, issueBook, returnBook };