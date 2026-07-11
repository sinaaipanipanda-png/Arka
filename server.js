
import express from 'express';
const app=express();
app.get('/api/search', async (req,res)=>{
 const q=req.query.q||'';
 if(!q) return res.status(400).json({error:'Missing q'});
 const r=await fetch('https://api.tavily.com/search',{
  method:'POST',
  headers:{
   'Content-Type':'application/json',
   'Authorization':'Bearer '+process.env.TAVILY_API_KEY
  },
  body:JSON.stringify({query:q,max_results:5})
 });
 res.json(await r.json());
});
app.listen(process.env.PORT||3000);
