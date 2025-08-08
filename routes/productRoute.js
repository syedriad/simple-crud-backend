
const express = require('express')
const { getProducts, getaProduct, createProduct, updateProduct, deleteProduct } = require ('../controller/productController')

const router = express.Router()

// get all products

router.get('/', getProducts)

// get a single product

router.get('/', getaProduct)

// Post a new product

router.post('/', createProduct)

// update a product

router.put('/:id', updateProduct)

// delete a product

router.delete('/:id', deleteProduct)

module.exports = router