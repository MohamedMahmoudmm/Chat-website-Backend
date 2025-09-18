import jwt from "jsonwebtoken";
export const verifyToken=(req,res,next)=>{

const token =
  req.headers["authorization"]?.split(" ")[1] ??
  req.headers["Authorization"]?.split(" ")[1] ??
  null;
  
    if(!token) return res.status(401).json({status:"fail",message:"token is required"});
    
    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err) return res.status(401).json({status:"fail",message:"invalid token"});
        req.user=user;
        next();
    })
}