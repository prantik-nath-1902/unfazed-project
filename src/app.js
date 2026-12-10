import express from 'express';import cors from 'cors';import api from './routes/api.js';
const app=express();app.use(cors({origin:process.env.CLIENT_URL?.split(',')||true}));app.use(express.json({limit:'2mb'}));app.use('/api',api);app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||'Server error'});});export default app;
