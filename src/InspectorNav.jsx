import {AXES} from './axisState.js';
import {IconLock} from './icons.jsx';
import {AxisMark} from './MementoMarks.jsx';

export function InspectorNav({active,opened,onChange,axes,disabled}){
  const step = event=>{
    const i=AXES.findIndex(a=>a.tab===event.target.dataset.category);
    if(i<0||disabled)return;
    const next={Home:0,End:4,ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(4,i+1)}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    onChange(AXES[next].tab);
    event.currentTarget.querySelectorAll('[data-category]')[next].focus({preventScroll:true});
  };
  return <nav className="inspector-nav" id="productvis-navigation" aria-label="Assi creativi" onKeyDown={step}>
    {AXES.map((a,i)=>{
      const selected=opened&&active===a.tab,locked=axes[a.id].locked;
      return <button key={a.id} type="button" className="inspector-tab" disabled={disabled}
        data-category={a.tab} id={`category-tab-${a.tab}`} aria-expanded={selected}
        aria-controls={selected?`controls-${a.tab}`:undefined} aria-label={a.label} aria-description={a.name}
        title={a.name+' · '+(i+1)+(locked?' · Bloccato':'')} onClick={()=>onChange(a.tab)}>
        <span className="tab-glyph"><AxisMark kind={a.id}/></span>
        {locked&&<IconLock className="tab-lock" size={12} weight="fill" aria-label="Bloccato"/>}
        <span>{a.label}</span>
      </button>;
    })}
  </nav>;
}
