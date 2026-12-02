const mongoose = require('mongoose');

const stockHistorySchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ['IN', 'OUT'],
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    previousStock: {
        type: Number,
        required: true
    },

    newStock: {
        type: Number,
        required: true
    },

    date: {
        type: String,
        default: Date.now
    },

    remarks: {
        type: String
    },

    id: {
        type: String,
        unique: true
    }
});

const StockHistory = mongoose.model('StockHistory', stockHistorySchema);

module.exports = StockHistory;