const mongoose = require("mongoose")
const BasketsProductsSchema = require("./subSchema/BasketsProduct")
const basketSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    products: {
        type: [BasketsProductsSchema],
    },
}, {
    timestamps: true
})

module.exports = mongoose.model("Basket", basketSchema)