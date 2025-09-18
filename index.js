import mongoose from 'mongoose'
import { Server } from 'socket.io';
import express from 'express';
import { createServer } from 'http';
import userRouter from './router/user.route.js'
import convRouter from './router/conversation.route.js'
import messageRouter from './router/message.route.js'
import dotenv from 'dotenv'
import cors from 'cors'
import multer from 'multer';

dotenv.config()

const app = express(); 
const server = createServer(app); 
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('Connected to MongoDB')
}).catch((err) => {
    console.log(err)
})

app.use(cors({
    origin:"http://localhost:3000"
}))
app.use(express.json())
app.use('/user',userRouter)
app.use('/conversation',convRouter)
app.use('/message',messageRouter)
app.use(express.static('public'))
app.use('/uploads', express.static('uploads'));

const onlineUsers = new Map(); // userId -> socketId

io.on('connection', (socket) => {
console.log('Socket connected');


  socket.on("user-online", (userId) => {
    onlineUsers.set(userId, socket.id);
    console.log(`User ${userId} is online on socket ${socket.id}`);
    

  });
  socket.on("send-message", (payload) => {
    console.log(
      `Message sent from  to ${payload.recipientId}: ${payload.text}`
    );
    
    // payload: {recipientId, text }
    const { recipientId,text } = payload; // if private chat, include recipientId
    const recipientSocketId = onlineUsers.get(recipientId);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("receive-message", text);
    }
  });
    
    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      
        onlineUsers.forEach((socketId, userId) => {
            if (socket.id === socketId) {
              onlineUsers.delete(userId);
            }
          });
       

    });
    
})

server.listen(4000, () => {
    console.log('Server is running on port 3000')
})