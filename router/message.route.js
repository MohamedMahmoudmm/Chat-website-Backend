import express from 'express'
const router=express.Router()
import { getMessages,sendMessage } from '../controllers/messageController.js'
import { verifyToken } from '../middleWares/verifyToken.js'

router.post('/sendMessage',verifyToken,sendMessage)
router.get('/getMessages/:id',verifyToken,getMessages)


export default router