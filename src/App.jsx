import { useState, useEffect, useRef, useCallback, useReducer } from 'react';
import { IconCube, IconMountain, IconSun, IconCamera, IconSparkles, IconX, IconFocus2, IconDeviceFloppy, IconFolderOpen, IconPhotoDown, IconActivity, IconCircleHalf2, IconUpload, IconCheck, IconRefresh, IconInfoCircle, IconAlertCircle } from './icons.jsx';
import { SceneControls, LightingControls } from './CreativeControls.jsx';
import { CameraWorkspace } from './CameraWorkspace.jsx';
import { ShaderControls } from './ShaderControls.jsx';
import { SurfacePolicyControls } from './SurfacePolicyControls.jsx';
import { TechnicalPanel } from './TechnicalPanel.jsx';
import { PlayblastControls } from './PlayblastControls.jsx';
import {stillSize} from './exportFrame.js';
import { Choices, Tool, Knob, Presets, Category, Toggle, ControlGestureContext } from './Controls.jsx';
import { ModelLibrary,OnlineCredits } from './ModelLibrary.jsx';
import {findModel} from './onlineModels.js';
import {STAGE_BY_ID} from './stageCatalog.js';
import {Modal} from './Modal.jsx';
import {WorkspaceContext,AxisActions,WorkspaceSizeControls} from './WorkspaceContext.jsx';
import {projectFingerprint,editLabel} from './projectSession.js';
import {exportFrame} from './exportFrame.js';
import { CategoryNavigation } from './CategoryNavigation.jsx';
import { CategoryPager } from './CategoryPager.jsx';
import { MaterialPicker } from './MaterialPicker.jsx';
import { GenerateDial, ViewTools } from './AxisControls.jsx';
import {panelSummary} from './panelSummary.jsx';
import { PanelGroups, ControlBlock, ControlDeck } from './ControlBlocks.jsx';
import { AXES, generationAmounts } from './axisState.js';
import { generateAxes, canGenerateMaterial, canVarySurface } from './axisGeneration.js';
import { resetAxis } from './axisReset.js';
import { InspectorControls, RenderControls } from './LookControls.jsx';
import { MeshEditor, UVControls } from './MeshEditor.jsx';
import { ModelControls } from './ModelControls.jsx';
import { DEFAULT_TRANSFORM } from './modelTransform.js';
import { ProgressiveBlur } from './ProgressiveBlur.jsx';
import { WorkspaceResizeHandle, useWorkspaceResize } from './WorkspaceResize.jsx';
import {WORKSPACE_TOKENS} from './workspaceLayout.js';
import { WorkspaceIcon } from './WorkspaceIcon.jsx';
import { QuickMaterials } from './QuickMaterials.jsx';
import { StudioCursor } from './StudioCursor.jsx';
import { EditHistory, historyShortcut } from './history.js';
import {Crest} from './MementoMarks.jsx';
import { IconArrowUpRight } from './icons.jsx';
import { DEFAULT_STATE, TABS, clone, applyPreset, validateProject, makeProject } from './state.js';
import { workspaceMenu, restoreWorkspaceMenu, persistWorkspaceMenu, TECHNICAL_MENUS } from './workspaceMenu.js';
import { AnimationControls } from './AnimationControls.jsx';
const fileBase64 = blob => new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob); });
const download = (blob, name) => { const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000); };

// Position only the floating name.
const tipStyle=(x,y)=>({'--tip-x':x+'px','--tip-y':y+'px'});
function positionTip(el,x,y){
  el.style.setProperty('--tip-x',x+'px');el.style.setProperty('--tip-y',y+'px');
}

