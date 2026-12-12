import {projectsData} from "../data/projects.js";
import {escapeHtml,$$,$} from "../utils/dom.js";
import {columns,moveTask,computeIncomeTax,formatMoney} from "../utils/logic.js";
function demoVisual(project){
 if(project.type==="kanban") return `<div class="project-preview" data-demo="kanban"><div class="demo-top"><span>INTERACTIVE BOARD</span><small>MOVE TASKS BETWEEN STAGES</small></div><div class="kanban-board">${columns.map(col=>`<div class="kanban-col" data-column="${col}"><div class="kanban-col__head">${col.replace("-"," ")}<b>${project.initialTasks.filter(t=>t.column===col).length}</b></div>${project.initialTasks.filter(t=>t.column===col).map(t=>`<button class="kanban-task" draggable="true" data-task="${t.id}">${escapeHtml(t.title)}<span>DRAG / MOVE</span></button>`).join("")}</div>`).join("")}</div></div>`;
 if(project.type==="tracker") return `<div class="project-preview" data-demo="tracker"><div class="demo-top"><span>QUERY BUDDY / DATABASE ASSISTANT</span><small>SCHEMA-AWARE GENERATION</small></div><div class="query-window"><div class="query-window__bar"><i></i><i></i><i></i><span>QUERY BUDDY</span></div><div class="query-chat"><label>ASK YOUR DATABASE</label><div class="query-prompt">“${escapeHtml(project.tabs.questions.rows[0][0])}”</div><div class="query-answer"><small>GENERATED QUERY · SQL</small><code>SELECT * FROM orders<br>ORDER BY created_at DESC;</code></div><span class="query-status">✓ Schema context retrieved</span></div><div class="query-databases"><span>MySQL</span><span>PostgreSQL</span><span>MongoDB</span></div></div><div class="tracker-tabs">${Object.entries(project.tabs).map(([k,v],i)=>`<button class="tracker-tab${i===0?" active":""}" data-tracker-tab="${k}">${v.label}</button>`).join("")}</div><div class="tracker-panel" id="tracker-${project.id}">${renderRows(project.tabs.questions)}</div></div>`;
 if(project.type==="tax") return `<div class="project-preview" data-demo="tax"><div class="demo-top"><span>INTAXASSIST / TAX SNAPSHOT</span><small>ILLUSTRATIVE ESTIMATE · NOT TAX ADVICE</small></div><div class="tax-demo"><div class="tax-inputs"><label for="tax-income">Annual taxable income (₹)</label><input id="tax-income" type="number" min="0" step="10000" value="800000"></div><div class="tax-regimes"><div><small>OLD REGIME ESTIMATE</small><b id="old-tax">${formatMoney(computeIncomeTax(800000,"old"))}</b></div><div><small>NEW REGIME ESTIMATE</small><b id="new-tax">${formatMoney(computeIncomeTax(800000,"new"))}</b></div></div><p>Change the income value to compare a simplified slab-based estimate. Actual tax depends on applicable deductions, rebates and current rules.</p></div></div>`;
 return "";
}
function renderRows(tab){return `<div class="query-table"><div class="query-table__row header">${tab.columns.map(x=>`<span>${escapeHtml(x)}</span>`).join("")}</div>${tab.rows.map(row=>`<div class="query-table__row">${row.map(x=>`<span>${escapeHtml(x)}</span>`).join("")}</div>`).join("")}</div>`;}
export function renderProjectsShowcase(){
 return `<section id="projects" class="section"><div class="container">
  <div class="section-header" data-reveal><div class="section-coord"><b>${projectsData.index}</b><i></i> ${projectsData.label}</div><div class="section-title-wrap"><h2 class="section-title">${escapeHtml(projectsData.title)}</h2><p class="section-lead">${escapeHtml(projectsData.lead)}</p></div></div>
  <div class="projects-stack">${projectsData.items.map(p=>`<article class="project-card" data-cursor-label="Explore"><div class="project-info"><div><div class="project-meta"><span>${p.index}</span><i></i><span>${escapeHtml(p.demoLabel)}</span></div><h3 class="project-title">${escapeHtml(p.title)}</h3><p class="project-summary">${escapeHtml(p.summary)}</p><div class="project-stack">${p.stack.map(s=>`<span>${escapeHtml(s)}</span>`).join("")}</div></div><a class="btn project-github" href="${p.githubUrl}" target="_blank" rel="noreferrer">View on GitHub <span class="keycap">[↗]</span></a></div>${demoVisual(p)}</article>`).join("")}</div>
 </div></section>`;
}
export function initProjectsShowcase(){
 const kanban=$('[data-demo="kanban"]');
 if(kanban){
  let dragged=null;
  $$(".kanban-task",kanban).forEach(task=>{
   task.addEventListener("dragstart",()=>{dragged=task.dataset.task;task.classList.add("dragging");});
   task.addEventListener("dragend",()=>{task.classList.remove("dragging");dragged=null;});
  });
  $$(".kanban-col",kanban).forEach(col=>{
   col.addEventListener("dragover",e=>e.preventDefault());
   col.addEventListener("drop",e=>{e.preventDefault();if(!dragged)return;const card=$(`[data-task="${dragged}"]`,kanban);col.append(card);col.querySelector(".kanban-col__head b").textContent=$$(".kanban-task",col).length;$$(".kanban-col",kanban).filter(c=>c!==col).forEach(c=>c.querySelector(".kanban-col__head b").textContent=$$(".kanban-task",c).length);});
  });
 }
 const tracker=$('[data-demo="tracker"]');
 if(tracker){
  const p=projectsData.items.find(p=>p.type==="tracker");
  $$(".tracker-tab",tracker).forEach(btn=>btn.addEventListener("click",()=>{$$(".tracker-tab",tracker).forEach(b=>b.classList.toggle("active",b===btn));$("#tracker-query-buddy").innerHTML=renderRows(p.tabs[btn.dataset.trackerTab]);}));
 }
 const tax=$('[data-demo="tax"]');
 if(tax){
  const input=$("#tax-income",tax);
  input.addEventListener("input",()=>{const income=Math.max(0,Number(input.value)||0);$("#old-tax",tax).textContent=formatMoney(computeIncomeTax(income,"old"));$("#new-tax",tax).textContent=formatMoney(computeIncomeTax(income,"new"));});
 }
}
