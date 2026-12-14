import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync,existsSync} from 'node:fs';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {keepModelHeight,lowestVertex,applyModelTransform} from '../src/modelPlacement.js';
import {supportHeight} from '../src/contactShadow.js';
import {CINEMA_SETS} from '../src/cinemaCatalog.js';
import {DEFAULT_STATE,applyPreset,makeProject,validateProject} from '../src/state.js';
import {createCinemaStage} from '../src/stages/cinema.js';
import {configureFloorReflection,updateHaloReflection} from '../src/haloReflection.js';
import {HDRIS,resolveHDR} from '../src/hdrCatalog.js';
import {attachIBL} from '../src/ibl.js';
import {MODELS,matchModels,packGLB} from '../src/onlineModels.js';

test('The lowest drawn vertex in the rotated hierarchy touches the support plane',()=>{
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([1,0,0,0,1,0,0,0,1,100,-15,0],3));
  geometry.setIndex([0,1,2,3,1,2]);geometry.setDrawRange(0,3);
  const object=new T.Group(),product=new T.Group(),placement=new T.Group();
  object.add(new T.Mesh(geometry));product.add(object);placement.add(product);
  const hidden=new T.Mesh(new T.BoxGeometry());hidden.position.y=-20;hidden.visible=false;object.add(hidden);
  assert.equal(lowestVertex(object),0);
  for(const name of ['carbon-studio','set-island','ring','water','cubes']){
    const y=supportHeight(name);
    applyModelTransform(placement,{rx:37,ry:-53,rz:148,scale:2.4,x:.56,y:.11,z:.3});
    for(let i=0;i<4;i++){
      product.rotation.x=i*.4;
      keepModelHeight(product,object,y+.11);
      const points=[new T.Vector3(1,0,0),new T.Vector3(0,1,0),new T.Vector3(0,0,1)];
      const min=Math.min(...points.map(p=>object.localToWorld(p).y));
      assert.ok(Math.abs(min-y-.11)<1e-7);
    }
  }
  assert.equal(supportHeight('void'),null);
});
test('Instance translations and morph targets affect support height',()=>{
  const g=new T.BoxGeometry(),batch=new T.InstancedMesh(g,new T.MeshBasicMaterial(),2);
  batch.setMatrixAt(1,new T.Matrix4().makeTranslation(3,-1,0));
  assert.equal(lowestVertex(batch),-1.5);
  const morph=new T.BoxGeometry();morph.morphTargetsRelative=true;
  const delta=morph.attributes.position.clone();
  for(let n=0;n<delta.count;n++)delta.setXYZ(n,0,-2,0);
  morph.morphAttributes.position=[delta];
  const m=new T.Mesh(morph);m.morphTargetInfluences[0]=.8;
  assert.ok(Math.abs(lowestVertex(m)+2.1)<1e-6);
});
test('All lighting maps are valid RGBE files, assigned to a stage and kept in the lighting probe',()=>{
  const ids=new Set(CINEMA_SETS.map(m=>resolveHDR(m.id).id));
  assert.equal(ids.size,10);
  for(const map of HDRIS){
    assert.ok(ids.has(map.id));
    const data=readFileSync(new URL('../src/ibl/'+map.id+'.hdr',import.meta.url));
    const hdr=new HDRLoader().parse(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength));
    assert.deepEqual([hdr.width,hdr.height],[512,256]);
    assert.ok(hdr.data.some(v=>v>0));
  }
  const probe=new T.Scene();
  attachIBL(probe,HDRIS[0],new T.Texture(),.81);
  assert.equal(probe.children[0].material.uniforms.gain.value,HDRIS[0].gain*.81);
  assert.equal(resolveHDR('set-gate','off'),null);
  const v=structuredClone(DEFAULT_STATE);v.lighting.hdri='parking_garage';v.lighting.hdrPower=1.48;
  const saved=makeProject(v,{type:'demo'});
  assert.deepEqual(validateProject(saved).state.lighting,v.lighting);
  delete saved.state.lighting.hdri;delete saved.state.lighting.hdrPower;
  assert.equal(validateProject(saved).state.lighting.hdri,'auto');
});
test('All 20 cinematic sets use spatial fixtures, a solid floor, and no photo texture',()=>{
  assert.equal(existsSync(new URL('../src/sets/full',import.meta.url)),false);
  for(const spec of CINEMA_SETS){
    const s=applyPreset(DEFAULT_STATE,'scene',spec.id).scene;
    const stage=createCinemaStage(s);
    stage.update(s,0,{productHeight:1.35});
    if(spec.variant){
      assert.ok(stage.rig.children.length>=1);
      assert.ok(stage.rig.children.some(mesh=>mesh.isInstancedMesh));
      assert.ok(spec.shot?.distance>=1);
    }else assert.equal(stage.cove.geometry.type,'LatheGeometry');
    assert.equal(stage.receiver.children[0].position.y,supportHeight(spec.id));
    assert.equal(stage.backdrop.material.uniforms.plate,undefined);
    assert.ok(stage.backdrop.material.uniforms.grain.value.isDataTexture);
    stage.group.traverse(o=>assert.notEqual(o.name,'IBL capture only'));
  }
});
test('Satin reflection has a mip chain and correct occlusion for a circular platform',()=>{
  const reflector=new Reflector(new T.PlaneGeometry(10,10)),state=applyPreset(DEFAULT_STATE,'scene','set-eclipse');
  const stage=createCinemaStage(state.scene);
  configureFloorReflection(reflector,{});
  updateHaloReflection(reflector,stage,state,false,.02);
  const target=reflector.getRenderTarget();
  assert.ok(target.texture.generateMipmaps);
  assert.equal(target.texture.minFilter,T.LinearMipmapLinearFilter);
  assert.ok(reflector.material.polygonOffset);
  assert.match(reflector.material.fragmentShader,/textureLod/);
  assert.equal(reflector.material.uniforms.pvIslandRadius.value,3.62);
  assert.equal(reflector.material.depthWrite,false);
  reflector.dispose();
});
test('GLB assembly embeds external images, removes remote URIs and rejects missing textures',()=>{
  assert.equal(matchModels('','Tutti','Kenney').length,5);
  assert.equal(matchModels('','Tutti','Poly Haven').length,16);
  assert.equal(MODELS.filter(m=>m.parts&&m.license==='CC0').length,21);
  const model={asset:{version:'2.0'},buffers:[{uri:'bin',byteLength:3}],bufferViews:[],images:[{uri:'tex.png'}]};
  const data=new Map([['main',new TextEncoder().encode(JSON.stringify(model))],['bin',new Uint8Array([0,1,2])]]);
  assert.throws(()=>packGLB(data),/Texture mancante/);
  data.set('tex.png',new Uint8Array([1,2,3,4,5]));
  const glb=packGLB(data),header=new DataView(glb);
  assert.equal(header.getUint32(8,true),glb.byteLength);
  const json=JSON.parse(new TextDecoder().decode(new Uint8Array(glb,20,header.getUint32(12,true))));
  assert.equal(json.buffers[0].uri,undefined);
  assert.deepEqual(json.images,[{mimeType:'image/png',bufferView:0}]);
  assert.equal(json.bufferViews[0].byteOffset,4);
});
