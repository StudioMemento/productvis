import { haloBudget, haloSettings } from './stages/amberHaloSettings.js';
import { HORIZON_GLSL } from './stages/horizon.js';

export function configureFloorReflection(reflector, engine) {
  const material = reflector.material;
  material.transparent = true; material.depthWrite = false;
  Object.assign(material.uniforms, {
    pvReflection: { value: .27 }, pvHalo: { value: 0 }, pvDetail: { value: null },
    pvRoughness: { value: .4 }, pvWetness: { value: .55 }, pvMicro: { value: .7 }, pvFog: { value: .015 },
    pvIslandRadius: { value: 0 }, pvCinema:{ value:0 }, pvDeck:{value:0}, pvFrame:{value:[1,1]}, pvScale:{value:1},
  });
  Object.assign(material.uniforms,engine.horizon?.uniforms||{});
  material.vertexShader = material.vertexShader.replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec3 pvWorld; varying vec2 pvPlaneUv;');
  material.vertexShader = material.vertexShader.replace('vUv = textureMatrix * vec4( position, 1.0 );', 'vUv = textureMatrix * vec4( position, 1.0 ); pvWorld = (modelMatrix * vec4(position, 1.0)).xyz; pvPlaneUv=uv;');
  // Project the specular pass through the same gate as the backplate.
  // The face of a raised plinth must occlude the mirrored product.
  material.vertexShader = 'uniform vec2 pvFrame; uniform float pvScale; varying vec4 deckCoords;\n'+material.vertexShader.replace(
    'gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );',
    `gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
    vec4 projected=projectionMatrix*viewMatrix*vec4(0.,0.,0.,1.);
    vec2 axis=-projectionMatrix[2].xy;
    vec2 shift=clamp((projected.xy/max(.01,projected.w)-axis)*pvFrame,vec2(-.65),vec2(.65));
    float fw=projectionMatrix[1][1]/projectionMatrix[0][0]*pvFrame.y/pvFrame.x/1.7777778;
    float zoom=max(clamp(.895/max(.9,fw),.13,1.02),.475/fw)/max(.84,pvScale);
    float tilt=smoothstep(.24,.56,viewMatrix[1][2]);
    float yaw=atan(viewMatrix[0][2],viewMatrix[2][2]);
    vec2 tile=(gl_Position.xy-gl_Position.w*axis)*pvFrame-.91*gl_Position.w*shift;
    vec2 xy=tile*.5*zoom*vec2(fw,1.);
    xy+=gl_Position.w*vec2(sin(yaw-.59)*(.035+.045*max(0.,1.-fw)),.022-.036-.21*tilt);
    deckCoords=vec4(xy,gl_Position.w,tilt);`);
  material.fragmentShader=HORIZON_GLSL+'\n'+material.fragmentShader;
  material.fragmentShader = material.fragmentShader.replace('uniform vec3 color;', `uniform vec3 color;
    uniform float pvReflection, pvHalo, pvRoughness, pvWetness, pvMicro, pvFog;
    uniform sampler2D pvDetail; uniform float pvIslandRadius,pvCinema,pvDeck; varying vec4 deckCoords; varying vec3 pvWorld; varying vec2 pvPlaneUv;`);
  material.fragmentShader = material.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );', `
    vec2 uv = vUv.xy / max(vUv.w, .0001);
    float blur = .002, haloMask = 1.0;
    if(pvCinema>.5){
      vec3 micro=texture2D(pvDetail,pvWorld.xz*.281).rgb;
      float r=pvRoughness*pvRoughness;
      uv+=(micro.gb-.5)*vec2(.007,.027)*r;
      blur=.00038+r*(.024+.016*micro.r);
    }
    if(pvHalo > .5) {
      vec4 detail = texture2D(pvDetail, pvWorld.xz * .125);
      uv += (detail.rg * 2.0 - 1.0) * .008 * pvMicro;
      blur = mix(.002, .022, pvRoughness) * (1.0 - pvWetness * .45);
      float grazing = 1.0 - abs(normalize(cameraPosition - pvWorld).y);
      haloMask = (.28 + .72 * pow(grazing, 4.0)) * mix(.3, 1.0, pvWetness) * mix(.5, 1.0, detail.a);
      haloMask *= exp(-pow(length(cameraPosition - pvWorld) * pvFog, 2.0));
    }
    vec4 base;
    if(pvCinema>.5){
      base=vec4(0.);
      for(int i=0;i<13;i++){
        float f=float(i),theta=2.3999632*f;
        vec2 area=vec2(.39*cos(theta),sin(theta))*sqrt(f/12.);
        base+=texture2D(tDiffuse,uv+area*blur)/13.;
      }
    } else if(pvHalo > .5) {
      base = texture2D(tDiffuse, uv) * .28;
      base += texture2D(tDiffuse, uv + vec2(blur, blur)) * .12;
      base += texture2D(tDiffuse, uv + vec2(-blur, blur)) * .12;
      base += texture2D(tDiffuse, uv + vec2(blur, -blur)) * .12;
      base += texture2D(tDiffuse, uv - vec2(blur, blur)) * .12;
      base += texture2D(tDiffuse, uv + vec2(0.0, blur * 2.0)) * .12;
      base += texture2D(tDiffuse, uv - vec2(0.0, blur * 2.0)) * .12;
    } else {
      base = texture2D(tDiffuse, uv) * .4;
      base += texture2D(tDiffuse, uv + vec2(.0015, .002)) * .15;
      base += texture2D(tDiffuse, uv + vec2(-.0015, .002)) * .15;
      base += texture2D(tDiffuse, uv + vec2(.002, -.002)) * .15;
      base += texture2D(tDiffuse, uv + vec2(-.002, -.002)) * .15;
    }`);
  material.fragmentShader = material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );', `
    float edgeMask=1.0-pvSmoother(.42,.5,max(abs(pvPlaneUv.x-.5),abs(pvPlaneUv.y-.5)));
    if(pvIslandRadius>0.0)edgeMask=1.0-pvSmoother(pvIslandRadius-.12,pvIslandRadius,length(pvWorld.xz));
    float horizonMask=1.0-pvSmoother(15.0,40.0,length(pvWorld.xz));
    gl_FragColor = pvHalo > .5 ? vec4(base.rgb, pvReflection * haloMask) : vec4(blendOverlay(base.rgb, color), pvReflection);
    if(pvCinema>.5){
      float g=1.-abs(normalize(cameraPosition-pvWorld).y);
      float fresnel=(.43+.58*pow(g,3.))*(1.-.78*pvRoughness);
      float stretch=length(pvWorld.xz);
      float depthFalloff=1.-.96*smoothstep(1.65,5.75,stretch);
      if(pvDeck>.5){
        bool tide=pvDeck>1.5;
        vec2 pos=deckCoords.xy/max(.001,deckCoords.z)+vec2(.5,tide?.476:.518);
        vec2 centre=tide?vec2(.502,.42):vec2(.504,.448);
        vec2 radius=tide?vec2(.4,.071):vec2(.432,.086);
        float extent=length((pos-centre)/radius);
        float onTop=1.-smoothstep(.88,1.,extent);
        depthFalloff*=mix(onTop,1.,deckCoords.w);
      }
      vec3 silver=base.rgb/max(base.a,.001);
      silver=silver/(1.+silver*.8);
      gl_FragColor=vec4(silver,clamp(depthFalloff*base.a*pvReflection*fresnel,0.,.92));
    }
    gl_FragColor.a*=edgeMask*horizonMask;`);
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
    const atmosphere = engine.customStage.atmosphere, visible = atmosphere?.visible;
    if(atmosphere)atmosphere.visible = false;
    const cinema=engine.customStage.isCinema, bg=engine.scene.background, stageVisible=engine.stage.visible;
    if(cinema){engine.stage.visible=false;engine.scene.background=null;}
    try { projectMirror(args); }
    finally { if(cinema){engine.stage.visible=stageVisible;engine.scene.background=bg;} if(atmosphere)atmosphere.visible = visible; }
    engine.haloReflectionDirty = false; engine.haloReflectionTime = now;
  };
}

export function updateHaloReflection(reflector, stage, config, coarse, fog) {
  if (!reflector) return;
  const halo = !!stage?.isAmberHalo, uniforms = reflector.material.uniforms;
  uniforms.pvHalo.value = halo ? 1 : 0;
  uniforms.pvCinema.value = stage?.isCinema?1:0;
  uniforms.pvDeck.value = config.scene.preset==='set-eclipse'?2:config.scene.preset==='set-island'?1:0;
  uniforms.pvFrame.value = stage?.isCinema?stage.backdrop.material.uniforms.framing.value:[1,1];
  uniforms.pvScale.value = config.scene.scale || 1;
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
