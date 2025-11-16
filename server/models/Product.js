const mongoose = require("mongoose")
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    inStock: {
        type: Boolean,
        default: true
    },
    img: {
        type: String
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        default:0
    },
    category:{
        type:String
    }
}, {
    timestamps: true
})

module.exports = mongoose.model("Product", productSchema)