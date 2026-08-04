// routes/pizzaRoutes.js
const express = require("express");
const router = express.Router();
const Pizza = require("../models/Pizza");

// @route   GET /api/pizzas
// @desc    Get all pizzas
router.get("/", async (req, res) => {
  try {
    const pizzas = await Pizza.find({});
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   POST /api/pizzas
// @desc    Add a new pizza (For initial database seeding)
router.post("/", async (req, res) => {
  try {
    const newPizza = new Pizza(req.body);
    const savedPizza = await newPizza.save();
    res.status(201).json(savedPizza);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;