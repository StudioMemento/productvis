import * as T from 'three';
import {surfaceHeader,finish} from './cinemaSpace.js';

// All opaque architecture uses one batch per primitive. The instanced
// attributes carry finish, light temperature and intensity, never a bitmap.
const vertexShader=`
varying vec3 world,local,N,ext,attr,cell;
attribute vec3 surface;
void main(){
  vec4 p=instanceMatrix*vec4(position,1.);
  local=p.xyz;
  world=(modelMatrix*p).xyz;
  ext=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  N=normalize(mat3(instanceMatrix)*(normal/(ext*ext)));
  cell=position;
  attr=surface;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;
const fragmentShader=surfaceHeader+`
varying vec3 N,ext,attr,cell;
void main(){
  // Remove only the near-side walls during an orbit. This is shared with the
  // reflected camera, whose horizontal direction is identical.
  float towards=dot(world.xz,normalize(cameraPosition.xz+.00001));
  if(towards>2.86 && local.y>.065)discard;
  if(local.y>1.92&&cameraPosition.y>2.8&&towards>-.4*(cameraPosition.y-2.8))discard;
  float s=variant;
  vec3 p=local;
  vec3 key=mix(accent,secondary,attr.y);
  vec3 light=mix(accent,secondary,.55);
  float q=texture2D(grain,(p.xy+p.zy*vec2(.6,.4))*.24+salt*.17).r;
  float detail=texture2D(grain,(p.xy+p.zy*vec2(.4,.8))*.87).g;
  vec3 norm=normalize(N);
  vec3 E=normalize(-p+vec3(0.,2.,4.));
  float rim=pow(1.-abs(dot(E,norm)),3.);
  vec3 c;
  if(attr.x>0.){
    float pulse=s==19.?(.58+.42*sin(t*3.+p.x+sin(p.z))):1.;
    if(s==10.||s==15.)pulse*=.8+.2*sin(t*3.+p.x+p.z);
    c=key*attr.x*pulse;
    if(s==1.)c*=.6+.4*smoothstep(-7.,-4.,p.z);
  }else{
    float shading=.16+.55*max(0.,dot(norm,normalize(vec3(-.72,.59,.63))))+.21*max(0.,norm.y);
    float bounce=band(p.y,.62);
    float edge=pow(min(1.,max(max(abs(cell.x*cell.y),abs(cell.y*cell.z)),abs(cell.z*cell.x))*4.),13.);
    if(s==14.||s==16.||s==17.)edge=0.;
    float shine=pow(max(0.,dot(reflect(-E,norm),normalize(vec3(.16,.86,.54)))),10.);
    vec3 neutral=mix(vec3(.65),light,.32);
    c=neutral*attr.z*(shading*(.4+q+.25*detail)+.25*rim+.37*shine+.5*edge);
    c+=key*(.02*bounce+.034*rim+.018*edge);
    c*=.98+.24*(detail-.5)+.26*(q-.5);
    if(s==2.)c+=sky*(.25+.46*shading);
    if(s==3.)c+=accent*(.42*band(p.y-.34,.17)+.073*band(p.y,.92))*(.5+q);
    if(s==5.){
      float a=p.x+1.79*p.y;
      float sun=smoothstep(.83,1.3,a)*(1.-smoothstep(3.,4.36,a));
      c*=.64+q*.5;
      c+=accent*(.59*sun+.21*band(p.x+2.42,.78))*(.43+.64*q+.27*detail);
    }
    if(s==11.||s==18.||s==7.||s==6.)c+=key*.052*(rim+.72*edge+.7*bounce);
    if(s==12.||s==13.)c+=accent*(.071*bounce+.1*edge+.086*max(0.,norm.x));
    if(s==17.)c+=accent*(1.12*max(0.,-norm.y)*bounce+.11*edge)*q;
  }
  float dist=length(p.xz);
  if(s==12.||s==20.){
    float moist=texture2D(grain,p.xy*.145+vec2(t*.012,p.z)).r;
    float damp=band(p.y,.62+moist*.54);
    c=mix(c,sky+light*(s==12.?.41:.096),damp*.65);
  }
  float f=1.-exp(-pow(max(0.,dist-4.)*mist*(s==12.?.41:.119),1.45));
  vec3 air=sky+light*band(p.y,.87)*(s==12.?.39:.085);
  c=mix(c,air,clamp(f,0.,.99));
`+finish;

const glowVertex=`
attribute vec3 surface;
varying vec3 world,attr;
varying vec2 coord;
void main(){
  coord=uv*2.-1.;attr=surface;
  vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`;
const glowFragment=`
varying vec2 coord;varying vec3 world,attr;
uniform vec3 accent,secondary;uniform float haze;
void main(){
  if(dot(world.xz,normalize(cameraPosition.xz+.00001))>2.86)discard;
  float a=abs(coord.y);
  float v=(exp(-a*5.2)*.8+exp(-a*13.)*.2)*(1.-smoothstep(.76,1.,abs(coord.x)));
  gl_FragColor=vec4(mix(accent,secondary,attr.y),attr.x*v*(.59+haze));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const pi=Math.PI;
const v3=(x,y,z)=>new T.Vector3(x,y,z);
const hAxis=v3(1,0,0);
export function architecture(parent,u,id,coarse){
  const rig=new T.Group();rig.name='Architecture';parent.add(rig);
  const blocks=[],ridges=[],radiance=[],filaments=[];
  let seed=id*203+93;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function put(arr,p,dim,rot,power,tint,albedo){
    const q=rot?.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(...(rot||[0,0,0]),'YXZ'));
    arr.push([new T.Matrix4().compose(v3(...p),q,v3(...dim)),power,tint,albedo]);
  }
  function box(x,y,z,w,h,d,m=.08,rot,tint=.5){put(blocks,[x,y,z],[w,h,d],rot,0,tint,m);}
  function lamp(x,y,z,w,h,d,power=4,tint=0,rot){put((id===8||id===19||(id===20&&w<.08))?filaments:blocks,[x,y,z],[w,h,d],rot,power,tint,0);}
  function bar(a,b,width,power=3,tint=0,glow=.22,depth=width){
    const from=v3(...a),to=v3(...b),p=from.clone().lerp(to,.5).toArray();
    const length=from.distanceTo(to),q=new T.Quaternion().setFromUnitVectors(hAxis,to.sub(from).normalize());
    put(blocks,p,[length+width*.24,width,depth],q,power,tint,power<=0?.16:0);
    if(glow)put(radiance,[p[0],p[1],p[2]+depth*.58],[length*1.16,glow*4,.01],q,.25+glow*.23,tint,0);
  }
  function loop(r,y,w,h,power=0,tint=0,z=0,tilt=0,n=96,arc=pi){
    if(id===2||id===13)n=36;
    if(id===4&&y>2.)n=46;
    if(id===10)n=31;
    const size=2*r*Math.tan(arc/n)*1.006;
    for(let i=0;i<n;i++){
      const a=arc*((i+.5)*2/n-1),x=r*Math.sin(a);
      put(blocks,[x,y+tilt*x,z-r*Math.cos(a)],[size,h,w],[0,-a,Math.atan(tilt*Math.cos(a))],power,tint,.125);
    }
  }
  function portal(z,half,top,taper,thick,cold,lit,roof=true,glow=.15){
    for(const sign of [-1,1]){
      const x=sign*half,k=sign*(half-taper);
      bar([x,-.15,z],[k,top,z],thick,0,cold,0,thick*1.75);
      bar([x-sign*thick*.36,.005,z+thick*.9],[k-sign*thick*.36,top-.05,z+thick*.9],lit,4,cold,glow);
      if(thick>.13){
        box(x,.15,z,thick+.08,.3,thick*2,.24);
        lamp(x,.068,z+thick*1.02,thick,.042,.024,4,1-cold);
      }
    }
    if(roof){
      box(0,top,z,2*(half-taper)+thick,thick,thick*1.75,.12);
      bar([-half+taper,top-thick*.39,z+thick*.9],[half-taper,top-thick*.39,z+thick*.9],lit,3.8,cold,glow*.85);
    }
  }
  function peaks(lava=false){
    // Two radial mountain belts. The exposed crest, scree and foothill are
    // separate depth layers, lit from one side with atmospheric extinction.
    const n=coarse?118:190;
    const points=[],indices=[];
    for(let row=0;row<2;row++){
      const radius=row?26:15;
      const base=points.length/3;
      for(let j=0;j<=n;j++){
        const a=2*pi*j/n,x=Math.sin(a),z=-Math.cos(a);
        const line=.78+.36*Math.sin(13*a+row*2.)+.19*Math.cos(23*a-row)+.114*Math.sin(67*a+row)+.17*rand();
        const scale=Math.min(1,.052+Math.abs(x)**1.39*2.7);
        const h=radius*(row?.214:.149)*scale*line;
        const r=radius*(.997+.015*rand());
        points.push(x*r,h,z*r,x*r*.835,h*.51-.074,z*r*.835,x*r*.65,-.66,z*r*.65);
        if(j===n)continue;
        const k=base+3*j;
        indices.push(k,k+1,k+3,k+3,k+1,k+4,k+1,k+2,k+4,k+4,k+2,k+5);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(indices);geo.computeVertexNormals();
    const mountain=new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
      vertexShader:`varying vec3 world,local,nrm;
        void main(){local=position;world=(modelMatrix*vec4(position,1.)).xyz;nrm=normal;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
      fragmentShader:surfaceHeader+`
      varying vec3 nrm;
      void main(){
        float r=length(local.xz);
        float grainy=field((local.xy+local.yz)*.27)+.25*field(local.xz*1.33);
        float crag=abs(dot(normalize(nrm),normalize(vec3(-.86,.24,.63))));
        float ice=smoothstep(.15,.83,crag)*(.5+grainy);
        vec3 c=sky*.56+mix(accent,secondary,.73)*(.009+.065*ice);
        c+=secondary*.068*smoothstep(15.,25.,r);
        c+=mix(accent,secondary,.76)*(.082+.14*mist)*band(local.y,.44)*(.47+grainy);
      `+finish}));
    mountain.userData.isBackdrop=true;mountain.name='Ridge line';rig.add(mountain);
    if(lava)for(const j of [-1,1])for(let i=0;i<25;i++){
      const x=j*(4.59+rand()*3.4),z=-i*.49+2.6,k=.4+rand()**2*2.35;
      put(ridges,[x,k*.17,z],[rand()+.32,k,.93],[.26,rand(),j*.65],0,.05,.083);
      bar([x-j*1,.011,z],[x-j*.46,.036,z-.45],.023,4,0,.12);
    }
  }
  switch(id){
    case 1:
      box(0,2.48,-4.75,7.45,.115,4.35,.032);
      lamp(0,2.4,-4.75,7.2,.06,4.18,2.32,.08);
      for(const s of [-1,1])box(s*3.86,2.47,-4.75,.026,.13,4.9,.26);
      break;
    case 2:
      for(let j=0;j<3;j++){
        loop(7.7+j*.5,2.42+j*.41,2.4,.385,0,.28,-1.7,-.105);
        loop(6.6+j*.5,2.25+j*.41,.12,.038,2,.25,-1.7,-.105);
      }
      for(const s of [-1,1])for(let i=0;i<30;i++){
        const y=i*.123,x=s*(5.2+.65*Math.sin(i*.155));
        box(x,y,-4.,1.24,.125,6.,.73,[0,.25*s,0]);
      }
      break;
    case 3:
      for(let i=-13;i<=13;i++){
        box(i*1.47,3.25,-6.84,1.463,5.75,.34,.048+rand()*.012);
        box(i*1.47,.112,-6.8,1.464,.29,.4,.04);
      }
      bar([-19,.32,-6.56],[19,.32,-6.56],.036,5,0,.64);
      for(let j=0;j<72;j++)lamp(rand()*17-8.5,.32,-6.51,.018+rand()*.14,.028,.011,4,.58);
      break;
    case 4:
      loop(3.52,-.003,.039,.022,5,.05);
      loop(3.57,-.006,.007,.012,2.7,.32);
      for(let i=0;i<70;i++){
        const a=i/70*2*pi;lamp(3.47*Math.sin(a),-.004,3.47*Math.cos(a),.007,.01,i%5?.033:.071,2,.04,[0,a,0]);
      }
      loop(2.62,3.81,.8,.42,0,.86,-4.);
      loop(2.23,3.64,.034,.022,1.3,1,-4.);
      break;
    case 5:
      for(let i=-6;i<=9;i++){
        const x=i*1.88-1.42+(i<0?-1.06:0);
        box(x,3.46,-6.33,1.865,7.,.84,.151+rand()*.087,[0,i<0?.08:0,0],.17);
        for(let j=0;j<4;j++)for(const s of [-1,1])
          box(x+s*.73,.43+j*1.46,-5.904,.034,.034,.016,.034);
      }
      bar([-2.58,0,-6.64],[-2.58,6.,-6.64],.47,5.4,.12,1.05);
      bar([-2.38,0,-5.9],[-2.38,5.3,-5.9],.029,2.3,.15,.41);
      break;
    case 6: {
      const corners=[[-3.86,0,-5.9],[-3.86,2.93,-5.9],[3.91,2.45,-4.9],[3.91,0,-4.9]];
      for(let i=0;i<3;i++){
        bar(corners[i],corners[i+1],.122,0,.1,0);
        bar(...corners.slice(i,i+2).map(([x,y,z])=>[x,y,z+.077]),.047,5.9,.68,.39);
      }
      for(const s of [-1,1])lamp(s*3.86,.006,-5.,.04,.018,2.2,3,.02);
      break;
    }
    case 7:
      for(const s of [-1,1]){
        const x=s*4.29,t=s<0?.98:.03;
        box(x,1.35,-5.15,.42,3.26,1.78,.061,[0,s*.49,-s*.058],t);
        bar([x-s*.51,0,-4.52],[x-s*.34,2.87,-4.52],.115,4,t,.69);
        bar([x-s*.56,0,-4.46],[x-s*.39,2.9,-4.46],.036,6,.45,.16);
        box(s*5.,.24,-3.,1.14,.47,7.6,.083);
        lamp(s*4.39,.47,-3.,.024,.027,7.5,2,t);
      }
      break;
    case 8:
      bar([-21,.073,-9.6],[21,.073,-9.6],.042,5,.37,.67);
      for(let i=0;i<(coarse?150:330);i++){
        const x=rand()*25-12.5,h=.6+rand()*5;
        lamp(x,h/2,-6.5-rand()*6,.002+rand()*.008,h,.002,rand()*.62,.84);
        lamp(x,.032,-8.7,.015+rand()*.043,.061,.042,3.2,.3);
      }
      break;
    case 9:
      loop(3.608,-.077,.039,.017,.97,.56);
      break;
    case 10:
      for(let i=0;i<10;i++){
        const y=i<5?1.27+.066*i:2.08+.034*i;
        loop(8.+.025*i,y,.092,i===5||i===0?.077:.018,i===5||i===0?6.7:1.22,i<5?.98:0,0.,-.145,68,1.4);
      }
      loop(8.63,1.66,.45,1.58,0,.62,0,-.145,72,1.4);
      loop(7.92,.17,.052,.025,1.62,0,0,0,64,1.4);
      break;
    case 11:
      for(let i=0;i<9;i++)portal(-2.87-i*3.7,3.92,3.01,.04,.47,.02,.035,true,.22);
      for(const s of [-1,1]){
        box(s*4.86,2.07,-13.,.37,5.27,38.,.065);
        lamp(s*3.92,.012,-13.,.044,.022,38.,2,.89);
      }
      loop(3.36,-.005,.014,.014,2.,1.);
      break;
    case 12:
      for(let i=0;i<(coarse?74:170);i++){
        const x=(rand()-.5)*53,z=-(4.8+rand()*31),h=.73+8.*rand()**2,w=.32+rand()*.92;
        if(Math.abs(x)<2.57-z*.087)continue;
        box(x,h/2,z,w,h,w*.72,.042+rand()*.15,[0,.37,0]);
        if(i%3===0)lamp(x-w*.36,h/2,z+w*.56,.012,h,.016,1.4,.24);
      }
      break;
    case 13:
      for(let i=0;i<4;i++){
        const r=3.12+i*.72;
        loop(r,3.16-i*.12,.69,.44,0,.3,-1.9,-.036);
        loop(r-.32,2.93-i*.12,.066,.028,i%2?1.8:3.1,.14,-1.9,-.036);
      }
      for(let j=0;j<14;j++){
        const a=j/14*2*pi;
        if(Math.abs(Math.sin(a))<.35)continue;
        const x=5.28*Math.sin(a),z=-5.28*Math.cos(a)-1.9;
        box(x,1.35,z,.51,3.08,.75,.17,[.32,-a,0],.15);
        lamp(x+.26*Math.cos(a),1.35,z+.26*Math.sin(a),.037,3.08,.091,2.,.25,[.32,-a,0]);
      }
      loop(3.5,-.006,.024,.016,1.35,.48);
      break;
    case 14: case 16:
      peaks();
      loop(id===14?3.62:3.48,id===14?-.094:-.005,.024,.019,1.9,id===14?.093:.86);
      for(const s of [-1,1])bar([s*4.,.02,-4.],[s*8.4,.62,-12.],.022,2.58,.53,.18);
      break;
    case 15:
      for(let i=0;i<10;i++)portal(1.34-i*3.82,4.25,3.23,1.1,.52,i%3?.14:.94,.038,true,.17);
      for(const s of [-1,1])for(let i=0;i<21;i++){
        const x=4.62-rand()*.52;
        if(i<11)lamp(s*x,.14+i*.232,-14,.029,.012+.042*rand(),38,1.8+rand(),rand()>.51?.95:0);
        else lamp(s*(i-11)*.29,3.45,-14,.026,.035,38,1.98,i%3?.93:0);
      }
      loop(3.43,-.006,.011,.014,1.64,.1);
      break;
    case 17:peaks(true);break;
    case 18:
      for(let i=0;i<11;i++){
        const z=1.4-i*3.2;
        for(const s of [-1,1]){
          const x=s*4.54;
          box(x,1.6,z,1.47,3.76,.32,.11,[0,0,-s*.344],.26);
          bar([x-s*1.24,0,z+.19],[x-s*.09,3.25,z+.19],.047,4.7,i%2?.9:.02,.34);
          bar([x-s*.09,3.25,z+.19],[x+s*1.33,2.73,z+.19],.032,2.8,i%2?.91:0,.14);
          lamp(x-s*.19,.13,z+.17,1.46,.036,.034,3.,.96);
        }
      }
      break;
    case 19:
      for(const s of [-1,1])for(let i=0;i<(coarse?85:180);i++){
        const z=3.-rand()*36.,x=s*(4.+rand()*3.+.54*Math.sin(z*.6)),h=.19+(1.84+.92*Math.cos(z*.54))*rand();
        put(filaments,[x,h/2,z],[.049,h,.049],undefined,0,.4,.15);
        lamp(x,h+.048,z,.034,.13+rand()*.37,.034,3.,rand());
        if(i%7===0)lamp(x,h/2,z,.052,h,.052,1.04,.83);
      }
      break;
    case 20:
      box(.35,2.66,-3.8,13.8,.37,8.75,.14,[0,0,-.069],.2);
      for(let i=0;i<17;i++)box(.35,2.476,-7.8+i*.51,13.8,.028,.012,.056,[0,0,-.069]);
      for(const s of [-1,1]){
        box(s*4.4,1.35,-4.64,.57,3.45,1.3,.132,[0,.23,s*.28],.26);
        bar([s*4.37,.03,-3.92],[s*3.66,2.57,-3.92],.035,3.,0,.18);
      }
      bar([-9,.02,-6.],[9,.02,-6.],.05,3.,.06,.22);
      for(let i=0;i<67;i++){
        const x=rand()*38-19,h=.14+rand()**2*1.25,z=-12-rand()*15;
        box(x,h*.5,z,.44,h,.52,.034);
        for(let j=0;j<6;j++)lamp(x+rand()*.33-.165,rand()*h,z+.27,.04,.028,.018,rand()*2.2,.15);
      }
      break;
  }
  function batch(data,geo,name,glow=false){
    if(!data.length){geo.dispose();return;}
    const material=new T.ShaderMaterial(glow?{uniforms:u,vertexShader:glowVertex,fragmentShader:glowFragment,side:T.DoubleSide,
      transparent:true,blending:T.AdditiveBlending,forceSinglePass:true,depthWrite:false}:{uniforms:u,vertexShader,fragmentShader});
    const mesh=new T.InstancedMesh(geo,material,data.length);
    const props=new Float32Array(data.length*3);
    data.forEach(([matrix,power,tint,albedo],i)=>{mesh.setMatrixAt(i,matrix);props.set([power,tint,albedo],3*i);});
    geo.setAttribute('surface',new T.InstancedBufferAttribute(props,3));mesh.name=name;
    if(glow)mesh.renderOrder=4;
    rig.add(mesh);
  }
  batch(blocks,new T.BoxGeometry(),'Shell, strips & fixtures');
  batch(ridges,new T.DodecahedronGeometry(1,0),'Escarpments');
  batch(filaments,new T.PlaneGeometry(),'Luminous filaments');
  batch(radiance,new T.PlaneGeometry(),'Optical diffusion',true);
  return rig;
}
