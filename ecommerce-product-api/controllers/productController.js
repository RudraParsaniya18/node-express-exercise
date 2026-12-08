const Product = require("../models/productModel");

// Create Product
const createProduct = async (req, res) => {

    try {

        const { name, description, price, stock, category } = req.body;

        const newProduct = new Product({
            name,
            description,
            price,
            stock,
            category
        });

        await newProduct.save();￼


        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });

    }
};

module.exports = { createProduct };