import mongoose from "mongoose";

const UserSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    verified:{
        type:Boolean,
        default:false
    },
    private:{
        type:Boolean,
        default:false
    },
      avatar:{ 
        type: String,
         default: "" 
        }, // add avatar field

    password:{
        type:String,
        required:true
    }
},{timestamps:true})

const User=mongoose.model('User',UserSchema)
export default User