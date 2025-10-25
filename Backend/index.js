import express from 'express';
import dotenv from 'dotenv'; //backend port
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRouter from './routes/chatbot.route.js';

const app = express()
dotenv.config()

const port =process.env.Port || 3000

//database connection code
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Database connected successfully")
}).catch((error)=>{
    console.log("Error connecting to mongodb:",error)
})


//defining router
app.use(express.json());
app.use(cors());

app.use("/bot/v1",chatbotRouter)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
