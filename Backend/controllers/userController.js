const user=require("../models/usermodel")
const jwt=require("jsonwebtoken")

const register=async(req,res)=>{
    const{username,email,password,phone}=req.body
    try{
        if(!username||!email||!password||!phone){
           return res.status(400).json({message:"please enter the fields"})
        }
        const userPresent=await user.findOne({email})

        if(userPresent){
            return res.status(400).json({message:"user already register please login"})
        }

        const newUser=new user({
             username,email,password,phone
        })

        await newUser.save()

        const token=newUser.getJWTTokens()

        res.status(201)
        .cookie("token", token, {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true
      })
      .json({ message: "User registered successfully", token });

  
    }
    catch(err){
        res.status(500).json({message:"error occured"})
    }
}

module.exports=register