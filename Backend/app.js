const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const routes=require("./routes/userRoutes")
const app=express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/blogapp")
.then(()=>console.log("connected successfully"))
.catch((err)=>console.log(err))

app.use("/api",routes)

app.listen(6000,()=>{
    console.log("server run on 6000")
})