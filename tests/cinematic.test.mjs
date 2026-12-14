import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CINEMA_SETS,FILM_ANGLES} from '../src/cinemaCatalog.js';
import {STAGES} from '../src/stageCatalog.js';
import {DEFAULT_STATE,applyPreset,makeProject,validateProject,LIGHT_RIGS} from '../src/state.js';
import {motionSample} from '../src/motion.js';
import {tiles} from '../src/still.js';
import {stillSize} from '../src/exportFrame.js';
import {createCinemaStage} from '../src/stages/cinema.js';
import {MODELS,fetchModel,matchModels} from '../src/onlineModels.js';

function webp(path){
  const buf=readFileSync(new URL('../src/'+path+'.webp',import.meta.url));
  assert.equal(buf.toString('ascii',8,12),'WEBP');
  assert.ok(buf.length>300);
}

test('Cinema sets resolve to distinct spatial rigs or independent sweeps with valid lighting and framing',()=>{
  assert.equal(new Set(STAGES.map(set=>set.id)).size,35);
  assert.equal(CINEMA_SETS.filter(s=>!s.variant).length,4);
  assert.equal(new Set(CINEMA_SETS.map(s=>s.variant)).size,21);
  for(const s of CINEMA_SETS){
    assert.ok(LIGHT_RIGS[s.lighting] && FILM_ANGLES[s.camera]);
    const setup=applyPreset(DEFAULT_STATE,'scene',s.id);
    assert.deepEqual(setup.camera,DEFAULT_STATE.camera);
    assert.deepEqual(setup.lighting,DEFAULT_STATE.lighting);
    assert.equal(validateProject(makeProject(setup,{type:'demo'})).state.scene.preset,s.id);
    if(s.variant) webp('sets/small/'+s.variant);
  }
});

test('Carbon is idle at rest, rain honors reduced motion and takes its time from the recording',()=>{
  const carbon=DEFAULT_STATE.scene;
  const rain=applyPreset(DEFAULT_STATE,'scene','set-veil').scene;
  assert.equal(createCinemaStage(carbon).update(carbon,0),false);
  const scene=createCinemaStage(rain,true);
  assert.equal(scene.update(rain,1,{reducedMotion:true}),false);
  assert.equal(scene.update(rain,2,{recording:true,reducedMotion:true}),true);
  assert.equal(scene.phase,2*rain.speed);
  assert.ok(scene.atmosphere.geometry.instanceCount>0);
  scene.update({...rain,particles:0},3);
  assert.equal(scene.atmosphere.visible,false);
});

test('Arc combines orbit and push, returns to its first pose and pauses for a new lens',()=>{
  const state=applyPreset(DEFAULT_STATE,'motion','arc'),m=state.motion;
  const half=motionSample(m,m.duration/2);
  assert.ok(Math.abs(half.angle-23*Math.PI/180)<1e-8);
  assert.equal(half.dolly,.88);
  assert.deepEqual(motionSample(m,0),motionSample(m,m.duration));
  assert.equal(applyPreset(state,'camera','signature').motion.playing,false);
  assert.equal(motionSample({...m,loop:false},m.duration).ended,true);
  m.amplitude=360;
  assert.equal(validateProject(makeProject(state,{type:'demo'})).state.motion.amplitude,75);
});

test('Full HD and UHD use the chosen aspect and tiles cover the target once',()=>{
  for(const [aspect,x,y] of [['1:1',1080,1080],['9:16',1080,1920],['16:9',1920,1080]]){
    for(const k of [1,2]){
      const {width,height}=stillSize(k===2?'ultra':'hd',aspect);
      assert.deepEqual([width,height],[k*x,k*y]);
      for(const size of [1152,2048]){
        const pack=tiles(width,height,size);
        let area=0;
        for(const [i,tile] of pack.entries()){
          const {x,y,w,h,top,left,dx,dy,tw,th}=tile;
          assert.ok(left>=0 && top>=0 && left+tw<=width && top+th<=height);
          assert.deepEqual([left+dx,top+dy],[x,y]);
          assert.ok(w+dx<=tw && h+dy<=th && tw<=size+160 && th<=size+160);
          for(const prev of pack.slice(0,i))
            assert.ok(x>=prev.x+prev.w||y>=prev.y+prev.h||x+w<=prev.x||y+h<=prev.y);
          area+=w*h;
        }
        assert.equal(area,width*height);
      }
    }
  }
});

