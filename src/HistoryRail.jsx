import {useEffect,useRef,useState} from 'react';
import {historyLayout,historyIndex,historyPosition,historyWheelDistance,historyKey} from './historyNavigation.js';

function bounds(node,total) {
  const {left,width}=node.getBoundingClientRect();
  const centre=typeof window==='undefined'?width/2:window.innerWidth/2-left;
  return {...historyLayout(width,total,centre),left};
}

export function HistoryRail({cursor,labels,onSeek,disabled}){
  const total=labels.length,gesture=useRef(null),track=useRef(null),wheel=useRef(null),timer=useRef(null);
  const [preview,setPreview]=useState(null), [layout,setLayout]=useState(()=>historyLayout(320,total));
  const unavailable=disabled||!total;
  const position=preview??cursor,selected=Math.round(position);
  const reset=()=>{
    gesture.current=null;wheel.current=null;clearTimeout(timer.current);setPreview(null);
  };
  useEffect(()=>{
    const node=track.current;
    const measure=()=>setLayout(bounds(node,total));
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener('resize',measure);
    return ()=>{observer.disconnect();window.removeEventListener('resize',measure);};
  },[total]);
  useEffect(()=>{
    reset();
    return ()=>clearTimeout(timer.current);
  },[cursor,total,disabled]);
  const restore=index=>{
    reset();
    if(index!==cursor)onSeek(index,{quiet:true});
  };
  useEffect(()=>{
    const node=track.current;
    function scroll(event){
      if(unavailable||gesture.current||event.ctrlKey)return;
      event.preventDefault();
      wheel.current=historyPosition(wheel.current??cursor,historyWheelDistance(event),total);
      setPreview(wheel.current);
      clearTimeout(timer.current);
      timer.current=setTimeout(()=>restore(Math.round(wheel.current)),140);
    }
    node.addEventListener('wheel',scroll,{passive:false});
    return ()=>node.removeEventListener('wheel',scroll);
  },[cursor,total,unavailable,onSeek]);
  const begin=event=>{
    if(unavailable||event.button!==0||gesture.current)return;
    const node=event.currentTarget;
    event.preventDefault();reset();
    node.focus({preventScroll:true});node.setPointerCapture(event.pointerId);
    const at=bounds(node,total);
    gesture.current={pointer:event.pointerId,at};
    setPreview(historyIndex(event.clientX-at.left,at,total));
  };
  const drag=(event,done=false)=>{
    const g=gesture.current;
    if(!g||event.pointerId!==g.pointer)return;
    const value=historyIndex(event.clientX-g.at.left,g.at,total);
    if(done)restore(Math.round(value));else setPreview(value);
  };
  const cancel=event=>{if(gesture.current?.pointer===event.pointerId)reset();};
  const keyDown=event=>{
    if(unavailable)return;
    if(event.key==='Escape'&&(gesture.current||wheel.current!==null)){
      event.preventDefault();event.stopPropagation();reset();return;
    }
    if(gesture.current)return;
    const next=historyKey(event.key,cursor,total);
    if(next===null)return;
    event.preventDefault();restore(next);
  };
  const x=layout.start+layout.step*position;
  return <div className="history-rail" role="group" aria-label="Cronologia modifiche">
    <div ref={track} className={'history-track'+(preview!==null?' is-dragging':'')} role="slider"
      tabIndex={unavailable?-1:0} aria-label="Posizione cronologia"
      aria-description="Tocca un punto o trascina a sinistra per tornare indietro e a destra per avanzare. Rilascia per applicare."
      aria-valuemin={0} aria-valuemax={total} aria-valuenow={selected} aria-orientation="horizontal"
      aria-valuetext={`${selected} di ${total} · ${selected?labels[selected-1]:'Inizio'}${selected===total?' · Presente':''}`}
      aria-disabled={!!unavailable} data-at-present={selected===total}
      onPointerDown={begin} onPointerMove={event=>drag(event)} onPointerUp={event=>drag(event,true)}
      onPointerCancel={cancel} onLostPointerCapture={cancel} onKeyDown={keyDown}>
      <span className="history-line" aria-hidden="true"/>
      <span className="history-fill" aria-hidden="true" style={{left:layout.start,width:layout.step*position}}/>
      {Array.from({length:total+1},(_,index)=>{
        if(index!==total&&index%layout.stride)return null;
        return <i key={index} data-index={index} aria-hidden="true"
          className={'history-point '+(index<=position?'past':'future')}
          style={{left:layout.start+index*layout.step}}/>;
      })}
      <i className="history-dot" aria-hidden="true" style={{left:x}}/>
    </div>
  </div>;
}
