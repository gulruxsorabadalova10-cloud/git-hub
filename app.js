const express = require("express");
const morgan = require("morgan");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Fake database
let users = [
  { id: 1, name: "Ali", age: 25 },
  { id: 2, name: "Vali", age: 30 }
];

// Logger middleware (custom)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.send("Server ishlayapti 🚀");
});

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// GET single user
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User topilmadi" });
  }

  res.json(user);
});

// CREATE user
app.post("/users", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Name va age kerak" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    age
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE user
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User topilmadi" });
  }

  const { name, age } = req.body;

  if (name) user.name = name;
  if (age) user.age = age;

  res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User topilmadi" });
  }

  const deletedUser = users.splice(index, 1);
  res.json(deletedUser);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route topilmadi" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server xatosi" });
});

// Server start
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi`);
});
