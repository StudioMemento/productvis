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
      // Local reflection on the same stationary surface as the pointer.
      if(!e.buttons){
        const tile=e.target.closest('.axis-tab,.inspector-tab,.technical-rail button,.axis-actions>button,.vary-local');
        if(tile){
          const box=tile.getBoundingClientRect();
          tile.style.setProperty('--light-x',(x-box.left)+'px');
          tile.style.setProperty('--light-y',(y-box.top)+'px');
        }
      }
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
      <g className="cursor-square">
        <path d="M15 9H9v6"/><path d="M25 9h6v6"/>
        <path d="M31 25v6h-6"/><path d="M15 31H9v-6"/>
      </g>
      <path className="cursor-core" d="M20 17 23 20 20 23 17 20Z"/>
      <path className="cursor-cube" d="M20 12.5 26.5 16.25v7.5L20 27.5l-6.5-3.75v-7.5Z M13.5 16.25 20 20l6.5-3.75 M20 20v7.5"/>
      <path className="cursor-cross" d="M20 12v16M12 20h16"/>
      <path className="cursor-arrows" d="M9 15l-5 5 5 5m22-10 5 5-5 5"/>
      <path className="cursor-type" d="M17 11h6m-3 0v18m-3 0h6"/>
    </svg>
  </div>;
}
