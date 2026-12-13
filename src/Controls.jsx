import {IconX,IconCheck} from './icons.jsx';
import { Children, Fragment, createContext, useContext, useId, useRef, useState } from 'react';
import { PresetSymbol } from './PresetSymbol.jsx';
import { VariantGrid } from './VariantGrid.jsx';
import { PRESETS, TAB_LABELS } from './state.js';
import { snapValue, dragValue, valueAdapter } from './controlMath.js';

export const ControlGestureContext=createContext(null);

export function Tool({ label, children, className = '', ...props }) {
  return <button type="button" className={`icon-button ${className}`} aria-label={label} title={label} {...props}>{children}</button>;
}

const controlCount = children => Children.toArray(children).reduce((count,child)=>count+(child.type===Fragment?controlCount(child.props.children):1),0);
export function KnobGrid({ children, className = '', label }) {
  return <div className={`knob-grid ${className}`} data-count={controlCount(children)} role={label?'group':undefined} aria-label={label}>{children}</div>;
}

// Evenly spaced index marks on the same 270° arc as the pointer.
const dialScale = Array.from({length:13},(_,i)=>
  <line key={i} x1={32} x2={32} y1={i%3===0?-1.5:0} y2={1.6} transform={`rotate(${i*22.5-135} 32 32)`}/>);

export function Knob({label,ariaLabel=label,value,min=0,max=1,step=.01,onChange,format,unit=format?'':'%',inputScale=format?1:100,precision,disabled=false,disabledReason,onStart,showValue=true}){
  const gesture=useRef(null),origin=useRef(null),editingRef=useRef(false),suppress=useRef(false);
  const transaction=useContext(ControlGestureContext),errorId=useId();
  const [dragging,setDragging]=useState(false),[editing,setEditing]=useState(false);
  const [draft,setDraft]=useState(''),[error,setError]=useState('');
  const adapter=valueAdapter({min,max,step,scale:inputScale,unit,precision});
  const formatted=format?format(value):adapter.draft(value)+'%';
  const progress=Math.max(0,Math.min(1,(value-min)/(max-min)));
  const angle=(progress*270-135)*Math.PI/180;
  const set=v=>onChange(snapValue(v,min,max,step));
  const open=()=>{
    if(!showValue||disabled)return;
    setDraft(adapter.draft(value));setError('');editingRef.current=true;setEditing(true);
  };
  const close=(focus=true)=>{
    editingRef.current=false;setEditing(false);setError('');
    if(focus)requestAnimationFrame(()=>origin.current?.focus({preventScroll:true}));
  };
  const commit=(focus=true)=>{
    if(!editingRef.current)return;
    const result=adapter.parse(draft);
    if(result.error){if(focus)setError(result.error);else close(false);return;}
    if(result.value!==value){onStart?.();set(result.value);}
    close(focus);
  };
  const begin=e=>{
    if(e.button!==0||gesture.current)return;
    // WebKit suppresses the follow-up click when a touch pointerdown is cancelled.
    if(e.pointerType!=='touch')e.preventDefault();
    e.currentTarget.focus({preventScroll:true});
    suppress.current=false;
    gesture.current={pointer:e.pointerId,start:value,y:e.clientY,moved:false,last:value};
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move=e=>{
    const g=gesture.current;
    if(!g||g.pointer!==e.pointerId)return;
    const distance=g.y-e.clientY;
    if(!g.moved){
      if(Math.abs(distance)<4)return;
      onStart?.();transaction?.begin();g.moved=true;setDragging(true);
    }
    const next=dragValue(g.start,distance,min,max,step,e.shiftKey);
    if(next!==g.last){g.last=next;set(next);}
  };
  const end=(e,cancel=false)=>{
    const g=gesture.current;
    if(!g||e.pointerId!==g.pointer)return;
    gesture.current=null;suppress.current=cancel||g.moved;setDragging(false);
    if(!g.moved)return;
    if(cancel){if(transaction)transaction.cancel();else set(g.start);}
    else transaction?.end();
  };
  const keyDown=e=>{
    if(e.key==='Escape'&&gesture.current){
      e.preventDefault();e.stopPropagation();end({pointerId:gesture.current.pointer},true);return;
    }
    const steps={ArrowUp:step,ArrowRight:step,ArrowDown:-step,ArrowLeft:-step,PageUp:step*10,PageDown:-step*10};
    if(e.key in steps||e.key==='Home'||e.key==='End'){
      e.preventDefault();onStart?.();
      set(e.key==='Home'?min:e.key==='End'?max:value+steps[e.key]);return;
    }
    if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[0-9-]$/.test(e.key)){
      e.preventDefault();e.stopPropagation();open();setDraft(e.key);
    }
  };
  return <div className={'knob-field'+(dragging?' is-dragging':'')+(disabled?' is-disabled':'')+(editing?' is-editing':'')}>
    <button ref={origin} type="button" className="knob" role="spinbutton" aria-label={ariaLabel}
      aria-valuemin={adapter.min} aria-valuemax={adapter.max} aria-valuenow={Number(adapter.draft(value))}
      aria-valuetext={formatted} title={disabledReason||'Trascina in verticale · Shift per precisione · Tocca per scrivere'}
      aria-hidden={editing||undefined} disabled={disabled||editing}
      onPointerDown={begin} onPointerMove={move} onPointerUp={e=>end(e)}
      onPointerCancel={e=>end(e,true)} onLostPointerCapture={e=>end(e,true)}
      onKeyDown={keyDown} onClick={e=>{
        const pointer=e.detail>0||e.nativeEvent?.pointerType||e.nativeEvent?.sourceCapabilities?.firesTouchEvents;
        if(!pointer||!suppress.current)open();
        suppress.current=false;
      }}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <g className="scale">{dialScale}</g>
        <path className="knob-track" pathLength="100" d="M12.201 51.799a28 28 0 1 1 39.598 0"/>
        {progress>0&&<path className="knob-progress" pathLength="100" strokeDasharray={`${progress*100} 100`} d="M12.201 51.799a28 28 0 1 1 39.598 0"/>}
        <circle className="knob-dot" cx={32+28*Math.sin(angle)} cy={32-28*Math.cos(angle)} r="3"/>
      </svg>
      {showValue&&<span className="value-edit" data-long={formatted.length>=6}>{formatted}</span>}
    </button>
    <span className="control-label">{label}</span>
    {disabled&&disabledReason&&<span className="control-reason">{disabledReason}</span>}
    {editing&&<div className="number-editor" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))commit(false);}}>
      <input autoFocus className="number-entry" type="text" inputMode="decimal" aria-label={`Valore ${ariaLabel}`}
        aria-invalid={!!error} aria-describedby={error?errorId:undefined} value={draft}
        onFocus={e=>{e.target.select();e.target.closest('.knob-field').scrollIntoView({block:'nearest'});}}
        onChange={e=>{setDraft(e.target.value);setError('');}}
        onKeyDown={e=>{
          if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopPropagation();e.key==='Enter'?commit():close();}
        }}/>
      <button type="button" aria-label={`Conferma ${ariaLabel}`} onMouseDown={e=>e.preventDefault()} onClick={()=>commit()}><IconCheck size={16} weight="regular"/></button>
      <button type="button" aria-label={`Annulla ${ariaLabel}`} onMouseDown={e=>e.preventDefault()} onClick={()=>close()}><IconX size={15}/></button>
      {error&&<span className="number-error" role="alert" id={errorId}>{error}</span>}
    </div>}
  </div>;
}

