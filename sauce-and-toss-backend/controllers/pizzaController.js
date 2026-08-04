const Pizza = require("../models/Pizza");

// @desc    Get all pizzas
// @route   GET /api/pizzas
const getPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({});
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get single pizza by ID
// @route   GET /api/pizzas/:id
const getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) {
      return res.status(404).json({ message: "Pizza not found" });
    }
    res.status(200).json(pizza);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Add a new pizza (For initial database seeding)
// @route   POST /api/pizzas
const createPizza = async (req, res) => {
  try {
    const newPizza = new Pizza(req.body);
    const savedPizza = await newPizza.save();
    res.status(201).json(savedPizza);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getPizzas,
  getPizzaById,
  createPizza,
};