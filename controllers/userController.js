import UserModel from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import  sendEmail  from "../email/sendEmail.js";


const getUsers=async(req,res)=>{
   try {
      let users=await UserModel.find();
      users = users.filter(user => user._id.toString() !== req.user.id.toString()&&user.private===false);
      res.status(200).json({status:"success",message:"Users found",data:{users}})
   } catch (error) {
      res.status(500).json({status:"error",message:error.message})
   }
}
const getUserData=async(req,res)=>{
   try {
      const user=await UserModel.findById(req.user.id);
      if(!user){
         return res.status(404).json({status:"fail",message:"user not found"})
      }
      res.status(200).json({status:"success",message:"user found",data:{user}})
   } catch (error) {
      res.status(500).json({status:"error",message:"something went wrong"})
   }
}

const updateUser=async(req,res)=>{
   const{username,_private }=req.body;
   try{

      const user=await UserModel.findById(req.user.id);
      if(!user){
         return res.status(404).json({status:"fail",message:"user not found"})
      }
      user.username= username??user.username;
      user.private=_private??user.private;
      if (req.file) {
      user.avatar = `/uploads/${req.file.filename}`;
    }
      await user.save();
      res.status(200).json({status:"success",message:"user updated successfully",data:{user}})

   }catch(error){
      res.status(500).json({status:"error",message:"something went wrong"})
   }
}

const register=async(req,res)=>{
   const {username,email,password}=req.body;
try {
   const user=await UserModel.findOne({email});
   if(user){
     return res.status(404).json({status:"fail",message:"invalid credentials"})
   }
   const newUser=new UserModel({
    username,
    email,
    password
   })
   newUser.password=await bcrypt.hash(password,8)
   await newUser.save()

   sendEmail(email)
   res.status(201).json({status:"success",message:"User created successfully"})
} catch (error) {
   res.status(500).json({status:"error",message:"something went wrong"})
}
   
}

const login=async(req,res)=>{
   const {email,password}=req.body;

   try {
      const user=await UserModel.findOne({email});
      if(!user){
        return res.status(404).json({status:"fail",message:"no such user exist signup first"})
      }
      const passwordmatch= await bcrypt.compare(password,user.password);
      if(!passwordmatch){
        return res.status(404).json({status:"fail",message:"password or email is incorrect"})
      }

      if(!user.verified){
         return res.status(401).json({message:"Please verify your email to complete your account setup."});
      }
      const token=jwt.sign({id:user._id,},process.env.JWT_SECRET)

      res.status(201).json({status:"success",message:"User logged in successfully",data:{token,user}})
   } catch (error) {
      res.status(500).json({status:"error",message:"something went wrong"})

   }
}

 const verify = async(req,res)=>{
    jwt.verify(req.params.email,"myEmail",async(err,decoded)=>{
        if(err) {
            return res.status(401).json({message:"Invalid token"});
        }
        await UserModel.findOneAndUpdate({email:decoded},{verified:true})  
        res.status(200).json({message:"Account verified successfully"})
    })
}

export {register,login,verify,getUsers,updateUser,getUserData}