const express=require("express")
const routes=express.Router()
const register=require("../controllers/userController")

routes.route("/register").post(register)

module.exports=routes