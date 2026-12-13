import {useEffect,useLayoutEffect,useRef} from 'react';
import {IconX,IconCheck} from './icons.jsx';
import {canVarySurface} from './axisGeneration.js';
import {groupMaterials} from './navigation.js';

// A non-modal list leaves the 3D view interactive. The user can also tap the
// object directly while the list is visible, keeping the quick workspace.
export function QuickMaterials({materials,values,selectedId,onChoose,onDismiss}){
  const panel=useRef(null),dismiss=useRef(onDismiss);
  dismiss.current=onDismiss;
  const trigger=()=>document.getElementById('category-tab-product');
  const restore=()=>trigger()?.focus({preventScroll:true});
  useLayoutEffect(()=>{
    const list=panel.current.querySelector('.quick-list');
    const active=list.querySelector('[aria-pressed=true]')||list.querySelector('button');
    if(active){
      list.scrollTop=Math.max(0,active.offsetTop-list.clientHeight/2);
      active.focus({preventScroll:true});
    }
  },[]);
  useEffect(()=>{
    function outside(e){
      if(!panel.current?.contains(e.target)&&!trigger()?.contains(e.target))dismiss.current();
    }
    function escape(e){
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();restore();dismiss.current();
      }
    }
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('focusin',outside,true);
    document.addEventListener('keydown',escape,true);
    return ()=>{
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('focusin',outside,true);
      document.removeEventListener('keydown',escape,true);
    };
  },[]);
  const step=e=>{
    const nodes=[...e.currentTarget.querySelectorAll('button')],i=nodes.indexOf(e.target);
    const next={ArrowDown:i+1,ArrowRight:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:nodes.length-1}[e.key];
    if(next===undefined)return;
    e.preventDefault();
    nodes[Math.max(0,Math.min(nodes.length-1,next))]?.focus();
  };
  return <section ref={panel} id="quick-materials" role="dialog" className="quick-materials" aria-labelledby="quick-title">
    <header>
      <h2 className="context-title" id="quick-title">Materiali</h2>
      <button type="button" className="icon-button" aria-label="Chiudi materiali" onClick={()=>{restore();onDismiss();}}><IconX size={18}/></button>
    </header>
    <div className="quick-list" onKeyDown={step}>
      {groupMaterials(materials).map(group=><section key={group.id} aria-label={group.label}>
        <h3>{group.label}</h3>
        {group.materials.map(meta=>{
          const material=values[meta.id],available=canVarySurface(meta,material),active=meta.id===selectedId;
          return <button type="button" key={meta.id} aria-pressed={active} title={meta.rawName||meta.label}
            onClick={()=>{restore();onChoose(meta.id);}}>
            <i style={{backgroundColor:material?.color||meta.original?.color||'#aaa'}}/>
            <span>{meta.label}</span>
            {!available&&<small>Solo avanzate</small>}
            {active&&<IconCheck size={15}/>}
          </button>;
        })}
      </section>)}
    </div>
  </section>;
}
