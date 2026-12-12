import {applyTheme,getSavedTheme,prefersReducedMotion} from "../utils/dom.js";
export function renderPullCordSwitch(){
 const light=getSavedTheme()==="light";
 return `<div class="lamp-beam"></div><div class="lamp-switch-wrap"><button class="lamp-btn" id="theme-lamp-switch" role="switch" aria-checked="${light}" aria-label="Toggle light and dark theme">
 <span class="lamp-state-label" id="lamp-state-label">${light?"Light · pull for dark":"Dark · pull for light"}</span>
 <svg class="lamp-svg" viewBox="0 0 64 112" fill="none" aria-hidden="true">
 <line x1="32" y1="0" x2="32" y2="20" stroke="currentColor" stroke-opacity=".35"/>
 <path class="lamp-shade" d="M21 20H43L52 38H12L21 20Z"/>
 <circle class="lamp-bulb" cx="32" cy="40" r="4.5"/>
 <line id="lamp-cord-line" class="lamp-cord-line" x1="32" y1="45" x2="32" y2="86"/>
 <circle id="lamp-knob" class="lamp-knob" cx="32" cy="90" r="5"/></svg></button></div>`;
}
export function initPullCordSwitch(){
 const btn=document.getElementById("theme-lamp-switch"),line=document.getElementById("lamp-cord-line"),knob=document.getElementById("lamp-knob"),label=document.getElementById("lamp-state-label");
 if(!btn)return;
 const update=()=>{const light=document.documentElement.dataset.theme==="light";btn.setAttribute("aria-checked",String(light));label.textContent=light?"Light · pull for dark":"Dark · pull for light";};
 const toggle=()=>{applyTheme(document.documentElement.dataset.theme==="light"?"dark":"light");update();};
 let dragging=false,startY=0,dy=0,moved=false,suppress=false;
 const stretch=n=>{line.setAttribute("y2",86+n);knob.setAttribute("cy",90+n);};
 btn.addEventListener("pointerdown",e=>{dragging=true;moved=false;startY=e.clientY;dy=0;btn.classList.add("is-pulling");btn.setPointerCapture?.(e.pointerId);});
 btn.addEventListener("pointermove",e=>{if(!dragging)return;dy=Math.max(0,Math.min(34,e.clientY-startY));moved=dy>6;stretch(dy);});
 const end=e=>{if(!dragging)return;dragging=false;btn.classList.remove("is-pulling");if(moved){suppress=true;toggle();setTimeout(()=>suppress=false,70);}stretch(0);};
 btn.addEventListener("pointerup",end);btn.addEventListener("pointercancel",end);
 btn.addEventListener("click",e=>{if(suppress){e.preventDefault();return;}if(!dragging)toggle();});
 update();
}
