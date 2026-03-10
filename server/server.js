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

app.get("/transactions", (req, res) => {
  db.all("SELECT * FROM transactions", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post("/transactions", (req, res) => {
  const { date, amount, category, description } = req.body;

  const sql = `
    INSERT INTO transactions (date, amount, category, description)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [date, amount, category, description], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    res.json({
      id: this.lastID,
      date,
      amount,
      category,
      description
    });
  });
});
app.listen(3001, () => {
  console.log("Server running on port 3001");
});