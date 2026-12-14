import * as T from 'three';

// The same stochastic field is sampled on three axes, at different octaves.
// One small, tileable data texture avoids full-screen trigonometric FBM.
export function noiseMap() {
  let n=193;
  const rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
  const out=new Uint8Array(256*256*4);
  const layers=[4,8,16,32,64,128].map(k=>({k,data:Float32Array.from({length:k*k},rand)}));
  const mix=(a,b,t)=>a+(b-a)*t*t*(3-2*t);
  for(let i=0;i<65536;i++) {
    let v=0,amp=.52;
    for(const {k,data} of layers) {
      const x=(i%256)/256*k,y=(i>>8)/256*k,u=x|0,w=y|0,a=(u+1)%k,b=(w+1)%k;
      v+=amp*mix(mix(data[w*k+u],data[w*k+a],x-u),mix(data[b*k+u],data[b*k+a],x-u),y-w);
      amp*=.5;
    }
    out[4*i]=v*255;out[4*i+1]=rand()*255;out[4*i+2]=rand()*255;out[4*i+3]=255;
  }
  const texture=new T.DataTexture(out,256,256);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true;
  texture.needsUpdate=true;
  return texture;
}

// World-space instanced quads are stretched along the velocity vector.
// They remain depth-tested against the product, including on an orbit.
export function weatherField(uniforms,coarse) {
  const geo=new T.InstancedBufferGeometry();
  T.BufferGeometry.prototype.copy.call(geo,new T.PlaneGeometry(1,1));
  const count=coarse?540:1440;
  let n=8411;
  const rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
  geo.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:count*4},rand),4));
  geo.instanceCount=count;
  const mat=new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
    uniform float t, mode, amount, reach, rise, salt;
    uniform vec3 accent, secondary;
    attribute vec4 seed;
    varying vec2 coord;varying vec3 col;
    void main(){
      coord=uv*2.-1.;
      vec4 f=fract(seed+vec4(.345,.023,.953,.33)*salt);
      float az=f.x*6.2831853;
      float radius=(3.+pow(f.y,1.4)*7.5)*max(reach,.82);
      vec3 p=vec3(sin(az)*radius,0.,cos(az)*radius);
      float phase=t*(.125+.23*f.y)+f.z*100.;
      float amp=1.,size=.004+.012*f.w*f.w;
      vec3 velocity=vec3(.01,.02,0.);
      if(mode==1.) {
        float cycle=fract(f.z-t*(.8+f.w*.43));
        p.y=cycle*7.*rise;p.x+=.048*p.y;
        size=.0025+.0045*f.y;
        velocity=vec3(.012,.19+.42*f.w,0.);
        amp=.22+.65*f.w;
      } else if(mode==2.) {
        float cycle=fract(f.z+t*(.07+.14*f.w));
        p.y=cycle*cycle*4.5*rise+.045;
        p.x+=sin(phase*3.)*.28+cycle*.6;p.z+=cos(phase*6.)*.11;
        velocity=vec3(.015,.018+.058*f.w,0.);
        amp=sin(cycle*3.14159)*3.2;
      } else if(mode==3.) {
        p.y=.12+f.w*f.w*3.3*rise;
        p.x=mod(24.*f.x+t*(2.+f.z*5.),24.)-12.;p.z=sign(p.z)*(4.+f.y*6.);
        velocity=vec3(.4+f.y*1.35,.03,0.);
        size=.005+.005*f.w;amp=1.5;
      } else {
        p.y=(.08+f.z*f.z*5.)*rise+.16*sin(phase);
        p.xz+=vec2(cos(phase),sin(phase*1.25))*.45;
        velocity=vec3(0.);amp=.94;
      }
      vec4 mv=viewMatrix*vec4(p,1.);
      float z=length(cameraPosition)-length(cameraPosition-p);
      float fade=(1.-smoothstep(-2.,3.,z))*smoothstep(.0,.13,p.y);
      vec2 dir=(mat3(viewMatrix)*velocity).xy;
      vec2 along=normalize(dir+vec2(.00003,.00002));
      mv.xy+=vec2(along.y,-along.x)*position.x*size+along*(length(dir)+size)*position.y;
      gl_Position=projectionMatrix*mv;
      float shimmer=.58+.42*sin(phase*5.);
      vec3 ink=mode==2.?mix(accent,vec3(1.,.41,.03),.46):mix(accent,secondary,f.w);
      col=ink*(shimmer*amp*fade*min(1.,amount*5.));
    }`,
    fragmentShader:`
      varying vec2 coord; varying vec3 col;
      void main(){
        float q=dot(coord,coord);
        if(q>1.) discard;
        gl_FragColor=vec4(col,exp(-q*3.4));
      }`
  });
  const result=new T.Mesh(geo,mat);
  result.frustumCulled=false;result.renderOrder=5;
  result.userData.maxCount=count;
  return result;
}
