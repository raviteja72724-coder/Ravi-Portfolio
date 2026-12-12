import {profile} from "../data/profile.js";
import {escapeHtml} from "../utils/dom.js";
export function renderAbout(){
 const a=profile.about;
 return `<section id="about" class="section"><div class="container">
  <div class="section-header" data-reveal><div class="section-coord"><b>${a.index}</b><i></i> ${a.label}</div><div class="section-title-wrap"><h2 class="section-title">${escapeHtml(a.title)}</h2><p class="section-lead">A practical approach to learning, engineering and solving real application problems.</p></div></div>
  <div class="about-layout">
   <div class="about-main" data-reveal><blockquote class="about-pull">“${escapeHtml(a.pullStatement)}”</blockquote><p class="about-body">${escapeHtml(a.bio)}</p></div>
   <aside class="about-details" data-reveal><div class="about-detail-block"><p class="about-detail-label">EDUCATION</p><p class="about-detail-value">${escapeHtml(a.education.degree)} · ${a.education.period}<span class="about-detail-sub">${escapeHtml(a.education.institution)}</span><span class="about-detail-sub">${escapeHtml(a.education.location)} · CGPA ${a.education.cgpa}</span></p></div>
   <div class="about-detail-block"><p class="about-detail-label">CORE COURSEWORK</p><div class="coursework-list">${a.coursework.map(x=>`<span>${escapeHtml(x)}</span>`).join("")}</div></div></aside>
   <div class="metrics-strip" data-reveal>${a.highlights.map(m=>`<div class="metric-cell"><span class="metric-value" data-counter data-target="${m.value}" data-decimals="${m.decimals}" data-suffix="${m.suffix}">${m.value.toFixed(m.decimals)}${m.suffix}</span><span class="metric-label">${escapeHtml(m.label)}</span></div>`).join("")}</div>
  </div>
 </div></section>`;
}
