
import express from 'express'
const router=express.Router()
import { startConversation,getConversation,getOneConversation,getConversationById } from '../controllers/conversationController.js'
import { verifyToken } from '../middleWares/verifyToken.js'
router.post('/startConversation',verifyToken,startConversation)
router.get('/getConversation',verifyToken,getConversation)
router.get('/getConversation/:id',verifyToken,getOneConversation)
router.get('/getConversationById/:id',verifyToken,getConversationById)


export default router