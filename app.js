const state={agents:[{id:"r",name:"Research Agent",role:"Market intelligence",initial:"R"},{id:"s",name:"Strategy Agent",role:"Planning & analysis",initial:"S"},{id:"e",name:"Engineering Agent",role:"Product & systems",initial:"E"}],tasks:[{id:1,title:"Map the problem space",owner:"Research Agent",status:"In progress"},{id:2,title:"Draft strategic options",owner:"Strategy Agent",status:"Queued"},{id:3,title:"Outline technical approach",owner:"Engineering Agent",status:"Queued"}],approvals:[{id:1,title:"Approve initial project plan",detail:"Review the proposed three-workstream plan before accepting it.",status:"Pending"}],activity:[{text:"Workspace initialized",time:"Just now"},{text:"Three specialist agents brought online",time:"Just now"},{text:"Founder control enabled",time:"Just now"}],completed:0};
const $=s=>document.querySelector(s);\nconst STORAGE_KEY="agentics.workspace.v1";\nconst savedState=AGENTICSWorkflow.safeLoad(window.localStorage,STORAGE_KEY);\nif(savedState){state.agents=savedState.agents;state.tasks=savedState.tasks;state.approvals=savedState.approvals;state.activity=savedState.activity||[];state.completed=savedState.completed||0;}\nlet activePlan=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const homeMarkup=$("#page-content").innerHTML;
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function log(msg){state.activity.unshift({text:msg,time:"Just now"});render()}
function render(){
 const pending=state.approvals.filter(a=>a.status==="Pending").length;
 $("#stat-agents").textContent=state.agents.length;$("#stat-tasks").textContent=state.tasks.filter(t=>t.status!=="Completed").length;$("#stat-approvals").textContent=pending;$("#stat-completed").textContent=state.completed;$("#approval-count").textContent=pending;$("#approval-badge").textContent=pending;
 $("#agent-preview").innerHTML=state.agents.map(a=>`<div class="agent-row"><div class="agent-avatar">${a.initial}</div><div class="agent-info"><b>${esc(a.name)}</b><small>${esc(a.role)}</small></div><span class="status-tag">Available</span></div>`).join("");
 $("#approval-preview").innerHTML=pending?state.approvals.filter(a=>a.status==="Pending").map(a=>approvalHTML(a)).join(""):'<p class="empty-note">No pending decisions. You are up to date.</p>';
 $("#task-preview").innerHTML=state.tasks.slice(0,4).map(taskHTML).join("");
 $("#activity-preview").innerHTML=state.activity.slice(0,4).map(activityHTML).join("");
}
function approvalHTML(a){return `<div class="approval-card"><span class="approval-symbol">◇</span><div><b>${esc(a.title)}</b><p>${esc(a.detail)}</p><div class="approval-actions"><button class="mini-button approve" data-approve="${a.id}">Approve</button><button class="mini-button" data-reject="${a.id}">Request changes</button></div></div></div>`}
function taskHTML(t){return `<div class="task-row"><span class="task-mark ${t.status==="Completed"?"done":""}"></span><div class="task-info"><b>${esc(t.title)}</b><small>${esc(t.owner)}</small></div><span class="task-state">${t.status}</span></div>`}
function activityHTML(a){return `<div class="activity-row"><span class="activity-dot"></span><span>${esc(a.text)}</span><small>${a.time}</small></div>`}
function showPlan(objective){
 activePlan=AGENTICSWorkflow.createPlan(objective);
 const validation=AGENTICSWorkflow.validatePlan(activePlan);
 if(!validation.valid){toast("Could not validate this plan.");return}
 const steps=activePlan.steps;
 $("#plan-content").innerHTML=`<p class="eyebrow">AI COORDINATOR · DRAFT PLAN</p><h2>Objective received</h2><p><b>${esc(activePlan.goal)}</b></p><p>Suggested focus: <b>${esc(activePlan.category)}</b>. Desired outcome: ${esc(activePlan.outcome)}</p>${steps.map((step,i)=>`<div class="plan-step"><span class="step-number">${i+1}</span><div><b>${esc(step.title)}</b><p>${esc(step.description)}</p><small>${esc(step.owner)} · ${step.approval_required?"Approval checkpoint":"Depends on previous step"}</small></div></div>`).join("")}<p>This is a locally generated planning preview. No external actions will occur.</p><div class="plan-footer"><button class="primary-button" id="accept-plan">Approve plan</button><button class="mini-button" id="revise-plan">Keep as draft</button></div>`;
 $("#plan-dialog").showModal();
 $("#accept-plan").onclick=()=>{activePlan.status="approved";state.approvals=state.approvals.filter(a=>a.id!==1);activePlan.steps.forEach(step=>state.tasks.push({id:Date.now()+state.tasks.length,workflowPlanId:activePlan.id,workflowStepId:step.id,title:step.title,owner:step.owner,status:"Queued",dependsOn:step.depends_on}));log("Founder approved the workflow plan");$("#plan-dialog").close();toast("Plan approved and saved to this browser.")};
 $("#revise-plan").onclick=()=>{$("#plan-dialog").close();toast("Draft remains available for review.")};
}
function bindHome(){
 document.querySelectorAll("[data-template]").forEach(button=>button.addEventListener("click",()=>{const input=$("#objective-input");input.value=button.dataset.template;input.focus();input.scrollIntoView({behavior:"smooth",block:"center"})}));
 $("#objective-form").addEventListener("submit",e=>{e.preventDefault();const v=$("#objective-input").value.trim();if(v)showPlan(v)});
 $("#new-objective").addEventListener("click",()=>{$("#objective-input").focus();window.scrollTo({top:0,behavior:"smooth"})});
}
function navigate(view){
 const names={overview:"Command Center",agents:"Agent Workforce",tasks:"Task Board",memory:"Company Memory",approvals:"Approvals",activity:"Activity Log"};
 $("#breadcrumb").textContent=names[view]||names.overview;
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const host=$("#page-content");
 if(view==="overview"){location.hash="";host.innerHTML=homeMarkup;render();bindHome();$("#sidebar").classList.remove("open");return}
 location.hash=view;
 const pages={
 agents:`<div class="welcome-row"><div><p class="eyebrow">YOUR SPECIALIST TEAM</p><h1>Agent Workforce</h1><p class="subheading">Focused roles, coordinated by the AI CEO.</p></div></div><div class="stats-grid">${state.agents.map(a=>`<article class="stat-card"><div class="agent-avatar">${a.initial}</div><h3 style="margin:12px 0 4px">${a.name}</h3><small>${a.role}</small><p style="margin:14px 0 0;color:#75dcae;font-size:10px">● Available</p></article>`).join("")}</div><p class="subheading">Agent conversations and real model execution are planned for a later integration phase.</p>`,
 tasks:`<div class="welcome-row"><div><p class="eyebrow">EXECUTION TRACKER</p><h1>Task Board</h1><p class="subheading">A clear view of proposed work.</p></div></div><section class="panel">${state.tasks.map(t=>taskHTML(t)+(t.status!=="Completed"?`<button class="mini-button" data-complete="${t.id}">Mark done</button>`:"")).join("")}</section>`,
 memory:`<div class="welcome-row"><div><p class="eyebrow">SHARED CONTEXT LAYER</p><h1>Company Memory</h1><p class="subheading">A home for decisions, goals, and reusable knowledge.</p></div></div><section class="panel"><h3>Memory is intentionally empty</h3><p class="subheading">Approved plans and decisions can become searchable company context in a future backend. This prototype stores no server-side memory.</p></section>`,
 approvals:`<div class="welcome-row"><div><p class="eyebrow">HUMAN CONTROL GATE</p><h1>Approvals</h1><p class="subheading">Review proposed decisions before accepting work.</p></div></div><section class="panel">${state.approvals.filter(a=>a.status==="Pending").map(approvalHTML).join("")||'<p class="subheading">No pending approvals.</p>'}</section>`,
 activity:`<div class="welcome-row"><div><p class="eyebrow">TRANSPARENCY BY DEFAULT</p><h1>Activity Log</h1><p class="subheading">A session-level record of founder and system events.</p></div></div><section class="panel activity-list">${state.activity.map(activityHTML).join("")}</section>`
 };
 host.innerHTML=pages[view]||pages.agents;$("#sidebar").classList.remove("open");
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){navigate(nav.dataset.view);return}
 const go=e.target.closest("[data-goto]");if(go){navigate(go.dataset.goto);return}
 const a=e.target.closest("[data-approve]");if(a){const item=state.approvals.find(x=>x.id===Number(a.dataset.approve));if(item){item.status="Approved";state.tasks.forEach(t=>t.status="Queued");log("Founder approved: "+item.title);toast("Approval recorded.");navigate("approvals")}return}
 const r=e.target.closest("[data-reject]");if(r){const item=state.approvals.find(x=>x.id===Number(r.dataset.reject));if(item){item.status="Changes requested";log("Founder requested changes: "+item.title);toast("Changes requested.");navigate("approvals")}return}
 const c=e.target.closest("[data-complete]");if(c){const task=state.tasks.find(x=>x.id===Number(c.dataset.complete));if(task){const blocked=task.dependsOn?.some(id=>{const prerequisite=state.tasks.find(item=>item.workflowPlanId===task.workflowPlanId&&item.workflowStepId===id);return prerequisite&&prerequisite.status!=="Completed"});if(blocked){toast("Complete prerequisite tasks first.");return}task.status="Completed";state.completed++;log("Task completed: "+task.title);navigate("tasks")}return}
});
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
bindHome();render();