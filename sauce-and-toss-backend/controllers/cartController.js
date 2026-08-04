const Cart = require("../models/Cart");

// Get User Cart
const getCart = async (req, res) => {
  try {
    const userId = req.user._id;

    let cart = await Cart.findOne({ user: userId }).populate("items.pizza");
    if (!cart) {
      cart = { user: userId, items: [] };
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add / Update Item in Cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { pizzaId, size, quantity = 1 } = req.body;

    if (!pizzaId || !size) {
      return res.status(400).json({ message: "pizzaId aur size dono required hain" });
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      // Pehla cart bana rahe hain is user ke liye
      cart = await Cart.create({
        user: userId,
        items: [{ pizza: pizzaId, size, quantity }],
      });
    } else {
      // Match ab pizza + size dono ke basis par hoga
      const itemIndex = cart.items.findIndex(
        (item) => item.pizza.toString() === pizzaId && item.size === size
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += Number(quantity);

        // Agar quantity 0 ya usse kam ho jaye to item cart se hata do
        if (cart.items[itemIndex].quantity <= 0) {
          cart.items.splice(itemIndex, 1);
        }
      } else {
        // Naya item tabhi push karo jab quantity positive ho
        if (Number(quantity) > 0) {
          cart.items.push({ pizza: pizzaId, size, quantity });
        }
      }

      await cart.save();
    }

    const updatedCart = await Cart.findOne({ user: userId }).populate("items.pizza");
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Remove Item from Cart
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { pizzaId } = req.params;
    const { size } = req.query; // optional: specific size remove karne ke liye

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    if (size) {
      // Sirf specific size wala item hatao
      cart.items = cart.items.filter(
        (item) => !(item.pizza.toString() === pizzaId && item.size === size)
      );
    } else {
      // Purana behavior: us pizza ke saare sizes hata do
      cart.items = cart.items.filter(
        (item) => item.pizza.toString() !== pizzaId
      );
    }

    await cart.save();
    const updatedCart = await Cart.findOne({ user: userId }).populate("items.pizza");
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getCart, addToCart, removeFromCart };