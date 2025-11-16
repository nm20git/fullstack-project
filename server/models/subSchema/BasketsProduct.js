const mongoose = require("mongoose");
const BasketsProductsSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    count: {
        type: Number,
        default: 1
    },
    comments: String
}, {
    timestamps: true
})
module.exports = BasketsProductsSchema 