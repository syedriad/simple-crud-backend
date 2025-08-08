const express = require('express')
const mongoose = require('mongoose')
const Product = require('./models/product.model')
const router = require('./routes/productRoute')
const app = express()

// MIDDLEWARE
app.use(express.json())

// testing routes
app.get('/',(req,res)=>{     

    res.send("Hello Iam learning Backend dude!")
})

// ROUTES
app.use('/api/products', router)

// //  GET ALL
// app.get('/api/products', async (req,res)=>{
//     try {
//         const prod = await Product.find({})
//         res.status(200).json(prod)
        
//     } catch (error) {
//         res.status(400).json({msg: error.message})
//     }
// })

// // GET a single

// app.get('/api/products/:id', async(req,res)=>{
//     try {
//         const {id} = req.params
//         const prod = await Product.findById(id)
//         res.status(200).json(prod)
        
//     } catch (error) {
//         res.status(400).json({msg: error.message})
//     }
// })

// // CREATE
// app.post('/api/products', async (req,res)=>{
//     try {
//         const prod = await Product.create(req.body)
//         res.status(200).json(prod)
        
//     } catch (error) {
//         res.status(500).json({msg: error.message})
//     }
// })


// // Update

// app.put('/api/products/:id', async (req,res) =>{

//     try {
//         const {id} = req.params
    
//         const produ = await Product.findOneAndUpdate({_id:id}, req.body, {new:true})

//         if(!produ){
//             return res.status(400).json({msg:"product not found "})
//         }

//         // since product is updated above
//         const updatedProduct = await Product.findById(id)
//         res.status(200).json(updatedProduct)

//     } catch (error) {
//         res.status(404).json({msg:error.message})
//     }
    
// })

// // DELETE
// app.delete('/api/products/:id', async (req, res) => {
//   try {
//     const { id } = req.params

//     const prod = await Product.findByIdAndDelete(id)

//     if (!prod) {
//       return res.status(404).json({ msg: "Product not found" })
//     }

//     res.status(200).json({ msg: "Product deleted successfully" })

//   } catch (error) {
//     res.status(400).json({ msg: error.message })
//   }
// })


mongoose.connect('mongodb+srv://freecamp:backendd@freecode.aayeeu3.mongodb.net/?retryWrites=true&w=majority&appName=freecode')
.then(()=>{
    console.log("connected to DB")
    // listen
    app.listen(4000, ()=>{
    console.log('Server is running on port 4000')
    })
    })
    .catch(()=>{
        console.log("connection failed!")
    })