const mongoose = require("mongoose")
const validator=require("validator")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        validate:[validator.isEmail],
    },
    password:{
        type:String,
        required:true,
        minlength:8,
        select:false,
    },
    phone:{
        type:String,
        required:true,
        minlength:10,
    },
    role:{
        type:String,
        default:"user",
    },
},
{
    timestamps:true
})

userSchema.pre("save",async function () {
    if (!this.isModified("password")){
        return ;
    }
   this.password=await bcrypt.hash(this.password,10);
})

userSchema.methods.getJWTTokens=function(){
    return jwt.sign({id:this._id},"sri123",{expiresIn:"7d",})
}

module.exports=mongoose.model("user",userSchema)