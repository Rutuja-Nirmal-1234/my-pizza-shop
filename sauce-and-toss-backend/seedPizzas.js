// seedPizzas.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Pizza = require("./models/Pizza");

dotenv.config();

const samplePizzas = [
  // --- VEG PIZZAS ---
  {
    name: "Margherita Classic",
    description: "Traditional Italian delight with 100% real mozzarella cheese & fresh basil.",
    price: { S: 199, M: 349, L: 549 },
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    name: "Farmhouse Delight",
    description: "Combination of fresh onion, crisp capsicum, juicy tomatoes & grilled mushroom.",
    price: { S: 249, M: 449, L: 699 },
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Peppy Paneer",
    description: "Flavorful paneer cubes, crisp capsicum, and spicy red paprika with cheese sauce.",
    price: { S: 269, M: 489, L: 729 },
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.6,
  },
  {
    name: "Mexican Green Wave",
    description: "Mexican herbs seasoned onion, capsicum, tomato & jalapeno for a spicy punch.",
    price: { S: 259, M: 469, L: 709 },
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.5,
  },
  {
    name: "Double Cheese Margherita",
    description: "Loaded with extra liquid cheese and shredded mozzarella over signature tomato sauce.",
    price: { S: 229, M: 399, L: 619 },
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Veggie Supreme",
    description: "Black olives, grilled mushrooms, pepper, onion, juicy corn, and jalapeno.",
    price: { S: 289, M: 519, L: 769 },
    image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.7,
  },
  {
    name: "Paneer Tikka Special",
    description: "Tandoori paneer marinated in spicy tikka sauce, red onion, & coriander.",
    price: { S: 279, M: 499, L: 749 },
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.6,
  },
  {
    name: "Corn & Cheese Delight",
    description: "Simple yet iconic combination of sweet golden corn and extra mozzarella.",
    price: { S: 189, M: 329, L: 519 },
    image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.4,
  },
  {
    name: "Truffle Mushroom Gourmet",
    description: "Sauted wild mushrooms drizzled with aromatic truffle oil and aged parmesan.",
    price: { S: 319, M: 589, L: 849 },
    image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
    isVeg: true,
    isBestSeller: false,
    rating: 4.8,
  },

  // --- CHEESE BURST CATEGORY ---
  {
    name: "Cheese Burst Special",
    description: "Crust oozing with hot molten cheddar cheese, topped with golden corn & green paprika.",
    price: { S: 299, M: 539, L: 789 },
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80",
    category: "CheeseBurst",
    isVeg: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Ultimate Cheese Overload",
    description: "Four cheese blend with molten liquid crust, mozzarella, cheddar & gouda.",
    price: { S: 329, M: 579, L: 829 },
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    category: "CheeseBurst",
    isVeg: true,
    isBestSeller: true,
    rating: 4.9,
  },

  // --- NON-VEG PIZZAS ---
  {
    name: "Fiery Pepperoni Feast",
    description: "Loaded with double spicy pepperoni slices, mozzarella cheese & chili flakes.",
    price: { S: 299, M: 529, L: 799 },
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    name: "BBQ Smoked Chicken",
    description: "Grilled BBQ chicken breast, red onions, fresh cilantro & smoked cheddar.",
    price: { S: 329, M: 579, L: 849 },
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Chicken Tikka Supreme",
    description: "Indian spices marinated chicken tikka, capsicum, onion & green chilies.",
    price: { S: 319, M: 559, L: 829 },
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: false,
    rating: 4.7,
  },
  {
    name: "Chicken Sausage Delight",
    description: "Juicy chicken sausages topped with sweet corn and extra garlic butter.",
    price: { S: 279, M: 489, L: 729 },
    image: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: false,
    rating: 4.5,
  },
  {
    name: "Non-Veg Supreme",
    description: "Supreme combination of chicken pepperoni, BBQ chicken, sausage & mushrooms.",
    price: { S: 349, M: 629, L: 899 },
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Spicy Meatball Blast",
    description: "Handcrafted chicken meatballs, spicy peri-peri sauce, and jalapeno peppers.",
    price: { S: 329, M: 589, L: 859 },
    image: "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: false,
    rating: 4.6,
  },
  {
    name: "Chicken Dominator",
    description: "Loaded with double BBQ chicken, spicy chicken & chicken sausage.",
    price: { S: 369, M: 659, L: 929 },
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Peri Peri Chicken Rush",
    description: "Spicy African peri-peri sauce, grilled chicken strips, and red paprika.",
    price: { S: 309, M: 549, L: 799 },
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: false,
    rating: 4.7,
  },
  {
    name: "Butter Chicken Special",
    description: "Rich makhani gravy sauce, succulent butter chicken chunks & capsicum.",
    price: { S: 329, M: 579, L: 849 },
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
    isVeg: false,
    isBestSeller: true,
    rating: 4.8,
  },

  // --- SIDES & DRINKS CATEGORY ---
  {
    name: "Stuffed Garlic Breadsticks",
    description: "Freshly baked garlic bread filled with creamy cheese & sweet corn.",
    price: 149,
    image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    isVeg: true,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    name: "Cheesy Dip & Herbs",
    description: "Signature creamy jalapeno & cheddar cheese dip for your crusts.",
    price: 35,
    image: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    isVeg: true,
    isBestSeller: false,
    rating: 4.9,
  },
  {
    name: "Chilled Pepsi (500ml)",
    description: "Refreshing chilled carbonated beverage to complement your hot pizza slice.",
    price: 60,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    isVeg: true,
    isBestSeller: false,
    rating: 4.9,
  },
  {
    name: "Choco Lava Cake",
    description: "Warm, gooey chocolate cake with a molten liquid chocolate center.",
    price: 109,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    isVeg: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: "Paneer Pocket Parcels",
    description: "Crispy baked dough pockets stuffed with spicy paneer tikka and mint mayo.",
    price: 129,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    isVeg: true,
    isBestSeller: false,
    rating: 4.6,
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connecting for Seeding...");

    await Pizza.deleteMany();
    console.log("Old database cleared.");

    await Pizza.insertMany(samplePizzas);
    console.log("✅ All Pizzas, Cheese Bursts & Sides successfully inserted into MongoDB!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

seedData();