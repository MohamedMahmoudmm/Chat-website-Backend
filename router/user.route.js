
import express from 'express'
const router=express.Router()
import { register,login,verify,getUsers,updateUser ,getUserData} from '../controllers/userController.js'
import { verifyToken } from '../middleWares/verifyToken.js'
import upload from '../multer.js'

router.post('/register',register)
router.post('/login',login)
router.post('/updateUser',verifyToken,upload.single("avatar"),updateUser)
router.get('/verify/:email',verify)
router.get('/getUsers',verifyToken,getUsers)
router.get('/getUserData',verifyToken,getUserData)

export default router