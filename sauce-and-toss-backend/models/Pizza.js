// models/Pizza.js
const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  
  // 👈 FIX HERE: price can be either a Number (for sides) or an Object (for pizzas with sizes)
  price: { 
    type: mongoose.Schema.Types.Mixed, 
    required: true 
  },

  image: { type: String, required: true },
  category: { type: String, required: true },
  isVeg: { type: Boolean, default: true },
  isBestSeller: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5 }
});

module.exports = mongoose.model("Pizza", pizzaSchema);