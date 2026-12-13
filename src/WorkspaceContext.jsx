import {useState,useEffect,useRef} from 'react';
import {Knob,Tool} from './Controls.jsx';
import {DeltaIcon} from './DeltaIcon.jsx';
import {WorkspaceIcon} from './WorkspaceIcon.jsx';
import {IconChevronLeft} from './icons.jsx';

export function WorkspaceContext({title,axis,technical,tools}){
  const [expanded,setExpanded]=useState(false);
  const root=useRef(null),trigger=useRef(null);
  const {onChange,onDelta,onGenerate,onLock,onReset,axes,disabled,controlsDisabled,materialEligible,materialResettable}=tools;
  const {id,label}=axis,{locked,delta}=axes[id];
  const reason=controlsDisabled?'Attendi il modello':locked?'Sblocca '+label+' per generare una variante':delta===0?'Alza il delta per generare una variante':id==='mat'&&!materialEligible?'Scegli una superficie opaca modificabile':'';
  useEffect(()=>{
    if(!expanded)return;
    const close=e=>{if(!root.current?.contains(e.target))setExpanded(false);};
    const cancel=e=>{if(e.key==='Escape'){setExpanded(false);trigger.current?.focus();}};
    document.addEventListener('pointerdown',close);
    document.addEventListener('focusin',close);
    document.addEventListener('keydown',cancel);
    return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('focusin',close);document.removeEventListener('keydown',cancel);};
  },[expanded]);
  return <div className="workspace-context">
    <div className="context-line">
      <span className="context-title">{title}</span>
      {technical?<button type="button" className="back-axis" onClick={()=>onChange(axis.tab)}>
        <IconChevronLeft size={14} weight="regular"/>Torna a {label}</button>:<>
        <DeltaIcon kind={id} label={label} value={delta} compact onChange={value=>onDelta(id,value)}
          onGenerate={()=>onGenerate(id)} blocked={!!reason} blockedReason={reason} disabled={disabled}/>
        <div className="delta-editor" ref={root}>
          <button type="button" ref={trigger} className="context-delta" title="Intensità della variazione" aria-label={`Regola delta ${label}`} aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>Δ {delta}</button>
          {expanded&&<div className="axis-settings"><Knob label={`Delta ${label}`} value={delta} min={0} max={100} step={1} format={v=>String(v)} inputScale={1} onChange={v=>onDelta(id,v)} disabled={controlsDisabled}/><div><strong>Intensità della variazione</strong><small>{locked?'Il blocco esclude le variazioni. Puoi continuare a modificare a mano.':'Trascina per regolare o tocca il valore per scriverlo. A zero la variazione è disattivata.'}</small></div></div>}
        </div>
        <Tool label={`${locked?'Sblocca':'Blocca'} asse ${label}`} aria-pressed={locked} disabled={disabled||controlsDisabled} onClick={()=>onLock(id)}><WorkspaceIcon name={locked?'lock':'unlock'} size={18}/></Tool>
        <Tool label={`Ripristina asse ${label}`} disabled={disabled||controlsDisabled||(id==='mat'&&!materialResettable)} onClick={()=>onReset(id)}><WorkspaceIcon name="reset" size={18}/></Tool>
      </>}
    </div>
  </div>;
}

export function WorkspaceSizeControls({layout,disabled}){
  return <div className="workspace-sizes" role="group" aria-label="Dimensione pannello"><span>{layout.bottom?'Altezza':'Larghezza'} · {Math.round(layout.size)} px</span><div>{[['Compatto',()=>layout.setSize(layout.bounds.min)],['Standard',layout.reset],['Ampio',()=>layout.setSize(layout.bounds.max)]].map(([name,action])=><button type="button" key={name} onClick={action} disabled={disabled}>{name}</button>)}</div></div>;
}
