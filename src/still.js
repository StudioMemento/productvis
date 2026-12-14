import {Vector3} from 'three';
// Keep UHD within the same GPU budget as a single HD viewport. The overscan
// lets depth blur and highlight filters read past the final crop at tile edges.
export function tiles(width,height,limit=2048,bleed=80) {
  const nx=Math.ceil(width/limit),ny=Math.ceil(height/limit);
  return Array.from({length:nx*ny},(_,i)=>{
    const col=i%nx,row=Math.floor(i/nx);
    const x=Math.floor(col*width/nx),y=Math.floor(row*height/ny);
    const w=Math.floor((col+1)*width/nx)-x,h=Math.floor((row+1)*height/ny)-y;
    const dx=col?bleed:0,dy=row?bleed:0;
    return {x,y,w,h,dx,dy,left:x-dx,top:y-dy,tw:w+dx+(col<nx-1?bleed:0),th:h+dy+(row<ny-1?bleed:0)};
  });
}
export function asPNG(canvas) {
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?.size?resolve(blob):reject(Error('PNG non disponibile. Riprova in HD.')),'image/png'));
}

export function renderStill(engine,{width,height}){
  const e=engine,camera=e.camera,canvas=e.canvas;
  const target=document.createElement('canvas');
  target.width=width;target.height=height;
  const ctx=target.getContext('2d',{alpha:true});
  if(!ctx)throw Error('Impossibile creare il frame PNG.');
  const saved={size:e.size,presentation:e.presentation,dpr:e.renderer.getPixelRatio(),preview:e.exportPreview,
    lens:camera.clone(),helpers:e.sectionHelpers.visible,target:e.desiredTarget.clone(),position:e.desiredPosition.clone(),
    motionPending:e.motionFramePending,maxDistance:e.controls.maxDistance,
    focus:e.bokeh.uniforms.focus.value,aperture:e.bokeh.uniforms.aperture.value,blur:e.bokeh.uniforms.maxblur.value,
    shift:e.grade.uniforms.gate.value.clone()};
  try{
    e.sectionHelpers.visible=false;e.setSelected('',false);
    e.size={width,height};e.presentation=true;e.recording=true;e.exportPreview=null;
    e.frameCamera(e.config.camera);
    const targetPoint=e.desiredTarget.clone();
    if(!e.transition){
      // Preserve a manually chosen viewpoint and the current animation phase.
      const offset=saved.lens.position.clone().sub(e.controls.target);
      const oldRadius=saved.position.distanceTo(saved.target);
      const ratio=oldRadius>.001?e.desiredPosition.distanceTo(e.desiredTarget)/oldRadius:1;
      camera.position.copy(targetPoint).addScaledVector(offset,ratio);
    }else camera.position.copy(e.desiredPosition);
    camera.lookAt(targetPoint);
    camera.updateMatrixWorld(true);
    // One full-frame reflection is shared across every tile.
    e.stillLens=camera.clone();e.stillMirrorDone=false;
    const mirror=e.reflector?.getRenderTarget();
    saved.mirrorWidth=mirror?.width;
    if(mirror&&e.reflector.visible&&e.customStage?.isCinema){
      const size=e.coarse?1024:Math.min(2048,Math.max(width,height));
      mirror.setSize(size,size);
    }
    if(e.config.camera.autoFocus)e.bokeh.uniforms.focus.value=camera.position.distanceTo(e.config.camera.focusPoint?new Vector3().fromArray(e.config.camera.focusPoint):targetPoint);
    e.stageEnvironment?.update(performance.now(),true);
    e.contactShadow?.update(e.renderer,e.config,performance.now(),false,true);
    e.renderer.setPixelRatio(1);e.composer.setPixelRatio(1);
    e.effects?.update(0,{camera,height,forcePose:true});
    const views=tiles(width,height,e.coarse?1152:2048);
    for(const {x,y,w,h,dx,dy,left,top,tw,th} of views){
      camera.setViewOffset(width,height,left,top,tw,th);
      e.renderer.setSize(tw,th,false);e.composer.setSize(tw,th);
      if(canvas.width!==tw||canvas.height!==th)throw Error('Risoluzione non supportata.');
      e.grade.uniforms.gate.value.set(tw/width,th/height,left/width,1-(top+th)/height);
      e.bokeh.uniforms.aperture.value=saved.aperture*width/tw;
      e.bokeh.uniforms.maxblur.value=saved.blur*width/tw;
      e.haloReflectionDirty=true;e.haloReflectionTime=-Infinity;
      e.composer.render(0);
      if(e.renderer.getContext().isContextLost())throw Error('Memoria grafica insufficiente. Riprova in HD.');
      ctx.drawImage(canvas,dx,dy,w,h,x,y,w,h);
    }
    return asPNG(target);
  }finally{
    if(saved.mirrorWidth)e.reflector.getRenderTarget().setSize(saved.mirrorWidth,saved.mirrorWidth);
    e.stillLens=null;e.stillMirrorDone=false;
    e.recording=false;e.size=saved.size;e.presentation=saved.presentation;e.exportPreview=saved.preview;
    camera.copy(saved.lens);e.controls.maxDistance=saved.maxDistance;
    e.desiredPosition.copy(saved.position);e.desiredTarget.copy(saved.target);e.motionFramePending=saved.motionPending;
    e.sectionHelpers.visible=saved.helpers;
    e.renderer.setPixelRatio(saved.dpr);e.renderer.setSize(saved.size.width,saved.size.height,false);
    e.composer.setPixelRatio(saved.dpr);e.composer.setSize(saved.size.width,saved.size.height);
    e.grade.uniforms.gate.value.copy(saved.shift);
    e.bokeh.uniforms.focus.value=saved.focus;e.bokeh.uniforms.aperture.value=saved.aperture;e.bokeh.uniforms.maxblur.value=saved.blur;
    e.haloReflectionDirty=true;e.haloReflectionTime=-Infinity;e.lastFrame=performance.now();
    e.setSelected(e.config.selectedMaterial,e.activeTab==='product'&&!e.presentation);
    e.invalidate();
  }
}
