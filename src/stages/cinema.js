import * as T from 'three';
import { CINEMA } from '../cinemaCatalog.js';
import { backVertex,backFragment } from './cinemaBackdrop.js';
import { lightTent } from './cinemaProbe.js';
import { noiseMap,weatherField } from './cinemaAtmosphere.js';

const plateURL=n=>new URL(`../sets/full/${n}.webp`,import.meta.url).href;
const mode={rain:1,embers:2,speed:3,aurora:4,beam:5,tide:6,signal:7,mist:8};
const value=value=>({value});
function ratio(out,chosen,original){
  for(const key of ['r','g','b'])out[key]=T.MathUtils.clamp(Math.pow((chosen[key]+.042)/(original[key]+.042),.8),.05,9.);
}
export function createCinemaStage(config,coarse=false) {
  const spec=CINEMA[config.preset],group=new T.Group();
  const noise=noiseMap(),newColor=c=>value(new T.Color(c));
  const baselineSky=new T.Color(spec.theme.background),baselineGround=new T.Color(spec.theme.groundColor);
  const u={framing:value(new T.Vector2(1,1)),platform:value([4,9,11,12,14,15,16].includes(spec.plate)?1:0),plate:value(null),grain:value(noise),t:value(0),mode:value(mode[spec.effect]||0),
    sky:newColor(config.background),stone:newColor(config.groundColor),accent:newColor(config.ringColor),secondary:newColor(spec.fill),
    groundGain:newColor(0xffffff),skyGain:newColor(0xffffff),salt:value(0),haze:value(0),mist:value(0),
    roughness:value(.2),reach:value(1),rise:value(1),amount:value(0),zoom:value(1),hasImage:value(0),performanceLevel:value(coarse?4:8),
    pivot:value(spec.pivot),style:value(['carbon-studio','rosso-studio','polar-studio','duo-studio'].indexOf(spec.id)+1)};
  const material=new T.ShaderMaterial({uniforms:u,vertexShader:backVertex,fragmentShader:backFragment,depthWrite:false,depthTest:false});
  material.userData.ownedTextures=[noise];
  const sweep=new T.Mesh(new T.PlaneGeometry(2,2),material);
  sweep.userData.isBackdrop=true;sweep.frustumCulled=false;sweep.renderOrder=-9999;
  sweep.onBeforeRender=(renderer,scene,camera)=>{
    const view=camera.view;
    if(view?.enabled)u.framing.value.set(view.width/view.fullWidth,view.height/view.fullHeight);
    else u.framing.value.set(1,1);
  };
  group.add(sweep);
  const surface=new T.Mesh(new T.PlaneGeometry(112,112),new T.ShadowMaterial({opacity:.34,depthWrite:false}));
  surface.rotation.x=-Math.PI*.5;surface.position.y=-.012;surface.receiveShadow=true;
  surface.renderOrder=-2;surface.material.fog=false;group.add(surface);
  const motes=weatherField(u,coarse);
  group.add(motes);
  let live=true,phase=0,last,requested;
  material.addEventListener('dispose',()=>{live=false;});
  let ready=Promise.resolve();
  if(spec.plate && typeof document!=='undefined'){
    ready=new Promise(resolve=>{
      const texture=new T.TextureLoader().load(plateURL(spec.plate),map=>{
        if(live){u.plate.value=map;u.hasImage.value=1;requested?.();}
        else map.dispose();
        resolve();
      },undefined,()=>{if(live)requested?.('Fondale non disponibile. Ricarica lo stage.');resolve();});
      texture.colorSpace=T.SRGBColorSpace;
      material.userData.ownedTextures.push(texture);
    });
  }
  const texturedMotion=['aurora','speed','tide','signal','embers'].includes(spec.effect);
  return {group,ready,backdrop:sweep,isCinema:true,floorVisible:false,usesCachedReflection:true,maps:{normalMap:noise},atmosphere:motes,
    createProbe:lightTent,probeSignature:s=>[spec.id,s.ringColor,s.background,s.groundColor].join('|'),
    bindReflection(mirror,engine){requested=message=>{if(message)engine.events.onError?.(message);engine.invalidate();};},
    get phase(){return phase;},restorePhase(v,time){last=time;phase=v;u.t.value=v;},
    update(s,time,context={}){
      const disabled=context.reducedMotion&&!context.recording;
      const speed=disabled?0:s.speed;
      if(context.recording)phase=time*speed;
      else if(last!==undefined)phase+=Math.max(0,Math.min(.1,time-last))*speed;
      last=time;u.t.value=phase;
      u.accent.value.set(s.ringColor);u.sky.value.set(s.background);u.stone.value.set(s.groundColor);
      ratio(u.skyGain.value,u.sky.value,baselineSky);ratio(u.groundGain.value,u.stone.value,baselineGround);
      u.mist.value=s.fog;u.haze.value=s.weather;u.roughness.value=s.floorRoughness;
      u.salt.value=(s.seed%197)*.051;u.reach.value=s.spread;u.rise.value=s.height;u.amount.value=s.particles;u.zoom.value=s.scale;
      const lean=context.quality==='fluid';
      u.performanceLevel.value=lean?3:coarse?4:8;
      motes.geometry.instanceCount=Math.round(motes.userData.maxCount*s.particles*(lean?.46:1)*(spec.effect==='rain'?1:.58));
      motes.visible=motes.geometry.instanceCount>0&&(!context.inspection||context.inspection.view==='pbr');
      return speed>0&&(motes.visible||s.weather>.001||texturedMotion);
    }};
}
