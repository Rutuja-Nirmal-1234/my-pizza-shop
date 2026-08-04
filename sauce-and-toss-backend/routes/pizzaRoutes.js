const express = require("express");
const router = express.Router();
const {
  getPizzas,
  getPizzaById,
  createPizza,
} = require("../controllers/pizzaController");

// @route   GET /api/pizzas
router.get("/", getPizzas);

// @route   GET /api/pizzas/:id (Single pizza fetch karne ke liye)
router.get("/:id", getPizzaById);

// @route   POST /api/pizzas
router.post("/", createPizza);

module.exports = router;