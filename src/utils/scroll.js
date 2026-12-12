export function smoothScrollTo(target){
 const el=typeof target==="string"?document.querySelector(target):target;
 if(!el)return;
 el.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}
