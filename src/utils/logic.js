export const columns = ["todo","in-progress","done"];
export function moveTask(list,id,to) {
  if(!columns.includes(to)) return list;
  return list.map(task=>task.id===id?{...task,column:to}:task);
}
export function getOrbitalPoint(radius,angle,center=50) {
  const rad=angle*Math.PI/180;
  return {x:+(center+Math.cos(rad)*radius).toFixed(2),y:+(center+Math.sin(rad)*radius).toFixed(2)};
}
export function formatMoney(value) {
  return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
}
export function computeIncomeTax(income, regime) {
  const n=Math.max(0,Number(income)||0);
  const slabs=regime==="new"
    ? [[300000,0],[300000,.05],[300000,.1],[300000,.15],[300000,.2],[Infinity,.3]]
    : [[250000,0],[250000,.05],[500000,.2],[Infinity,.3]];
  let remaining=n,tax=0;
  for(const [width,rate] of slabs){const taxable=Math.min(remaining,width);tax+=taxable*rate;remaining-=taxable;if(remaining<=0)break;}
  return Math.round(tax*1.04);
}
