const express = require("express")
const { getAllProduct, getProductById, createNewProduct, deleteProduct, updateProduct, updateProductInStock } = require("../controllers/productController")
const router = express.Router()
const verifyJWT = require("../middleware/verifyJWT")

//middleware - login, register
router.use(verifyJWT)

router.get("/",getAllProduct)
router.get("/:id",getProductById)
router.post("/",createNewProduct)
router.delete("/:id",deleteProduct)
router.put("/",updateProduct)
router.put("/:id",updateProductInStock)
module.exports = router