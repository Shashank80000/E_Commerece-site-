let express = require('express');
let app = express();
const bodyParser = require("body-parser");
const db = require("./db");  
app.use(express.json());



// app.use(bodyParser.json());

const PORT = 5000;

// ADD PRODUCT
app.post("/api/products", (req, res) => {
   console.log("Received data:", req.body);
  const { name, sku, price, image, description } = req.body;

  const sql = `INSERT INTO Product (name, sku, price, image, description) VALUES (?, ?, ?, ?, ?)`;
  console.log(sql);

  const values = [name, sku, price, image, description];

  db.query(sql, values, (err, result) => {
    if (err) {
     
      console.error("Database query error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: "Product added successfully", productId: result.insertId });
  });
});



// UPDATE PRODUCT
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, sku, price, image, description } = req.body;

  const sql = `UPDATE Product SET name = ?, sku = ?, price = ?, image = ?, description = ?, updated_at = NOW() WHERE id = ?`;
  db.query(sql, [name, sku, price, image, description, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: " Product not found" });
    }
    res.json({ message: " Product updated successfully" });
  });
});




//  DELETE PRODUCT
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM Product WHERE id = ?`;
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: " Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  });
});

// GET product
app.get("/api/products", (req, res) => {
  const sql = `SELECT * FROM Product`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

 
// GET product by id
app.get("/api/products/:id", (req, res) => {
     const { id } = req.params;

  const sql = `SELECT * FROM Product where id = ?`;

  db.query(sql, id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
   res.json({
  status: 200,
  message: "success",
  value: results[0]
});

  });
});

// some thing new i am trying to do
app.post("/api/cart", (req, res) => {
   console.log("Received data:", req.body);
  const { name, sku, price, image, description } = req.body;

  const sql = `INSERT INTO Product (name, sku, price, image, description) VALUES (?, ?, ?, ?, ?)`;
  console.log(sql);

  const values = [name, sku, price, image, description];

  db.query(sql, values, (err, result) => {
    if (err) {
     
      console.error("Database query error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: "Product added successfully", productId: result.insertId });
  });
});

app.get("/api/cart", (req, res) => {
  const sql = `SELECT * FROM Product`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});





// Start server
app.listen( PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

