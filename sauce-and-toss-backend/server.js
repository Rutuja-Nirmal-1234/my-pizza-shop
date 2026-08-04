// server.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db.js");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes"); // 👈 Auth Routes imported here
const cartRoutes = require("./routes/cartRoutes");

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173", // 👈 Frontend Vite port
    credentials: true, // 👈 Required for httpOnly cookies
  })
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/pizzas", require("./routes/pizzaRoutes"));
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.send("Sauce & Toss API is Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});