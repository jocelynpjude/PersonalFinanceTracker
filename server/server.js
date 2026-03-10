const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./finance.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      amount REAL,
      category TEXT,
      description TEXT
    )
  `);
});

app.get("/", (req, res) => {
  res.send("Finance API running");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});