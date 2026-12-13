import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSurfaceInput} from '../src/surfaceInput.js';
import {pointerMode} from '../src/cursor.js';

function setup(){
  const target=new EventTarget(),picks=[],opts={enabled:true,simple:true,focus:false,dragging:false};
  const detach=bindSurfaceInput(target,{
    enabled:()=>opts.enabled,simple:()=>opts.simple,focusing:()=>opts.focus,dragging:()=>opts.dragging,
    clear:()=>{},move:()=>{},pick:(_,kind)=>picks.push(kind)
  });
  const fire=(type,props={})=>target.dispatchEvent(Object.assign(new Event(type),{
    pointerId:1,isPrimary:true,button:0,pointerType:'mouse',clientX:10,clientY:20,...props
  }));
  const tap=props=>{fire('pointerdown',props);fire('pointerup',props);};
  return {fire,tap,detach,picks,opts};
}

test('mouse, touch and pen choose visible surfaces while the advanced workspace stays hidden',()=>{
  const {tap,fire,detach,picks}=setup();
  for(const pointerType of ['mouse','touch','pen'])tap({pointerType});
  fire('dblclick');assert.deepEqual(picks,['select','select','select']);
  detach();tap();assert.equal(picks.length,3);
});
test('returning to the drag origin, right clicks, pinch and cancelled drags cannot pick',()=>{
  const {fire,tap,picks}=setup();
  fire('pointerdown');fire('pointermove',{clientX:50,buttons:1});fire('pointerup');
  tap({button:2});
  fire('pointerdown',{pointerType:'touch'});
  fire('pointerdown',{pointerId:2,isPrimary:false,pointerType:'touch'});
  fire('pointerup',{pointerId:2,pointerType:'touch'});fire('pointerup',{pointerType:'touch'});
  for(const event of ['pointercancel','pointerleave','lostpointercapture']){
    fire('pointerdown');fire(event);fire('pointerup');
  }
  assert.deepEqual(picks,[]);
});
test('focus tools work in advanced mode and recording suppresses picking',()=>{
  const {opts,fire,tap,picks}=setup();
  opts.simple=false;
  tap();fire('dblclick');opts.focus=true;tap();opts.enabled=false;tap();fire('dblclick');
  assert.deepEqual(picks,['select','focus','focus']);
});
test('hover identifies the surface in simple mode and ignores touch and orbit',()=>{
  const {fire,opts,picks,detach}=setup();
  fire('pointermove',{pointerType:'touch'});fire('pointermove',{buttons:1});
  opts.dragging=true;fire('pointermove');opts.dragging=false;fire('pointermove');
  assert.deepEqual(picks,['hover']);detach();
});
test('one cursor changes shape without changing the central target',()=>{
  const node=(...matches)=>({closest:sel=>sel.split(',').some(s=>matches.includes(s))});
  assert.equal(pointerMode(node('.viewport')),'scene');
  assert.equal(pointerMode(node('.viewport'),true),'orbit');
  assert.equal(pointerMode(node('.viewport','canvas.is-focusing'),true),'focus');
  assert.equal(pointerMode(node('.control-column')),'panel');
  assert.equal(pointerMode(node('.control-column','button')),'action');
  assert.equal(pointerMode(node('.control-column','button','.vary-local')),'generate');
  assert.equal(pointerMode(node('.delta-icon','button'),true),'vertical');
  assert.equal(pointerMode(node('.vary-local','button'),true),'horizontal');
  assert.equal(pointerMode(node('.vary-local','[data-drag=vertical]'),true),'vertical');
  assert.equal(pointerMode(node('.delta-editor')),'typing');
  assert.equal(pointerMode(node('.knob','button')),'vertical');
  assert.equal(pointerMode(node('input[type=range]')),'horizontal');
  assert.equal(pointerMode(node('input:not([type=color])')),'typing');
  assert.equal(pointerMode(node('.knob','button',':disabled')),'panel');
});
