import dotenv from 'dotenv';
import axios from 'axios';
dotenv.config();
export async function recommendJobsFromResume(text){
  if(process.env.OPENAI_API_KEY){
    // user must set key; sample call omitted to avoid mandatory dependency in demo
    return { info: 'Call OpenAI with your key (not included).', textSample: text };
  } else {
    const lower = (text||'').toLowerCase();
    const skills = [];
    if(lower.includes('react')) skills.push('React');
    if(lower.includes('node')) skills.push('Node.js');
    if(lower.includes('python')) skills.push('Python');
    return { skills, recommendations: [{title:'Frontend Developer', reason:'React'}, {title:'Backend Developer', reason:'Node.js'}] };
  }
}
