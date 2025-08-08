const express = require('express')
const mongoose = require('mongoose')
const app = express()

// MIDDLEWARE
app.use(express.json())


app.get('/',(req,res)=>{     
    
    // request  => whatever client sends to the server (browser)
    // response => & whatever response comes back from the server
    res.send("Hello Iam learning Backend Bitch!")
})


app.post('/api/products',(req,res)=>{

    console.log("hehe",req.body)   //REQ. => this comes from the client (frontend,postman) e.g: [req.body] contains the data sent that can be product name or price
    res.send(req.body)      //RES. => this is what your server sends back to the client e.g: [res.send (req.boy)] means: whatever the data client sent me, i am sending it back
})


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