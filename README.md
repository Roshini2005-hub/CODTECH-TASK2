# 📚 Library Management REST API

**CODTECH Internship - Task 2**  
**Name:** RESTful API Development  
**Tech Stack:** Node.js, Express.js

---

## 🚀 Setup & Run

```bash
# Step 1: Go into the project folder
cd task2

# Step 2: Install dependencies
npm install

# Step 3: Start the server
npm start

# For development with auto-reload:
npm run dev
```

Server runs at: **http://localhost:3000**

---

## 📁 Project Structure

```
task2/
├── server.js              # Entry point
├── package.json
├── models/
│   └── database.js        # In-memory data store
├── controllers/
│   ├── bookController.js  # Book CRUD logic
│   └── memberController.js# Member CRUD logic
├── routes/
│   ├── books.js           # Book routes
│   └── members.js         # Member routes
└── middleware/
    └── logger.js          # Request logging
```

---

## 📖 BOOK Endpoints

### GET /api/books
Get all books. Supports optional query filters:
- `?genre=Fiction`
- `?author=Orwell`
- `?available=true`
- `?search=gatsby`

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [ { "id": "1", "title": "The Great Gatsby", ... } ]
}
```

---

### GET /api/books/:id
Get a single book by ID.

**Response:**
```json
{
  "success": true,
  "data": { "id": "1", "title": "The Great Gatsby", "author": "F. Scott Fitzgerald", ... }
}
```

---

### POST /api/books
Create a new book.

**Request Body:**
```json
{
  "title": "Harry Potter",
  "author": "J.K. Rowling",
  "genre": "Fantasy",
  "isbn": "978-0439708180",
  "year": 1997,
  "quantity": 4
}
```

**Required fields:** `title`, `author`, `isbn`

**Response:** `201 Created`
```json
{ "success": true, "message": "Book created successfully", "data": { ... } }
```

---

### PUT /api/books/:id
Update an existing book.

**Request Body (any fields):**
```json
{
  "quantity": 10,
  "genre": "Classic Fiction"
}
```

---

### DELETE /api/books/:id
Delete a book by ID.

---

## 👤 MEMBER Endpoints

### GET /api/members
Get all members.

### GET /api/members/:id
Get a single member by ID.

### POST /api/members
Register a new member.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9999999999",
  "membershipType": "Premium"
}
```

**Required fields:** `name`, `email`

### PUT /api/members/:id
Update member details.

### DELETE /api/members/:id
Delete a member.

### POST /api/members/:id/issue
Issue a book to a member.

**Request Body:**
```json
{ "bookId": "book-uuid-here" }
```

### POST /api/members/:id/return
Return a book from a member.

**Request Body:**
```json
{ "bookId": "book-uuid-here" }
```

---

## 📊 Stats Endpoint

### GET /api/stats
Returns library statistics.

```json
{
  "success": true,
  "data": {
    "totalBooks": 3,
    "availableBooks": 2,
    "totalMembers": 1,
    "totalTransactions": 0
  }
}
```

---

## 🧪 Test with curl

```bash
# Get all books
curl http://localhost:3000/api/books

# Add a new book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","isbn":"978-0340960196","genre":"Sci-Fi","quantity":3}'

# Get stats
curl http://localhost:3000/api/stats
```

---

## 🛠️ CRUD Operations Summary

| Operation | Books | Members |
|-----------|-------|---------|
| Create    | POST /api/books | POST /api/members |
| Read All  | GET /api/books | GET /api/members |
| Read One  | GET /api/books/:id | GET /api/members/:id |
| Update    | PUT /api/books/:id | PUT /api/members/:id |
| Delete    | DELETE /api/books/:id | DELETE /api/members/:id |

---

*CODTECH Internship Task 2 - RESTful API Development*