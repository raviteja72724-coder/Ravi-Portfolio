import {profile} from "../data/profile.js";
import {escapeHtml} from "../utils/dom.js";
const split=t=>t.split("").map(c=>`<span class="split-char">${c===" "?"&nbsp;":escapeHtml(c)}</span>`).join("");
export function renderHero(){
 const {hero,portrait}=profile;
 return `<section id="hero" class="hero">
  <canvas class="hero-grid-canvas" aria-hidden="true"></canvas>
  <svg class="hero-threads" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 720 C320 520 680 860 1480 280"/><path d="M-60 220 C420 440 920 80 1500 540"/><path d="M180 -20 C420 340 980 420 1280 940"/></svg>
  <div class="container hero-inner">
   <div class="hero-copy">
    <div class="hero-meta-row"><span class="hero-status">${hero.status}</span><span>00 / PORTFOLIO · ${profile.year}</span></div>
    <h1 class="hero-headline"><span class="split-line">${split("Hello, I'm")}</span><span class="split-line"><em>${split("Ravi Teja")}</em></span><span class="split-line"><em>${split("Dondapati")}</em></span></h1>
    <p class="hero-role" data-role="${escapeHtml(hero.role)}">${escapeHtml(hero.role)}</p>
    <p class="hero-tagline">${escapeHtml(hero.tagline)}</p>
    <div class="hero-actions"><a href="#projects" class="btn btn--primary" data-scroll-to="#projects"><span>View projects</span><span class="keycap">[↓]</span></a><button class="btn" data-action="open-resume"><span>View résumé</span><span class="keycap">[↗]</span></button></div>
    <div class="hero-socials">
      <a href="mailto:${profile.email||"raviteja72724@gmail.com"}" aria-label="Email"><img src="/assets/gmail-logo.png" alt="Gmail"></a>
      <a href="https://github.com/raviteja72724-coder" target="_blank" rel="noreferrer" aria-label="GitHub"><img src="/assets/github-logo.png" alt="GitHub"></a>
      <a href="https://linkedin.com/in/raviteja72724" target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src="/assets/linkedin-logo.png" alt="LinkedIn"></a>
      <span>LET'S CONNECT</span>
    </div>
    <a class="hero-scroll-cue" href="#about" data-scroll-to="#about">Scroll to explore <span>[↓]</span></a>
   </div>
   <div class="hero-aperture-col"><figure class="hero-aperture">
    <div class="hero-aperture__frame"><i class="aperture-corner corner-tl"></i><i class="aperture-corner corner-br"></i>
      <img class="hero-aperture__img" src="${portrait.src}" alt="${portrait.alt}" fetchpriority="high">
    </div><figcaption class="hero-aperture__meta"><span>PROFILE / 001</span><span>HYDERABAD · INDIA</span></figcaption>
   </figure></div>
  </div>
  <div class="hero-footnote"><span>JAVA · SPRING BOOT · SQL</span><span>BUILD / LEARN / REPEAT</span></div>
 </section>`;
}
