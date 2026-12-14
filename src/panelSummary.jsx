import {resolveHDR} from './hdrCatalog.js';
import {PRESETS} from './state.js';
import {EFFECT_GROUPS} from './objectEffectsState.js';
const percent=value=>Math.round(value*100)+'%';
const fixed=(n,d=1)=>Number(n).toFixed(d);
function Paint({colors}) {
  return <span className="paint">{colors.filter(Boolean).map((tone,i)=><i key={i} style={{background:tone}}/>)}</span>;
}
export function panelSummary(page,state,mat,material,model,clips,settings,layout){
  const {lighting:l,scene:s,camera:c,motion:m,effects:fx,post,inspection}=state;
  const preset=(key,id=state[key]?.preset)=>PRESETS[key].find(p=>p.id===id)?.name||'Manuale';
  const effect=key=>EFFECT_GROUPS[key].find(([id])=>id===fx[key])?.[1]||'Nessuno';
  const color=mat.color||material?.original?.color;
  switch(page){
    case 'product':return {
      'Parte del modello':material?.label||'Scegli una parte',
      Finitura:preset('product',mat.finish||'original'),
      Colore:color?<><Paint colors={[color]}/>{color.toUpperCase()}</>:null,
      Superficie:'Rugosità '+percent(mat.roughness??material?.original?.roughness??.5),
      'Ottica · emissione':'IOR '+fixed(mat.ior??material?.original?.ior??1.5,2)
    };
    case 'scene':return {
      Stage:preset('scene'),Palette:<Paint colors={[s.background,s.preset!=='void'&&s.groundColor,s.ringColor]}/>,
      'Effetti dello stage':'Foschia '+percent(s.weather)+' · Particelle '+percent(s.particles),
      Atmosfera:'Nebbia '+percent(s.fog),'Amber Halo':'Raggio '+fixed(s.haloRadius,2),Acqua:'Onde '+percent(s.waterWaves),
      Cloud:'Densità '+percent(s.cloudDensity),Aurora:percent(s.weather),Pulviscolo:percent(s.weather),Particelle:percent(s.particles),
      Pioggia:percent(s.weather),'Distribuzione pioggia':'Densità '+percent(s.density),Flusso:fixed(s.speed,2)+'×',
      Composizione:s.preset==='cubes'?'Layout '+(s.composition+1):'Densità '+percent(s.density)
    };
    case 'lighting':return {
      'HDRI · Poly Haven':resolveHDR(s.preset,l.hdri)?.name||'Luci del set','Schema luce':preset('lighting'),Sorgenti:[l.key,l.fill,l.rim].map(v=>fixed(v)).join('  ·  '),
      'Disegno luce':'Potenza '+percent(l.intensity),
      'Colore · ambiente':l.keyColor?<Paint colors={[l.keyColor,l.fillColor,l.rimColor]}/>:Math.round(l.temperature)+' K'
    };
    case 'camera':return {
      Inquadratura:preset('camera'),Posizione:Math.round(c.azimuth)+'° · '+Math.round(c.elevation)+'° · '+fixed(c.distance,2)+'×',
      Ottica:Math.round(c.focal)+' mm · ƒ/'+fixed(c.aperture),
      Fuoco:(c.autoFocus?'Auto':fixed(c.focus))+' · '+(post.enabled&&post.dof?'Bokeh '+percent(c.bokeh):'Bokeh off'),
      Movimento:preset('motion')+(m.preset==='still'?'':' · '+m.duration+' s'),
      Ritmo:m.duration+' s · '+fixed(m.speed,2)+'×',Percorso:m.preset==='still'?'Fermo':m.preset==='dolly'?'Corsa '+percent(m.travel):Math.round(m.amplitude)+'°'+(m.preset==='arc'?' · '+percent(m.travel):'')
    };
    case 'motion':return {
      Superficie:effect('surface'),Particelle:effect('particles'),Scie:effect('trail'),
      Mix:'Intensità '+percent(fx.intensity),'Particelle · forma':'Densità '+percent(fx.density),
      'Tempo · direzione':'Asse '+fx.axis.toUpperCase(),'Post · colore · bloom':post.enabled?post.tone.toUpperCase()+(post.bloom?' · Bloom':''):'Off'
    };
    case 'model':return {
      'File e trasformazioni':model,Superfici:material?.label,'Facce · trasparenza':material?.label,'Coordinate UV':material?.label,
      Ispeziona:inspection.view.toUpperCase(),'Animazioni GLB':clips.length?String(clips.length)+' clip':'Nessuna clip'
    };
    case 'project':return {
      'File di progetto':'.pvis',Rendering:({auto:'Auto',fluid:'Fluida',high:'Alta'})[state.quality]||state.quality,
      Workspace:Math.round(layout.size)+' px'
    };
    case 'export':return {
      'Frame PNG':state.render.alpha?'Trasparente':'Con sfondo',Playblast:'Video · '+settings.aspect+' · '+settings.duration+' s'
    };
    default:return {};
  }
}
