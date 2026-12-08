
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");

const productRoutes = require("./routes/productRoutes");

const app = express();

const PORT = process.env.PORT || 3000;


// Middleware
app.use(express.json());

// User routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("E-Commerce API is running");
});

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
