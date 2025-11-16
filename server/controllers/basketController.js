const Basket = require("../models/Basket")

const getAllProduct = async (req, res) => {
    const userId = req.user._id
    console.log(userId)
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    let basket = await Basket.findOne({ userId }).populate("products.productId").lean()
    if (!basket) {
        basket = await Basket.create({ userId })
    }
    res.json(basket.products)
}

const addProduct = async (req, res) => {
    const userId = req.user._id
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    const { id } = req.params
    let basket = await Basket.findOne({ userId }).exec()
    if (!basket) {
        basket = await Basket.create({ userId })
    }
    let existProduct = basket.products.find((product) => {
        return id == product.productId.toString()
    })
    if (existProduct) {
        existProduct.count += 1
    }
    else {
        basket.products.push({ productId: id, count: 1 })
    }
    basket = await basket.save();
    res.json(basket)
}
const deleteProduct = async (req, res) => {
    const userId = req.user._id
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    const { id } = req.params
    let basket = await Basket.findOne({ userId }).exec()////let////exec()
    const newBasket = basket.products.filter((product) => {
        return id != product.productId.toString()/////toString()
    })
    basket.products = newBasket//////להוסיף
    basket = await basket.save();////basket////newBasket
    res.json(basket)
}

const clearBasket = async (req, res) => {
    const userId = req.user._id
    const { id } = req.params
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    let basket = await Basket.findOne({ userId }).exec()//let////exec()
    basket.products = []
    basket = await basket.save();
    res.json(basket)
}

const plusProduct = async (req, res) => {
    const userId = req.user._id
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    const { id } = req.params
    let basket = await Basket.findOne({ userId }).exec()///let///exec()
    let product = basket.products.find((p) => {//let
        return id == p.productId.toString()////toString()//==//p
    })
    product.count += 1
    basket = await basket.save();
    res.json(basket)
}
const minusProduct = async (req, res) => {
    const userId = req.user._id
    if (!userId)
        return res.status(401).json({ message: "Unauthorized" })
    const { id } = req.params
    let basket = await Basket.findOne({ userId }).exec()///let///exec()
    let product = basket.products.find((product) => {///let
        return id === product.productId.toString()////toString()
    })
    if (product.count > 1)
        product.count -= 1
    else {
        const newBasket = basket.products.filter((product) => {
            return id != product.productId.toString()/////toString()
        })
        basket.products = newBasket//////להוסיף
    }
    basket = await basket.save();
    res.json(basket.products)
}
module.exports = {
    getAllProduct,
    addProduct,
    deleteProduct,
    clearBasket,
    plusProduct,
    minusProduct
}