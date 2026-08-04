const jwt = require("jsonwebtoken");
const User = require("../../models/User");// Aapka User model path

const protect = async (req, res, next) => {
  try {
    // 1. Token ko httpOnly cookie se nikalna (ya agar aap headers me bhej rahe hain)
    const token = req.cookies.token; // Ensure cookie-parser is used in server.js

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token provided" });
    }

    // 2. Token ko verify karna
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. User ko database se dhoondna (password ko chhod kar) aur req.user me attach karna
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found with this token" });
    }

    next(); // Agle controller par bhej do
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

module.exports = { protect };