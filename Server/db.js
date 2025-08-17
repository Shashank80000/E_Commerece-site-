const mysql = require("mysql2");

// Create connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // 👉 change if you use another MySQL user
  password: "ishu",        // 👉 add your MySQL password if needed
  database: "StoreDB"  // 👉 make sure this DB exists
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error(" MySQL Connection Failed: ", err.message);
  } else {
    console.log(" MySQL Connected");
  }
});

module.exports = db;
