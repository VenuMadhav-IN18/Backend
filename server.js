import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Product from "./models/Product.js";
import authRoutes from "./routes/auth.js";

const app = express();

// ✅ Middleware
app.use(express.json());

import cors from "cors";

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://uni-cart-frontend.vercel.app",
    "https://uni-cart-frontend-git-main-venumadhav-in18s-projects.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// Serve static files (optional – images)
app.use(express.static("./"));

app.use("/api/auth", authRoutes);

// MongoDB connection
const mongoURI = process.env.MONGODB_URI;
mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// APIs
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch {
    res.status(500).json({ message: "Invalid Product ID" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