export function Slider({label,min=0,max=1,step=.001,value,onChange,disabled}){
  const ratio=Math.max(0,Math.min(1,(value-min)/(max-min)));
  return <input className="line-slider" aria-label={label} type="range" min={min} max={max} step={step} disabled={disabled}
    style={{'--progress':ratio*100+'%'}} value={value} onChange={event=>onChange(Number(event.target.value))}/>;
}

export function Toggle({ label, checked, onChange, disabled = false, icon: Icon }) {
  return <button type="button" role="switch" aria-checked={checked} disabled={disabled} className={`toggle ${checked ? 'selected' : ''}`} onClick={() => onChange(!checked)}>{Icon && <Icon size={17} />}<span>{label}</span><i aria-hidden="true"><b /></i></button>;
}

export function Choices({label,value,options,onChange}){
  const navigate=e=>{
    const items=[...e.currentTarget.querySelectorAll('button:not(:disabled)')];
    const current=items.indexOf(e.target);
    if(current===-1)return;
    const index={Home:0,End:items.length-1,ArrowRight:current+1,ArrowLeft:current-1}[e.key];
    if(index===undefined)return;
    e.preventDefault();
    const item=items[Math.max(0,Math.min(items.length-1,index))];
    if(item!==e.target){item.focus({preventScroll:true});item.click();}
  };
  return <div className="choice-field">
    <span className="control-label">{label}</span>
    <div className="choices" role="group" aria-label={label} onKeyDown={navigate}>
      {options.map(o=><button type="button" key={o.value} disabled={o.disabled} aria-label={o.ariaLabel}
        title={o.ariaLabel||(typeof o.label==='string'?o.label:undefined)}
        aria-pressed={o.value===value} className={o.value===value?'selected':''} onClick={()=>onChange(o.value)}>{o.label}</button>)}
    </div>
  </div>;
}

export function Presets({category,selected,onChoose,disabled}) {
  const label=category==='motion'?'Movimento':TAB_LABELS[category];
  return <VariantGrid items={PRESETS[category]} selected={selected} onChoose={onChoose} disabled={disabled} label={`Preset ${label}`} className={`presets-${category}`} renderSymbol={p=>category==='product'?<i className={`finish-sample finish-${p.id}`}/>:<PresetSymbol category={category} id={p.id}/>}/>;
}

export function Category({ id, title, icon: Icon, action, children }) {
  return <section className={`category category-${id}`} id={`category-${id}`} aria-labelledby={`title-${id}`}><header className="category-heading"><h2 id={`title-${id}`}>{title}</h2><span className="category-index">{String(['product','scene','lighting','camera','motion'].indexOf(id)+1).padStart(2,'0')}</span>{action}</header>{children}</section>;
}
