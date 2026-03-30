const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// DB connection
const db = mysql.createConnection({
  host: "mysql",
  user: "root",
  password: "root123",
  database: "testdb"
});

// connect
db.connect(err => {
  if (err) {
    console.log("DB connection failed ❌");
  } else {
    console.log("Connected to MySQL ✅");

    // create table if not exists
    db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100)
      )
    `);
  }
});

// API: add user
app.post("/add-user", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err) => {
      if (err) return res.send("Error inserting data");
      res.send("User added successfully ✅");
    }
  );
});

// API: get users
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.send("Error fetching data");
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});
