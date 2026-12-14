import * as T from 'three';
import { CINEMA,FILM_ANGLES } from '../cinemaCatalog.js';
import { buildSpace } from './cinemaSpace.js';
import { architecture } from './cinemaGeometry.js';
import { lightTent } from './cinemaProbe.js';
import { noiseMap,weatherField } from './cinemaAtmosphere.js';

const mode={rain:1,embers:2,speed:3,aurora:4,beam:5,tide:6,signal:7,mist:8};
const value=value=>({value});
export function createCinemaStage(config,coarse=false) {
  const spec=CINEMA[config.preset],group=new T.Group();
  const noise=noiseMap(),newColor=c=>value(new T.Color(c));
  const u={variant:value(spec.variant),grain:value(noise),t:value(0),mode:value(mode[spec.effect]||0),
    sky:newColor(config.background),stone:newColor(config.groundColor),accent:newColor(config.ringColor),secondary:newColor(spec.fill),
    salt:value(0),haze:value(0),mist:value(0),roughness:value(.2),reach:value(1),rise:value(1),amount:value(0),zoom:value(1),
    style:value(['carbon-studio','rosso-studio','polar-studio','duo-studio'].indexOf(spec.id)+1)};
  const space=buildSpace(group,u,spec,coarse);
  const rig=architecture(group,u,spec.variant,coarse);
  group.rotation.y=FILM_ANGLES[spec.camera].azimuth*Math.PI/180;
  const motes=weatherField(u,coarse);
  group.add(motes);
  let phase=0,last;
  const texturedMotion=['aurora','speed','tide','signal','embers'].includes(spec.effect);
  return {group,rig,...space,ready:Promise.resolve(),isCinema:true,floorVisible:false,usesCachedReflection:true,maps:{normalMap:noise},atmosphere:motes,
    createProbe:lightTent,probeSignature:s=>[spec.id,s.ringColor,s.background,s.groundColor].join('|'),
    get phase(){return phase;},restorePhase(v,time){last=time;phase=v;u.t.value=v;},
    update(s,time,context={}){
      const disabled=context.reducedMotion&&!context.recording;
      const speed=disabled?0:s.speed;
      if(context.recording)phase=time*speed;
      else if(last!==undefined)phase+=Math.max(0,Math.min(.1,time-last))*speed;
      last=time;u.t.value=phase;
      u.accent.value.set(s.ringColor);u.sky.value.set(s.background);u.stone.value.set(s.groundColor);
      const size=Math.max(.86,s.scale,(context.productHeight||1.35)*.33);
      const clearance=(context.productHeight||1.35)/2+.13;
      rig.scale.set(size,Math.max(.84,clearance,1+(s.height-1)*.52),size);
      if(space.reflectionRadius)rig.scale.set(1,1,1);
      space.banks.visible=s.weather+s.fog>0;
      u.mist.value=s.fog;u.haze.value=s.weather;u.roughness.value=s.floorRoughness;
      u.salt.value=(s.seed%197)*.051;u.reach.value=s.spread;u.rise.value=s.height;u.amount.value=s.particles;u.zoom.value=rig.scale.x;
      const lean=context.quality==='fluid';
      motes.geometry.instanceCount=Math.round(motes.userData.maxCount*s.particles*(lean?.46:1)*(spec.effect==='rain'?1:.58));
      motes.visible=motes.geometry.instanceCount>0&&(!context.inspection||context.inspection.view==='pbr');
      return speed>0&&(motes.visible||s.weather>.001||texturedMotion);
    }};
}
