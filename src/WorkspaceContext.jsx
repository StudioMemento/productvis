import {useState} from 'react';
import {Tool,Slider} from './Controls.jsx';
import {AllSections} from './ControlBlocks.jsx';
import {DeltaIcon} from './DeltaIcon.jsx';
import {WorkspaceIcon} from './WorkspaceIcon.jsx';
import {IconX} from './icons.jsx';

export function WorkspaceContext({title,axis,technical,onBack}){
  return <div className="workspace-context">
    <h2 className="context-title">{title}</h2>
    <AllSections/>
    {technical&&<Tool className="back-axis" label={`Chiudi ${title} e torna a ${axis.label}`} onClick={onBack}><IconX size={18}/></Tool>}
  </div>;
}

export function AxisActions({axis,tools}){
  const {onDelta,onGenerate,onLock,onReset,axes,disabled,controlsDisabled,materialEligible,materialResettable}=tools;
  const {id,label}=axis,{locked,delta}=axes[id];
  const [draft,setDraft]=useState(null);
  const reason=controlsDisabled?'Attendi il modello':locked?'Sblocca '+label+' per generare una variante':delta===0?'Alza il delta per generare una variante':id==='mat'&&!materialEligible?'Scegli una superficie opaca modificabile':'';
  const adjust=v=>onDelta(id,Math.max(0,Math.min(100,Math.round(v))));
  return <div className="axis-actions" role="group" aria-label={'Controlli '+label}>
    <Tool label={`${locked?'Sblocca':'Blocca'} asse ${label}`} aria-pressed={locked} disabled={disabled||controlsDisabled} onClick={()=>onLock(id)}>
      <WorkspaceIcon name={locked?'lock':'unlock'} size={21}/>
    </Tool>
    <Tool label={`Ripristina asse ${label}`} disabled={disabled||controlsDisabled||(id==='mat'&&!materialResettable)} onClick={()=>onReset(id)}>
      <WorkspaceIcon name="reset" size={21}/>
    </Tool>
    <div className="generate-box">
      <DeltaIcon kind={id} label={label} value={delta} compact onChange={adjust}
        onGenerate={()=>onGenerate(id)} blocked={!!reason} blockedReason={reason} disabled={disabled}/>
      <div className="delta-editor">
        <span className="delta-symbol" title="Intensità della generazione">Δ</span>
        <Slider label={'Regola delta '+label} max={100} step={1} value={delta} onChange={adjust} disabled={disabled||controlsDisabled}/>
        <input type="text" inputMode="numeric" role="spinbutton" aria-label={'Valore delta '+label}
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={delta}
          className="context-delta" value={draft??String(delta)} disabled={disabled||controlsDisabled}
          onFocus={e=>e.target.select()} onChange={e=>{if(/^\d{0,3}$/.test(e.target.value))setDraft(e.target.value);}}
          onBlur={()=>{if(draft!==null&&draft!=='')adjust(Number(draft));setDraft(null);}}
          onKeyDown={e=>{
            if(e.key==='Escape'){e.stopPropagation();setDraft(null);e.target.select();return;}
            if(e.key==='Enter'){e.target.blur();return;}
            const steps={ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10};
            if(e.key in steps||e.key==='Home'||e.key==='End'){
              e.preventDefault();setDraft(null);
              adjust(e.key==='Home'?0:e.key==='End'?100:Number(draft||delta)+steps[e.key]);
            }
          }}/>
      </div>
    </div>
  </div>;
}

export function WorkspaceSizeControls({layout,disabled}){
  return <div className="workspace-sizes" role="group" aria-label="Dimensione pannello"><span>{layout.bottom?'Altezza':'Larghezza'} · {Math.round(layout.size)} px</span><div>{[['Compatto',()=>layout.setSize(layout.bounds.min)],['Standard',layout.reset],['Ampio',()=>layout.setSize(layout.bounds.max)]].map(([name,action])=><button type="button" key={name} onClick={action} disabled={disabled}>{name}</button>)}</div></div>;
}
