const mongoose = require("mongoose");

// Define Product Schema
const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    stock: {
        type: Number,
        required: true,
        default: 0
    },

    category: {
        type: String,
        required: true
    }

});

// Create Product Model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;