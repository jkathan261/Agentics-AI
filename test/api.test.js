import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

let server, base;
before(async()=>{
 const port=43000+(process.pid%10000);
 base="http://127.0.0.1:"+port;
 server=spawn(process.execPath,["server.js"],{env:{...process.env,PORT:String(port),MODEL_BASE_URL:"",MODEL_API_KEY:"",MODEL_NAME:""},stdio:"ignore"});
 let ready=false;
 for(let i=0;i<40;i++){try{const r=await fetch(base+"/api/health");if(r.ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}
 assert.equal(ready,true,"server should start");
});
after(()=>{if(server)server.kill("SIGTERM")});
test("health endpoint reports demo mode",async()=>{const r=await fetch(base+"/api/health");const d=await r.json();assert.equal(r.status,200);assert.equal(d.ok,true);assert.equal(d.modelConfigured,false)});
test("planner returns a demo task plan",async()=>{const r=await fetch(base+"/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:"Plan a small community launch"})});const d=await r.json();assert.equal(r.status,200);assert.equal(d.mode,"demo");assert.ok(d.tasks.length>=3)});
test("planner rejects a short goal",async()=>{const r=await fetch(base+"/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:"no"})});assert.equal(r.status,400)});
test("home page is served",async()=>{const r=await fetch(base+"/");const html=await r.text();assert.equal(r.status,200);assert.match(html,/AGENTICS/);});
