const express = require('express')
const Product = require( '../models/product.model')


// GET all products

const getProducts = async (req,res)=>{
        try {
        const prod = await Product.find({})
        res.status(200).json(prod)
        
    } catch (error) {
        res.status(400).json({msg: error.message})
    }
}

// GET a single

const getaProduct =  async(req,res)=>{
    try {
        const {id} = req.params
        const prod = await Product.findById(id)
        res.status(200).json(prod)
        
    } catch (error) {
        res.status(400).json({msg: error.message})
    }
}


// CREATE
const createProduct = async (req,res)=>{
    try {
        const prod = await Product.create(req.body)
        res.status(200).json(prod)
        
    } catch (error) {
        res.status(500).json({msg: error.message})
    }
}


// Update

const updateProduct = async (req,res) =>{

    try {
        const {id} = req.params
    
        const produ = await Product.findOneAndUpdate({_id:id}, req.body, {new:true})

        if(!produ){
            return res.status(400).json({msg:"product not found "})
        }

        // since product is updated above
        const updatedProduct = await Product.findById(id)
        res.status(200).json(updatedProduct)

    } catch (error) {
        res.status(404).json({msg:error.message})
    }
    
}

// DELETE
const deleteProduct =  async (req, res) => {
  try {
    const { id } = req.params

    const prod = await Product.findByIdAndDelete(id)

    if (!prod) {
      return res.status(404).json({ msg: "Product not found" })
    }

    res.status(200).json({ msg: "Product deleted successfully" })

  } catch (error) {
    res.status(400).json({ msg: error.message })
  }
}


module.exports =  {getProducts,getaProduct,createProduct,updateProduct,deleteProduct} 