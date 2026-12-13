// The visible history grows around the centre of the viewport. Keep the end
// stops clear of the soft fade, even if the two tool groups have unequal widths.
export function historyLayout(width, total, centre=width/2) {
  const edge=Math.min(width*.09,64);
  const step=Math.min(36,(width-2*edge)/Math.max(1,total));
  const span=total*step;
  const start=Math.max(edge,Math.min(width-edge-span,centre-span/2));
  // Crowded marks are sampled for display only. All edits remain selectable.
  return {start,step,span,stride:Math.max(1,Math.ceil(7/Math.max(1,step)))};
}
export function historyIndex(x,layout,total) {
  return layout.step ? Math.max(0,Math.min(total,(x-layout.start)/layout.step)) : 0;
}
export const historyPosition=(start,distance,total,step=24)=>Math.max(0,Math.min(total,start-distance/step));
export const historyWheelDistance = event => {
  const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
  return Math.max(-96,Math.min(96,delta*(event.deltaMode===1?16:event.deltaMode===2?240:1)))*.5;
};
export function historyKey(key,cursor,total){
  const steps={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageUp:5,PageDown:-5};
  if(key==='Home')return 0;if(key==='End')return total;
  return key in steps?Math.max(0,Math.min(total,cursor+steps[key])):null;
}
