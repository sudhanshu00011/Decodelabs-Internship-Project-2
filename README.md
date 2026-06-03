# 🚀 DecodeLabs — Project 2: Backend API Development
**Industrial Training Kit | Batch 2026 | Full Stack Development**

---

## 📌 What This Project Does

This is a fully working **REST API** built with **Node.js + Express**.

Think of an API like a waiter in a restaurant:
- You (the frontend / user) place an **order** (a request)
- The waiter (API) takes it to the **kitchen** (server/database)
- The kitchen prepares it and the waiter brings back your **food** (response)

This API manages two resources: **Users** and **Products**.

---

## ✅ Project Requirements — All Completed

| Requirement | Status |
|---|---|
| Create API endpoints (GET) | ✅ Done |
| Create API endpoints (POST) | ✅ Done |
| Handle user input and responses | ✅ Done |
| Validate basic data | ✅ Done |
| Proper HTTP status codes | ✅ Done (200, 201, 400, 404, 409, 500) |
| Error handling | ✅ Done |

---

## 📁 Project Structure

```
decodelabs-project2/
│
├── server.js              ← Main entry point. Starts the server.
│
├── routes/
│   ├── health.js          ← GET /api/health  (Is the server alive?)
│   ├── users.js           ← GET + POST /api/users
│   └── products.js        ← GET + POST /api/products
│
├── middleware/
│   ├── logger.js          ← Logs every request with timestamp
│   └── requestId.js       ← Gives every request a unique ID
│
├── validators/
│   └── index.js           ← The "Gatekeeper" — validates all input
│
├── data/
│   └── store.js           ← In-memory data store (fake database)
│
└── README.md              ← This file
```

---

## 🛠️ How to Run

**Step 1:** Make sure Node.js is installed on your computer.
```bash
node --version   # Should show v16 or higher
```

**Step 2:** Install the required packages.
```bash
npm install
```

**Step 3:** Start the server.
```bash
npm start
```

You should see:
```
🚀 DecodeLabs API is running on http://localhost:3000
```

---

## 🔗 All API Endpoints

### 🟢 Health Check
| Method | URL | What it does |
|---|---|---|
| GET | `/api/health` | Check if the server is running |

---

### 👤 Users
| Method | URL | What it does |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get one user by their ID |
| POST | `/api/users` | Create a new user |

**Optional filters for GET /api/users:**
```
/api/users?search=arjun       → Search by name
/api/users?role=admin         → Filter by role
```

**Body for POST /api/users:**
```json
{
  "name": "Riya Patel",
  "email": "riya@example.com",
  "age": 23,
  "role": "user"
}
```

---

### 📦 Products
| Method | URL | What it does |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get one product by ID |
| POST | `/api/products` | Add a new product |

**Optional filters for GET /api/products:**
```
/api/products?category=electronics   → Filter by category
/api/products?minPrice=500            → Products above ₹500
/api/products?maxPrice=2000           → Products below ₹2000
/api/products?search=keyboard         → Search by name
```

**Body for POST /api/products:**
```json
{
  "name": "USB-C Hub",
  "price": 1999,
  "category": "electronics",
  "stock": 20
}
```

---

## 📬 HTTP Status Codes Used

| Code | Meaning | When it's sent |
|---|---|---|
| `200` | OK | Successful GET request |
| `201` | Created | Successful POST (new item made) |
| `400` | Bad Request | Invalid or missing input |
| `404` | Not Found | ID doesn't exist |
| `409` | Conflict | Email already registered |
| `500` | Server Error | Something crashed on the server |

---

## 🛡️ Validation Rules

### For Users:
- `name` → Required. Must be 2–50 characters of text.
- `email` → Required. Must be a valid email format.
- `age` → Required. Must be a number between 1 and 120.
- `role` → Required. Must be one of: `admin`, `user`, `moderator`.

### For Products:
- `name` → Required. Must be at least 2 characters.
- `price` → Required. Must be a non-negative number.
- `category` → Required. Must be: `electronics`, `clothing`, `food`, `books`, or `other`.
- `stock` → Required. Must be a whole number (not negative).

---

## 🔍 Example: What Happens When Validation Fails

**Request:**
```json
POST /api/users
{
  "name": "A",
  "email": "not-an-email",
  "age": 200
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation failed",
  "issues": [
    "'name' must be at least 2 characters long",
    "'email' must be a valid email address (e.g., user@example.com)",
    "'age' must be between 1 and 120 — that's a human limit!",
    "'role' is required"
  ]
}
```

---

## 💡 Key Concepts Applied (from DecodeLabs Training)

| Concept | Where It's Used |
|---|---|
| **IPO Model** (Input → Process → Output) | Every route: receives request → processes it → sends response |
| **HTTP Methods** (GET / POST) | `routes/users.js` and `routes/products.js` |
| **RESTful Naming** | Resources are nouns: `/users`, `/products` — not `/getUsers` |
| **The Gatekeeper Rule** | `validators/index.js` — never trust the client |
| **Status Codes** | Correct codes for every scenario (201, 404, 409, etc.) |
| **JSON** | All requests and responses use JSON format |
| **Error Handling** | Global error handler in `server.js` |

---

## 🧑‍💻 Built By
**Full Stack Intern — DecodeLabs Batch 2026**
Powered by DecodeLabs | Greater Lucknow, India

> *"Build with Integrity. Validate Everything. Communicate Clearly. Respect the Architecture."*
> — DecodeLabs Project 2
