import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {build} from 'esbuild';
import * as React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {DEFAULT_STATE,PRESETS,clone} from '../src/state.js';
import {AXES} from '../src/axisState.js';
import {EFFECT_GROUPS} from '../src/objectEffectsState.js';
import {TECHNICAL_MENUS} from '../src/workspaceMenu.js';
import {historyLayout,historyIndex} from '../src/historyNavigation.js';
const exports=`export {App} from './src/App.jsx';export {AxisDock,GenerateDial,ViewTools} from './src/AxisControls.jsx';export {CategoryNavigation} from './src/CategoryNavigation.jsx';export {StageLibrary} from './src/StageLibrary.jsx';export {CategoryPager} from './src/CategoryPager.jsx';export {ShaderControls} from './src/ShaderControls.jsx';export {CameraWorkspace} from './src/CameraWorkspace.jsx';export {AnimationControls} from './src/AnimationControls.jsx';export {MaterialPicker} from './src/MaterialPicker.jsx';export {Knob,Presets} from './src/Controls.jsx';export {WorkspaceResizeHandle} from './src/WorkspaceResize.jsx';export {HistoryRail} from './src/HistoryRail.jsx';export {DeltaIcon,deltaFromDrag} from './src/DeltaIcon.jsx';`;
const bundle=await build({stdin:{contents:exports,resolveDir:process.cwd(),loader:'jsx'},bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/*','react-dom/*','three','three/*'],write:false,logLevel:'silent'});
const mod={exports:{}},require=createRequire(import.meta.url);
new Function('require','module','exports',bundle.outputFiles[0].text)(require,mod,mod.exports);
const {App,AxisDock,GenerateDial,ViewTools,CategoryNavigation,StageLibrary,CategoryPager,ShaderControls,CameraWorkspace,AnimationControls,MaterialPicker,Knob,Presets,WorkspaceResizeHandle,HistoryRail}=mod.exports;
const html=(Component,props={})=>renderToStaticMarkup(React.createElement(Component,props));
const count=(s,re)=>(s.match(re)||[]).length;
function restored(id){
  const before=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  try{Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>JSON.stringify({category:'camera',open:id})}});const {render,arrow}=interactiveStudio();
    const first=render();
    assert.equal(arrow(first).props['aria-expanded'],false);
    arrow(first).props.onClick();return renderToStaticMarkup(render());}
  finally{if(before)Object.defineProperty(globalThis,'localStorage',before);else delete globalThis.localStorage;}
}
function atViewport(width,height,render=()=>html(App)){
  const previous={width:globalThis.innerWidth,height:globalThis.innerHeight};
  globalThis.innerWidth=width;globalThis.innerHeight=height;
  try{return render();}finally{if(previous.width===undefined)delete globalThis.innerWidth;else globalThis.innerWidth=previous.width;if(previous.height===undefined)delete globalThis.innerHeight;else globalThis.innerHeight=previous.height;}
}
test('simple mode has a single toolbar on all screens and header history above the main action',()=>{
  const s=atViewport(390,844);
  assert.deepEqual(TECHNICAL_MENUS,['model','project','export']);
  assert.equal(count(s,/data-tech=/g),3);assert.equal(count(s,/data-category=/g),5);
  assert.equal(count(s,/role="slider"/g),7);
  assert.ok(s.includes('/assets/memento-icon.svg'));assert.ok(s.includes('/assets/memento.svg'));
  assert.equal(count(s,/aria-label="Cronologia modifiche"/g),1);
  assert.ok(s.includes('Apri controlli avanzati'));assert.ok(s.includes('aria-controls="property-content"'));
  assert.ok(s.indexOf('class="history-rail"')<s.indexOf('id="productvis-controls"'));
  assert.ok(s.indexOf('class="property-toggle"')<s.indexOf('id="productvis-controls"'));
  assert.ok(s.indexOf('class="global-generation"')<s.indexOf('id="productvis-navigation"'));
  assert.ok(s.includes('class="quick-import"'));
  assert.ok(s.includes('class="console-header" hidden="" inert=""'));
  assert.ok(!s.includes('id="controls-product"'));
  assert.ok(s.indexOf('class="history-rail"')<s.indexOf('id="productvis-navigation"'));
  assert.equal(count(s,/role="separator"/g),1);
  assert.equal(count(atViewport(844,390),/data-category=/g),5);
  assert.equal(count(atViewport(1440,900),/data-category=/g),5);
  const desktop=atViewport(1440,900,()=>restored('product'));
  assert.equal(count(desktop,/data-category=/g),5);
  const ids=[...desktop.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
});
test('every current and migrated destination mounts exactly one property region',()=>{
  for(const id of [...AXES.map(a=>a.tab),...TECHNICAL_MENUS,'post','inspect','render']){
    const s=atViewport(390,844,()=>restored(id)),region=({post:'motion',inspect:'model',render:'project'}[id]||id);
    const triggers=s.match(/<button[^>]*id="(?:menu-trigger|category-tab)-[^"]+"[^>]*aria-expanded="true"[^>]*>/g)||[];
    assert.equal(triggers.length,1,id);assert.ok(triggers[0].includes('aria-controls="controls-'+region+'"'));
    assert.ok(s.includes('id="controls-'+region+'"'));
    assert.equal(count(s,/<(?:select|details|summary)\b/g),0);
    const local=TECHNICAL_MENUS.includes(region)?0:1;
    assert.equal(count(s,/aria-label="Varia (?:MAT|ENV|LIGHT|CAM|FX)"/g),local);
    assert.equal(count(s,/aria-label="Regola delta /g),local);
    assert.equal(count(s,/aria-label="Blocca asse /g),local);
    assert.equal(count(s,/aria-label="Ripristina asse /g),local);
    assert.equal(count(s,/data-category=/g),5);
    assert.equal(count(s,/class="inspector-nav"/g),1);
    assert.equal(count(s,/class="all-sections"/g),1);
  }
});
test('mesh includes inspection, settings include rendering/project, capture owns PNG/playblast',()=>{
  const panel=id=>restored(id).split('id="controls-'+id+'"')[1].split('<nav id="productvis-navigation"')[0];
  const model=panel('model'),settings=panel('project'),capture=panel('export');
  for(const label of ['Carica modello','Posizione X','Rotazione X','Scala modello','Facce','Alpha','UV','Ispeziona','Animazioni GLB','Sezioni XYZ'])assert.ok(model.includes(label),label);
  for(const label of ['Nome progetto','Salva copia','Apri .pvis','Qualità','MSAA','FPS','Risoluzione','Adattiva','Monitor rendering'])assert.ok(settings.includes(label),label);
  assert.ok(!settings.includes('Carica modello'));assert.ok(!settings.includes('Esporta clip'));
  for(const label of ['Esporta frame PNG','Sfondo alpha','Playblast','Formato','Durata','Esporta clip'])assert.ok(capture.includes(label),label);
  assert.ok(!capture.includes('MSAA'));
});
test('all retained stages have vector previews and only the selected one is active',()=>{
  for(const p of PRESETS.scene){
    const s=html(StageLibrary,{selected:p.id,onChoose(){}});
    assert.equal(count(s,/<button/g),PRESETS.scene.length);assert.equal(count(s,/aria-pressed="true"/g),1);
    for(const stage of PRESETS.scene)assert.ok(s.includes(stage.name));
    assert.ok(!/<canvas|<img|stage-carousel/.test(s));
  }
});
test('stage and lighting presets have a distinct vector for every choice',()=>{
  for(const category of ['scene','lighting']){
    const s=category==='scene'?html(StageLibrary):html(Presets,{category});
    const symbols=s.match(/<svg\b[\s\S]*?<\/svg>/g)||[];
    assert.equal(symbols.length,PRESETS[category].length);
    assert.equal(new Set(symbols).size,PRESETS[category].length);
  }
});
test('camera and all product effects remain available inside the paired property banks',()=>{
  const state=clone(DEFAULT_STATE),props={state,change(){},field(){},onRewind(){},onRender(){},onFocus(){},onRestart(){},cursor:.3,
    presets:category=>React.createElement(Presets,{category,selected:state[category].preset,onChoose(){}}),
    knob:(category,key,label,extra)=>React.createElement(Knob,{label,value:state[category][key],onChange(){},...extra})};
  const camera=html(CameraWorkspace,props),fx=html(ShaderControls,props);
  assert.ok(camera.includes('property-pair'));assert.ok(fx.includes('property-pair'));
  for(const category of ['camera','motion'])for(const p of PRESETS[category])assert.ok(camera.includes(p.name));
  for(const label of ['Bokeh','Distanza fuoco','Ciclo','Velocità','Fase','Ampiezza','Corsa','Loop','Playblast'])assert.ok(camera.includes(label),label);
  assert.equal(count(fx,/<button[^>]*aria-label="Shader /g),18);
  for(const [,label] of Object.values(EFFECT_GROUPS).flat())assert.ok(fx.includes(label));
});
test('lock and reset are adjacent, with expanded state on the label instead of a dot',()=>{
  const axes=clone(DEFAULT_STATE.axes);axes.mat={locked:true,delta:0};
  const nav=html(CategoryNavigation,{active:'product',opened:true,axes,onChange(){}});
  assert.ok(nav.includes('Sblocca asse MAT'));assert.ok(nav.includes('Ripristina asse MAT'));
  const delta=nav.match(/<button[^>]*role="slider"[^>]*>/)[0];assert.ok(!delta.includes('disabled'));assert.ok(delta.includes('aria-valuenow="0"'));
  assert.ok(!nav.match(/<button[^>]*aria-label="Ripristina asse MAT"[^>]*>/)[0].includes('disabled'));
  assert.ok(html(CategoryNavigation,{axes,controlsDisabled:true}).match(/<button[^>]*aria-label="Ripristina asse MAT"[^>]*>/)[0].includes('disabled'));
  assert.ok(!nav.includes('panel-cue'));
  assert.equal(count(nav,/aria-expanded="true"/g),1);assert.equal(count(nav,/aria-expanded="false"/g),4);
  assert.equal(count(html(CategoryNavigation,{active:'product',opened:false,axes}),/aria-expanded="true"/g),0);
});
test('each integrated axis routes delta and generation independently; its label only opens context',()=>{
  const calls=[],tree=CategoryNavigation({axes:DEFAULT_STATE.axes,materialEligible:true,onDelta:(...a)=>calls.push(['delta',...a]),onGenerate:id=>calls.push(['generate',id]),onChange:tab=>calls.push(['context',tab]),onLock:id=>calls.push(['lock',id]),onReset:id=>calls.push(['reset',id])});
  tree.props.children.forEach((child,i)=>{
    const [icon,label,actions]=child.props.children;
    icon.props.onChange(23);icon.props.onGenerate();icon.props.onContext();label.props.onClick();
    actions.props.children[0].props.onClick();actions.props.children[1].props.onClick();
    assert.equal(icon.props.kind,AXES[i].id);
  });
  assert.deepEqual(calls,AXES.flatMap(a=>[['delta',a.id,23],['generate',a.id],['context',a.tab],['context',a.tab],['lock',a.id],['reset',a.id]]));
});
test('history exposes a single slider with a growing fill and dot, without directional buttons',()=>{
  const start=html(HistoryRail,{cursor:0,labels:['Materiale','Luce']}),end=html(HistoryRail,{cursor:2,labels:['Materiale','Luce']});
  assert.equal(count(start,/<button/g),0);assert.equal(count(start,/role="slider"/g),1);
  assert.equal(count(start,/history-point future/g),2);
  assert.equal(count(end,/history-point past/g),3);
  assert.equal(count(end,/history-point future/g),0);
  assert.ok(start.includes('width:0'));assert.ok(end.includes('width:72px'));
  assert.ok(end.includes('2 di 2 · Luce'));assert.ok(end.includes('aria-label="Posizione cronologia"'));
  const empty=html(HistoryRail,{cursor:0,labels:[]});
  assert.ok(empty.includes('aria-disabled="true"'));assert.ok(empty.includes('aria-valuemax="0"'));
});
test('resize semantics and fullscreen remain available',()=>{
  for(const bottom of [false,true]){
    const s=html(WorkspaceResizeHandle,{layout:{bottom,size:400,bounds:{min:270,max:600}}});
    assert.ok(s.includes('role="separator"'));assert.ok(s.includes('aria-valuenow="400"'));
    assert.ok(s.includes('aria-orientation="'+(bottom?'horizontal':'vertical')+'"'));
  }
  const s=html(ViewTools,{fullscreen:false});
  assert.ok(s.includes('Schermo intero'));assert.equal(count(s,/<button/g),1);
});
test('every material and native animation clip is directly reachable',()=>{
  const materials=Array.from({length:12},(_,i)=>({id:'m'+i,label:'Surface '+i,group:'body',original:{color:'#cccccc'}}));
  const s=html(MaterialPicker,{materials,selectedId:'m8',onSelect(){}});
  for(const m of materials)assert.ok(s.includes(m.label));assert.equal(count(s,/<button/g),12);
  const clips=Array.from({length:9},(_,i)=>({index:i,name:'Clip '+i,duration:i+1}));
  const animation=html(AnimationControls,{clips,animation:DEFAULT_STATE.animation,cursor:.3,onChange(){},onSeek(){},knob:()=>null});
  for(const c of clips)assert.ok(animation.includes(c.name));
});
// Exercise the real event handlers without a browser; only hook allocation is stubbed.
const hooked={exports:{}};
const hooks={...React,useId:()=> 'test-delta',useRef:value=>({current:value}),useState:value=>[typeof value==='function'?value():value,()=>{}],useEffect:()=>{}};
new Function('require','module','exports',bundle.outputFiles[0].text)(name=>name==='react'?hooks:require(name),hooked,hooked.exports);
test('tap generates once, vertical drag only changes delta, cancellation restores it, locks block generation',()=>{
  const run=(extra={})=>{
    const values=[],generations=[],contexts=[];
    const element=hooked.exports.DeltaIcon({kind:'mat',label:'MAT',value:50,onChange:v=>values.push(v),onGenerate:()=>generations.push(1),onContext:()=>contexts.push(1),...extra});
    const p=element.props,event={button:0,pointerId:1,clientY:100,preventDefault(){},currentTarget:{focus(){},setPointerCapture(){}}};
    return {p,event,values,generations,contexts};
  };
  const tap=run();tap.p.onPointerDown(tap.event);tap.p.onPointerUp(tap.event);tap.p.onClick({detail:1});assert.equal(tap.generations.length,1);assert.equal(tap.values.length,0);
  const touch=run();
  touch.p.onPointerDown(touch.event);touch.p.onPointerUp(touch.event);
  touch.p.onClick({detail:0,nativeEvent:{pointerType:'touch'}});
  assert.equal(touch.generations.length,1,'one touch is one variation');
  touch.p.onClick({detail:0,nativeEvent:{pointerType:''}});
  assert.equal(touch.generations.length,2,'a following keyboard activation is still handled');
  const drag=run();drag.p.onPointerDown(drag.event);drag.p.onPointerMove({...drag.event,clientY:60});drag.p.onPointerUp(drag.event);drag.p.onClick({detail:1});assert.deepEqual(drag.values,[80]);assert.equal(drag.generations.length,0);
  const swipe=run();swipe.p.onPointerDown(swipe.event);swipe.p.onPointerMove({...swipe.event,clientY:60});swipe.p.onPointerUp(swipe.event);
  swipe.p.onClick({detail:0,nativeEvent:{pointerType:'touch'}});
  assert.equal(swipe.generations.length,0,'touch drag only sets the fill');
  const cancel=run();cancel.p.onPointerDown(cancel.event);cancel.p.onPointerMove({...cancel.event,clientY:150});cancel.p.onPointerCancel(cancel.event);assert.equal(cancel.values.at(-1),50);assert.equal(cancel.generations.length,0);
  const lock=run({blocked:true,locked:true});lock.p.onPointerDown(lock.event);lock.p.onPointerUp(lock.event);assert.equal(lock.generations.length,0);
  lock.p.onKeyDown({key:'ArrowUp',preventDefault(){}});assert.deepEqual(lock.values,[51]);
});

// Use the same disclosure action a user takes, including after a saved tab is restored.
function interactiveStudio(){
  const slots=[];let index=0;
  const useState=initial=>{
    const i=index++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;
    return [slots[i],update=>{slots[i]=typeof update==='function'?update(slots[i]):update;}];
  };
  const runtime={...React,useState,useRef:initial=>useState(()=>({current:initial}))[0],useCallback:fn=>fn,useEffect(){},useLayoutEffect(){},useReducer:(reducer,initial,init)=>{
    const [state,set]=useState(()=>init?init(initial):initial);return [state,action=>set(value=>reducer(value,action))];
  }};
  const app={exports:{}};
  new Function('require','module','exports',bundle.outputFiles[0].text)(name=>name==='react'?runtime:require(name),app,app.exports);
  const render=()=>{index=0;return app.exports.App();};
  const find=(node,predicate)=>{
    if(!node||typeof node!=='object')return undefined;
    if(predicate(node))return node;
    for(const child of [node.props?.children].flat(Infinity)){const found=find(child,predicate);if(found)return found;}
  };
  const arrow=tree=>find(tree,n=>n.props?.className==='property-toggle');
  const nav=tree=>find(tree,n=>n.type===app.exports.CategoryNavigation);
  const content=tree=>find(tree,n=>n.props?.id==='property-content');
  return {app,render,find,arrow,nav,content};
}

test('starts simple and only the fixed disclosure opens the advanced controls',()=>{
  const {app,render,find,arrow,nav,content}=interactiveStudio();
  let tree=render();
  const toggle=arrow(tree);
  assert.equal(content(tree).props['aria-hidden'],true);
  assert.equal(content(tree).props.inert,true);
  assert.equal(toggle.props['aria-label'],'Apri controlli avanzati');
  assert.equal(toggle.props['aria-expanded'],false);
  assert.ok(find(tree,n=>n.type==='main').props.className.includes('is-presenting'));
  assert.equal(nav(tree).props.opened,false);
  for(const axis of AXES){
    nav(tree).props.onChange(axis.tab);tree=render();
    assert.equal(nav(tree).props.active,axis.tab);assert.equal(nav(tree).props.opened,false);
    assert.equal(content(tree).props.inert,true);
  }
  const rail=find(tree,n=>n.type===app.exports.HistoryRail);rail.props.onSeek(0,{quiet:true});
  tree=render();assert.equal(content(tree).props.inert,true);
  arrow(tree).props.onClick();tree=render();
  assert.equal(content(tree).props.inert,undefined);
  assert.equal(arrow(tree).props['aria-expanded'],true);
  assert.equal(arrow(tree).props['aria-label'],'Chiudi controlli avanzati');
  assert.equal(arrow(tree).props.ref,toggle.props.ref);
  assert.equal(nav(tree).props.active,'motion');assert.equal(nav(tree).props.opened,true);
  find(tree,n=>n.props?.['data-tech']==='project').props.onClick();tree=render();
  assert.equal(find(tree,n=>n.props?.['data-tech']==='project').props['aria-expanded'],true);
  arrow(tree).props.onClick();tree=render();
  assert.equal(content(tree).props.inert,true);
  arrow(tree).props.onClick();tree=render();
  assert.equal(find(tree,n=>n.props?.['data-tech']==='project').props['aria-expanded'],true);
});

test('history fits between the header controls, including dense edits on small screens',()=>{
  for(const width of [80,160,320,640,1366])for(const total of [0,1,5,20,80]){
    const layout=historyLayout(width,total,width/2-15);
    assert.ok(layout.start>0);assert.ok(layout.start+layout.span<width);
    assert.equal(historyIndex(-1,layout,total),0);
    assert.equal(historyIndex(width+1,layout,total),total);
    for(let i=0;i<=total;i++)
      assert.equal(Math.round(historyIndex(layout.start+layout.step*i,layout,total)),i);
    if(layout.step<7&&layout.step>1)assert.ok(layout.stride>1);
  }
  const end=html(HistoryRail,{cursor:5,labels:['A','B','C','D','E']});
  assert.equal(count(end,/class="history-dot"/g),1);
  assert.ok(end.includes('data-at-present="true"'));assert.ok(end.includes('Presente'));
  assert.ok(!end.includes('history-caption'));assert.ok(end.includes('a sinistra per tornare indietro'));
});

const historyGesture=(cursor=5,extra={})=>{
  const calls=[],tree=hooked.exports.HistoryRail({cursor,labels:['A','B','C','D','E'],onSeek:index=>calls.push(index),...extra});
  const p=tree.props.children.props;
  const event={button:0,pointerId:1,clientX:282,preventDefault(){},stopPropagation(){},currentTarget:{focus(){},setPointerCapture(){},getBoundingClientRect(){return {left:100,width:200};}}};
  return {p,event,calls};
};
test('history drags continuously and restores only the selected release, bounded at the present',()=>{
  const h=historyGesture();h.p.onPointerDown(h.event);
  for(const clientX of [160,248,224,140,100])h.p.onPointerMove({...h.event,clientX});
  assert.deepEqual(h.calls,[],'no expensive scene restores while moving');
  h.p.onPointerUp({...h.event,clientX:310});assert.deepEqual(h.calls,[],'present remains a no-op');
  const undo=historyGesture();undo.p.onPointerDown(undo.event);undo.p.onPointerMove({...undo.event,clientX:216});
  assert.deepEqual(undo.calls,[]);undo.p.onPointerUp({...undo.event,clientX:216});assert.deepEqual(undo.calls,[3]);
  const redo=historyGesture(3);redo.p.onPointerDown(redo.event);redo.p.onPointerMove({...redo.event,clientX:282});redo.p.onPointerUp({...redo.event,clientX:282});assert.deepEqual(redo.calls,[5]);
});
test('history taps existing slots; cancellation never restores an intermediate scene',()=>{
  const empty=historyGesture();const tap={...empty.event,clientX:282};empty.p.onPointerDown(tap);empty.p.onPointerUp(tap);assert.deepEqual(empty.calls,[]);
  const past=historyGesture();const slot={...past.event,clientX:216};past.p.onPointerDown(slot);past.p.onPointerUp(slot);assert.deepEqual(past.calls,[3]);
  for(const method of ['onPointerCancel','onLostPointerCapture','onKeyDown']){
    const h=historyGesture();h.p.onPointerDown(h.event);h.p.onPointerMove({...h.event,clientX:272});
    h.p[method]({...h.event,key:'Escape'});assert.deepEqual(h.calls,[]);
    h.p.onPointerUp(h.event);assert.deepEqual(h.calls,[]);
  }
  const disabled=historyGesture(5,{disabled:true});disabled.p.onPointerDown(disabled.event);disabled.p.onPointerMove({...disabled.event,clientX:100});disabled.p.onPointerUp(disabled.event);assert.deepEqual(disabled.calls,[]);
});
test('history keyboard navigation obeys both endpoints and does not seek for unrelated keys',()=>{
  const h=historyGesture();
  for(const key of ['ArrowRight','ArrowUp','PageUp','End','a'])h.p.onKeyDown({...h.event,key});assert.deepEqual(h.calls,[]);
  for(const key of ['ArrowLeft','Home','PageDown'])h.p.onKeyDown({...h.event,key});assert.deepEqual(h.calls,[4,0,0]);
  const start=historyGesture(0);for(const key of ['ArrowLeft','Home','PageDown'])start.p.onKeyDown({...start.event,key});assert.deepEqual(start.calls,[]);
});
test('all five axes and the global button fill bottom up with exact endpoints',()=>{
  for(const kind of ['mat','env','light','cam','fx','global'])for(const value of [0,1,35,50,99,100]){
    const s=html(mod.exports.DeltaIcon,{kind,label:kind,value});
    assert.ok(s.includes('class="axis-mark"'));assert.ok(s.includes('data-mark="'+kind+'"'));
    assert.ok(!s.includes('squircle'));assert.ok(s.includes('clip-rule="evenodd"'));
    assert.equal(s.includes('class="spark-outline"'),kind==='global');
    assert.ok(s.includes('aria-valuenow="'+value+'"'));
    assert.ok(s.includes('y="'+(36*(100-value)/100)+'" height="'+(36*value/100)+'"'));
    assert.ok(s.includes('<clipPath'));
    assert.equal(s.includes('class="delta-edge"'),value>0&&value<100);
    assert.ok(!s.includes('delta-progress'));
  }
});

test('three separate tool menus have their own close button, with fullscreen in the app header',()=>{
  const s=atViewport(390,844,()=>restored('model'));
  const top=s.split('aria-label="Strumenti ProductVis"')[1].split('</nav>')[0];
  assert.equal(count(top,/<button/g),3);assert.ok(!top.includes('Genera globale'));
  const tools=['menu-trigger-model','menu-trigger-project','menu-trigger-export'].map(name=>top.indexOf(name));
  assert.ok(tools.every((v,i)=>v>=0&&(!i||v>tools[i-1])));
  assert.ok(s.split('</header>')[0].includes('Schermo intero'));assert.ok(!top.includes('Schermo intero'));
  assert.ok(s.includes('class="property-content is-utility"'));assert.ok(s.includes('Chiudi Modello e torna a'));
  assert.ok(!s.includes('class="axis-actions"'));
  assert.ok(s.indexOf('class="console-header"')<s.indexOf('class="global-generation"'));
  assert.ok(!s.includes('resize-grip'));assert.ok(!s.includes('section-index'));
  assert.ok(s.includes('Carica modello'));assert.ok(!s.includes('Modello · spazio'));
});

test('delta travel can reach zero with little space below the controls and supports fine adjustments',()=>{
  for(const travel of [32,56,84,100/.75]){
    const drag=(distance,fine=false)=>mod.exports.deltaFromDrag(100,distance,fine,travel);
    assert.equal(drag(-travel),0);assert.equal(drag(-travel/2),50);
    assert.equal(drag(-travel,true),80);assert.equal(drag(-travel*2),0);
    assert.equal(drag(travel),100);
  }
});

test('variation, intensity, lock and reset sit next to the five axes, outside the scrolling bank',()=>{
  for(const {tab,label} of AXES){
    const s=atViewport(1366,800,()=>restored(tab));
    const dock=s.split('class="axis-dock"')[1].split('class="inspector-nav"')[0];
    for(const action of ['Varia ','Regola delta ','Valore delta ','Blocca asse ','Ripristina asse '])
      assert.ok(dock.includes(action+label),action+label);
    assert.ok(!s.split('class="axis-dock"')[0].includes('class="axis-actions"'));
  }
});
