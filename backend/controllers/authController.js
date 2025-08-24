import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const jwtSecret = process.env.JWT_SECRET || 'secret';
export const register = async (req,res)=>{ try{ const {name,email,password,role} = req.body; if(await User.findOne({email})) return res.status(400).json({message:'User exists'}); const hashed = await bcrypt.hash(password,10); const user = await User.create({name,email,password:hashed,role}); const token = jwt.sign({id:user._id,email:user.email,role:user.role}, jwtSecret,{expiresIn:'7d'}); res.json({token,user:{id:user._id,email:user.email,name:user.name,role:user.role}}); }catch(err){ res.status(500).json({message:err.message}); } };
export const login = async (req,res)=>{ try{ const {email,password} = req.body; const user = await User.findOne({email}); if(!user) return res.status(400).json({message:'Invalid'}); const ok = await bcrypt.compare(password,user.password); if(!ok) return res.status(400).json({message:'Invalid'}); const token = jwt.sign({id:user._id,email:user.email,role:user.role}, jwtSecret,{expiresIn:'7d'}); res.json({token,user:{id:user._id,email:user.email,name:user.name,role:user.role}}); }catch(err){ res.status(500).json({message:err.message}); } };
