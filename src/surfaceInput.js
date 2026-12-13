// OrbitControls also listens on the canvas. Track the full path, so dragging
// away and back to the same point or ending a pinch cannot select a part.
export function bindSurfaceInput(canvas,actions){
  let tap=null,last=-Infinity,pending=null;
  function clear(){
    clearTimeout(pending);pending=null;
    actions.clear();
  }
  function down(e){
    clear();
    tap=actions.enabled()&&e.isPrimary!==false&&e.button===0?
      {id:e.pointerId,x:e.clientX,y:e.clientY,tolerance:e.pointerType==='touch'?8:5}:null;
  }
  const inRange=e=>tap&&tap.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=tap.tolerance;
  function up(e){
    const select=inRange(e)&&actions.enabled()&&e.button===0;
    tap=null;
    if(select)actions.pick(e,actions.focusing()&&!actions.simple()?'focus':'select');
  }
  function cancel(){tap=null;clear();}
  function move(e){
    if(tap&&!inRange(e))tap=null;
    if(e.pointerType!=='mouse'||e.buttons||!actions.enabled()||actions.dragging()||actions.focusing())return;
    actions.move(e.clientX,e.clientY);
    clearTimeout(pending);
    const hover=()=>{
      pending=null;
      if(actions.enabled()&&!actions.dragging()&&!actions.focusing()){
        last=performance.now();
        actions.pick(e,'hover');
      }
    };
    const delay=90-(performance.now()-last);
    if(delay<=0)hover();else pending=setTimeout(hover,delay);
  }
  function focus(e){
    if(!actions.simple()&&actions.enabled()&&e.button===0)actions.pick(e,'focus');
  }
  const handlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,
    pointerleave:cancel,lostpointercapture:cancel,dblclick:focus};
  for(const [name,handler] of Object.entries(handlers))canvas.addEventListener(name,handler);
  return ()=>{
    clearTimeout(pending);
    for(const [name,handler] of Object.entries(handlers))canvas.removeEventListener(name,handler);
  };
}
