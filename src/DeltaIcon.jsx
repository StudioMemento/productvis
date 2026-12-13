import { useId, useRef, useState, useEffect } from 'react';
import { IconSparkles,IconSphere,IconMountain,IconSun,IconCamera,IconMagicWand } from './icons.jsx';

const icons={mat:IconSphere,env:IconMountain,light:IconSun,cam:IconCamera,fx:IconMagicWand,global:IconSparkles};
const perimeter='M28 3C48 3 53 8 53 28C53 48 48 53 28 53C8 53 3 48 3 28C3 8 8 3 28 3Z';
const shifts={ArrowUp:1,ArrowDown:-1,ArrowRight:1,ArrowLeft:-1,PageUp:10,PageDown:-10};

// Reserve enough travel to reach zero even close to the bottom of a phone.
export function deltaFromDrag(start,distance,fine=false,travel=100/.75) {
  const scale=100/travel*(fine ? .2 : 1);
  return Math.round(Math.max(0,Math.min(100,start+distance*scale)));
}

export function DeltaIcon({kind,label,value,compact=false,onChange,onGenerate,onContext,disabled=false,blocked=false,locked=false,blockedReason}){
  const Icon=icons[kind]||icons.global;
  const gesture=useRef(null),suppressClick=useRef(false),flashTimer=useRef(null);
  const [dragging,setDragging]=useState(false),[flashing,setFlashing]=useState(false),[feedback,setFeedback]=useState('');
  const maskId='level-'+useId();
  const primary=kind==='global';
  const hint=primary?'Tocca per variare la scena':'Tocca per variare';
  useEffect(()=>()=>clearTimeout(flashTimer.current),[]);
  const generate=()=>{
    clearTimeout(flashTimer.current);
    if(blocked){
      setFlashing(false);
      setFeedback(blockedReason||(value===0?'Alza il delta per generare una variante':'Sblocca un controllo o alza il delta'));
      flashTimer.current=setTimeout(()=>setFeedback(''),2300);
      return;
    }
    setFeedback('');setFlashing(true);
    flashTimer.current=setTimeout(()=>setFlashing(false),320);
    onGenerate();
  };
  const begin=event=>{
    if(event.button!==0||gesture.current)return;
    event.preventDefault();
    event.currentTarget.focus({preventScroll:true});
    event.currentTarget.setPointerCapture(event.pointerId);
    const space=(globalThis.innerHeight||Infinity)-event.clientY-10;
    gesture.current={id:event.pointerId,start:value,last:value,y:event.clientY,moved:false,travel:Math.max(32,Math.min(100/.75,space))};
    suppressClick.current=false;
    setFeedback('');onContext?.();
  };
  const move=event=>{
    const g=gesture.current;
    if(!g||g.id!==event.pointerId)return;
    const dy=g.y-event.clientY;
    if(Math.abs(dy)>5)g.moved=true;
    if(!g.moved)return;
    setDragging(true);
    const next=deltaFromDrag(g.start,dy,event.shiftKey,g.travel);
    if(next!==g.last){g.last=next;onChange(next);}
  };
  const stop=(event,cancelled=false)=>{
    const g=gesture.current;if(!g||g.id!==event.pointerId)return;
    gesture.current=null;setDragging(false);suppressClick.current=true;
    if(cancelled){if(g.moved)onChange(g.start);return;}
    if(!g.moved)generate();
  };
  const activate=event=>{
    // A touch pointerup can be followed by a click whose detail is zero.
    // Keep keyboard and assistive activation without replaying the pointer.
    const native=event.nativeEvent ?? event;
    const fromPointer=event.detail>0 || native.pointerType || native.sourceCapabilities?.firesTouchEvents;
    const handled=suppressClick.current && fromPointer;
    suppressClick.current=false;
    if(handled)return;
    onContext?.();
    generate();
  };
  const adjust=event=>{
    if(event.key==='Escape'&&gesture.current){
      event.preventDefault();event.stopPropagation();stop({pointerId:gesture.current.id},true);return;
    }
    if(event.key in shifts||event.key==='Home'||event.key==='End'){
      event.preventDefault();setFeedback('');onContext?.();
      onChange(event.key==='Home'?0:event.key==='End'?100:Math.max(0,Math.min(100,value+shifts[event.key]*(event.shiftKey?10:1))));
    }
  };
  if(compact)return <button type="button" className={'vary-local'+(dragging?' adjusting':'')+(flashing?' applied':'')}
    data-axis={kind} aria-label={`Varia ${label}`} aria-disabled={blocked} disabled={disabled}
    title={blocked?blockedReason:`Varia solo ${label} · trascina per il delta`}
    style={{'--level':value+'%'}}
    onPointerDown={begin} onPointerMove={move} onPointerUp={e=>stop(e)}
    onPointerCancel={e=>stop(e,true)} onLostPointerCapture={e=>{if(gesture.current)stop(e,true);}}
    onClick={activate} onKeyDown={adjust}>
    <IconSparkles size={16} weight="regular"/><span>Varia {label}</span>
    {feedback&&<span className="vary-reason" role="status">{feedback}</span>}
  </button>;
  // Map 0–100 to the inner 50 SVG units so both endpoints are exact.
  return <button type="button" className={`delta-icon ${dragging?'is-dragging':''} ${flashing?'is-flashing':''} ${locked?'is-locked':''} ${blocked?'generation-blocked':''}`}
    role="slider" aria-label={`Genera ${label} · Delta`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={value}
    aria-valuetext={`${value}% · ${locked?'bloccato':'Invio genera · frecce regolano il delta'}`} aria-orientation="vertical"
    disabled={disabled} data-axis={kind} onPointerDown={begin} onPointerMove={move}
    onPointerUp={e=>stop(e)} onPointerCancel={e=>stop(e,true)} onLostPointerCapture={e=>{if(gesture.current)stop(e,true);}}
    onClick={activate}
    onKeyDown={adjust}>
    <svg className="delta-squircle" viewBox="0 0 56 56" aria-hidden="true">
      <defs><clipPath id={maskId}><path d={perimeter}/></clipPath></defs>
      <path className="delta-base" d={perimeter}/>
      <g clipPath={`url(#${maskId})`}>
        <rect className="delta-level" x="3" width="50" y={53-value/2} height={value/2}/>
        {value>0&&value<100&&<path className="delta-edge" d={`M3 ${53-value/2}H53`}/>}
      </g>
      <path className="delta-track" d={perimeter}/>
    </svg>
    <Icon className="delta-glyph" size={primary?34:25} weight={primary?'regular':'light'}/>
    <span className="delta-feedback" aria-hidden="true">{value}%</span>
    <span className={`delta-help ${feedback?'has-feedback':''}`} role={feedback?'status':undefined}>
      {feedback||<>{hint}<br/>Trascina per il delta · {value}%</>}
    </span>
  </button>;
}
