const state = {
  agents: [
    {id:"research",name:"Research Agent",role:"Market intelligence",initial:"R",color:"purple",status:"Available"},
    {id:"strategy",name:"Strategy Agent",role:"Planning & analysis",initial:"S",color:"blue",status:"Available"},
    {id:"engineering",name:"Engineering Agent",role:"Product & systems",initial:"E",color:"green",status:"Available"}
  ],
  tasks: [
    {id:1,title:"Map the problem space",owner:"Research Agent",status:"In progress"},
    {id:2,title:"Draft strategic options",owner:"Strategy Agent",status:"Queued"},
    {id:3,title:"Outline technical approach",owner:"Engineering Agent",status:"Queued"}
  ],
  approvals:[{id:1,title:"Approve initial project plan",detail:"The CEO has drafted a proposed three-step plan. Review it before any work is marked as approved.",status:"Pending"}],
  activity:[{text:"Workspace initialized",time:"Just now"},{text:"Three specialist agents brought online",time:"Just now"},{text:"Founder control enabled",time:"Just now"}],
  completed:0,objective:""
};
const $ = (s)=>document.querySelector(s);
const escapeHTML = (s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function log(text){state.activity.unshift({text,time:"Just now"});render()}
function render(){
  $("#stat-agents").textContent=state.agents.length;
  $("#stat-tasks").textContent=state.tasks.filter(t=>t.status!=="Completed").length;
  $("#stat-approvals").textContent=state.approvals.filter(a=>a.status==="Pending").length;
  $("#stat-completed").textContent=state.completed;
  $("#approval-count").textContent=state.approvals.filter(a=>a.status==="Pending").length;
  $("#approval-badge").textContent=state.approvals.filter(a=>a.status==="Pending").length;
  $("#agent-preview").innerHTML=state.agents.map(a=>`<div class="agent-row"><div class="agent-avatar">${a.initial}</div><div class="agent-info"><b>${escapeHTML(a.name)}</b><small>${escapeHTML(a.role)}</small></div><span class="status-tag">${a.status}</span></div>`).join("");
  const pending=state.approvals.filter(a=>a.status==="Pending");
  $("#approval-preview").innerHTML=pending.length?pending.map(a=>`<div class="approval-card"><span class="approval-symbol">◇</span><div><b>${escapeHTML(a.title)}</b><p>${escapeHTML(a.detail)}</p><div class="approval-actions"><button class="mini-button approve" data-approve="${a.id}">Approve</button><button class="mini-button" data-reject="${a.id}">Request changes</button></div></div></div>`).join(""):'<p class="empty-note">No pending decisions. You are up to date.</p>';
  $("#task-preview").innerHTML=state.tasks.slice(0,4).map(t=>`<div class="task-row"><span class="task-mark ${t.status==="Completed"?"done":""}"></span><div class="task-info"><b>${escapeHTML(t.title)}</b><small>${escapeHTML(t.owner)}</small></div><span class="task-state">${t.status}</span></div>`).join("");
  $("#activity-preview").innerHTML=state.activity.slice(0,4).map(a=>`<div class="activity-row"><span class="activity-dot"></span><span>${escapeHTML(a.text)}</span><small>${a.time}</small></div>`).join("");
}
function showPlan(objective){
  state.objective=objective;
  const plan=[
    ["Research","Clarify the problem, audience, and existing alternatives."],
    ["Strategy","Compare opportunities and recommend a focused first milestone."],
    ["Engineering","Translate the approved direction into a technical delivery outline."]
  ];
  $("#plan-content").innerHTML=`<p class="eyebrow">AI CEO · DRAFT PLAN</p><h2>Objective received</h2><p><b>${escapeHTML(objective)}</b></p><p>This is a simulated planning preview. The CEO has divided the objective into proposed workstreams:</p>${plan.map((p,i)=>`<div class="plan-step"><span class="step-number">${i+1}</span><div><b>${p[0]} Agent</b><p>${p[1]}</p></div></div>`).join("")}<p style="margin-top:14px">No external actions, purchases, messages, or deployments will occur in this prototype.</p><div class="plan-footer"><button class="primary-button" id="accept-plan">Approve plan</button><button class="mini-button" id="revise-plan">Keep as draft</button></div>`;
  $("#plan-dialog").showModal();
  $("#accept-plan").addEventListener("click",()=>{
    state.approvals=state.approvals.filter(a=>a.id!==1);
    state.tasks.forEach(t=>t.status="Queued");
    state.tasks.unshift({id:Date.now(),title:"Define success metrics",owner:"Strategy Agent",status:"Queued"});
    log("Founder approved the draft plan");
    $("#plan-dialog").close();toast("Plan approved. Tasks added to the board.");
  });
  $("#revise-plan").addEventListener("click",()=>{$("#plan-dialog").close();toast("Draft saved for review.");});
}
function navigate(view){
  const names={overview:"Command Center",agents:"Agent Workforce",tasks:"Task Board",memory:"Company Memory",approvals:"Approvals",activity:"Activity Log"};
  $("#breadcrumb").textContent=names[view]||"Command Center";
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  const content=$("#page-content");
  if(view==="overview"){location.hash="";content.style.display="";return}
  location.hash=view;
  const templates={
    agents:`<div class="welcome-row"><div><p class="eyebrow">YOUR SPECIALIST TEAM</p><h1>Agent Workforce</h1><p class="subheading">Focused roles, coordinated by the AI CEO.</p></div></div><div class="stats-grid">${state.agents.map(a=>`<article class="stat-card"><div class="agent-avatar">${a.initial}</div><h3 style="margin:12px 0 4px">${a.name}</h3><small>${a.role}</small><p style="margin:14px 0 0;color:#75dcae;font-size:10px">● ${a.status}</p></article>`).join("")}</div><p class="subheading">Agent conversations and real model execution are planned for a later integration phase.</p>`,
    tasks:`<div class="welcome-row"><div><p class="eyebrow">EXECUTION TRACKER</p><h1>Task Board</h1><p class="subheading">A clear view of work proposed for your company.</p></div></div><section class="panel">${state.tasks.map(t=>`<div class="task-row"><span class="task-mark ${t.status==="Completed"?"done":""}"></span><div class="task-info"><b>${escapeHTML(t.title)}</b><small>${escapeHTML(t.owner)}</small></div><span class="task-state">${t.status}</span>${t.status!=="Completed"?`<button class="mini-button" data-complete="${t.id}">Mark done</button>`:""}</div>`).join("")}</section>`,
    memory:`<div class="welcome-row"><div><p class="eyebrow">SHARED CONTEXT LAYER</p><h1>Company Memory</h1><p class="subheading">A home for decisions, goals, and reusable company knowledge.</p></div></div><section class="panel"><h3>Memory is intentionally empty</h3><p class="subheading">In the next phase, approved plans, decisions, and agent outputs will become searchable company context. This prototype stores no server-side memory.</p></section>`,
    approvals:`<div class="welcome-row"><div><p class="eyebrow">HUMAN CONTROL GATE</p><h1>Approvals</h1><p class="subheading">Review proposed decisions before they become accepted work.</p></div></div><section class="panel">${state.approvals.filter(a=>a.status==="Pending").map(a=>`<div class="approval-card"><span class="approval-symbol">◇</span><div><b>${escapeHTML(a.title)}</b><p>${escapeHTML(a.detail)}</p><div class="approval-actions"><button class="mini-button approve" data-approve="${a.id}">Approve</button><button class="mini-button" data-reject="${a.id}">Request changes</button></div></div></div>`).join("")||'<p class="subheading">No pending approvals.</p>'}</section>`,
    activity:`<div class="welcome-row"><div><p class="eyebrow">TRANSPARENCY BY DEFAULT</p><h1>Activity Log</h1><p class="subheading">A session-level record of founder and system events.</p></div></div><section class="panel activity-list">${state.activity.map(a=>`<div class="activity-row"><span class="activity-dot"></span><span>${escapeHTML(a.text)}</span><small>${a.time}</small></div>`).join("")}</section>`
  };
  content.innerHTML=templates[view]||templates.overview;
  content.style.display="";
  $("#sidebar").classList.remove("open");
}
document.addEventListener("click",e=>{
  const nav=e.target.closest("[data-view]");if(nav){navigate(nav.dataset.view);return}
  const go=e.target.closest("[data-goto]");if(go){navigate(go.dataset.goto);return}
  const approve=e.target.closest("[data-approve]");if(approve){const a=state.approvals.find(x=>x.id===Number(approve.dataset.approve));if(a){a.status="Approved";state.tasks.forEach(t=>t.status="Queued");log("Founder approved: "+a.title);toast("Approval recorded.");navigate("approvals")}return}
  const reject=e.target.closest("[data-reject]");if(reject){const a=state.approvals.find(x=>x.id===Number(reject.dataset.reject));if(a){a.status="Changes requested";log("Founder requested changes: "+a.title);toast("Changes requested.");navigate("approvals")}return}
  const complete=e.target.closest("[data-complete]");if(complete){const t=state.tasks.find(x=>x.id===Number(complete.dataset.complete));if(t){t.status="Completed";state.completed++;log("Task completed: "+t.title);navigate("tasks")}return}
});
$("#objective-form").addEventListener("submit",e=>{e.preventDefault();const value=$("#objective-input").value.trim();if(value)showPlan(value)});
$("#new-objective").addEventListener("click",()=>{$("#objective-input").focus();window.scrollTo({top:0,behavior:"smooth"})});
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
render();