import * as THREE from 'three';

import {resolveHDR} from './hdrCatalog.js';
import {getRadiance,attachIBL} from './ibl.js';
const emptyRig={createProbe:()=>new THREE.Scene(),probeSignature:()=>''};
// One bounded stage probe, plus the original studio environment. Updates are
// coalesced while dragging a control; the final value is applied before sleeping.
export class StageEnvironment {
  constructor(renderer, scene, fallback, coarse = false, createGenerator = () => new THREE.PMREMGenerator(renderer)) {
    this.scene = scene; this.fallback = fallback; this.coarse = coarse; this.createGenerator = createGenerator;
    this.lastCapture = -Infinity; this.signature = ''; this.stage = null; this.target = null;
  }
  setStage(stage, settings, lighting={}) {
    const asset=resolveHDR(settings.preset,lighting.hdri);
    this.gain=lighting.hdrPower??.72;
    if(asset!==this.asset){
      this.asset=asset;this.map?.dispose();this.map=null;
      const ticket=this.ticket=Symbol();
      this.ready=!asset||typeof document==='undefined'?Promise.resolve():getRadiance(asset).then(map=>{
        if(this.ticket!==ticket){map.dispose();return;}
        this.map=map;this.onUpdate?.();
      }).catch(()=>{if(this.ticket===ticket)this.onUpdate?.('HDRI non disponibile. Luci dello studio attive.');});
    }
    this.stage = stage?.createProbe ? stage : asset?emptyRig:null; this.settings = settings;
    if (!this.stage) {
      this.scene.environment = this.fallback;
      this.target?.dispose(); this.target = null; this.signature = '';
    }
  }
  update(time = 0, force = false) {
    if (!this.stage) return false;
    const key = this.stage.probeSignature(this.settings)+(this.map?'|'+this.asset.id+'|'+this.gain:'');
    if (key === this.signature) return false;
    if (!force && time - this.lastCapture < 180) return true;
    this.generator ??= this.createGenerator();
    const probe = this.stage.createProbe(this.settings);
    if(this.map)attachIBL(probe,this.asset,this.map,this.gain);
    let target;
    try { target = this.generator.fromScene(probe, this.stage.isCinema?.008:.025, .1, 90, { size: this.coarse ? 128 : 256, position: new THREE.Vector3(0, 1, 0) }); }
    finally {
      const geometry = new Set(), materials = new Set();
      probe.traverse(node => { if (node.geometry) geometry.add(node.geometry); if (node.material) materials.add(node.material); });
      geometry.forEach(g => g.dispose()); materials.forEach(m => m.dispose());
    }
    const previous = this.target;
    this.target = target; this.scene.environment = target.texture;
    this.signature = key; this.lastCapture = time; previous?.dispose();
    return false;
  }
  dispose() { this.ticket=null;this.map?.dispose();this.map=null;this.scene.environment = this.fallback; this.target?.dispose(); this.generator?.dispose(); this.target = null; }
}
