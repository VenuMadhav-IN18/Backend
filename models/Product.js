import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  img: String,
  category: String,
  description: String,
  deepdesc:String,
});

export default mongoose.model("Product", productSchema);
