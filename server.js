import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Product from "./models/Product.js";

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://venumadhavjidugu_db_user:StrongPass123!@cluster0.spxdw20.mongodb.net/ecommerce")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// API: Get All Products
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ⭐ API: Get Single Product by ID
app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: "Invalid Product ID" });
  }
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
