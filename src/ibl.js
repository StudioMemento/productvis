import * as T from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

// Illuminants live only in the probe scene. Never bind a panorama to the
// visible scene, sky, floor, mirror or depth pass.
const url=id=>new URL(`./ibl/${id}.hdr`,import.meta.url).href;
export function getRadiance(asset){
  return new HDRLoader().loadAsync(url(asset.id)).then(map=>{
    map.wrapS=T.RepeatWrapping;
    map.minFilter=map.magFilter=T.LinearFilter;
    return map;
  });
}
export function attachIBL(probe,asset,texture,strength){
  const sphere=new T.Mesh(new T.SphereGeometry(58,32,16),new T.ShaderMaterial({
    uniforms:{hdr:{value:texture},gain:{value:asset.gain*strength}},
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;uniform sampler2D hdr;uniform float gain;
      void main(){
        vec3 n=normalize(dir);
        vec2 st=vec2(atan(n.z,n.x)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5);
        vec3 light=texture2D(hdr,st).rgb*gain;
        gl_FragColor=vec4(light/(1.+max(light.r,max(light.g,light.b))*.027),1.);
      }`,
    side:T.BackSide,depthWrite:false
  }));
  sphere.position.y=1;sphere.renderOrder=-50;sphere.name='IBL capture only';
  probe.add(sphere);
}
