import {useEffect,useRef} from 'react';
import {pointerMode} from './cursor.js';

// One drawing in viewport coordinates, independent of WebGL and DPR.
// Position is updated directly; moving the mouse never re-renders the app.
export function StudioCursor({root}){
  const cursor=useRef(null);
  useEffect(()=>{
    const studio=root.current,node=cursor.current;
    const contrast=window.matchMedia('(forced-colors: active)');
    let x,y,frame=0;
    const hide=()=>{
      delete studio.dataset.pointer;
      cancelAnimationFrame(frame);
      frame=0;
    };
    const mode=(target,pressed)=>{
      const next=pointerMode(target,pressed);
      if(node.dataset.mode!==next)node.dataset.mode=next;
    };
    // Update after release, scroll or a change of controls under a still mouse.
    const refresh=()=>{
      if(frame||!studio.dataset.pointer)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        const target=document.elementFromPoint(x,y);
        if(!target||!studio.contains(target))return hide();
        mode(target,false);
      });
    };
    const move=e=>{
      if(e.pointerType!=='mouse'||contrast.matches||!studio.contains(e.target))return hide();
      // A synthesized pointerover at (0,0) on page load is not evidence
      // of a mouse. Wait for actual motion or a press before taking over.
      if(!studio.dataset.pointer&&e.type!=='pointermove'&&e.type!=='pointerdown')return;
      if(!studio.dataset.pointer&&e.type==='pointermove'&&e.clientX===0&&e.clientY===0)return;
      x=e.clientX;y=e.clientY;
      if(x<0||y<0||x>=window.innerWidth||y>=window.innerHeight)return hide();
      if(frame){cancelAnimationFrame(frame);frame=0;}
      node.style.transform='translate3d('+(x-20)+'px,'+(y-20)+'px,0)';
      mode(e.target,!!e.buttons);
      if(!studio.dataset.pointer)studio.dataset.pointer='mouse';
      if(e.type==='pointerup')refresh();
    };
    // Real events rather than a pointer media query also cover hybrid devices.
    const controller=new AbortController();
    const listen=(target,type,fn)=>target.addEventListener(type,fn,{capture:true,passive:true,signal:controller.signal});
    for(const event of ['pointermove','pointerover','pointerdown','pointerup'])listen(studio,event,move);
    for(const event of ['pointercancel','dragstart'])listen(studio,event,hide);
    listen(document,'pointerleave',e=>{if(e.target===document||e.target===document.documentElement)hide();});
    listen(document,'visibilitychange',hide);
    listen(window,'blur',hide);
    listen(contrast,'change',hide);
    listen(studio,'scroll',refresh);
    listen(studio,'click',refresh);
    listen(studio,'keyup',refresh);
    return ()=>{controller.abort();hide();};
  },[root]);
  return <div ref={cursor} className="studio-cursor" aria-hidden="true">
    <svg viewBox="0 0 40 40" focusable="false">
      <circle className="cursor-ring" cx="20" cy="20" r="11"/>
      <path className="cursor-ticks" d="M20 3v5m0 24v5M3 20h5m24 0h5"/>
      <path className="cursor-arrows" d="M9 15l-5 5 5 5m22-10 5 5-5 5"/>
      <path className="cursor-type" d="M17 11h6m-3 0v18m-3 0h6"/>
      <circle className="cursor-dot" cx="20" cy="20" r="2.6"/>
    </svg>
  </div>;
}
