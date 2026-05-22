import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import { hash } from 'node:crypto';

const router = express.Router();

router.post('/register', async ( request, response)=>{
    try {
        const { name , email , password } = request.body;

        const existingUser = await user.findOne({email});
        if(existingUser){
            return response.status(400).json({message:"Email Already Exists!"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new user({name , email , password: hashedPassword});
        await newUser.save();

        response.status(201).json({message:"User Registered Successfully!"});
    }
    catch (error){
        response.status(500).json({message:"Error While Registration!!",error});
    }
});

router.post('/login',async(request,response)=>{
    try {
        const { email , password} = request.body;

        const user = await user.findOne({email});
        if(!user){
            return response.status(400).json({message:"User not found!"});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return response.status(400).json({message:"Invalid User Credentials!"});
        }

        const token = jwt.sign(
            { id : user._id},
            'Mahak@1809',
            {expiresIn:'1d'}
        );

        response.status(200).json({message:"Login Successfull!",token});
    }
    catch ( error ){
        response.status(500).json({message:"Error while Login!",error});
    }
});

export default router;
