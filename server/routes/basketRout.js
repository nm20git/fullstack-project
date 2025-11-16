const express = require("express")
const verifyJWT = require("../middleware/verifyJWT")
const router = express.Router()
const { getAllProduct, addProduct, deleteProduct, clearBasket, plusProduct, minusProduct } = require("../controllers/basketController")

//middleware - login, register
router.use(verifyJWT)

router.get("/",getAllProduct)
router.post("/:id",addProduct)
router.delete("/:id",deleteProduct)
router.put("/",clearBasket)
router.put("/plus/:id",plusProduct)
router.put("/minus/:id",minusProduct)

module.exports = router