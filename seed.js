import mongoose from "mongoose";
import Product from "./models/Product.js";
import User from "./models/User.js";
import { localImages } from "./localImages.js";
import { faker } from "@faker-js/faker";
import bcryptjs from "bcryptjs";

// MongoDB Connection
console.log("🔌 Connecting to MongoDB...");
mongoose.connect("mongodb+srv://venumadhavjidugu_db_user:StrongPass123!@cluster0.spxdw20.mongodb.net/ecommerce")
  .then(() => console.log("✅ Connected to MongoDB!"))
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

const createGuestAccount = async () => {
  console.log("🔍 Checking if guest account already exists...");
  
  const guestEmail = "guest@unicart.com";
  const guestPassword = "guest123";
  
  try {
    // Check if guest user already exists
    const existingGuest = await User.findOne({ email: guestEmail });
    
    if (!existingGuest) {
      console.log("👤 Creating guest user...");
      
      // Hash the password
      const hashedPassword = await bcryptjs.hash(guestPassword, 10);
      
      // Create guest user
      const guestUser = new User({
        name: "Guest User",
        email: guestEmail,
        password: hashedPassword
      });
      
      await guestUser.save();
      
      console.log("\n✅ Guest account created successfully!");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("Email: guest@unicart.com");
      console.log("Password: guest123");
      console.log("Name: Guest User");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    } else {
      console.log("✅ Guest account already exists!");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("Email: guest@unicart.com");
      console.log("Password: guest123");
      console.log("Name: Guest User");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    }
    
    console.log("✨ Guest users can now use \"Sign In as Guest\" button!");
  } catch (err) {
    console.error("Error creating guest account:", err);
  }
};

const insertProducts = async () => {
  // await Product.deleteMany();
  // await Product.insertMany(finalProducts);
  console.log("🔥 Auto-generated all products successfully!");
  mongoose.connection.close();
};

const setupDatabase = async () => {
  await createGuestAccount();
  await insertProducts();
};

setupDatabase();
