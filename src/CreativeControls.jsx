import { IconDice5, IconFocus2, IconPlayerPlay, IconPlayerPause, IconRotateClockwise, IconRotate, IconInfinity, IconRefresh } from './icons.jsx';
import { Choices, KnobGrid, Toggle, Tool } from './Controls.jsx';
import { ControlBlock, ControlDeck, PropertyPair } from './ControlBlocks.jsx';
import { CompositionSymbol } from './PresetSymbol.jsx';
import { CUSTOM_SCENES } from './state.js';
import { STAGE_BY_ID } from './stageCatalog.js';
import {HDRIS,resolveHDR} from './hdrCatalog.js';
import { StageLibrary } from './StageLibrary.jsx';

export function ColorControl({label,value,onChange,disabled}) {
  return <label className="color-control"><span className="color-diamond custom-color"><i style={{'--swatch':value}}/><input type="color" value={value} aria-label={label} disabled={disabled} onChange={e=>onChange(e.target.value)}/></span><span className="control-label">{label}</span></label>;
}
export function SceneControls({state,field,knob,disabled,onChooseStage,onDirection}) {
  const cinematic=STAGE_BY_ID[state.scene.preset]?.factory==='cinema';
  const s=state.scene,modular=['rain','velocity-lines'].includes(s.preset),floor=s.preset!=='void',halo=s.preset==='amber-halo';
  return <PropertyPair>
    <div className="property-bank visual-bank"><ControlBlock title="Stage" action={s.preset==='cubes'||modular?<Tool label="Nuova composizione dello stage" disabled={disabled} onClick={()=>field('scene','seed',Math.floor(Math.random()*100000))}><IconDice5 size={15}/></Tool>:null}><button type="button" className="direction" disabled={disabled||state.axes.light.locked&&state.axes.cam.locked} onClick={onDirection}><IconFocus2 size={16}/>{state.axes.light.locked?(state.axes.cam.locked?'Luce e camera bloccate':'Applica camera suggerita'):state.axes.cam.locked?'Applica luce suggerita':'Applica luce e camera'}</button>
        <StageLibrary selected={s.preset} onChoose={onChooseStage} disabled={disabled}/></ControlBlock>
      <ControlBlock title="Palette"><div className="color-trio">{[['background','Fondale'],...(floor?[['groundColor','Piano']]:[]),['ringColor','Accento']].map(([key,label])=><ColorControl key={key} label={label} value={s[key]} disabled={disabled} onChange={v=>field('scene',key,v)}/>)}</div></ControlBlock>
    </div>
    <div className="property-bank parameter-bank"><ControlBlock title="Atmosfera"><KnobGrid>{knob('scene','fog','Nebbia')}{floor&&knob('scene','reflection','Riflesso',{max:.8})}{floor&&knob('scene','floorRoughness','Superficie')}</KnobGrid></ControlBlock>
      {cinematic&&<ControlBlock title="Effetti dello stage"><KnobGrid>
        {knob('scene','weather','Foschia')}
        {knob('scene','particles',({rain:'Pioggia',speed:'Scie',embers:'Scintille'})[STAGE_BY_ID[s.preset].effect]||'Particelle')}
        {knob('scene','speed','Velocità',{max:2,step:.05,unit:'×',format:v=>v.toFixed(2)+'×'})}
        {knob('scene','height','Altezza',{min:.3,max:2,step:.05,unit:'×',format:v=>v.toFixed(2)+'×'})}
        {knob('scene','spread','Raggio',{min:.6,max:1.8,step:.05,unit:'×',format:v=>v.toFixed(2)+'×'})}
        {knob('scene','scale','Scala set',{min:.55,max:1.5,step:.05,unit:'×',format:v=>v.toFixed(2)+'×'})}
      </KnobGrid></ControlBlock>}
      {halo&&<ControlBlock title="Amber Halo"><KnobGrid>
        {knob('scene','haloRadius','Raggio',{min:3,max:5,step:.05,format:v=>v.toFixed(2)})}
        {knob('scene','haloIntensity','Luce anello')}
        {knob('scene','wetness','Bagnato')}
        {knob('scene','microDetail','Microdettaglio')}
        {knob('scene','speed','Flusso foschia',{max:1,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
      </KnobGrid></ControlBlock>}
      {s.preset==='water'&&<ControlBlock title="Acqua"><KnobGrid>
        {knob('scene','waterWaves','Onde')}
        {knob('scene','waterScale','Frequenza')}
        {knob('scene','waterRipples','Increspature')}
        {knob('scene','speed','Flusso acqua',{max:1,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
      </KnobGrid></ControlBlock>}
      {s.preset==='cloud'&&<ControlBlock title="Cloud"><KnobGrid>
        {knob('scene','cloudDensity','Densità cloud')}
        {knob('scene','cloudScale','Dettaglio cloud')}
        {knob('scene','cloudLevel','Quota',{min:-.55,max:.08,step:.01,format:v=>v.toFixed(2)})}
        {knob('scene','cloudThickness','Spessore',{min:.5,max:1.6,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
        {knob('scene','speed','Flusso cloud',{max:1,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
      </KnobGrid></ControlBlock>}
      {['aurora','dust'].includes(s.preset)&&<ControlBlock title={s.preset==='aurora'?'Aurora':'Pulviscolo'}><KnobGrid>
        {knob('scene','weather','Intensità')}
        {knob('scene','density',s.preset==='aurora'?'Filamenti':'Densità')}
        {knob('scene','height','Altezza',{min:.3,max:2,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
        {knob('scene','spread','Estensione',{min:.6,max:1.8,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
        {knob('scene','speed','Flusso',{max:1.2,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}
      </KnobGrid></ControlBlock>}
      {(s.preset==='cubes'||modular)&&<ControlBlock title={s.preset==='rain'?'Distribuzione pioggia':'Composizione'}>
        {s.preset==='cubes'&&<Choices label="Layout" value={s.composition} options={[0,1,2].map(n=>({value:n,ariaLabel:`Composizione ${n+1}`,label:<CompositionSymbol index={n}/>,disabled}))} onChange={v=>field('scene','composition',v)}/>}
        <KnobGrid>{s.preset==='cubes'&&knob('scene','scale','Volumi',{min:.55,max:1.5,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}{modular&&knob('scene','density','Densità')}{modular&&knob('scene','height','Altezza',{min:.3,max:2,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}{modular&&knob('scene','spread','Spazio',{min:.6,max:1.8,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}</KnobGrid>
      </ControlBlock>}
      {(modular||s.preset==='cubes')&&<ControlBlock title={s.preset==='rain'?'Pioggia':s.preset==='cubes'?'Particelle':'Flusso'}><KnobGrid>{s.preset==='rain'&&knob('scene','weather','Quantità')}{modular&&knob('scene','speed','Velocità',{max:2,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`})}{s.preset==='cubes'&&knob('scene','particles','Quantità')}</KnobGrid></ControlBlock>}
    </div>
  </PropertyPair>;
}
const LIGHT_NOTES={softbox:'Key ampia · ombre morbide',rim:'Profilo luminoso · separazione dal fondale',split:'Key laterale · fill contenuto',top:'Luce dall’alto · volumi definiti',warm:'Toni caldi · fill morbido',bicolor:'Key e rim a contrasto cromatico',overcast:'Luce diffusa · contrasto contenuto',neon:'Accenti colore · ambiente scuro',sunset:'Key bassa e calda · fill freddo',moon:'Rim freddo · ambiente contenuto',showroom:'Sorgenti ampie · riflessi leggibili',noir:'Key direzionale · fill minimo'};
export function LightingControls({state,field,knob,presets,disabled}) {
  const s=state.lighting,hdr=resolveHDR(state.scene.preset,s.hdri);
  return <PropertyPair><div className="property-bank visual-bank">
    <ControlBlock title="Schema luce">{presets('lighting')}</ControlBlock>
    <ControlBlock title="HDRI · Poly Haven" wide>
      <div className="hdr-picker"><div className="illuminants" role="group" aria-label="Mappa HDRI">
        {[{id:'auto',name:'Automatica'},...HDRIS,{id:'off',name:'Solo luci'}].map(map=>
          <button type="button" key={map.id} title={map.name} disabled={disabled} aria-pressed={map.id===s.hdri} onClick={()=>field('lighting','hdri',map.id)}>
            {map.name.replace(' (Pure Sky)','').replace('Monochrome Studio 02','Monochrome 02').replace('Kloofendal Overcast','Kloofendal').replace('Industrial Sunset 02','Industrial 02')}
          </button>)}
      </div>
      {hdr&&<strong className="illuminant-name">{hdr.name}</strong>}
      {hdr&&<div className="hdr-note"><span>{hdr.author}</span><a target="_blank" rel="noreferrer" href={'https://polyhaven.com/a/'+hdr.id}>Poly Haven · CC0 ↗</a></div>}
      <KnobGrid>{knob('lighting','hdrPower','Luce HDRI',{min:0,max:2,step:.02,disabled:disabled||!hdr})}
      </KnobGrid>
      </div>
    </ControlBlock></div><div className="property-bank parameter-bank">
    <ControlBlock title="Sorgenti" wide><KnobGrid>{knob('lighting','key','Key',{max:10,step:.1,format:v=>v.toFixed(1)})}{knob('lighting','fill','Fill',{max:10,step:.1,format:v=>v.toFixed(1)})}{knob('lighting','rim','Rim',{max:10,step:.1,format:v=>v.toFixed(1)})}</KnobGrid></ControlBlock>
    <ControlBlock title="Disegno luce" wide><KnobGrid>{knob('lighting','intensity','Potenza',{max:2})}{knob('lighting','rotation','Direzione',{min:-180,max:180,step:1,unit:'°',format:v=>`${Math.round(v)}°`})}{knob('lighting','elevation','Altezza',{min:5,max:85,step:1,unit:'°',format:v=>`${Math.round(v)}°`})}{knob('lighting','softness','Morbidezza',{max:100,step:1,unit:'%',inputScale:1,format:v=>`${Math.round(v)}%`})}</KnobGrid></ControlBlock>
    <ControlBlock title="Colore · ambiente" wide>
      <div className="color-trio">{[['keyColor','Key', '#e9e1d5'],['fillColor','Fill','#c9d7ef'],['rimColor','Rim','#ffb84f']].map(([key,label,fallback])=><ColorControl key={key} label={label} value={s[key]||fallback} disabled={disabled} onChange={v=>field('lighting',key,v)}/>)}</div>
      <KnobGrid>{knob('lighting','temperature','Kelvin',{min:2000,max:9000,step:100,unit:'K',format:v=>`${Math.round(v)}K`,disabled:disabled||!!s.keyColor})}{knob('lighting','ambient','Ambiente',{max:1.5})}{knob('lighting','environment','Riflessi',{max:2})}</KnobGrid>
      <button className="text-action" disabled={disabled||!s.keyColor} onClick={()=>field('lighting','keyColor','')}>Usa temperatura</button>
    </ControlBlock>
  </div></PropertyPair>;
}
export function CameraControls({state,field,knob,presets,disabled,onFocus,focusPick}) {
  return <ControlDeck>
    <ControlBlock title="Inquadratura" wide>{presets('camera')}</ControlBlock>
    <ControlBlock title="Posizione" wide><KnobGrid>{knob('camera','azimuth','Angolo',{min:-180,max:180,step:1,unit:'°',format:v=>`${Math.round(v)}°`})}{knob('camera','elevation','Altezza',{min:1,max:85,step:1,unit:'°',format:v=>`${Math.round(v)}°`})}{knob('camera','distance','Distanza',{min:.25,max:2.5,step:.01,unit:'×',format:v=>`${v.toFixed(2)}×`})}</KnobGrid></ControlBlock>
    <ControlBlock title="Ottica" wide>
      <Choices label="Lente" value={state.camera.focal} options={[24,35,50,85,120].map(value=>({value,label:`${value}`,ariaLabel:`Focale ${value} mm`,disabled}))} onChange={v=>field('camera','focal',v)}/>
      <KnobGrid>{knob('camera','focal','Focale',{min:18,max:150,step:1,unit:'mm',format:v=>`${Math.round(v)}mm`})}{knob('camera','aperture','Apertura',{min:1.4,max:16,step:.2,unit:'ƒ/',format:v=>`ƒ/${v.toFixed(1)}`})}{knob('camera','exposure','Esposizione',{min:-2,max:2,step:.1,format:v=>v.toFixed(1)})}</KnobGrid>
    </ControlBlock>
    <ControlBlock title="Fuoco" wide>
      <div className="focus-actions"><Toggle label="Auto" icon={IconFocus2} checked={state.camera.autoFocus} disabled={disabled} onChange={v=>field('camera','autoFocus',v)}/><Tool label="Seleziona il punto di fuoco" aria-pressed={focusPick} disabled={disabled} onClick={onFocus}><IconFocus2 size={19}/>{focusPick?"Annulla":"Scegli punto"}</Tool></div>
      <Toggle label="Profondità di campo" checked={state.post.dof} disabled={disabled||!state.post.enabled} onChange={v=>field('post','dof',v)}/>
      {(!state.post.enabled||state.render.alpha||state.quality==='fluid'||state.inspection.view!=='pbr'||state.section.enabled)&&<p className="focus-status">{!state.post.enabled?'Attiva il postprocessing in VFX.':state.render.alpha?'Profondità di campo sospesa con lo sfondo alpha.':state.quality==='fluid'?'Profondità di campo sospesa in qualità Fluida.':state.inspection.view!=='pbr'?'Profondità di campo sospesa in Ispeziona.':'Profondità di campo sospesa durante il taglio.'}</p>}
      <KnobGrid>{knob('camera','bokeh','Bokeh')}{knob('camera','focus','Distanza fuoco',{min:.2,max:30,step:.1,format:v=>v.toFixed(1),disabled:disabled||state.camera.autoFocus})}</KnobGrid>

    </ControlBlock>
  </ControlDeck>;
}
export function MotionControls({state,field,knob,presets,disabled,onRewind,onRender}) {
  const m=state.motion,still=m.preset==='still';
  return <ControlDeck>
    <ControlBlock title="Movimento" wide>{presets('motion')}
      <div className="motion-actions"><Tool label={m.playing?'Pausa':'Riproduci'} className="play-control" disabled={disabled||still} onClick={()=>field('motion','playing',!m.playing)}>{m.playing?<IconPlayerPause size={22}/>:<IconPlayerPlay size={22}/>}</Tool><Tool label="Torna all’inizio" disabled={disabled||still} onClick={onRewind}><IconRefresh size={19}/></Tool><Choices label="Verso" value={m.direction} options={[{value:1,label:<IconRotateClockwise size={20}/>,ariaLabel:'Avanti',disabled:disabled||still},{value:-1,label:<IconRotate size={20}/>,ariaLabel:'Indietro',disabled:disabled||still}]} onChange={v=>field('motion','direction',v)}/><Toggle label="Loop" icon={IconInfinity} checked={m.loop} disabled={disabled||still} onChange={v=>field('motion','loop',v)}/></div>
    <div className="motion-details">
    <ControlBlock title="Ritmo" wide><KnobGrid>{knob('motion','duration','Ciclo',{min:3,max:30,step:1,unit:'s',format:v=>`${v}s`,disabled:disabled||still})}{knob('motion','speed','Velocità',{min:.25,max:3,step:.05,unit:'×',format:v=>`${v.toFixed(2)}×`,disabled:disabled||still})}{knob('motion','cursor','Fase',{disabled:disabled||still})}</KnobGrid><Choices label="Curva" value={m.easing} options={[{value:'smooth',label:'Smooth',disabled:disabled||still},{value:'linear',label:'Linear',disabled:disabled||still}]} onChange={v=>field('motion','easing',v)}/></ControlBlock>
    <ControlBlock title="Percorso" wide>
      <KnobGrid>{knob('motion','amplitude','Ampiezza',{min:m.preset==='idle'?1:15,max:m.preset==='idle'?15:m.preset==='arc'?75:360,step:1,unit:'°',format:v=>`${Math.round(v)}°`,disabled:disabled||still||m.preset==='dolly'})}{knob('motion','travel','Corsa',{min:.05,max:.6,step:.01,disabled:disabled||!['dolly','idle','arc'].includes(m.preset)})}</KnobGrid>
      <Choices label="Asse" value={m.axis} options={['x','y','z'].map(value=>({value,label:value.toUpperCase(),disabled:disabled||m.preset!=='turntable'}))} onChange={v=>field('motion','axis',v)}/>
    </ControlBlock>
    </div>
      <button className="playblast-link" disabled={disabled} onClick={onRender}>Playblast <span>↗</span></button>
    </ControlBlock>
  </ControlDeck>;
}
