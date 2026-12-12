import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/portal.css";
import "./styles/nav.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/projects.css";
import "./styles/journey.css";
import "./styles/contact.css";
import "./styles/resume.css";
import "./styles/refresh.css";
import {renderTopBar,renderDockNav,initNavbar} from "./components/Navbar.js";
import {renderHero} from "./components/Hero.js";
import {renderAbout} from "./components/About.js";
import {renderSkillsObservatory,initSkillsObservatory} from "./components/SkillsObservatory.js";
import {renderProjectsShowcase,initProjectsShowcase} from "./components/ProjectsShowcase.js";
import {renderJourneySection} from "./components/JourneySection.js";
import {renderContactFooter,initContactActions} from "./components/ContactFooter.js";
import {renderPullCordSwitch,initPullCordSwitch} from "./components/PullCordSwitch.js";
import {renderResumeModal,initResumeViewer} from "./components/ResumeViewer.js";
import {$$,$} from "./utils/dom.js";

const app=$("#app");
app.innerHTML=`<div class="scroll-progress"><i class="scroll-progress__bar"></i></div>${renderTopBar()}<main id="main-content">${renderHero()}${renderAbout()}${renderSkillsObservatory()}${renderProjectsShowcase()}${renderJourneySection()}${renderContactFooter()}</main>${renderDockNav()}${renderPullCordSwitch()}${renderResumeModal()}`;

initNavbar();initSkillsObservatory();initProjectsShowcase();initContactActions();initPullCordSwitch();initResumeViewer();

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}}),{threshold:.12});
$$('[data-reveal]').forEach(el=>revealObserver.observe(el));
const progress=$(".scroll-progress__bar");
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;};
addEventListener("scroll",updateProgress,{passive:true});updateProgress();

// Lightweight animated intro. The page remains usable when motion is reduced.
const portal=$("#portal-opening"),skip=$("#portal-skip"),bar=$("#portal-bar"),number=$("#portal-number"),status=$("#portal-status");
let introDone=false,frame=0;
function finishIntro(){if(introDone)return;introDone=true;portal?.classList.add("portal-is-done");document.body.classList.remove("portal-running");setTimeout(()=>portal?.remove(),750);}
if(portal){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced){finishIntro();}else{
  const start=performance.now(),duration=1450;
  const tick=now=>{if(introDone)return;const p=Math.min(1,(now-start)/duration),n=Math.round(p*100);if(bar)bar.style.width=`${n}%`;if(number)number.textContent=String(n).padStart(2,"0");if(status&&p>.55)status.textContent="Preparing the workspace";if(p>=1)finishIntro();else frame=requestAnimationFrame(tick);};
  frame=requestAnimationFrame(tick);
 }
 skip?.addEventListener("click",()=>{cancelAnimationFrame(frame);finishIntro();});
 addEventListener("keydown",e=>{if(e.key==="Escape")finishIntro();},{once:true});
}

// Draw a subtle responsive grid in the hero without requiring a canvas library.
const canvas=$(".hero-grid-canvas"),ctx=canvas?.getContext("2d");
if(canvas&&ctx){let w=0,h=0,dpr=1;const draw=()=>{const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--grid-stroke").trim()||"rgba(255,255,255,.04)";ctx.lineWidth=1;const gap=48;for(let x=0;x<w;x+=gap){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}for(let y=0;y<h;y+=gap){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}};draw();addEventListener("resize",draw,{passive:true});}
