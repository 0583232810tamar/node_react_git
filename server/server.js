 
require("dotenv").config()
const express = require('express')
const mongoose=require("mongoose")
const cors=require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbconn")
const app = express()
const PORT = process.env.PORT || 1003
connectDB()

//Middleware
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.get('/',(req,res)=>{
res.send("Hello world!!")
})

app.use("/player",require("./Routers/gameUser"))



mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port
    ${PORT}`))
    })
    mongoose.connection.on('error', err => {
    console.log(err)
    })