export function App() {
  const [menu,dispatchMenu]=useReducer(workspaceMenu,undefined,restoreWorkspaceMenu),[recording,setRecording]=useState(null);
  const activeCategory=menu.category,technical=TECHNICAL_MENUS.includes(menu.open)?menu.open:null,panelOpen=TABS.includes(menu.open);
  const workspaceScroll=useRef({});
  const [pendingSection,setPendingSection]=useState(null),[pendingAction,setPendingAction]=useState(null),[savingCopy,setSavingCopy]=useState(false);
  const [savedFingerprint,setSavedFingerprint]=useState(()=>projectFingerprint(DEFAULT_STATE)),[copyCreated,setCopyCreated]=useState(false);
  const gestureBefore=useRef(null),allowUnload=useRef(false),projectBusy=useRef(false);
  useEffect(()=>persistWorkspaceMenu(menu),[menu]);
  const [animationClips,setAnimationClips]=useState([]),[animationCursor,setAnimationCursor]=useState(0);
  const [effectsCursor,setEffectsCursor]=useState(0);
  const [definition,setDefinition]=useState('hd'),[savingImage,setSavingImage]=useState(false);
  const [exportSettings,setExportSettings]=useState({duration:6,fps:30,size:720,aspect:'16:9'});
  const [showFrame,setShowFrame]=useState(false);
  const [fullscreen,setFullscreen]=useState(false);
  const recordingRef=useRef(false),recordAbort=useRef(null);recordingRef.current=recording!==null;
  const [hoverTarget, setHoverTarget] = useState(null);
  const [capabilities, setCapabilities] = useState({ samples: [] }), [stats, setStats] = useState(null);
  const contextRef = useRef({});
  const hoverMarker = useRef(null);
  const [engineReady, setEngineReady] = useState(false);
  const enginePromise = useRef(null);
  const [state, setState] = useState(() => clone(DEFAULT_STATE));
  // Keep the last editing context, but always start with the scene and quick controls.
  const [presentation, setPresentation] = useState(true);
  const studioRoot=useRef(null),layout=useWorkspaceResize(studioRoot);
  const header=useRef(null),quickControls=useRef(null);
  const [choosingMaterial,setChoosingMaterial]=useState(false);
  const [status, setStatus] = useState('loading'), [progress, setProgress] = useState(0), [loadingModel, setLoadingModel] = useState(true);
  const [materials, setMaterials] = useState([]), [modelName, setModelName] = useState('Honda NSX · Demo');
  const [toast,setToast]=useState(null);
  const [focusPick, setFocusPick] = useState(false), [error, setError] = useState('');
  const [catalog,setCatalog]=useState(false);
  const [showCredits, setShowCredits] = useState(false), [draggingFile, setDraggingFile] = useState(false);
  const canvas = useRef(null), engine = useRef(null), stateRef = useRef(state);
  const manualBefore=useRef(null);
  const history = useRef(new EditHistory()), toastTimeout = useRef(null), modelRef = useRef({ type: 'demo', name: 'Honda NSX' });
  const fileInput = useRef(null), projectInput = useRef(null), visibilityButton = useRef(null);
  stateRef.current = state;
  const notify = useCallback((message, bad = false, recover=false, duration) => { clearTimeout(toastTimeout.current); setToast({ message, bad,recover }); toastTimeout.current = setTimeout(() => setToast(null), duration??(bad ? 5000 : 4000)); }, []);
  const dirty=projectFingerprint(state)!==savedFingerprint;
  const guard=(label,run)=>{if(projectBusy.current||recordingRef.current)return;if(dirty)setPendingAction({label,run});else run();};
  useEffect(()=>{const beforeUnload=e=>{if(dirty&&!allowUnload.current){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',beforeUnload);return()=>window.removeEventListener('beforeunload',beforeUnload);},[dirty]);
  useEffect(()=>{
    const update=()=>setFullscreen(!!(document.fullscreenElement||document.webkitFullscreenElement));
    document.addEventListener('fullscreenchange',update);document.addEventListener('webkitfullscreenchange',update);
    return()=>{document.removeEventListener('fullscreenchange',update);document.removeEventListener('webkitfullscreenchange',update);};
  },[]);
  const toggleFullscreen=async()=>{
    try {
      if(document.fullscreenElement||document.webkitFullscreenElement) {
        const exit=document.exitFullscreen||document.webkitExitFullscreen;
        if(exit)await exit.call(document);
      } else {
        const root=canvas.current?.closest('main'),enter=root?.requestFullscreen||root?.webkitRequestFullscreen;
        if(!enter){notify('Schermo intero non supportato. Puoi usare i comandi semplificati.',true);return;}
        await enter.call(root);
      }
    }catch{notify('Schermo intero non disponibile in questa vista.',true);}
  };
  const change = useCallback((updater, group = null, record = true, labelOverride = null) => {
    if(recordingRef.current)return;
    const prev = stateRef.current, next = typeof updater === 'function' ? updater(prev) : updater;
    if(next===prev)return;
    if(record){
      const label=labelOverride||editLabel(group);
      if(!history.current.record(prev,next,{group,label}))return;
    }
    stateRef.current=next;setState(next);
  }, []);
  const field = (category, key, value) => {
    if(category==='effects'&&key==='phase')setEffectsCursor(value);
    change(s => ({ ...s, [category]: { ...s[category], [key]: value, ...(category==='camera'&&['distance','focal'].includes(key)?{orbitRadius:null}:{}), ...((category==='motion'&&key==='cursor')||(category==='effects'&&key==='phase')?{playing:false}:{}) }, ...(category==='camera'&&['azimuth','elevation','distance','focal'].includes(key)?{motion:{...s.motion,playing:false}}:{}),...(category==='camera'&&key==='bokeh'?{post:{...s.post,enabled:true,dof:value>0}}:{}) }), `${category}.${key}`);
  };
  const patchMaterial = (id, patch) => change(s => {
    const current = s.materials[id] || {};
    const alpha = patch.opacity < 1 && (current.alphaMode || 'opaque') === 'opaque' ? { alphaMode:'blend' } : {};
    return { ...s, selectedMaterial:id, materials:{ ...s.materials, [id]:{ ...current, ...alpha, ...patch } } };
  }, `material.${id}.${Object.keys(patch).join('.')}`);
  const closeShader = useCallback(() => setHoverTarget(null), []);
  const travelHistory=useCallback(direction=>{
    if(recordingRef.current)return;
    manualBefore.current=null;
    const previous=history.current.view,actionLabel=direction==='undo'?previous.labels[previous.cursor-1]:previous.labels[previous.cursor];
    const current=stateRef.current,next=history.current[direction](current);
    if(next===current)return;
    stateRef.current=next;setState(next);
    setEffectsCursor(next.effects.phase);setAnimationCursor(next.animation.cursor);
    setFocusPick(false);engine.current?.setFocusMode(false);
    notify(direction==='undo'?`Annullato · ${actionLabel}`:`Ripristinato · ${actionLabel}`);
  },[notify]);
  const undo=useCallback(()=>travelHistory('undo'),[travelHistory]);
  const redo=useCallback(()=>travelHistory('redo'),[travelHistory]);
  const selectCategory = useCallback(id => { if(recordingRef.current)return;if (TABS.includes(id)) { dispatchMenu({type:'open',id});setHoverTarget(null); setFocusPick(false); engine.current?.setFocusMode(false); } }, []);
  const dismissTool=useCallback(()=>{
    if(!technical)return;
    selectCategory(activeCategory);
    document.getElementById('menu-trigger-'+technical)?.focus({preventScroll:true});
  },[activeCategory,technical,selectCategory]);
  const acceptModel = useCallback((meta, descriptor, restoreState = null,clean=false) => {
    if (!meta) return;
    setHoverTarget(null);setFocusPick(false);engine.current?.setFocusMode(false);
    setAnimationClips(meta.animations||[]);setAnimationCursor(restoreState?.animation?.cursor||0);
    setChoosingMaterial(false);setError('');
    setMaterials(meta.materials); modelRef.current = descriptor; setModelName(descriptor.type === 'demo' ? 'Honda NSX · Demo' : descriptor.name);
    const next = restoreState ? { ...restoreState, materials: { ...meta.initial, ...restoreState.materials }, selectedMaterial: meta.materials.some(m => m.id === restoreState.selectedMaterial) ? restoreState.selectedMaterial : meta.selected } : { ...stateRef.current, materials: meta.initial, selectedMaterial: meta.selected, camera: clone(DEFAULT_STATE.camera), motion: clone(DEFAULT_STATE.motion), animation:clone(DEFAULT_STATE.animation), transform: { ...DEFAULT_TRANSFORM } };
    next.animation={...next.animation,clip:Math.min(next.animation.clip,Math.max(0,(meta.animations?.length||0)-1)),playing:!!meta.animations?.length&&next.animation.playing};
    manualBefore.current=null;history.current.clear();  stateRef.current = next; setState(next); setLoadingModel(false); engine.current?.setState(next, { immediate: true });
    setSavedFingerprint(clean?projectFingerprint(next):null);setCopyCreated(false);
  }, []);
  useEffect(() => {
    let cancelled = false, instance;
    const ready = import('./engine.js').then(({ StudioEngine }) => {
      if (cancelled) return null;
      instance = new StudioEngine(canvas.current, {
      onStatus: setStatus, onLoading: setProgress, onError: message => notify(message, true),
      onCapabilities: setCapabilities, onStats: setStats, onHover: target => contextRef.current.hover?.(target),
      onPointerPosition: (x,y) => { if (hoverMarker.current) positionTip(hoverMarker.current,x,y); },
      onEmpty: ()=>contextRef.current.empty?.(),
      onSelect: (id,target) => contextRef.current.select?.(id,target),
      onManualMove: () => { manualBefore.current=clone(stateRef.current);setHoverTarget(null);contextRef.current.orbit?.(); if (stateRef.current.motion.playing) change(s => ({ ...s, motion: { ...s.motion, playing: false } }), null, false); },
      onCameraChange: camera => {const next={...stateRef.current,camera:{...stateRef.current.camera,...camera}};if(manualBefore.current){history.current.record(manualBefore.current,next,{label:'Camera'});manualBefore.current=null;}change(next,null,false);},
      onMotionEnd: () => change(s => ({ ...s, motion: { ...s.motion, playing: false } }), null, false),
      onAnimationTime:setAnimationCursor,
      onEffectsTime:setEffectsCursor,
      onAnimationEnd:cursor=>{setAnimationCursor(cursor);change(s=>({...s,animation:{...s.animation,playing:false,cursor}}),null,false);},
      onFocus: (point,radius,orientation) => { change(s => ({ ...s, camera: { ...s.camera,...orientation, autoFocus:true, focusPoint:point,targetPoint:point,orbitRadius:radius },motion:{...s.motion,playing:false},post:{...s.post,enabled:true,dof:true} }));setFocusPick(false); },
      });
      engine.current = instance; setEngineReady(true);
      return instance;
    });
    enginePromise.current = ready;
    ready.then(async value => {
      if (!value) return;
      const meta = await value.loadModel('/models/demo.glb', true);
      if (!cancelled) acceptModel(meta, { type: 'demo', name: 'Honda NSX' },null,true);
    }).catch(e => { if (!cancelled && e.name !== 'AbortError') { setError(e.message); setLoadingModel(false); } });
    return () => {recordAbort.current?.abort(); cancelled = true; clearTimeout(toastTimeout.current); instance?.dispose(); engine.current = null; };
  }, [acceptModel, change, notify, selectCategory]);
  useEffect(() => { engine.current?.setState(state); }, [state, engineReady]);
  useEffect(() => { engine.current?.setTab(presentation||!panelOpen||technical?'':activeCategory); }, [activeCategory, engineReady,presentation,panelOpen,technical]);
  useEffect(() => {
    const instance=engine.current;
    if(!instance)return;
    if(!presentation || recordingRef.current){
      instance.setPresentation(presentation);
      return;
    }
    // Read the occupied space on layout changes only. Camera file settings stay unchanged.
    const update=()=>{
      const root=studioRoot.current.getBoundingClientRect();
      instance.setPresentation(true,{
        top:Math.ceil(header.current.getBoundingClientRect().bottom-root.top),
        bottom:Math.ceil(root.bottom-quickControls.current.getBoundingClientRect().top)
      });
    };
    update();
    const observer=new ResizeObserver(update);
    observer.observe(quickControls.current);
    observer.observe(header.current);
    return ()=>observer.disconnect();
  },[presentation,engineReady,layout.height,layout.width]);
  useEffect(() => {
    setChoosingMaterial(false);
    if (presentation) {
      closeShader(); setFocusPick(false); engine.current?.setFocusMode(false); setShowCredits(false); setToast(null);
    }
  }, [presentation, closeShader]);
  useEffect(() => {
    const keyDown = e => {
      if(e.target.closest?.('[role="dialog"]'))return;
      if(recordingRef.current){if(e.key==='Escape')recordAbort.current?.abort();return;}
      if (e.key === 'Escape') {
        if(technical&&!presentation&&!e.target.matches?.('input, textarea, select')){dismissTool();return;}
        closeShader(); setShowCredits(false); setFocusPick(false); engine.current?.setFocusMode(false);return; }
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
      const action=historyShortcut(e);if(action){e.preventDefault();action==='redo'?redo():undo();return;}
      if (/^[1-5]$/.test(e.key)) selectCategory(TABS[Number(e.key) - 1]);
      if (e.key.toLowerCase() === 'h' && !presentation) {
        setPresentation(true);
        visibilityButton.current?.focus({preventScroll:true});
      }
      if (e.key === ' ' && e.target.closest('button')) return;
      if (e.key === ' ' && stateRef.current.motion.preset !== 'still') { e.preventDefault(); change(s => ({ ...s, motion: { ...s.motion, playing: !s.motion.playing } }), null, false); }
    }; window.addEventListener('keydown', keyDown); return () => window.removeEventListener('keydown', keyDown);
  }, [change, selectCategory, undo, redo, closeShader, presentation,technical,dismissTool]);

  const loadDemoNow = async () => { if(recordingRef.current)return;setLoadingModel(true); setProgress(0); setError(''); setToast(null); try { const instance = await enginePromise.current; if (!instance || instance.disposed) return; const meta = await instance.loadModel('/models/demo.glb', true); if (!meta) return; acceptModel(meta, { type: 'demo', name: 'Honda NSX' }); notify('Modello demo caricato'); } catch (e) { if (e.name !== 'AbortError') { setError(e.message); setLoadingModel(false); } } };
  const importModelNow = async file => {
    if (!file||recordingRef.current) return; if (!/\.glb$/i.test(file.name)) { notify('Scegli un modello in formato GLB.', true); return; }
    if (file.size > 120 * 1024 * 1024) { notify('Per questa anteprima usa un GLB fino a 120 MB.', true); return; }
    setLoadingModel(true); setProgress(0); setError(''); setToast(null);
    try { const buffer = await file.arrayBuffer(); const instance = await enginePromise.current; if (!instance || instance.disposed) return; const meta = await instance.loadModel(buffer, false); if (!meta) return; acceptModel(meta, { type: 'embedded', name: file.name.replace(/\.glb$/i, ''), buffer }); notify('Il tuo prodotto è pronto'); } catch (e) { if (e.name !== 'AbortError') { setError(e.message); setLoadingModel(false); } }
  };
  const saveProject = async () => {
    if(savingCopy)return false;setSavingCopy(true);
    const snapshot=clone(stateRef.current),descriptor=modelRef.current;
    const output={...snapshot,animation:{...snapshot.animation,cursor:engine.current?.animations?.cursor??snapshot.animation.cursor},effects:{...snapshot.effects,phase:engine.current?.effects?.cursor??snapshot.effects.phase}};
    try {
      const model=descriptor.type==='demo'?descriptor:{type:'embedded',name:descriptor.name,sourceId:descriptor.sourceId,data:await fileBase64(new Blob([descriptor.buffer],{type:'model/gltf-binary'}))};
      download(new Blob([JSON.stringify(makeProject(output,model))],{type:'application/json'}),`${snapshot.name.replace(/[^\p{L}\p{N}_-]+/gu,'-')||'ProductVis'}.pvis`);
      setSavedFingerprint(projectFingerprint(snapshot));setCopyCreated(true);notify('Copia .pvis creata · download avviato');return true;
    }catch{notify('Non è stato possibile creare la copia.',true);return false;}finally{setSavingCopy(false);}
  };
  const openProjectNow = async file => {
    if (!file||recordingRef.current) return;
    try {
      if (file.size > 180 * 1024 * 1024) throw new Error('Il progetto supera il limite di questa anteprima.');
      const parsed = validateProject(JSON.parse(await file.text())); if(recordingRef.current)return;setLoadingModel(true); setProgress(0); let buffer;
      if (parsed.model.type === 'embedded') { const str = atob(parsed.model.data.split(',')[1]), bytes = new Uint8Array(str.length); for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i); buffer = bytes.buffer; }
      const instance = await enginePromise.current; if (!instance || instance.disposed) return;
      const meta = await instance.loadModel(buffer || '/models/demo.glb', !buffer); if (!meta) return; acceptModel(meta, buffer ? { type: 'embedded', name: parsed.model.name, sourceId:findModel(parsed.model.sourceId)?.id, buffer } : { type: 'demo', name: 'Honda NSX' }, parsed.state,true); notify('Progetto aperto');
    } catch (e) { if (e.name === 'AbortError') return; setLoadingModel(false); notify(e instanceof SyntaxError ? 'Questo file non è un progetto ProductVis.' : e.message, true); }
    if (projectInput.current) projectInput.current.value = '';
  };
  // Opening a project can overwrite the entire setup. Selecting another
  // model is itself the confirmation, whether picked, dropped or a demo.
  const runProjectAction=async run=>{
    if(projectBusy.current||recordingRef.current)return;
    projectBusy.current=true;
    try{await run();}finally{projectBusy.current=false;}
  };
  const useOnline=async(item,buffer)=>{
    if(projectBusy.current||recordingRef.current||loadingModel)throw Error('Attendi la fine del caricamento.');
    await runProjectAction(async()=>{
      const instance=await enginePromise.current;
      if(!instance||instance.disposed)throw Error('Renderer non disponibile.');
      const meta=await instance.loadModel(buffer,false);
      if(!meta)throw Error('Importazione interrotta.');
      acceptModel(meta,{type:'embedded',name:item.name,sourceId:item.id,buffer});
      notify(item.name+' · Modello caricato');
    });
  };
  const loadDemo=()=>runProjectAction(loadDemoNow);
  const importModel=file=>{
    if(fileInput.current)fileInput.current.value='';
    if(file)return runProjectAction(()=>importModelNow(file));
  };
  const openProject=file=>{if(file)guard('Aprire un progetto',()=>runProjectAction(()=>openProjectNow(file)));if(projectInput.current)projectInput.current.value='';};
  const exportImage = async () => { if(savingImage||recordingRef.current)return;setSavingImage(true);try { const blob = await engine.current.capture(pngSize); download(blob, `${state.name || 'ProductVis'}.png`); notify('PNG prodotto · download avviato'); } catch (e) { notify(e.message, true); }finally{setSavingImage(false);} };
  const choosePreset = (category, id) => { const original = materials.find(m => m.id === stateRef.current.selectedMaterial)?.original; change(s => applyPreset(s, category, id, original),null,true,({product:'Finitura',scene:'Stage',lighting:'Rig luce',camera:'Inquadratura',motion:'Movimento'}[category]||'Preset')); };
  const applyDirection=()=>change(s=>{
    const spec=STAGE_BY_ID[s.scene.preset];
    if(!spec)return s;
    let next=s;
    if(!s.axes.light.locked)next=applyPreset(next,'lighting',spec.lighting);
    if(!s.axes.cam.locked){
      next=applyPreset(next,'camera',spec.camera);
      if(spec.shot)next.camera={...next.camera,...spec.shot};
    }
    return next;
  },null,true,'Luce e camera');
  const currentAsset=findModel(modelRef.current.sourceId);
  const selectedMaterial = materials.find(m => m.id === state.selectedMaterial);
  const mat = state.materials[state.selectedMaterial] || { color: '#424752', overlay: 0, roughness: .32, metalness: .65, clearcoat: .2, opacity: 1, normalScale: 1, finish: 'original' };
  const gpu = status === 'ready', canUse = materials.length > 0 && !loadingModel && recording===null;
  const openTechnical=id=>{if(recordingRef.current||presentation)return;dispatchMenu({type:'open',id});setHoverTarget(null);setFocusPick(false);engine.current?.setFocusMode(false);};
  const updateAnimation=patch=>change(s=>({...s,animation:{...s.animation,...(patch.playing===false?{cursor:engine.current?.animations?.cursor??s.animation.cursor}:{}),...patch}}),'animation');
  const seekAnimation=cursor=>{updateAnimation({cursor,playing:false});setAnimationCursor(cursor);const instance=engine.current;instance?.animations?.seek(cursor*instance.animations.duration);instance?.contactShadow?.invalidate();instance?.invalidate();};
  const exportClip=async settings=>{
    if(!gpu||!canUse||recordingRef.current)return;const wasPresenting=presentation;recordingRef.current=true;recordAbort.current=new AbortController();setRecording(0);setPresentation(true);
    try{const result=await engine.current.captureVideo({...settings,signal:recordAbort.current.signal,onProgress:value=>setRecording(Math.round(value*100))});download(result.blob,`${stateRef.current.name||'ProductVis'}.${result.extension}`);notify('Clip prodotta · download avviato');}
    catch(error){if(error.name!=='AbortError')notify(error.message,true);}
    finally{recordingRef.current=false;setRecording(null);recordAbort.current=null;setPresentation(wasPresenting);}
  };
  const randomize = (axis=null) => {
    if (!canUse) return;
    const next=generateAxes(stateRef.current,materials,{axis,reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches});
    if(next===stateRef.current)return;
    change(next,null,true,axis?`Genera ${AXES.find(a=>a.id===axis).label}`:'Genera tutti');
    setFocusPick(false); engine.current?.setFocusMode(false);
    closeShader();
    const names={mat:'Materiale variato',env:'Scena variata',light:'Luci variate',cam:'Camera variata',fx:'Effetti variati'};
    if(presentation&&gpu)setToast(null);
    else notify(`${axis?names[axis]:`${activeCount} assi variati`}${!gpu?' · setup aggiornato, anteprima statica':''}`,false,true);
  };
  const materialEligible=canGenerateMaterial(state,materials);
  const activeCount=Object.entries(generationAmounts(state,null,100)).filter(([id,amount])=>amount>0&&(id!=='mat'||materialEligible)).length;
  const setAxis=(id,patch)=>change(s=>({...s,axes:{...s.axes,[id]:{...s.axes[id],...patch}}}),null,false);
  const restoreAxis=id=>{
    if(!canUse)return;
    const next=resetAxis(stateRef.current,id,materials);
    if(next===stateRef.current)return;
    change(next,null,true,`Reset ${AXES.find(a=>a.id===id).label}`);
    if(id==='cam'){setFocusPick(false);engine.current?.setFocusMode(false);}
    if(id==='fx')setEffectsCursor(next.effects.phase);
    notify(`${AXES.find(axis=>axis.id===id).label} ripristinato`);
  };
  const startGesture = () => history.current.endGesture();
  const gestures={begin:()=>{gestureBefore.current=stateRef.current;history.current.beginGesture();},end:()=>{history.current.endGesture(stateRef.current);gestureBefore.current=null;},cancel:()=>{if(!gestureBefore.current)return;history.current.cancelGesture();stateRef.current=gestureBefore.current;setState(gestureBefore.current);gestureBefore.current=null;}};
  const knob = (category, key, label, props = {}) => <Knob label={label} value={state[category][key]} onChange={v => field(category, key, v)} disabled={!canUse} onStart={startGesture} {...props} />;

  const presets = category => <Presets category={category} selected={category === 'product' ? mat.finish : state[category].preset} onChoose={id => choosePreset(category, id)} disabled={!canUse} />;

  useEffect(() => {
    // The console tracks the pointer; reframe once on release, not on every move.
    if(!layout.resizing)engine.current?.setWorkspace(layout.insets);
  }, [engineReady,layout.resizing,layout.insets.right,layout.insets.bottom]);
  const exportPreview=showFrame&&technical==='export'&&!presentation&&gpu;
  useEffect(()=>{engine.current?.setExportPreview(exportPreview?{aspect:exportSettings.aspect}:null);},[engineReady,exportPreview,exportSettings.aspect]);

  // Orbit is inspection of the current look. Only explicit camera tools open CAM.
  contextRef.current.orbit=()=>{};
  // The list and the hit-test select the same GLB material. Browsing does
  // not create a variation, change UVs or switch the simple layout.
  const selectSurface=(id,target)=>{
    if(!canUse||recordingRef.current)return;
    const meta=materials.find(m=>m.id===id);
    if(!meta)return;
    change(s=>{
      const material=s.materials[id]||{};
      if(target&&!presentation&&!target.uvChannels.includes(material.uvChannel)){
        return {...s,selectedMaterial:id,materials:{...s.materials,[id]:{...material,uvChannel:target.uvChannel}}};
      }
      return s.selectedMaterial===id?s:{...s,selectedMaterial:id};
    },null,false);
    setChoosingMaterial(false);
    selectCategory('product');
    if(presentation){
      const canVary=canVarySurface(meta,stateRef.current.materials[id]);
      notify(`Materiali · ${meta.label}${canVary?'':' · Modifica in Avanzate'}`,false,false,2100);
    }
  };
  contextRef.current.select=selectSurface;
  contextRef.current.empty=()=>{setHoverTarget(null);setChoosingMaterial(false);};
  contextRef.current.hover=target=>{
    if(!canUse||choosingMaterial||pendingAction||showCredits||catalog)return;
    setHoverTarget(prev=>!target?null:prev?.id===target.id?prev:target);
  };
  const contextMaterial = materials.find(m=>m.id===hoverTarget?.id);
  const transformModel = (key, value) => change(s => ({ ...s, transform: { ...s.transform, [key]: value }, motion: { ...s.motion, playing: false } }), `transform.${key}`);
  const modelAction = action => {
    if (action === 'frame') {
      if (engine.current) engine.current.cameraKey = null;
      change(s => ({ ...applyPreset(s, 'camera', 'hero'), motion: { ...s.motion, playing: false } }));
      return;
    }
    const transform = action === 'reset' ? { ...DEFAULT_TRANSFORM } : engine.current?.modelPlacementAction(action);
    if (transform) change(s => ({ ...s, transform, motion: { ...s.motion, playing: false, ...(action === 'reset' ? { preset: 'still' } : {}) } }));
  };

  const groupMemory=useRef({});
  const quickChoice=presentation&&canUse&&choosingMaterial;
  const toggleMaterial=()=>{
    if(!canUse)return;
    selectCategory('product');setToast(null);
    setChoosingMaterial(open=>!open);
  };
  const axisNavigation={materialName:selectedMaterial?.label,materialOpen:quickChoice,
    onMaterials:presentation?toggleMaterial:undefined,active:activeCategory,opened:panelOpen&&!presentation,onChange:selectCategory,axes:state.axes,onDelta:(id,delta)=>setAxis(id,{delta}),onGenerate:randomize,onLock:id=>setAxis(id,{locked:!stateRef.current.axes[id].locked}),onReset:restoreAxis,materialEligible,materialResettable:!!selectedMaterial?.original,controlsDisabled:!canUse,disabled:recording!==null};
  const currentAxis=AXES.find(a=>a.tab===activeCategory),contextTitle=technical?{model:'Modello',project:'Progetto',export:'Esporta'}[technical]:currentAxis.label;
  const jumpTo=title=>{const area=document.getElementById('property-content'),section=[...(area?.querySelectorAll('.control-block')||[])].find(el=>el.getAttribute('aria-label')===title);section?.scrollIntoView({block:'start',behavior:'instant'});};
  useEffect(()=>{if(pendingSection&&!presentation){jumpTo(pendingSection);setPendingSection(null);}},[pendingSection,technical,presentation]);
  const showGroup=(page,group)=>{
    const memory=groupMemory.current;
    memory[page]={...memory[page],[group]:true};
    openTechnical(page);setPendingSection(group);
  };
  const page=technical||activeCategory;
  const showSurfaces=()=>showGroup('model','Superfici');
  const pngSize=gpu?stillSize(definition,exportSettings.aspect):null;
  const frame=exportFrame(layout.width,layout.height,layout.insets,exportSettings);

  return <ControlGestureContext.Provider value={gestures}><main ref={studioRoot} className={`studio ${layout.bottom?'bottom-console':'side-console'} ${!presentation&&!layout.bottom&&layout.width-layout.insets.right<480?'compact-player':''} ${layout.resizing?'is-resizing':''} ${presentation ? 'is-presenting' : ''} ${status === 'fallback' ? 'is-fallback' : ''} ${state.render.alpha && gpu ? 'is-alpha' : ''} ${recording!==null?'is-recording':''}`}
    style={{'--panel-gutter':`${WORKSPACE_TOKENS.gutter}px`,'--axis-target':`${WORKSPACE_TOKENS.axisTarget}px`,'--secondary-target':`${WORKSPACE_TOKENS.secondaryTarget}px`,'--workspace-min':`${WORKSPACE_TOKENS.sideMin}px`,'--workspace-width':layout.bottom?'100%':`${layout.insets.right}px`,'--console-size':`${layout.insets.bottom}px`,'--player-width':presentation||layout.bottom?'100%':`calc(100% - ${layout.insets.right}px)`,'--player-height':presentation||!layout.bottom?'100%':`calc(100% - ${layout.insets.bottom}px)`}}
    onDragOver={e => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); if(!recordingRef.current)setDraggingFile(true); } }} onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDraggingFile(false); }} onDrop={e => { e.preventDefault(); setDraggingFile(false); if(recordingRef.current||catalog||loadingModel)return;const file = e.dataTransfer.files[0]; if (/\.(pvis|json)$/i.test(file?.name || '')) openProject(file); else importModel(file); }}>
    <div className="viewport">{status === 'fallback' && <picture className="fallback-render"><source media="(max-width: 899px)" srcSet="/assets/studio-fallback-mobile.webp" /><img src="/assets/studio-fallback.webp" decoding="async" alt="Riferimento statico del prodotto; non rappresenta la scena 3D corrente" /></picture>}<canvas ref={canvas} aria-label="Prodotto 3D. Trascina per orbitare, pizzica per avvicinare, tocca una superficie per selezionarla." /></div>
    <ProgressiveBlur className="ui-scrim"/>
    <ProgressiveBlur className="header-haze"/>
    <header ref={header} className="studio-header">
    <img className="memento-wordmark" src="/assets/memento.svg" alt="Memento"/>
    <div className="topbar">
      {presentation && recording===null && <button className="quick-import" type="button" aria-label="Carica modello GLB" title="Carica modello GLB" onClick={()=>fileInput.current.click()} disabled={loadingModel}>
        <IconUpload size={19}/><span>Carica GLB</span>
      </button>}
      {presentation&&recording===null&&<button type="button" className="quick-import library-open" aria-label="Libreria 3D" title="Libreria 3D" disabled={loadingModel} onClick={()=>setCatalog(true)}><IconCube size={19}/><span>Libreria 3D</span></button>}
      {!presentation && <ViewTools fullscreen={fullscreen} onFullscreen={toggleFullscreen} disabled={recording!==null}/>}
    </div>
    <button ref={visibilityButton} type="button" className="property-toggle"
      aria-label={presentation?'Apri controlli avanzati':'Chiudi controlli avanzati'}
      title={presentation?'Apri controlli avanzati':'Chiudi controlli avanzati'}
      aria-controls="property-content" aria-expanded={!presentation} onClick={()=>setPresentation(v=>!v)} disabled={recording!==null}>
      <span>Avanzate</span><Crest size={25}/>
    </button>
    </header>
    {status === 'fallback' && <div className="gpu-note" role="status"><IconInfoCircle size={17} /><span><strong>Anteprima statica</strong><small>WebGL non disponibile. Il setup cambia, l’immagine no.</small></span><Tool label="Riprova il 3D" onClick={()=>guard('Ricaricare il 3D',()=>{allowUnload.current=true;window.location.reload();})}><IconRefresh size={17} /></Tool></div>}
    {exportPreview&&<div className="export-frame-guide" style={{left:frame.x,top:frame.y,width:frame.width,height:frame.height}} aria-hidden="true"><span>{exportSettings.aspect} · guida formato</span></div>}
    {focusPick && <div className="focus-hint"><IconFocus2 size={17} />Tocca il punto di fuoco<Tool label="Annulla fuoco" onClick={() => { setFocusPick(false); engine.current?.setFocusMode(false); }}><IconX size={17} /></Tool></div>}
    {loadingModel && <div className="loading-state" role="status" data-boot={!materials.length}>
      <div className="load-monogram" style={{'--loaded':progress+'%'}}><img src="/assets/memento-icon.svg" alt=""/></div>
      <progress className="sr-only" aria-label="Caricamento modello" max="100" value={progress}/>
      <small>{progress}%</small>
    </div>}
    {error && <div className="error-state" role="alert"><IconAlertCircle size={24} /><p>{error}</p><button onClick={loadDemo}>Ricarica demo</button><button onClick={() => setError('')}>Chiudi</button></div>}

    <aside ref={quickControls} className="control-column" id="productvis-controls" aria-label="Controlli ProductVis" aria-hidden={recording!==null} inert={recording!==null?true:undefined}>
      <div id="property-content" className={'property-content'+(technical?' is-utility':'')} aria-hidden={presentation} inert={presentation?true:undefined}>
      {!presentation && <PanelGroups key={page} page={page} memory={groupMemory.current} summary={panelSummary(page,state,mat,selectedMaterial,modelName,animationClips,exportSettings,layout)}>
      <WorkspaceContext title={contextTitle} axis={currentAxis} technical={technical} onBack={dismissTool}/>
      {panelOpen&&<div className="creative-pages">
      <CategoryPager active={activeCategory} scrollPositions={workspaceScroll.current}>
        <Category id="product" title="Materiali" icon={IconCube}>
          <ControlBlock title="Parte del modello" className="choose-part" wide>
            {close=><>
              <div className="surface-context"><span>Materiale condiviso</span><button type="button" className="text-action" onClick={showSurfaces}>Superfici ↗</button></div>
              <MaterialPicker materials={materials} selectedId={state.selectedMaterial} disabled={!canUse} onSelect={id=>{
                change(s=>({...s,selectedMaterial:id}),null,false);close();
              }}/>
            </>}
          </ControlBlock>
          <MeshEditor material={mat} metadata={selectedMaterial} onChange={patch=>patchMaterial(state.selectedMaterial,patch)} onPreset={id=>choosePreset('product',id)} onStart={startGesture} disabled={!canUse}/>
        </Category>
        <Category id="scene" title="Scena" icon={IconMountain}><SceneControls state={state} field={field} knob={knob} presets={presets} disabled={!canUse} onChooseStage={id=>choosePreset('scene',id)} onDirection={applyDirection}/></Category>
        <Category id="lighting" title="Luci" icon={IconSun}><LightingControls state={state} field={field} knob={knob} presets={presets} disabled={!canUse}/></Category>
        <Category id="camera" title="Camera" icon={IconCamera}>
          <CameraWorkspace state={state} field={field} knob={knob} presets={presets} disabled={!canUse} focusPick={focusPick} onFocus={()=>{setFocusPick(v=>!v);engine.current?.setFocusMode(!focusPick);}} onRewind={()=>{field('motion','cursor',0);engine.current?.rewindMotion();}} onRender={()=>showGroup('export','Playblast')}/>
        </Category>
        <Category id="motion" title="Effetti" icon={IconSparkles}>
          {!gpu&&<p className="availability-note">VFX richiede WebGL. I parametri del setup restano conservati.</p>}
          <ShaderControls state={state} change={change} field={field} knob={knob} disabled={!canUse||!gpu} cursor={effectsCursor} onStart={startGesture} onRestart={()=>{field('effects','phase',0);engine.current?.effects?.restart();engine.current?.invalidate();}}/>
        </Category>
      </CategoryPager>
      </div>}
      {technical&&<TechnicalPanel key={technical} id={technical} title={{model:'Modello',project:'Progetto',export:'Esporta'}[technical]} scrollPositions={workspaceScroll.current}>
        {technical==='model'&&<ControlDeck>
          <ControlBlock title="File e trasformazioni" className="model-primary" wide><ModelControls name={modelName} transform={state.transform} disabled={!canUse} loading={loadingModel} onImport={()=>fileInput.current.click()} onDemo={loadDemo} onCatalog={()=>setCatalog(true)} onChange={transformModel} onAction={modelAction} onStart={startGesture}/></ControlBlock>
          <ControlBlock title="Superfici" wide><MaterialPicker materials={materials} selectedId={state.selectedMaterial} disabled={!canUse} onSelect={id=>change(s=>({...s,selectedMaterial:id}),null,false)}/></ControlBlock>
          <ControlBlock title="Facce · trasparenza" wide><SurfacePolicyControls material={mat} metadata={selectedMaterial} onChange={patch=>patchMaterial(state.selectedMaterial,patch)} onStart={startGesture} disabled={!canUse}/></ControlBlock>
          <ControlBlock title="Coordinate UV" wide><UVControls material={mat} metadata={selectedMaterial} onChange={patch=>patchMaterial(state.selectedMaterial,patch)} disabled={!canUse}/></ControlBlock>
          <ControlBlock title="Ispeziona" wide><InspectorControls state={state} change={change} disabled={!canUse} onStart={startGesture}/></ControlBlock>
          <ControlBlock title="Animazioni GLB" wide><AnimationControls clips={animationClips} animation={state.animation} cursor={animationCursor} disabled={!canUse} onChange={updateAnimation} onSeek={seekAnimation} knob={knob}/></ControlBlock>
        </ControlDeck>}
        {technical==='export'&&<ControlDeck>
          <ControlBlock title="Frame PNG" wide>
          <Choices label="Formato" value={exportSettings.aspect} options={['16:9','9:16','1:1'].map(value=>({value,label:value,disabled:savingImage}))} onChange={aspect=>setExportSettings(s=>({...s,aspect}))}/>
          <Choices label="Risoluzione" value={definition} options={['hd','ultra'].map(value=>({value,label:value==='hd'?'1080p':'2160p',disabled:savingImage}))} onChange={setDefinition}/>
          <Toggle label="Guide formato nel player" checked={showFrame} onChange={setShowFrame} disabled={!gpu||!canUse}/>
          <Toggle label="Sfondo alpha" icon={IconCircleHalf2} checked={state.render.alpha} onChange={value=>field('render','alpha',value)} disabled={!gpu||!canUse}/><output className="export-summary">{pngSize?`${pngSize.width} × ${pngSize.height} px · ${state.render.alpha?'Trasparente':'Sfondo incluso'}`:'PNG disponibile con WebGL'}</output><div className="project-actions"><button onClick={exportImage} disabled={!gpu||!canUse||savingImage}><IconPhotoDown size={19}/>{savingImage?'Sviluppo frame…':'Esporta frame PNG'}</button></div>{!gpu&&<span className="availability-note">Il riferimento statico non è esportabile.</span>}</ControlBlock>
          <ControlBlock title="Playblast" wide><Toggle label="Guide formato nel player" checked={showFrame} onChange={setShowFrame} disabled={!gpu||!canUse}/><PlayblastControls settings={exportSettings} setSettings={setExportSettings} disabled={!gpu||!canUse||state.render.alpha} supported={capabilities.recording} reason={!gpu?'Il video richiede WebGL':state.render.alpha?'Disattiva Alpha per registrare un video':!canUse?'Attendi il modello':null} onExport={exportClip}/>{state.render.alpha&&<button className="text-action" onClick={()=>field('render','alpha',false)}>Disattiva Alpha</button>}</ControlBlock>
        </ControlDeck>}
        {technical==='project'&&<ControlDeck>
          <ControlBlock title="File di progetto" wide><div className="project-files"><input className="project-name" aria-label="Nome progetto" value={state.name} maxLength={80} onChange={e=>change(s=>({...s,name:e.target.value}),'name')}/><span className={`project-state ${dirty?'modified':''}`} role="status">{dirty?'Modifiche da conservare':copyCreated?'Nessuna modifica dalla copia':'Nessuna modifica'}</span><div className="project-actions"><button onClick={saveProject} disabled={!canUse||savingCopy}><IconDeviceFloppy size={19}/>{savingCopy?'Preparo…':'Salva copia'}</button><button onClick={()=>projectInput.current.click()} disabled={loadingModel}><IconFolderOpen size={19}/>Apri .pvis</button></div><span className="interaction-hint">Copia .pvis con modello e setup · controlla i download.</span></div></ControlBlock>
          <ControlBlock title="Rendering" wide><RenderControls state={state} change={change} capabilities={capabilities} stats={stats} onStart={startGesture}/></ControlBlock>
          <ControlBlock title="Workspace" wide><WorkspaceSizeControls layout={layout} disabled={recording!==null}/><Knob label="Delta globale" min={0} max={100} step={1} format={v=>String(v)} value={state.randomDelta} onChange={value=>change(s=>({...s,randomDelta:value}),null,false)}/><Toggle label="Monitor rendering" icon={IconActivity} checked={state.render.stats} onChange={value=>field('render','stats',value)}/><button className="credits-link" onClick={()=>setShowCredits(true)}><IconInfoCircle size={14}/>{currentAsset?'Crediti modello':'Crediti demo'}</button></ControlBlock>
        </ControlDeck>}
      </TechnicalPanel>}
      </PanelGroups>}
      </div>
      {quickChoice&&<QuickMaterials materials={materials} values={state.materials} selectedId={state.selectedMaterial}
        onChoose={selectSurface} onDismiss={()=>setChoosingMaterial(false)}/>}
      <div className="global-generation"><GenerateDial delta={state.randomDelta} onDelta={value=>change(s=>({...s,randomDelta:value}),null,false)} onGenerate={()=>randomize()} disabled={!canUse} locked={recording!==null} activeCount={activeCount}/></div>
      <div className={presentation?'quick-axes':'axis-dock'}>
        {!presentation&&panelOpen&&<AxisActions key={currentAxis.id} axis={currentAxis} tools={axisNavigation}/>}
        <CategoryNavigation {...axisNavigation} editing={!presentation}/>
        <div className="console-footer" hidden={presentation} inert={presentation?true:undefined}>
          <WorkspaceResizeHandle layout={layout} edge="seam-leading" disabled={presentation||recording!==null}/>
          <nav className="technical-rail" aria-label="Strumenti ProductVis">
            {['model','project','export'].map(id=>{
              const name={model:'Modello',project:'Progetto',export:'Esporta'}[id];
              const selected=technical===id&&!presentation;
              return <Tool key={id} id={`menu-trigger-${id}`} label={name} data-tech={id}
                title={(selected?'Chiudi ':'Apri ')+name} aria-controls={selected?`controls-${id}`:undefined}
                aria-expanded={selected} className={selected?'active':''} disabled={recording!==null}
                onClick={()=>selected?dismissTool():openTechnical(id)}>
                <WorkspaceIcon name={id} size={19}/>
                <span className="utility-name">{name}{id==='project'&&dirty&&<i className="dirty-dot" aria-label="Progetto modificato"/>}</span>
                <IconArrowUpRight className="open-tool" size={14} weight="regular"/>
              </Tool>;
            })}
          </nav>
        </div>
      </div>
    </aside>

    {recording!==null&&<div className="recording-status" role="status"><span>Playblast {recording}%</span><button onClick={()=>recordAbort.current?.abort()}>Annulla</button></div>}
    {gpu&&hoverTarget&&contextMaterial&&!quickChoice&&<div className="mesh-hover" ref={hoverMarker}
      style={tipStyle(hoverTarget.x,hoverTarget.y)} aria-hidden="true"><span>{contextMaterial.label}</span></div>}
    {state.render.stats && !presentation && gpu && <output className="performance-hud" aria-label="Monitor rendering"><b>{stats?.idle?'Idle':stats?.fps?`${stats.fps} fps`:'— fps'}</b><span>{stats?.frameMs?`${stats.frameMs.toFixed(1)} ms · `:''}{stats?.width} × {stats?.height}</span><span>MSAA {stats?.samples?`${stats.samples}×`:'Off'} · {stats?.triangles?`${Math.round(stats.triangles/1000)}k tris`:''}</span></output>}
    {toast && <div className={`toast ${toast.bad ? 'bad' : ''}`} role="status">{toast.bad ? <IconAlertCircle size={18}/> : <IconCheck size={18}/>}<span>{toast.message}</span>{toast.recover&&<button onClick={undo}>Annulla</button>}</div>}
    {draggingFile && <div className="file-drop"><IconUpload size={36}/><span>Rilascia GLB o progetto</span></div>}
    {catalog&&<ModelLibrary current={currentAsset} onUse={useOnline} onClose={()=>setCatalog(false)}/>}
    {showCredits && <Modal label="Crediti modello" onClose={()=>setShowCredits(false)}><Tool label="Chiudi crediti" onClick={()=>setShowCredits(false)}><IconX size={20}/></Tool>{currentAsset?<><h2>Modello online</h2><OnlineCredits item={currentAsset}/><p>Modello importato da {currentAsset.provider}. La scena e le finiture sono modificabili in ProductVis.</p></>:<><h2>Honda NSX · Demo</h2><p>2015 Rocket Bunny Racing Honda NSX</p><a href="https://sketchfab.com/ddiaz-design" target="_blank" rel="noreferrer">Ddiaz Design</a><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a></>}<small>{modelName} · {materials.length} superfici</small></Modal>}
    {pendingAction&&<Modal label="Conserva le modifiche" onClose={()=>{if(!savingCopy)setPendingAction(null);}}><h2>Conserva il tuo setup</h2><p>{pendingAction.label} sostituirà il lavoro corrente. Puoi prima scaricare una copia .pvis.</p><div className="dialog-actions"><button data-initial-focus disabled={savingCopy} onClick={()=>setPendingAction(null)}>Annulla</button><button disabled={savingCopy} onClick={()=>{const action=pendingAction;setPendingAction(null);action.run();}}>Continua senza copia</button><button className="primary" disabled={savingCopy} onClick={async()=>{const action=pendingAction;if(await saveProject()){setPendingAction(null);action.run();}}}>{savingCopy?'Preparo la copia…':'Salva copia e continua'}</button></div></Modal>}
    <input ref={fileInput} type="file" accept=".glb,model/gltf-binary" hidden onChange={e=>importModel(e.target.files[0])}/><input ref={projectInput} type="file" accept=".pvis,.json,application/json" hidden onChange={e=>openProject(e.target.files[0])}/>
    <StudioCursor root={studioRoot}/>
  </main></ControlGestureContext.Provider>;
}
