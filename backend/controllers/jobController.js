import Job from '../models/Job.js';
export const createJob = async (req,res)=>{ try{ const data=req.body; if(req.user) data.postedBy=req.user.id; const job=await Job.create(data); res.json(job); }catch(e){ res.status(500).json({message:e.message}); } };
export const getJobs = async (req,res)=>{ try{ const jobs=await Job.find().sort({createdAt:-1}); res.json(jobs); }catch(e){ res.status(500).json({message:e.message}); } };
export const getJob = async (req,res)=>{ try{ const job=await Job.findById(req.params.id); if(!job) return res.status(404).json({message:'Not found'}); res.json(job); }catch(e){ res.status(500).json({message:e.message}); } };
