const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
const userRoutes = require("./routes/users");
const contactRoutes = require("./routes/contact");

app.use("/api/users", userRoutes);
app.use("/api/contact", contactRoutes);

async function loadUsers() {
  const res = await fetch("http://localhost:5000/api/users");
  const users = await res.json();
  renderUsers(users);
}

document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
});

function renderUsers(users) {
  const tbody = document.getElementById("usersTbody");

  tbody.innerHTML = "";

  users.forEach((u, i) => {
    tbody.innerHTML += `
      <tr>
        <td>
          <span class="user-avatar-sm">👤</span>
          <span class="user-name-cell">${u.name}</span>
        </td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>${u.plan}</td>
        <td>${u.status}</td>
        <td>${u.joined}</td>
        <td>
          <button onclick="editUser(${i})">Edit</button>
          <button onclick="deleteUser(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}
// ================= MONGODB ATLAS CONNECTION =================
mongoose.connect(
  "mongodb+srv://admin:admin123@cluster0.k8fqdkt.mongodb.net/dalics?retryWrites=true&w=majority"
)
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// ================= SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});