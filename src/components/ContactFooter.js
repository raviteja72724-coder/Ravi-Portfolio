import {contactData} from "../data/contact.js";
import {escapeHtml,$$} from "../utils/dom.js";
import {copyText,toast} from "../utils/dom.js";
export function renderContactFooter(){
 const c=contactData;
 return `<section id="contact" class="section contact-section"><div class="container">
 <div class="section-header" data-reveal><div class="section-coord"><b>${c.index}</b><i></i> ${c.label}</div><div class="section-title-wrap"><p class="section-lead">DIRECT CONNECT · ${escapeHtml(c.location)}</p></div></div>
 <div class="contact-layout">
 <div class="contact-lead-col" data-reveal><h2 class="contact-headline">Let's build something<br><em>dependable.</em></h2><p class="contact-sub">${escapeHtml(c.subline)}</p><a class="btn btn--primary resume-cta" href="${c.resume.pdfUrl}" target="_blank" rel="noreferrer">View &amp; download résumé <span class="keycap">[↗]</span></a></div>
 <div class="contact-channels" data-reveal>
 <div class="channel-row"><div><span class="channel-label">Email</span><a class="channel-value" href="mailto:${c.email}">${c.email}</a></div><button class="copy-btn" data-copy="${c.email}">Copy</button></div>
 <div class="channel-row"><div><span class="channel-label">Phone</span><a class="channel-value" href="tel:+917842513860">${c.phone}</a></div><button class="copy-btn" data-copy="${c.phone}">Copy</button></div>
 <div class="channel-row"><div><span class="channel-label">LinkedIn</span><a class="channel-value" href="${c.linkedinUrl}" target="_blank" rel="noreferrer">${c.linkedinLabel}</a></div><a class="channel-open" href="${c.linkedinUrl}" target="_blank" rel="noreferrer">[↗]</a></div>
 <div class="channel-row"><div><span class="channel-label">GitHub</span><a class="channel-value" href="${c.githubUrl}" target="_blank" rel="noreferrer">${c.githubLabel}</a></div><a class="channel-open" href="${c.githubUrl}" target="_blank" rel="noreferrer">[↗]</a></div>
 <div class="channel-row"><div><span class="channel-label">Location</span><span class="channel-value">${escapeHtml(c.location)}</span></div><span class="channel-open">⌖</span></div>
 <div class="contact-socials"><span>LET'S CONNECT</span><a href="mailto:${c.email}" aria-label="Email"><img src="/assets/gmail-logo.png" alt="Gmail"></a><a href="${c.githubUrl}" target="_blank" rel="noreferrer" aria-label="GitHub"><img src="/assets/github-logo.png" alt="GitHub"></a><a href="${c.linkedinUrl}" target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src="/assets/linkedin-logo.png" alt="LinkedIn"></a></div>
 </div></div></div></section>
 <footer class="site-footer"><div class="container footer-inner"><span>${escapeHtml(c.footerText)}</span><span>HYDERABAD, TELANGANA · INDIA</span><a href="#hero">BACK TO TOP ↑</a></div></footer>`;
}
export function initContactActions(){
 $$("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const ok=await copyText(b.dataset.copy);b.textContent=ok?"Copied ✓":"Copy";toast(ok?"Copied to clipboard":"Unable to copy");setTimeout(()=>b.textContent="Copy",1800);}));
}
