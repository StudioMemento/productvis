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
const exports=`export {App} from './src/App.jsx';export {AxisDock,GenerateDial,ViewTools} from './src/AxisControls.jsx';export {CategoryNavigation} from './src/CategoryNavigation.jsx';export {StageLibrary} from './src/StageLibrary.jsx';export {CategoryPager} from './src/CategoryPager.jsx';export {ShaderControls} from './src/ShaderControls.jsx';export {CameraWorkspace} from './src/CameraWorkspace.jsx';export {AnimationControls} from './src/AnimationControls.jsx';export {MaterialPicker} from './src/MaterialPicker.jsx';export {Knob,Presets} from './src/Controls.jsx';export {WorkspaceResizeHandle} from './src/WorkspaceResize.jsx';export {QuickMaterials} from './src/QuickMaterials.jsx';export {DeltaIcon,deltaFromDrag} from './src/DeltaIcon.jsx';`;
const bundle=await build({stdin:{contents:exports,resolveDir:process.cwd(),loader:'jsx'},bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/*','react-dom/*','three','three/*'],write:false,logLevel:'silent'});
const mod={exports:{}},require=createRequire(import.meta.url);
new Function('require','module','exports',bundle.outputFiles[0].text)(require,mod,mod.exports);
const {App,AxisDock,GenerateDial,ViewTools,CategoryNavigation,StageLibrary,CategoryPager,ShaderControls,CameraWorkspace,AnimationControls,MaterialPicker,Knob,Presets,WorkspaceResizeHandle,QuickMaterials}=mod.exports;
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
test('simple mode has one toolbar, a material chooser and no history controls',()=>{
  const s=atViewport(390,844);
  assert.deepEqual(TECHNICAL_MENUS,['model','project','export']);
  assert.equal(count(s,/data-tech=/g),3);assert.equal(count(s,/data-category=/g),5);
  assert.equal(count(s,/role="slider"/g),6);
  assert.ok(s.includes('/assets/memento-icon.svg'));assert.ok(s.includes('/assets/memento.svg'));
  assert.equal(count(s,/aria-label="Cronologia modifiche"/g),0);
  assert.ok(s.includes('Apri controlli avanzati'));assert.ok(s.includes('aria-controls="property-content"'));
  assert.ok(!s.includes('history-rail')&&!s.includes('studio-history'));
  assert.ok(s.indexOf('class="property-toggle"')<s.indexOf('id="productvis-controls"'));
  assert.ok(s.indexOf('class="global-generation"')<s.indexOf('id="productvis-navigation"'));
  assert.ok(s.includes('class="quick-import"'));
  assert.ok(s.includes('class="console-footer" hidden="" inert=""'));
  assert.ok(!s.includes('id="controls-product"'));
  assert.ok(s.includes('aria-label="MAT · Scegli materiale"'));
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
    assert.equal(count(s,/aria-label="Genera (?:MAT|ENV|LIGHT|CAM|VFX)"/g),local);
    assert.equal(count(s,/aria-label="Valore delta /g),local);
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
test('all retained stages have previews and only the selected one is active',()=>{
  for(const p of PRESETS.scene){
    const s=html(StageLibrary,{selected:p.id,onChoose(){}});
    assert.equal(count(s,/<button/g),PRESETS.scene.length);assert.equal(count(s,/aria-pressed="true"/g),1);
    for(const stage of PRESETS.scene)assert.ok(s.includes(stage.name));
    assert.ok(!/<canvas|stage-carousel/.test(s));
  }
});
test('stage and lighting presets have a distinct preview for every choice',()=>{
  for(const category of ['scene','lighting']){
    const s=category==='scene'?html(StageLibrary):html(Presets,{category});
    const symbols=s.match(/<svg\b[\s\S]*?<\/svg>/g)||[];
    if(category==='scene')symbols.push(...(s.match(/<img[^>]*>/g)||[]));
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
test('quick MAT distinguishes the list trigger from variation and restores its expanded state',()=>{
  let varied=0,opened=0,context='none';
  const props={materialName:'Ruote',materialOpen:true,onMaterials:()=>opened++,onGenerate:()=>varied++,onChange:id=>context=id};
  const tree=CategoryNavigation(props);
  const [icon,trigger]=tree.props.children[0].props.children;
  assert.equal(trigger.props['aria-expanded'],true);
  assert.equal(trigger.props['aria-controls'],'quick-materials');
  assert.equal(trigger.props['aria-description'],'Ruote');
  trigger.props.onClick();assert.equal(opened,1);assert.equal(varied,0);
  icon.props.onGenerate();assert.equal(opened,1);assert.equal(varied,1);
  icon.props.onContext();assert.equal(context,'product');
});
test('quick materials display the entire model, flag manual surfaces and select exactly one',()=>{
  const materials=[{id:'door',label:'Carrozzeria',lit:true},{id:'wheel',label:'Cerchi'},{id:'w',label:'Vetri'}];
  const values={door:{color:'#cccccc'},wheel:{color:'#eeeeee'},w:{opacity:.4}};
  const s=html(QuickMaterials,{materials,values,selectedId:'wheel'});
  assert.equal(count(s,/aria-pressed=/g),3);assert.equal(count(s,/aria-pressed="true"/g),1);
  assert.equal(count(s,/Solo avanzate/g),1);
  assert.ok(s.includes('Cerchi')&&s.includes('Vetri')&&s.includes('#eeeeee'));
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
  assert.equal(find(tree,n=>n.props?.className==='studio-history'),undefined);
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

test('all five axes and the global button fill bottom up with exact endpoints',()=>{
  for(const kind of ['mat','env','light','cam','fx','global'])for(const value of [0,1,35,50,99,100]){
    const s=html(mod.exports.DeltaIcon,{kind,label:kind,value});
    assert.ok(s.includes('class="axis-mark"'));assert.ok(s.includes('data-mark="'+kind+'"'));
    assert.ok(!s.includes('squircle'));
    if(kind==='global')assert.ok(s.includes('spark-satellite')&&s.includes('linearGradient'));
    else {
      assert.ok(s.includes('clip-rule="evenodd"'));
      assert.ok(s.includes('class="delta-ink"'));
      assert.ok(s.includes('<rect class="delta-base" width="36" height="36"'));
      assert.ok(s.includes('<rect class="delta-level" width="36"'));
    }
    assert.equal(s.includes('class="spark-outline"'),kind==='global');
    assert.ok(s.includes('aria-valuenow="'+value+'"'));
    const height=kind==='global'?32:36;
    assert.ok(s.includes('y="'+(36-height+height*(100-value)/100)+'" height="'+(height*value/100)+'"'));
    assert.ok(s.includes('<clipPath'));
    assert.ok(!s.includes('class="delta-edge"'));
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
  assert.ok(s.indexOf('class="console-footer"')>s.indexOf('class="inspector-nav"'));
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
    for(const action of ['Genera ','Valore delta ','Blocca asse ','Ripristina asse '])
      assert.ok(dock.includes(action+label),action+label);
    assert.ok(!s.split('class="axis-dock"')[0].includes('class="axis-actions"'));
  }
});

test('both layouts keep a single cursor, header blur, five short labels and original axis identities',()=>{
  const names=['MAT','ENV','LIGHT','CAM','VFX'];
  for(const s of [atViewport(390,844),atViewport(1440,900,()=>restored('camera'))]){
    assert.equal(count(s,/class="studio-cursor"/g),1);
    assert.equal(count(s,/class="progressive-blur (?:ui-scrim|header-haze)"/g),2);
    assert.ok(s.indexOf('class="progressive-blur header-haze"')<s.indexOf('class="studio-header"'));
    const nav=s.split('id="productvis-navigation"')[1].split('</nav>')[0];
    for(const [index,{id}] of AXES.entries()){
      assert.equal(count(nav,new RegExp('data-mark="'+id+'"','g')),1);
      assert.ok(nav.includes('<span>'+names[index]+'</span>'));
    }
  }
  const quick=atViewport(320,568);
  const target=quick.split('class="axis-name choose-material"')[1].split('</button>')[0];
  assert.ok(target.includes('class="material-caret"'));
  assert.ok(target.indexOf('class="material-caret"')<target.indexOf('<span>MAT</span>'));
});

test('Genera precedes lock and reset and contains the only value editor without a separate range',()=>{
  for(const {tab,label} of AXES){
    const s=atViewport(1366,800,()=>restored(tab));
    const actions=s.split('class="axis-actions"')[1].split('class="inspector-nav"')[0];
    const parts=actions.split('class="generate-box"');
    assert.equal(parts.length,2);
    const order=['Genera '+label,'Valore delta '+label,'Blocca asse '+label,'Ripristina asse '+label].map(x=>parts[1].indexOf(x));
    assert.ok(order.every((x,i)=>x>=0&&(!i||x>order[i-1])));
    assert.equal(count(actions,/<button /g),3);
    assert.ok(actions.includes('data-mark="global"')&&actions.includes('<span>Genera</span>'));
    assert.equal(count(actions,/class="generate-face filled"/g),1);
    assert.equal(count(actions,/type="range"/g),0);
    assert.ok(s.indexOf('class="technical-rail"')>s.indexOf('class="inspector-nav"'));
  }
});

test('direct manipulation of the Genera fill never fires the generator',()=>{
  const results=[],generated=[];
  const button=hooked.exports.DeltaIcon({compact:true,kind:'cam',label:'CAM',value:60,onChange:v=>results.push(v),onGenerate:()=>generated.push(1)});
  const p=button.props;
  const event={button:0,pointerId:42,clientX:240,clientY:100,preventDefault(){},currentTarget:{
    focus(){},setPointerCapture(){},getBoundingClientRect:()=>({left:140,width:200})
  }};
  p.onPointerDown(event);
  for(const clientX of [100,190,290,380])p.onPointerMove({...event,clientX});
  p.onPointerUp(event);p.onClick({detail:1});
  assert.deepEqual(results,[0,25,75,100]);
  assert.equal(generated.length,0);
  p.onPointerDown(event);p.onPointerMove({...event,clientX:290,shiftKey:true});
  assert.equal(results.at(-1),65);
  p.onKeyDown({key:'Escape',preventDefault(){},stopPropagation(){}});
  assert.equal(results.at(-1),60);
  p.onPointerUp(event);p.onClick({detail:1});assert.equal(generated.length,0);
  p.onPointerDown(event);p.onPointerUp(event);p.onClick({detail:1});assert.equal(generated.length,1);
});

test('geometric cursor has four separate corners, a cube and a cross instead of a ring',()=>{
  const s=atViewport(1440,900);
  const cursor=s.split('class="studio-cursor"')[1].split('</svg>')[0];
  assert.ok(!cursor.includes('<circle'));
  assert.equal(count(cursor.split('class="cursor-square"')[1].split('</g>')[0],/<path /g),4);
  assert.ok(cursor.includes('cursor-cube')&&cursor.includes('cursor-cross')&&cursor.includes('cursor-core'));
});

test('quick plates use the same five sharp silhouettes as the unfilled inspector icons',()=>{
  const short=atViewport(390,844).split('id="productvis-navigation"')[1].split('</nav>')[0];
  const full=atViewport(1440,900,()=>restored('motion'));
  const advanced=full.split('id="productvis-navigation"')[1].split('</nav>')[0];
  assert.ok(full.includes('class="context-title">VFX</h2>'));
  const paths=new Set();
  for(const {id,tab,name,label} of AXES){
    const symbol=advanced.split('data-mark="'+id+'"')[1].split('</svg>')[0].match(/<path d="([^"]+)"/)[1];
    paths.add(symbol);
    assert.ok(!/[AaCcQqSsTt]/.test(symbol),id);
    const quick=short.split('data-mark="'+id+'"')[1].split('</svg>')[0];
    const tile=quick.match(/class="delta-ink" d="([^"]+)"/)[1];
    assert.equal(tile,'M7 0H36V29L29 36H0V7Z');
    assert.ok(quick.includes('clip-rule="evenodd" d="'+tile+' '+symbol+'"'),id);
    assert.ok(!advanced.includes('delta-level'));
    assert.ok(advanced.includes('aria-label="'+label+'" aria-description="'+name+'"'));
    const chunk=short.split('data-category="'+tab+'"')[1].split('</div></div>')[0];
    const order=['<span>'+label+'</span>','class="tab-actions"','Blocca asse '+label,'Ripristina asse '+label].map(x=>chunk.indexOf(x));
    assert.ok(order.every((x,i)=>x>=0&&(!i||x>order[i-1])),label);
  }
  assert.equal(paths.size,5);
});

test('delta drag owns touch movement only on its own surface and detaches on unmount',()=>{
  for(const [kind,compact] of [['mat',false],['global',false],['cam',true]]){
    const button=hooked.exports.DeltaIcon({kind,compact,label:kind,value:35});
    const surface=new EventTarget();
    const clean=button.props.ref(surface);
    assert.ok(surface.dispatchEvent(new Event('touchstart',{cancelable:true})));
    assert.equal(surface.dispatchEvent(new Event('touchmove',{cancelable:true})),false);
    assert.ok(surface.dispatchEvent(new Event('touchend',{cancelable:true})));
    clean();
    assert.ok(surface.dispatchEvent(new Event('touchmove',{cancelable:true})));
  }
});
