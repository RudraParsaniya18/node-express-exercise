
const express = require("express");

const router = express.Router();

const { registerUser, loginUser } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");

const authorizeAdmin = require("../middleware/roleMiddleware");

// Register user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Protected profile route
router.get("/profile", protect, (req, res) => {

    res.status(200).json({
        message: "User is authorized",
        user: req.user
    });

});

// Admin-only route
router.get("/admin-dashboard", protect, authorizeAdmin, (req, res) => {

    res.status(200).json({
        message: "Welcome Admin"
    });

});

module.exports = router;
