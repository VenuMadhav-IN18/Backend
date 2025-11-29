import mongoose from "mongoose";
import Product from "./models/Product.js";
import { localImages } from "./localImages.js";
import { faker } from "@faker-js/faker";

// MongoDB Connection
mongoose.connect("mongodb+srv://venumadhavjidugu_db_user:StrongPass123!@cluster0.spxdw20.mongodb.net/ecommerce")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

let finalProducts = [];

localImages.forEach((imgPath, index) => {
  const category = faker.commerce.department(); // auto random category

  finalProducts.push({
    name: faker.commerce.productName(),          // auto product name
    price: faker.commerce.price({ min: 499, max: 10000 }), // auto price
    category: category,
    description: faker.commerce.productDescription(), // auto short desc
    deepdesc: faker.lorem.paragraphs(2),          // auto deep description
    img: imgPath
  });
});

const insertProducts = async () => {
  await Product.deleteMany();
  await Product.insertMany(finalProducts);
  console.log("🔥 Auto-generated all products successfully!");
  mongoose.connection.close();
};

insertProducts();
