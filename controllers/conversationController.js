import ConversaionModel from "../models/conversationModel.js";

const startConversation=async(req,res)=>{

    try {
        const conversation=await ConversaionModel.findOne({members:{$all:[req.user.id,...req.body.receiverid]}}).populate('members')
        if(conversation) return res.status(200).json({status:"success",message:"conversation already exist",data:{conversation}})

    const newConversaion=new ConversaionModel({members:[req.user.id,...req.body.receiverid]})
    await newConversaion.save()
    res.status(201).json({status:"success",message:"conversation started",data:{conversation:newConversaion}})
    } catch (error) {
        res.status(500).json({status:"error",message:"something went wrong",data:null})
    }
    
}

const getConversation=async(req,res)=>{
    //
    const conversations=await ConversaionModel.find({members:{$in:[req.user.id]}}).populate('members')
    res.status(200).json({status:"success",message:"conversation found",data:{conversations}})

}

const getOneConversation=async(req,res)=>{
    try{
        const conversation=await ConversaionModel.findOne({members:{$all:[req.user.id,req.params.id]}}).populate('members')
        if(!conversation) return res.status(404).json({status:"fail",message:"conversation not found",data:null})
    res.status(200).json({status:"success",message:"conversation found",data:{conversation}})

    }catch(error){
        res.status(500).json({status:"error",message:"something went wrong",data:null})
    }
    
}

const getConversationById=async(req,res)=>{
    try {
        const conversation=await ConversaionModel.findById(req.params.id).populate('members')
        if(!conversation) return res.status(404).json({status:"fail",message:"conversation not found",data:null})
        res.status(200).json({status:"success",message:"conversation found",data:{conversation}})
        
    } catch (error) {
        res.status(500).json({status:"error",message:"something went wrong",data:null})
    }

}


export {startConversation,getConversation,getOneConversation,getConversationById}