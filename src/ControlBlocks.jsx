import {createContext,useContext,useId,useState,useRef} from 'react';
import {IconChevronDown,IconArrowsInLineHorizontal} from './icons.jsx';

const DetailsContext=createContext(null);

// The choice belongs to the panel, never to project data or undo history.
export function PanelGroups({page,memory,summary,children}){
  const [prefs,setPrefs]=useState(()=>memory[page]||{});
  function save(next){memory[page]=next;setPrefs(next);}
  const expanded=title=>prefs[title]??prefs._all??['Finitura','Colore','Stage','Schema luce','Posizione','File e trasformazioni','File di progetto','Frame PNG'].includes(title);
  function toggle(title,open){save({...prefs,[title]:open});}
  return <DetailsContext.Provider value={{expanded,toggle,summary,all:prefs._all,save}}>{children}</DetailsContext.Provider>;
}

export function AllSections(){
  const prefs=useContext(DetailsContext);
  if(!prefs)return null;
  return <button type="button" className="all-sections" onClick={e=>{
    const scroller=e.currentTarget.closest('.property-content').querySelector('.dropdown-scroll');
    prefs.save({_all:!prefs.all});
    if(scroller)scroller.scrollTop=0;
  }}><IconArrowsInLineHorizontal size={16}/>{prefs.all?'Chiudi tutto':'Apri tutto'}</button>;
}

export function ControlDeck({children,className=''}) {
  return <div className={`control-deck ${className}`}>{children}</div>;
}
export function PropertyPair({children,className=''}) {
  return <div className={`property-pair ${className}`}>{children}</div>;
}

export function ControlBlock({title,children,wide=false,action,className='',preview}) {
  const panel=useContext(DetailsContext),id=useId(),reveal=useRef(null);
  const open=panel?.expanded(title)??true;
  const subtitle=preview??panel?.summary[title];
  const close=()=>{
    panel?.toggle(title,false);
    reveal.current?.focus({preventScroll:true});
    reveal.current?.closest('.dropdown-scroll')?.scrollTo(0,0);
  };
  const toggle=e=>{
    const group=e.currentTarget.closest('.control-block');
    const viewport=group.closest('.dropdown-scroll');
    panel.toggle(title,!open);
    if(!open&&viewport)requestAnimationFrame(()=>{
      if(!group.isConnected)return;
      const box=group.getBoundingClientRect(),scroll=viewport.getBoundingClientRect();
      if(box.bottom>scroll.bottom||box.top<scroll.top){
        viewport.scrollTop+=box.top-scroll.top;
      }
    });
  };
  return <section className={`control-block ${wide?'block-wide':''} ${className}`} aria-label={title} data-open={open}>
    <header className="control-block-heading">
      <h3>{panel?<button type="button" ref={reveal} className="reveal" aria-expanded={open} aria-controls={id} onClick={toggle}>
        <span className="group-name">{title}</span>
        <span className="group-preview">{subtitle}</span>
        <IconChevronDown size={16} weight="regular"/>
      </button>:title}</h3>{action}
    </header>
    <div id={id} className="control-block-body" hidden={!open}>{typeof children==='function'?children(close):children}</div>
  </section>;
}
