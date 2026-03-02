const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");
const db = require("./models/database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use("/api/books", require("./routes/books"));
app.use("/api/members", require("./routes/members"));

// Dashboard / Stats route
app.get("/api/stats", (req, res) => {
  res.json({
    success: true,
    data: {
      totalBooks: db.books.length,
      availableBooks: db.books.filter(b => b.available).length,
      totalMembers: db.members.length,
      totalTransactions: db.transactions.length,
      recentTransactions: db.transactions.slice(-5)
    }
  });
});

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "📚 Library Management API is running!",
    version: "1.0.0",
    endpoints: {
      books: "/api/books",
      members: "/api/members",
      stats: "/api/stats"
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Library API Server running on http://localhost:${PORT}`);
  console.log(`📖 Available Endpoints:`);
  console.log(`   GET    /api/books`);
  console.log(`   POST   /api/books`);
  console.log(`   GET    /api/books/:id`);
  console.log(`   PUT    /api/books/:id`);
  console.log(`   DELETE /api/books/:id`);
  console.log(`   GET    /api/members`);
  console.log(`   POST   /api/members`);
  console.log(`   GET    /api/members/:id`);
  console.log(`   PUT    /api/members/:id`);
  console.log(`   DELETE /api/members/:id`);
  console.log(`   POST   /api/members/:id/issue`);
  console.log(`   POST   /api/members/:id/return`);
  console.log(`   GET    /api/stats\n`);
});

module.exports = app;