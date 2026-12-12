import {profile} from "../data/profile.js";
import {$$,$} from "../utils/dom.js";
import {smoothScrollTo} from "../utils/scroll.js";
export function renderTopBar(){
  return `<header class="top-bar"><a class="brand-mark" href="#hero" aria-label="${profile.fullName}, top">
    <span class="brand-monogram">RD</span><span>${profile.fullName}</span></a>
    <span class="top-edition">PORTFOLIO / ${profile.year}</span></header>`;
}
export function renderDockNav(){
  const items=[["hero","00","Top"],["about","01","About"],["skills","02","Skills"],["projects","03","Projects"],["journey","04","Journey"],["contact","05","Contact"]];
  return `<nav class="dock-nav" aria-label="Main navigation">${items.map(([id,n,label],i)=>`<a class="dock-item${i===0?" is-active":""}" href="#${id}" data-section="${id}"><small>${n}</small>${label}</a>`).join("")}<button class="dock-item dock-resume" data-action="open-resume"><small>06</small>Résumé</button></nav>`;
}
export function initNavbar(){
  $$(".dock-item[href]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();smoothScrollTo(a.getAttribute("href"));}));
  const links=$$(".dock-item[data-section]");
  const sections=links.map(a=>$(a.getAttribute("href"))).filter(Boolean);
  const io=new IntersectionObserver(entries=>{
    const active=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!active)return;
    links.forEach(a=>a.classList.toggle("is-active",a.dataset.section===active.target.id));
  },{threshold:[.15,.35,.6],rootMargin:"-15% 0px -35% 0px"});
  sections.forEach(s=>io.observe(s));
  const dock=$(".dock-nav");
  if(!window.matchMedia("(hover:none)").matches) dock.addEventListener("pointermove",e=>{
    $$(".dock-item",dock).forEach(item=>{
      const r=item.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));
      const scale=Math.max(1,1.22-d/170); item.style.transform=`translateY(${(1-scale)*20}px) scale(${scale})`;
    });
  });
  dock.addEventListener("pointerleave",()=>$$(".dock-item",dock).forEach(item=>item.style.transform=""));
}
