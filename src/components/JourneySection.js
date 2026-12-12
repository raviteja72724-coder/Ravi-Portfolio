import {journeyData} from "../data/journey.js";
import {escapeHtml} from "../utils/dom.js";
export function renderJourneySection(){
 return `<section id="journey" class="section"><div class="container">
 <div class="section-header" data-reveal><div class="section-coord"><b>${journeyData.index}</b><i></i> ${journeyData.label}</div><div class="section-title-wrap"><h2 class="section-title">${escapeHtml(journeyData.title)}</h2><p class="section-lead">${escapeHtml(journeyData.lead)}</p></div></div>
 <div class="journey-layout"><div class="journey-beam-col"><svg class="tracing-beam" viewBox="0 0 36 400" fill="none" aria-hidden="true"><line class="tracing-beam__track" x1="18" y1="10" x2="18" y2="390"/><line class="tracing-beam__fill" x1="18" y1="10" x2="18" y2="390"/><circle class="tracing-beam__halo" cx="18" cy="10" r="10"/><circle class="tracing-beam__beacon" cx="18" cy="10" r="4"/></svg></div>
 <div class="journey-content"><div data-reveal><p class="credentials-head">${journeyData.workflowTitle}</p><div class="workflow-grid">${journeyData.workflow.map((w,i)=>`<article class="workflow-stage${i===0?" is-active":""}"><span class="workflow-stage__num">STAGE ${w.step}</span><h3>${escapeHtml(w.title)}</h3><p>${escapeHtml(w.desc)}</p></article>`).join("")}</div></div>
 <div class="journey-entries">${journeyData.timeline.map(e=>`<article class="journey-row" data-reveal><div class="journey-row__period">${escapeHtml(e.period)}<span class="journey-row__kind">${escapeHtml(e.kind)}</span></div><div class="journey-row__body"><h3>${escapeHtml(e.title)}</h3><p class="journey-row__org">${escapeHtml(e.org)}</p><p class="journey-row__desc">${escapeHtml(e.description)}</p><ul class="journey-bullets">${e.bullets.map(b=>`<li>${escapeHtml(b)}</li>`).join("")}</ul></div></article>`).join("")}</div>
 <div data-reveal><p class="credentials-head">${journeyData.credentialsTitle}</p><div class="credentials-grid">${journeyData.credentials.map(c=>`<article class="credential-item"><span>${c.index}</span><h4>${escapeHtml(c.title)}</h4><small>${escapeHtml(c.issuer)}</small></article>`).join("")}</div></div></div></div>
 </div></section>`;
}
