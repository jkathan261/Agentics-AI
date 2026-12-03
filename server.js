import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT=fileURLToPath(new URL(".",import.meta.url)), PUBLIC=join(ROOT,"public"), PORT=Number(process.env.PORT||3000), MAX_BODY=32000;
const MIME={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8"};
function send(res,status,data,type="application/json; charset=utf-8"){res.writeHead(status,{"Content-Type":type,"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Cache-Control":"no-store"});res.end(type.startsWith("application/json")?JSON.stringify(data):data)}
async function readBody(req){let raw="";for await(const chunk of req){raw+=chunk;if(raw.length>MAX_BODY)throw Error("Request too large.")}return JSON.parse(raw||"{}")}
const clean=(v,n=1200)=>typeof v==="string"?v.trim().slice(0,n):"";
function demoPlan(goal){return{mode:"demo",summary:"Starter plan generated. Configure a model provider on the server for goal-specific AI planning.",tasks:[["Research","Research Agent","Gather context, users, constraints, and evidence."],["Strategy","Strategy Agent","Turn findings into priorities and measurable outcomes."],["Delivery","Product Agent","Break the approach into deliverables and acceptance criteria."],["Review","Review Agent","Check assumptions, risks, and quality."]].map(([department,agent,description],i)=>({id:crypto.randomUUID(),title:department+" workstream",department,agent,description:description+" Goal: "+goal,priority:i===0?"high":"medium",status:"pending"}))}}
async function makePlan(goal){
 const {MODEL_BASE_URL:base,MODEL_API_KEY:key,MODEL_NAME:model}=process.env;
 if(!base||!key||!model)return demoPlan(goal);
 const r=await fetch(base.replace(/\/$/,"")+"/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},signal:AbortSignal.timeout(45000),body:JSON.stringify({model,temperature:.4,response_format:{type:"json_object"},messages:[{role:"system",content:"Return JSON with summary and tasks array (3-6). Each task: title, agent, department, description, priority high|medium|low, acceptance_criteria. You are planning bounded human-supervised work only. Do not claim execution. Consequential actions need explicit human approval."},{role:"user",content:"Create a practical work plan for: "+goal}]})});
 if(!r.ok)throw Error("Model provider returned HTTP "+r.status);
 const raw=await r.json(),content=raw?.choices?.[0]?.message?.content;if(!content)throw Error("Empty model response");
 const p=JSON.parse(content);if(!Array.isArray(p.tasks)||p.tasks.length<1||p.tasks.length>8)throw Error("Invalid task plan");
 return{mode:"connected",summary:clean(p.summary,1000)||"Review the proposed plan.",tasks:p.tasks.map(t=>({id:crypto.randomUUID(),title:clean(t.title,120)||"Untitled task",agent:clean(t.agent,80)||"General Agent",department:clean(t.department,80)||"General",description:clean(t.description,700),acceptance_criteria:clean(t.acceptance_criteria,400),priority:["high","medium","low"].includes(t.priority)?t.priority:"medium",status:"pending"}))};
}
http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,"http://localhost");
 if(req.method==="GET"&&url.pathname==="/api/health")return send(res,200,{ok:true,app:"AGENTICS",version:"1.0.0",modelConfigured:Boolean(process.env.MODEL_BASE_URL&&process.env.MODEL_API_KEY&&process.env.MODEL_NAME)});
 if(req.method==="POST"&&url.pathname==="/api/plan"){const input=await readBody(req),goal=clean(input.goal);if(goal.length<8)return send(res,400,{error:"Enter a goal with at least 8 characters."});return send(res,200,await makePlan(goal))}
 if(req.method!=="GET"&&req.method!=="HEAD")return send(res,405,{error:"Method not allowed."});
 const name=url.pathname==="/"?"index.html":decodeURIComponent(url.pathname.slice(1)),path=normalize(join(PUBLIC,name));if(!path.startsWith(PUBLIC))return send(res,403,{error:"Forbidden."});
 const file=await readFile(path);res.writeHead(200,{"Content-Type":MIME[extname(path)]||"application/octet-stream","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"});return req.method==="HEAD"?res.end():res.end(file);
 }catch(e){return send(res,e.message==="Request too large."?413:500,{error:e.message||"Unexpected server error."})}}).listen(PORT,()=>console.log("AGENTICS running on port "+PORT));
