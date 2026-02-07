// ===== IMPORTS =====
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===== APP SETUP =====
const app = express();
app.use(cors());
app.use(express.json());

// ===== DATABASE =====
mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// ===== SCHEMAS =====
const User = mongoose.model("User", new mongoose.Schema({
    email: String,
    password: String
}));

const Task = mongoose.model("Task", new mongoose.Schema({
    title: String,
    userId: mongoose.Schema.Types.ObjectId
}));

// ===== AUTH MIDDLEWARE =====
function auth(req, res, next) {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ msg: "No token" });

    try {
        const decoded = jwt.verify(token, "secret");
        req.userId = decoded.id;
        next();
    } catch {
        res.status(401).json({ msg: "Invalid token" });
    }
}

// ===== LOGIN API =====
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
        const hash = await bcrypt.hash(password, 10);
        user = await User.create({ email, password: hash });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id }, "secret");
    res.json({ token });
});

// ===== TASK APIs =====
app.get("/tasks", auth, async (req, res) => {
    const tasks = await Task.find({ userId: req.userId });
    res.json(tasks);
});

app.post("/tasks", auth, async (req, res) => {
    const task = await Task.create({
        title: req.body.title,
        userId: req.userId
    });
    res.json(task);
});

// ===== FRONTEND (HTML SERVED FROM BACKEND) =====
app.get("/", (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Task Manager</title>
</head>
<body>
  <h2>Full Stack Task Manager</h2>

  <button onclick="login()">Login</button>
  <button onclick="addTask()">Add Task</button>

  <ul id="tasks"></ul>

<script>
let token = localStorage.getItem("token");

function login() {
  fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "test@test.com",
      password: "1234"
    })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("token", data.token);
    token = data.token;
    alert("Login Successful");
  });
}

function loadTasks() {
  fetch("/tasks", {
    headers: { Authorization: token }
  })
  .then(res => res.json())
  .then(tasks => {
    const ul = document.getElementById("tasks");
    ul.innerHTML = "";
    tasks.forEach(t => {
      const li = document.createElement("li");
      li.innerText = t.title;
      ul.appendChild(li);
    });
  });
}

function addTask() {
  fetch("/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({ title: "New Task" })
  })
  .then(() => loadTasks());
}

if (token) loadTasks();
</script>

</body>
</html>
`);
});

// ===== SERVER =====
app.listen(5000, () =>
    console.log("Server running at http://localhost:5000")
);
