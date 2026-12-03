const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    categoryId: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    minStock: {
        type: Number,
        required: true,
        min: 0
    },

    description: {
        type: String
    },

    id: {
        type: String,
        unique: true
    }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;