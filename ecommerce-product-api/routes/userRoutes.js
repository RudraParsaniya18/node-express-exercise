const express = require("express");

const router = express.Router();

const { registerUser, loginUser } = require("../controllers/userController");

// Register user
router.post("/register", registerUser);


// Login user
router.post("/login", loginUser);

module.exports = router;

const protect = require("../middleware/authMiddleware");

router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "User are authorized",
        user: req.user
    });
});
