import * as T from 'three';
import { CINEMA } from '../cinemaCatalog.js';

// An HDR light tent, captured once per material change. Flags between the
// diffusers preserve clear dark separations on highly polished surfaces.
export function lightTent(s) {
  const spec = CINEMA[s.preset], ink = new T.Color(s.background), a = new T.Color(s.ringColor);
  const scene = new T.Scene(), tint = new T.Color(spec.fill);
  const duo = spec.variant === 0 && spec.id === 'duo-studio';
  const warm = spec.id === 'rosso-studio';
  const neutral = new T.Color(0xf5f8ff);
  scene.background = ink.clone().multiplyScalar(.14).addScalar(.024);
  function card(pos, w,h, color, strength, falloff=.25, twist=0) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({
      uniforms:{radiance:{value:color.clone().multiplyScalar(strength*spec.power)},edge:{value:falloff}},
      side:T.DoubleSide,
      vertexShader:'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 p;uniform vec3 radiance;uniform float edge;
        void main(){
          float across=mix(1.,.04+.96*smoothstep(0.,.94,p.y),edge);
          float endCap=1.-.6*smoothstep(.33,.51,abs(p.x-.5));
          gl_FragColor=vec4(radiance*across*endCap,1.);
        }`
    }));
    mesh.position.set(...pos);mesh.lookAt(0,1,0);mesh.rotateZ(twist);scene.add(mesh);
  }
  // Overhead silk, two lateral strips, rear rim and floor bounce.
  const key = duo ? new T.Color(0xd7b5ee) : neutral;
  card([-.75,6,0],4.7,10,key,duo?2.1:4.6,.87);
  card([3.8,5.5,-1],.46,8,duo?tint:neutral,7.5,.25);
  card([-5.8,3.8,0],12,1.95,duo?a:neutral,duo?8:5.7,.96,.035);
  card([-5.75,2.1,0],10,.17,a,8,.28,.04);
  card([6.7,2.55,-1],12,1.4,tint,duo?11:3.85,.95,-.07);
  card([6.6,1.48,-1],9,.16,tint,7,.1,-.07);
  card([0,2.35,-7],14,.85,a,6.1,.76);
  card([-2,2.1,7],5.4,1.65,warm?neutral:tint,2.6,.9,-.08);
  card([4,1.9,6.9],.5,4,neutral,4,.65);
  card([0,-3.15,.2],25,25,new T.Color(s.groundColor).addScalar(.048),.52,.3);
  card([-7,.41,-1.7],4.6,1.3,neutral,.34,.7);
  card([5.4,.42,3.8],1.3,2.1,tint,.86,.92);
  card([6.7,.42,-2.5],4.8,1.75,neutral,.47,1.);
  card([.6,.3,7.9],10,1.28,neutral,.15,.78);
  if(spec.effect==='beam')card([-4,2.4,-5.2],1.2,6,a,12,.5);
  if(spec.effect==='speed')for(let i=0;i<4;i++)card([0,3.65+i*.62,-6],15,.14,i%2?tint:a,9,.1);
  return scene;
}
