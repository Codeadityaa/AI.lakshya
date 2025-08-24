import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './db.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import multer from 'multer';
import { recommendJobsFromResume } from './services/aiService.js';
import { Server } from 'socket.io';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

const storage = multer.diskStorage({
  destination:(req,file,cb)=>cb(null,'uploads/'),
  filename:(req,file,cb)=>cb(null,Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.post('/api/upload/resume', upload.single('resume'), async (req,res)=>{
  if(!req.file) return res.status(400).json({message:'No file'});
  const mockedText = req.file.originalname + ' ' + (req.body.text || '');
  const recommendations = await recommendJobsFromResume(mockedText);
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url, recommendations });
});

app.post('/api/ai/recommend', async (req,res)=>{
  const { text } = req.body;
  const r = await recommendJobsFromResume(text || '');
  res.json(r);
});

connectDB();
const server = http.createServer(app);
const io = new Server(server, { cors:{ origin:'*' }});
io.on('connection', socket=>{
  console.log('socket connected', socket.id);
  socket.on('join', room=> socket.join(room));
  socket.on('message', payload=> io.to(payload.room).emit('message', payload));
});
const PORT = process.env.PORT || 8000;
server.listen(PORT, ()=>console.log('Server running on', PORT));
