import {useEffect,useRef,useState} from 'react';
import {MODELS,fetchModel,matchModels,sizeLabel,thumbnail} from './onlineModels.js';
import {Modal} from './Modal.jsx';
import {IconX,IconCube,IconRefresh} from './icons.jsx';

const categories=['Tutti',...new Set(MODELS.map(m=>m.category))];
export function OnlineCredits({item}) {
  return <div className="glb-credits"><a href={item.source} rel="noreferrer" target="_blank">{item.name} ↗</a>
    <span>{item.provider===item.author?'':item.provider+' · '}{item.author}</span>
    <a target="_blank" rel="noreferrer" href={item.terms}>{item.license} ↗</a>
  </div>;
}

export function ModelLibrary({onClose,onUse,current}){
  const [source,setSource]=useState('Tutte');
  const [query,search]=useState(''),[category,choose]=useState('Tutti');
  const [chosen,select]=useState(current||MODELS[0]);
  const [busy,progress]=useState(null),[error,setError]=useState('');
  const pending=useRef(null),scroller=useRef(null);
  const items=matchModels(query,category,source);
  const active=items.includes(chosen)?chosen:items[0];
  const waiting=busy!==null;
  useEffect(()=>()=>{pending.current?.abort();},[]);
  const cancel=()=>{pending.current?.abort();pending.current=null;progress(null);};
  const close=()=>{if(busy>=92)return;cancel();onClose();};
  function filter(text,group){search(text);choose(group);setError('');if(scroller.current)scroller.current.scrollTop=0;}
  async function load(){
    if(!active||pending.current)return;
    const controller=new AbortController();pending.current=controller;
    setError('');progress(0);
    const timeout=setTimeout(()=>controller.abort('timeout'),90000);
    try{
      const data=await fetchModel(active.id,{signal:controller.signal,progress});
      clearTimeout(timeout);
      await onUse(active,data);
      pending.current=null;onClose();
    }catch(e){
      if(pending.current!==controller)return;
      pending.current=null;progress(null);
      setError(controller.signal.aborted?'Tempo scaduto. Verifica la connessione e riprova.':e instanceof TypeError?'Connessione non disponibile. Riprova o importa un GLB locale.':e.message);
    }finally{clearTimeout(timeout);}
  }
  return <Modal label="Libreria 3D" onClose={close}>
    <div className="glb-browser">
      <div className="glb-header"><h2>Libreria 3D</h2><small>{items.length} modelli</small>
        <button type="button" className="glb-close" disabled={busy>=92} aria-label="Chiudi libreria" onClick={close}><IconX size={20}/></button>
      </div>
      <div className="glb-search"><select value={source} aria-label="Libreria" disabled={waiting} onChange={e=>{setSource(e.target.value);filter('','Tutti');}}>
        {['Tutte','Khronos','Poly Haven','Kenney'].map(id=><option key={id} value={id}>{id==='Tutte'?'Tutte le fonti':id}</option>)}
      </select><input type="search"  autoComplete="off" disabled={waiting} value={query} aria-label="Cerca modello" placeholder="Cerca un modello" onChange={e=>filter(e.target.value,category)}/></div>
      <div className="glb-tags" role="group" aria-label="Categorie">
        {categories.map(c=><button type="button" key={c} aria-pressed={c===category} disabled={waiting} onClick={()=>filter(query,c)}>{c}</button>)}
      </div>
      <div ref={scroller} className="glb-grid" role="group" aria-label="Modelli disponibili">
        {items.map(item=><button type="button" key={item.id} aria-pressed={item===active} aria-label={item.name} disabled={waiting}
          onClick={()=>{select(item);setError('');}}>
          <img src={thumbnail(item.id)} alt="" width="360" height="250" loading="lazy" decoding="async" draggable={false}/>
          <span>{item.name}</span><small>{sizeLabel(item.bytes)}</small>
        </button>)}
        {!items.length&&<div className="glb-empty">Nessun modello corrispondente.<button type="button" onClick={()=>{setSource('Tutte');filter('','Tutti')}}>Mostra tutti</button></div>}
      </div>
      {active&&<div className="glb-footer">
        <OnlineCredits item={active}/>
        {waiting?<div className="glb-progress"><progress value={busy} max="100" aria-label="Trasferimento GLB"/><span role="status">{busy>=92?'Apro la scena…':busy+'%'}</span>
          {busy<92&&<button type="button" onClick={cancel}>Annulla</button>}</div>:
        <button type="button" className="glb-use" onClick={load}>{error?<IconRefresh size={17}/>:<IconCube size={18}/>}
          {error?'Riprova':'Usa modello'}</button>}
        {error&&<p role="alert">{error}</p>}
      </div>}
    </div>
  </Modal>;
}
