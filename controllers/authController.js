const userModel = require("../models/userModel")
const bcrypt = require("bcrypt")
const JWT = require("jsonwebtoken")
const jwt_secret = process.env.SECRET_KEY


const registerController = async (req,res)=>{
    try {
        const {userName, email, phone,address,  password, answer} =  req.body
    if(!userName || !email || !phone || !address || !password || !answer) {
        return res.status(500).send({
            success:"false",
            message:"Please provide all fields"
        })
    }

    const existing = await userModel.findOne({email:email})
    if(existing){
        return res.status(500).send({
            success:false,
            message:"Email already registered"
        })
    }

    //hashing
  const hashPassword =   await  bcrypt.hash(password, 10)

    //create user
    const user = await userModel.create({userName, email, password:hashPassword, phone, address, answer})
    res.status(201).send({
        success:true,
        message:"user registration successfully",
        user
        
    })
    console.log(user)
    } catch (error) {
        console.log( error)
        res.status(500).send({
            success:"false",
            message:"error in register api"
        })
    }
}



const loginController =  async (req,res)=>{
    try {
        const {email, password} = req.body
        if(!email || !password){
            return res.status(500).send({
                success:false,
                message:"please provide email and password"
            })
        }
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(404).send({
                success:false,
                message:"user not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(500).send({
                success:false,
                message:"password is incorrect"
            })
        }


        const token = JWT.sign({id:user._id}, process.env.SECRET_KEY, {
            expiresIn:"1h"
        })
        
        res.status(200).send({
            success:true,
            message:"login success",
            token,
            user,
          


        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in login api",
            error
        })
    }
}   




module.exports  = {registerController, loginController}
 