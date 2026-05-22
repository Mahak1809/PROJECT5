import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';

const app = express();
app.use(cors());
app.use(express.json()); // for parsing the json body
app.use('/api/auth',authRoutes);

mongoose.connect('mongodb://localhost:27017/users_db')
 .then(()=> console.log("MongoDB Connected!!"))
    .catch((error)=> console.log("Error while connecting with MongoDB",error));

    app.get('/',(request,response)=>{
        response.send("Server is running!!");
    })

    app.listen(5000,()=>{
        console.log("Connection established successfully!!");
    });
