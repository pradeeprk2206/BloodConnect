const { User} = require("../models/user")
const { Donor }= require("../models/user")
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv")
dotenv.config()
const registerUser = async(req, res) =>{
    try
    {
        const { name, email, password, age} = req.body
          /* if(!name||!email||!password||!age){
               res.status(400).json({
                   success:false,
                   message:"All Fields are Required"
              })
           }*/
        const existinguser= await User.findOne({email})

            if(existinguser)
            {
                res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email

                })
            }
            const hashedpassword=await bcrypt.hash(password,6)
        const data = new User({
            name,
            email,
            password:hashedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error)
    {
        if(error.response==="ValidationError")
        {
         return res.status(500).json({
                success: false,
                message: error.response.message,
                
          })
        }
        if(error.code===11000)
        {
          return res.status(500).json({
                success: false,
                message: "user Already exists",
                
          })
        }
         return res.status(500).json({
                success: false,
                message: error.message,
                data:error.response,      
        })
    
    }
}

const loginUser=async(req,res)=>{
    try
    {
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"The user not found"
            })
        }
         const validpassword=await bcrypt.compare(password,user.password)
        if(!validpassword)
        {
            return res.status(400).json({
                success:false,
                message:"The password is wrong"
            })
        }
          const token = jwt.sign(
        {
            id: user._id,
            role: "user"
        },
        process.env.JWT_SECRET,{
            expiresIn: "1d"
        }
    )
    console.log(token)
       
        return res.status(200).json({
          success:true,
          message:"the login successful",
          token:token,
          userdata:{
             name:user.name,
             email:user.email,
             id:user.id,
             password:user.password,
             age:user.age}
        })
    }
    catch(error){
        console.log(error)
    }

}
const registerDonor = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        // if(!name||!email||!password||!age){
        //     res.status(400).json({
        //         success:false,
        //         message:"All Fields are Required"
        //     })
        // }
        const existinguser= await Donor.findOne({email})

            if(existinguser)
            {
                res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email

                })
            }
             const hashedpassword=await bcrypt.hash(password,6)
        const data = new User({
            name,
            email,
            password:hashedpassword,
            age,
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        if(error.response==="ValidationError")
        {
         return res.status(500).json({
                success: false,
                message: error.response.message,
                
          })
        }
        if(error.code===11000)
        {
         return res.status(500).json({
                success: false,
                message: "user Already exists",
                
         })
        }
    
         return res.status(500).json({
                success: false,
                message: error.message,
                data:error.response,
                
        })
    }
}

const loginDonor=async(req,res)=>{
    try
    {
        const {email,password}=req.body
        const donor=await Donor.findOne({email})
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"The user not found"
            })
        }
        const validpassword=await bcrypt.compare(password,donor.password)
        if(!validpassword)
        {
            return res.status(400).json({
                success:false,
                message:"The password is wrong"
            })
        }
          const token = jwt.sign(
        {
            id: user._id,
            role: "user"
        },
        process.env.JWT_SECRET,{
            expiresIn: "1d"
        }
    )
    console.log(token)
       
        return res.status(200).json({
          success:true,
          message:"the login successful",
          token:token,
          userdata:{
             name:donor.name,
             email:donor.email,
             id:donor.id,
             password:donor.password,
             age:donor.age}
        })
    }
    catch(error){
        console.log(error)
    }

}
const getusers=async(req,res)=>{
        try{
            const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
        }
        catch(error){
            res.status(500).json({
                success:false,
                message:"Failed to fetch message",
                error:error.message
            })
        }
    }
const getdonors=async(req,res)=>{
        try{
            const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
        }
        catch(error){
            res.status(500).json({
                success:false,
                message:"Failed to fetch message",
                error:error.message
            })
        }
    }
module.exports = { registerUser, loginUser, registerDonor, loginDonor ,getusers,getdonors}