/**
 * Data Store (In-Memory Database)
 * Since Project 2 does not require a real database yet,
 * we store data here in memory — like a fake database.
 * When the server restarts, this resets. That is fine for now.
 *
 * In a real project (Project 3+), this would be replaced
 * with MongoDB or PostgreSQL.
 */

const users = [
  {
    id: 1,
    name: "Arjun Sharma",
    email: "arjun@decodelabs.tech",
    age: 22,
    role: "admin",
    createdAt: "2026-05-01T10:00:00.000Z",
  },
  {
    id: 2,
    name: "Priya Mehta",
    email: "priya@decodelabs.tech",
    age: 24,
    role: "user",
    createdAt: "2026-05-10T14:30:00.000Z",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@decodelabs.tech",
    age: 21,
    role: "moderator",
    createdAt: "2026-05-15T09:00:00.000Z",
  },
];

const products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    price: 3500,
    category: "electronics",
    stock: 15,
    createdAt: "2026-05-01T10:00:00.000Z",
  },
  {
    id: 2,
    name: "Clean Code Book",
    price: 750,
    category: "books",
    stock: 30,
    createdAt: "2026-05-05T11:00:00.000Z",
  },
  {
    id: 3,
    name: "Dev T-Shirt",
    price: 499,
    category: "clothing",
    stock: 50,
    createdAt: "2026-05-12T15:00:00.000Z",
  },
];

// Auto-incrementing ID counters
let nextUserId = 4;
let nextProductId = 4;

module.exports = {
  users,
  products,
  getNextUserId: () => nextUserId++,
  getNextProductId: () => nextProductId++,
};
