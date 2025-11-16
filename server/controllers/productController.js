const Product = require("../models/Product")

const getAllProduct = async (req, res) => {
    const products = await Product.find().lean()
    if (!products) {
        return res.status(400).json({ message: "No products found" })
    }
    res.json(products)
}

const getProductById = async (req, res) => {
    const { id } = req.params
    const product = await Product.findById(id).lean()
    if (!product) {
        return res.status(400).json({ message: "No product found" })
    }
    res.json(product)
}

const createNewProduct = async (req, res) => {
    const { name, price, img, rating , category} = req.body
    if (!name || !price) {
        return res.status(400).json({ message: 'Name and price are required' })
    }
    const product = await Product.create({ name, price, img, rating, category })
    if (product) {
        return res.status(201).json({ message: 'New product created' })
    } else {
        return res.status(400).json({ message: 'Invalid product' })
    }
}

const deleteProduct = async (req, res) => {
    const { id } = req.params
    const product = await Product.findById(id).exec()
    if (!product) {
        return res.status(400).json({ message: 'Product not found' })
    }
    const result = await product.deleteOne()
    const reply = `Product '${product.name}' ID ${product._id} deleted`
    res.json(reply)
}

const updateProduct = async (req, res) => {
    const { _id, name, price, img, rating, category } = req.body
    if (!_id || !name || !price) {
        return res.status(400).json({ message: 'fields are required' })
    }
    const product = await Product.findById(_id).exec()
    if (!product) {
        return res.status(400).json({ message: 'Product not found' })
    }
    product.name = name
    product.price = price
    product.img = img
    product.rating = rating
    product.category = category
    const updatedProduct = await product.save()
    res.json(`'${updatedProduct.name}' updated`)

}

const updateProductInStock = async (req, res) => {
    const { id } = req.params
    const product = await Product.findById(id).exec()
    if (!product) {
        return res.status(400).json({ message: 'Product not found' })
    }
    product.inStock = !product.inStock
    const updatedProduct = await product.save()
    res.json(`'${updatedProduct.name}' updated`)
}
module.exports = {
    getAllProduct,
    getProductById,
    createNewProduct,
    deleteProduct,
    updateProduct,
    updateProductInStock
}