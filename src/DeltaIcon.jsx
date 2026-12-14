import {useRef,useState,useEffect} from 'react';
import {AxisMark} from './MementoMarks.jsx';

const shifts={ArrowUp:1,ArrowDown:-1,ArrowRight:1,ArrowLeft:-1,PageUp:10,PageDown:-10};

// A fast drag can start a browser fling and swallow the next tap on a
// neighbouring control. Own touch movement only on the delta surfaces.
// React delegates touchmove passively, so use a local non-passive listener.
function bindDeltaTouch(button){
  if(!button)return;
  const preventSwipe=event=>{if(event.cancelable)event.preventDefault();};
  button.addEventListener('touchmove',preventSwipe,{passive:false});
  return ()=>button.removeEventListener('touchmove',preventSwipe);
}

// Reserve enough travel to reach zero even close to the bottom of a phone.
export function deltaFromDrag(start,distance,fine=false,travel=100/.75) {
  const scale=100/travel*(fine ? .2 : 1);
  return Math.round(Math.max(0,Math.min(100,start+distance*scale)));
}

// The filled portion follows the horizontal position, even beyond the
// clipped corners. Shift keeps the original value as the fine-drag origin.
export function deltaAtPointer(gesture,x,fine=false){
  const progress=fine?gesture.start+20*(x-gesture.x)/gesture.width:100*(x-gesture.left)/gesture.width;
  return Math.round(Math.max(0,Math.min(100,progress)));
}

function GenerateFace({value,filled=false}){
  return <span aria-hidden="true" className={filled?'generate-face filled':'generate-face'}>
    <span className="generate-title"><AxisMark kind="global"/><span>Genera</span></span>
    <span className="generate-value"><span>Δ</span>{value}</span>
  </span>;
}

export function DeltaIcon({kind,label,targetName,value,compact=false,onChange,onGenerate,onContext,disabled=false,blocked=false,locked=false,blockedReason}){
  const gesture=useRef(null),suppressClick=useRef(false),flashTimer=useRef(null);
  const [dragging,setDragging]=useState(false),[flashing,setFlashing]=useState(false),[feedback,setFeedback]=useState('');
  const primary=kind==='global';
  const hint=primary?'Genera una nuova scena':targetName?`Genera · ${targetName}`:'Tocca per generare';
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
    if(compact){
      const {width,left}=event.currentTarget.getBoundingClientRect();
      Object.assign(gesture.current,{x:event.clientX,left,width:Math.max(1,width)});
    }
    suppressClick.current=false;
    setFeedback('');onContext?.();
  };
  const move=event=>{
    const g=gesture.current;
    if(!g||g.id!==event.pointerId)return;
    const dy=g.y-event.clientY,dx=compact?event.clientX-g.x:0;
    if(!g.moved){
      if(Math.max(Math.abs(dx),Math.abs(dy))<=5)return;
      g.moved=true;
      g.direction=Math.abs(dx)>Math.abs(dy)?'horizontal':'vertical';
      setDragging(g.direction);
    }
    const next=g.direction==='horizontal'?deltaAtPointer(g,event.clientX,event.shiftKey):
      deltaFromDrag(g.start,dy,event.shiftKey,g.travel);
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
  if(compact)return <button ref={bindDeltaTouch} type="button" className={'vary-local'+(dragging?' adjusting':'')+(flashing?' applied':'')}
    data-axis={kind} aria-label={`Genera ${label}`} aria-disabled={blocked} disabled={disabled}
    data-drag={dragging||undefined}
    aria-description={`Delta ${value} su 100. Trascina per regolarlo o usa le frecce. Invio genera.`}
    title={blocked?blockedReason:'Premi per generare · trascina per il delta'}
    style={{'--level':value+'%'}}
    onPointerDown={begin} onPointerMove={move} onPointerUp={e=>stop(e)}
    onPointerCancel={e=>stop(e,true)} onLostPointerCapture={e=>{if(gesture.current)stop(e,true);}}
    onClick={activate} onKeyDown={adjust}>
    <span className="generate-skin"><GenerateFace value={value}/><GenerateFace value={value} filled/></span>
    {feedback&&<span className="vary-reason" role="status">{feedback}</span>}
  </button>;
  return <button ref={bindDeltaTouch} type="button" className={`delta-icon ${dragging?'is-dragging':''} ${flashing?'is-flashing':''} ${locked?'is-locked':''} ${blocked?'generation-blocked':''}`}
    role="slider" aria-label={`Genera ${label} · Delta`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={value}
    aria-valuetext={`${value}% · ${locked?'bloccato':'Invio genera · frecce regolano il delta'}`} aria-orientation="vertical"
    disabled={disabled} data-axis={kind} onPointerDown={begin} onPointerMove={move}
    onPointerUp={e=>stop(e)} onPointerCancel={e=>stop(e,true)} onLostPointerCapture={e=>{if(gesture.current)stop(e,true);}}
    onClick={activate}
    onKeyDown={adjust}>
    <AxisMark kind={kind} value={value}/>
    <span className="delta-feedback" aria-hidden="true">{value}%</span>
    <span className={`delta-help ${feedback?'has-feedback':''}`} role={feedback?'status':undefined}>
      {feedback||<>{hint}<br/>Trascina per il delta · {value}%</>}
    </span>
  </button>;
}
