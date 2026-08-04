const express = require("express");
const router = express.Router();
const { getCart, addToCart, removeFromCart } = require("../controllers/cartController");
const { protect } = require("../src/middlewares/authMiddleware"); // Path apne structure ke hisab se check kar lena

// Cart Routes (Protected)
router.get("/", protect, getCart);
router.post("/add", protect, addToCart);
router.delete("/remove/:pizzaId", protect, removeFromCart);

module.exports = router;