import {skillsData} from "../data/skills.js";
import {escapeHtml,$$} from "../utils/dom.js";
import {getOrbitalPoint} from "../utils/logic.js";
function nodePosition(n){return getOrbitalPoint(skillsData.rings[n.ring].radius,n.angleDeg);}
function dossier(n){
 return `<div class="dossier-fade"><div class="dossier-head"><h3 class="dossier-title">${escapeHtml(n.name)}</h3><span class="dossier-ring">${n.ring==="inner"?"CORE DEVELOPMENT":"SUPPORTING TECHNOLOGY"}</span></div>
 <div class="dossier-block"><h4>ROLE</h4><p>${escapeHtml(n.role)}</p></div>
 <div class="dossier-block"><h4>CONCEPTS & APPLICATION</h4><ul class="dossier-techniques">${n.techniques.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
 <div class="dossier-block"><h4>FULL-STACK RELEVANCE</h4><p>${escapeHtml(n.relevance)}</p></div></div>`;
}
export function renderSkillsObservatory(){
 const active=skillsData.nodes[0];
 const nodes=skillsData.nodes.map((n,i)=>{const p=nodePosition(n);return `<button type="button" class="obs-node${i===0?" is-selected":""}" style="left:${p.x}%;top:${p.y}%" data-skill-id="${n.id}" aria-pressed="${i===0}">${escapeHtml(n.shortName)}</button>`;}).join("");
 const beams=skillsData.nodes.map(n=>{const p=nodePosition(n);return `<line class="obs-beam${n.id===active.id?" is-active":""}" data-beam="${n.id}" x1="50" y1="50" x2="${p.x}" y2="${p.y}"/>`;}).join("");
 return `<section id="skills" class="section"><div class="container">
  <div class="section-header" data-reveal><div class="section-coord"><b>${skillsData.index}</b><i></i> ${skillsData.label}</div><div class="section-title-wrap"><h2 class="section-title">${escapeHtml(skillsData.title)}</h2><p class="section-lead">${escapeHtml(skillsData.lead)}</p></div></div>
  <div class="skills-layout" data-reveal><div class="observatory-col">
   <div class="observatory"><svg viewBox="0 0 100 100" class="observatory__svg" aria-hidden="true"><circle class="obs-ring obs-ring--inner" cx="50" cy="50" r="${skillsData.rings.inner.radius}"/><circle class="obs-ring" cx="50" cy="50" r="${skillsData.rings.outer.radius}"/>${beams}<circle class="obs-pulse" cx="50" cy="50" r="1.4"/></svg><div class="obs-core"><b>RD</b><small>STACK</small></div>${nodes}</div>
   <div class="obs-quick-list">${skillsData.nodes.map((n,i)=>`<button class="obs-quick-btn${i===0?" is-selected":""}" data-skill-id="${n.id}" aria-pressed="${i===0}">${escapeHtml(n.name)}</button>`).join("")}</div>
   <div class="obs-legend"><span>INNER · JAVA / SPRING BOOT / SQL / JAVASCRIPT</span><span>OUTER · HTML / CSS / NODE / FASTAPI / AI</span></div>
  </div><div class="dossier-col"><article class="dossier-panel" id="skills-dossier" aria-live="polite">${dossier(active)}</article><div class="skills-extra"><h4>${skillsData.additionalHeading}</h4><p>${skillsData.additional.map(escapeHtml).join(" · ")}</p></div></div></div>
 </div></section>`;
}
export function initSkillsObservatory(){
 const section=document.getElementById("skills"),panel=document.getElementById("skills-dossier");if(!section||!panel)return;
 const byId=new Map(skillsData.nodes.map(n=>[n.id,n]));const buttons=$$("[data-skill-id]",section);const beams=$$("[data-beam]",section);
 function select(id){const n=byId.get(id);if(!n)return;buttons.forEach(b=>{const yes=b.dataset.skillId===id;b.classList.toggle("is-selected",yes);b.setAttribute("aria-pressed",String(yes));});beams.forEach(b=>b.classList.toggle("is-active",b.dataset.beam===id));panel.innerHTML=dossier(n);}
 buttons.forEach(b=>b.addEventListener("click",()=>select(b.dataset.skillId)));
}