test('Each online GLB has credit, preview, fixed revision, validation and Italian search',()=>{
  assert.equal(MODELS.length,44);
  assert.equal(new Set(MODELS.map(m=>m.id)).size,MODELS.length);
  for(const m of MODELS){
    const parts=m.parts||[m];
    assert.equal(parts.reduce((n,p)=>n+p.bytes,0),m.bytes);
    for(const part of parts){
      const url=new URL(part.src);
      assert.equal(url.protocol,'https:');
      if(m.provider==='Poly Haven')assert.equal(url.host,'dl.polyhaven.org');
      else{assert.equal(url.host,'raw.githubusercontent.com');assert.match(url.pathname,/\/[a-f0-9]{40}\//);}
      assert.match(part.sha256,/^[a-f0-9]{64}$/);
    }
    assert.ok(m.bytes>12&&m.author&&['CC0','CC BY 4.0'].includes(m.license));
    webp('previews/'+m.id);
  }
  assert.equal(matchModels('OCCHIALI','Tutti')[0].id,'SunglassesKhronos');
  assert.equal(matchModels('occhiali','Auto').length,0);
});

test('Reject requests for an unknown GLB, cancellation, truncated downloads and incorrect checksums',async()=>{
  const m=MODELS.filter(m=>!m.parts).reduce((a,b)=>a.bytes<b.bytes?a:b);
  const controller=new AbortController();controller.abort();
  const request=async()=>{throw Error('Network should not run')};
  await assert.rejects(fetchModel('https://example.com',{request}),/fuori catalogo/);
  await assert.rejects(fetchModel(m.id,{signal:controller.signal,request}),{name:'AbortError'});
  await assert.rejects(fetchModel(m.id,{request:async()=>new Response('short')}),/incompleto/);
  const invalid=new Uint8Array(m.bytes);
  invalid.set([103,108,84,70]);
  await assert.rejects(fetchModel(m.id,{request:async()=>new Response(invalid)}),/diverso/);
});

test('An embedded GLB keeps credits and the binary when a saved project is opened',()=>{
  const model={type:'embedded',sourceId:MODELS[0].id,name:MODELS[0].name,data:'data:model/gltf-binary;base64,Z2xURg=='};
  const state=applyPreset(DEFAULT_STATE,'scene','set-boreal');
  const opened=validateProject(JSON.parse(JSON.stringify(makeProject(state,model))));
  assert.deepEqual(opened.model,model);
  assert.equal(opened.state.scene.preset,state.scene.preset);
});

import {renderTimeline} from '../src/frameEncoder.js';
test('Offline cadence sends one timestamp and full frame duration for each frame',async()=>{
  for(const fps of [24,30,60]){
    const samples=[],written=[];
    const total=await renderTimeline({fps,duration:2},t=>samples.push(t),async (time,duration)=>{
      assert.equal(samples.at(-1),time);
      written.push([time,duration]);
    });
    assert.equal(total,fps*2);
    assert.deepEqual(written,Array.from({length:fps*2},(_,i)=>[i/fps,1/fps]));
  }
});

test('Cancelling a frame sequence stops the writer before another camera sample',async()=>{
  const controller=new AbortController();
  const rendered=[];
  await assert.rejects(renderTimeline({signal:controller.signal,fps:24,duration:3},
    t=>rendered.push(t),async()=>controller.abort()),{name:'AbortError'});
  assert.deepEqual(rendered,[0]);
});
