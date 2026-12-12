import {contactData} from "../data/contact.js";
import {journeyData} from "../data/journey.js";
import {profile} from "../data/profile.js";
import {projectsData} from "../data/projects.js";
import {skillsData} from "../data/skills.js";
import {escapeHtml,$,$$} from "../utils/dom.js";
export function renderResumeModal(){
 const projectList=projectsData.items.map(p=>`<li><b>${escapeHtml(p.title)}</b> · ${escapeHtml(p.stack.join(", "))}</li>`).join("");
 const certList=journeyData.credentials.map(c=>`<li>${escapeHtml(c.title)} · ${escapeHtml(c.issuer)}</li>`).join("");
 const skillList=[...skillsData.nodes.map(n=>n.name),...skillsData.additional].join(" · ");
 return `<div class="modal-backdrop" id="resume-modal" hidden role="dialog" aria-modal="true" aria-labelledby="resume-title"><div class="modal-dialog"><div class="modal-header"><div><span class="keycap">06 / ${escapeHtml(profile.fullName)}</span><h2 id="resume-title">Résumé</h2></div><button id="resume-close" class="modal-close" aria-label="Close résumé">Close <kbd>Esc</kbd></button></div>
 <div class="origami-sheet"><section class="origami-panel"><h3>${escapeHtml(profile.fullName)}</h3><p class="origami-panel__role">${escapeHtml(profile.hero.role)}</p><p>${contactData.email} · ${contactData.phone} · ${contactData.location}</p></section>
 <section class="origami-panel"><h4>EDUCATION & INTERNSHIP</h4><p>${profile.about.education.degree} · ${profile.about.education.period} · ${profile.about.education.cgpa}</p><p>EduSkills · Java Full Stack Intern · Apr–Jun 2026</p></section>
 <section class="origami-panel"><div class="origami-grid"><div><h4>PROJECTS</h4><ul>${projectList}</ul><h4>TECHNICAL SKILLS</h4><p>${escapeHtml(skillList)}</p></div><div><h4>CERTIFICATIONS & ACHIEVEMENTS</h4><ul>${certList}</ul></div></div></section></div>
 <div class="modal-actions"><a class="btn" href="${contactData.resume.pdfUrl}" target="_blank" rel="noreferrer">View original PDF [↗]</a><a class="btn btn--primary" href="${contactData.resume.pdfUrl}" download="${contactData.resume.downloadFilename}">Download PDF [↓]</a></div></div></div>`;
}
export function initResumeViewer(){
 const modal=$("#resume-modal"),close=$("#resume-close");if(!modal||!close)return;let lastFocus=null;
 const open=()=>{lastFocus=document.activeElement;modal.hidden=false;document.body.style.overflow="hidden";requestAnimationFrame(()=>{modal.classList.add("is-open");close.focus();});};
 const shut=()=>{modal.classList.remove("is-open");document.body.style.overflow="";setTimeout(()=>{modal.hidden=true;lastFocus?.focus?.();},280);};
 $$('[data-action="open-resume"]').forEach(b=>b.addEventListener("click",open));close.addEventListener("click",shut);
 modal.addEventListener("click",e=>{if(e.target===modal)shut();});
 modal.addEventListener("keydown",e=>{if(e.key==="Escape")shut();});
}
