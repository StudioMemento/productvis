import { haloBudget, haloSettings } from './stages/amberHaloSettings.js';
import { LinearMipmapLinearFilter } from 'three';

export function configureFloorReflection(reflector, engine) {
  const material = reflector.material;
  material.transparent = true; material.depthWrite = false;
  // A small depth-only bias prevents grazing view precision loss, without
  // changing either the contact height or the mirrored camera.
  material.polygonOffset=true;material.polygonOffsetFactor=-.65;material.polygonOffsetUnits=-6;
  Object.assign(material.uniforms, {
    pvReflection: { value: .27 }, pvHalo: { value: 0 }, pvDetail: { value: null },
    pvRoughness: { value: .4 }, pvWetness: { value: .55 }, pvMicro: { value: .7 }, pvFog: { value: .015 },
    pvIslandRadius: { value: 0 }, pvCinema:{ value:0 },
  });
  Object.assign(material.uniforms,engine.horizon?.uniforms||{});
  material.vertexShader = material.vertexShader.replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec3 pvWorld; varying vec2 pvPlaneUv;');
  material.vertexShader = material.vertexShader.replace('vUv = textureMatrix * vec4( position, 1.0 );', 'vUv = textureMatrix * vec4( position, 1.0 ); pvWorld = (modelMatrix * vec4(position, 1.0)).xyz; pvPlaneUv=uv;');
  // The footprint of a satin reflector widens with distance. Integrate along
  // the projected floor using filtered mip levels instead of jittered point taps.
  const texture=reflector.getRenderTarget().texture;
  texture.generateMipmaps=true;
  texture.minFilter=LinearMipmapLinearFilter;
  material.fragmentShader=`
    uniform sampler2D tDiffuse,pvDetail;
    uniform float pvReflection,pvHalo,pvRoughness,pvWetness,pvMicro,pvFog,pvIslandRadius,pvCinema;
    varying vec4 vUv; varying vec3 pvWorld; varying vec2 pvPlaneUv;
    void main(){
      vec2 uv=vUv.xy/max(.0001,vUv.w);
      float r=length(pvWorld.xz);
      float edge=1.-smoothstep(.42,.5,max(abs(pvPlaneUv.x-.5),abs(pvPlaneUv.y-.5)));
      if(pvIslandRadius>0.)edge=1.-smoothstep(pvIslandRadius-.035,pvIslandRadius,r);
      if(edge<=.0001)discard;
      float grazing=1.-abs(normalize(cameraPosition-pvWorld).y);
      float rough=clamp(pvRoughness,0.,1.);
      float sheen=(.39+.42*grazing*grazing)*(.81-.61*rough);
      sheen*=1.-.33*smoothstep(.88,3.62,r);
      float falloff=1.-smoothstep(8.,36.,r);
      float blur = .0027+.011*rough;
      if(pvHalo>.5||pvCinema>.5){
        vec4 micro=texture2D(pvDetail,pvWorld.xz*.147);
        vec2 warp=texture2D(pvDetail,pvWorld.zx*.42).rg;
        uv+=vec2(micro.r-.5,warp.x-.5)*vec2(.003,.011)*rough;
        blur*=.92+micro.r*.18;
        if(pvHalo>.5){
          uv+=(micro.rg-.5)*.009*pvMicro;
          sheen*=mix(.32,1.,pvWetness)*mix(.5,1.,micro.a)*exp(-pow(length(cameraPosition-pvWorld)*pvFog,2.));
        }
      }
      float dist=smoothstep(.9,5.6,r);
      float resolution=float(textureSize(tDiffuse,0).x);
      float lod=max(.8,log2(resolution/896.)+1.68+rough*2.1+dist*1.04);
      vec2 axis=vec2(0.,blur*(.62+dist*.85));
      vec3 mirror=textureLod(tDiffuse,uv,lod).rgb*.32;
      for(int i=1;i<=3;i++){
        float w=i==1?.215:(i==2?.098:.027);
        vec2 d=float(i)*axis;
        mirror+=w*(textureLod(tDiffuse,uv+d,lod).rgb+textureLod(tDiffuse,uv-d,lod).rgb);
      }
      mirror=mirror/(1.+mirror*.38);
      gl_FragColor=vec4(mirror,pvReflection*sheen*falloff*edge);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  const renderReflection = reflector.onBeforeRender;
  // Three's mirrored camera reverses horizontal handedness. A lens shift
  // must be mirrored too, including the offset of the side inspector.
  function projectMirror(args){
    if(engine.stillLens){
      if(engine.stillMirrorDone)return;
      args[2]=engine.stillLens;
      renderReflection.apply(reflector,args);
      engine.stillMirrorDone=true;
      return;
    }
    const lens=args[2]?.projectionMatrix?.elements;
    if(!lens?.[8])return renderReflection.apply(reflector,args);
    const horizontal=lens[8];
    lens[8]=-horizontal;
    try{return renderReflection.apply(reflector,args);}
    finally{lens[8]=horizontal;}
  }
  reflector.onBeforeRender = function (...args) {
    if(engine.scene.overrideMaterial)return;
    if (!engine.customStage?.usesCachedReflection) return projectMirror(args);
    const now = performance.now(), budget = haloBudget(engine.config.quality, engine.coarse);
    if (!engine.recording && (!engine.haloReflectionDirty || now - (engine.haloReflectionTime ?? -Infinity) < budget.reflectionInterval)) return;
    const hidden=[engine.customStage.atmosphere,engine.customStage.banks,engine.customStage.receiver,engine.contactShadow?.plane].filter(o=>o?.visible);
    for(const o of hidden)o.visible=false;
    try{projectMirror(args);}
    finally{for(const o of hidden)o.visible=true;}
    engine.haloReflectionDirty = false; engine.haloReflectionTime = now;
  };
}

export function updateHaloReflection(reflector, stage, config, coarse, fog) {
  if (!reflector) return;
  const halo = !!stage?.isAmberHalo, uniforms = reflector.material.uniforms;
  uniforms.pvHalo.value = halo ? 1 : 0;
  uniforms.pvCinema.value = stage?.isCinema?1:0;
  uniforms.pvRoughness.value=config.scene.floorRoughness;
  uniforms.pvDetail.value = halo||stage?.isCinema ? stage.maps.normalMap : null;
  uniforms.pvIslandRadius.value=stage?.reflectionRadius||0;
  if (halo) {
    const v = haloSettings(config.scene);
    uniforms.pvRoughness.value = config.scene.floorRoughness;
    uniforms.pvWetness.value = v.wetness; uniforms.pvMicro.value = v.microDetail;
    uniforms.pvFog.value = fog;
  }
  const size = stage?.isCinema ? (config.quality==='high'?(coarse?768:1536):(coarse?512:896)) : stage?.usesCachedReflection ? haloBudget(config.quality, coarse).reflectionSize : 512;
  const target = reflector.getRenderTarget();
  if (target.width !== size) target.setSize(size, size);
}
