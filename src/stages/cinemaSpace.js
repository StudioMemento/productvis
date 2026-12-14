import * as T from 'three';

const vertexShader=`
varying vec3 world,local;
void main(){
  local=position;
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`;
export const surfaceHeader=`
uniform vec3 sky,accent,secondary,stone;
uniform sampler2D grain;
uniform float style,t,salt,mist,haze,reach,rise,roughness,variant,zoom;
varying vec3 world,local;
float field(vec2 p){return texture2D(grain,p).r;}
float band(float x,float w){return exp(-abs(x)/max(w,.0001));}
float hash21(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float clouds(vec2 x){
  return field(x+vec2(.012*t,0.))*.65+field(x*2.7-vec2(.018*t,.011*t))*.26+field(x*6.5+.015*t)*.09;
}
vec3 mixTone(float u){
  return style==4.?mix(accent,secondary,smoothstep(-.65,.65,u)):accent;
}
`;
export const finish=`
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const skyShader=surfaceHeader+`
void main(){
  vec3 d=normalize(local);
  vec2 xz=normalize(d.xz+.000001);
  float h=d.y;
  float n=clouds(d.xz*.6+vec2(h*.77,h*2.)+.07*salt);
  float air=band(h,.074);
  float horizon=band(h,.022);
  float s=variant;
  vec3 c=sky*(.52+.8*n+.37*air);
  if(s==0.){
    vec3 col=mixTone(xz.x);
    c=sky*(.5+.58*air)+col*air*(style==1.?.036:.32);
    if(style==3.)c=sky*1.52;
  }else if(s==2.||s==5.||s==9.||s==12.||s==13.||s==17.||s==20.){
    vec3 sun=normalize(vec3(-.18,.065,-1.));
    if(s==17.)sun=normalize(vec3(.26,.021,-1.));
    if(s==20.)sun=normalize(vec3(-.175,.032,-1.));
    vec3 a=s==20.?secondary:accent;
    float bright=s==2.?1.4:s==9.?.62:s==12.?.47:s==20.?.065:.33;
    float edge=length(d-sun);
    float veil=smoothstep(.15,.83,n);
    c+=mix(a,secondary,.36)*(air+.62*horizon)*bright;
    c+=a*(.11+1.4*veil)*(.64*band(edge,.18)+2.2*band(edge,.045)+2.*band(edge,.009));
    c*=.64+.57*n;
    if(s==20.)c+=a*3.2*(1.-smoothstep(.007,.009,edge));
  }else if(s==14.||s==16.){
    c+=secondary*(air*.082+horizon*.27);
    vec2 p=vec2(atan(d.x,-d.z),h)*270.;
    float star=hash21(floor(p));
    if(star>.984)c+=vec3(.76,.87,1.)*pow(star,90.)*band(length(fract(p)-.5),.115);
    if(s==14.){
      float e=length(d-normalize(vec3(.015,.092,-1.)))-.081;
      vec3 corona=mix(secondary,accent,smoothstep(-.06,.08,d.x));
      c+=corona*(.27*band(e,.047)+.45*band(e,.012)+2.2*band(e,.0025)+4.*band(e,.0008))*(.4+n);
      c=mix(sky*.31+secondary*.034*band(e,.019),c,smoothstep(-.0012,.0002,e));
    }else{
      vec2 k=vec2(atan(xz.x,-xz.y),h);
      for(int j=0;j<4;j++){
        float i=float(j);
        float x=k.x+.044*i-.025*t+.15*k.y;
        float z=.039+.025*i+.037*cos(9.*x+i*1.76+t*.22)+.009*sin(25.*x+.25*i);
        float q=k.y-z;
        float ray=field(vec2(x*19.+k.y*.9,.05*t+i));
        float a=smoothstep(-.014,.002,q)*band(q,.026+.012*i);
        c+=mix(accent,secondary,.5+.48*sin(10.*x+1.5*i))*(.052+.35*ray)*a;
      }
    }
  }else{
    c+=mix(secondary,accent,.37)*(.022*air+.04*horizon);
  }
  if(s!=0.){
    float h0=-(cameraPosition.y+.012)/232.;
    float bank=band(h-h0,.029);
    c=mix(c,sky+mix(accent,secondary,.54)*(s==12.?.34:s==9.?.47:s==20.?.065:s==16.||s==17.||s==14.?.092:.056),max(bank*.83,1.-smoothstep(-.003,.014,h-h0)));
  }
  c+=vec3(hash21(d.xy*2071.)-.5)*.00095;
`+finish;

// Seamless, parameterized cyclorama with a broad radial foot. Surface normals
// are encoded by the radius of the turn, so the studio never reveals a horizon seam.
function cycle(){
  const points=[new T.Vector2(6,-.012)];
  for(let i=1;i<=20;i++){
    const a=i/20*Math.PI*.5;
    points.push(new T.Vector2(6+3*Math.sin(a),2.988-3*Math.cos(a)));
  }
  points.push(new T.Vector2(9,24));
  return new T.LatheGeometry(points,76);
}
const coveShader=surfaceHeader+`
void main(){
  vec3 d=normalize(world-cameraPosition);
  if(dot(world.xz,normalize(cameraPosition.xz+.00001))>3.)discard;
  float y=local.y;
  if(y<.003)discard;
  vec3 a=mixTone(local.x*.135);
  float width=style==1.?1.45:2.6;
  float wash=exp(-pow(abs(y-.55)/width,1.45));
  float s=style==1.?.084:style==2.?.47:style==4.?.31:.21;
  vec3 c=sky*(.78+.22*wash)+a*s*wash*(.31+.69*exp(-local.x*local.x*.009));
  if(style==3.)c=sky*(1.12+.32*wash);
  if(variant==1.)c=sky*.29+secondary*(.018+.12*wash*exp(-.054*local.x*local.x));
  c=mix(stone*.52,c,smoothstep(-.02,.52,y+.02));
  c+=(hash21(vec2(local.x+y,local.z-y)*160.)-.5)*.0015;
`+finish;

const floorShader=surfaceHeader+`
void main(){
  vec2 p=local.xz;
  float r=length(p);
  float x=p.x,y=p.y;
  float s=variant;
  vec3 base=stone;
  vec3 a=mixTone(x*.28);
  vec3 light=mix(secondary,a,.46);
  vec2 q=vec2(x+y*.44,y-x*.44);
  vec3 fine=texture2D(grain,p*.38).rgb;
  float grit=field(q*.111)*.49+field(p*.68)*.22+field(q*1.33)*.15+.14*fine.g;
  float pool=exp(-.065*(x*x+(y+1.5)*(y+1.5)));
  vec3 c=base*(.56+.44*pool);
  float halo=band(r-3.52*zoom,.38);
  if(s==0.){
    c=base*(.52+.46*pool)+a*(style==1.?.005:.036)*pool;
    if(style==3.)c=base*(.74+.45*pool);
  }else{
    float powder=field((q+fine.rr*.033)*vec2(.68,.53))*field(vec2(p.x-p.y,p.y+p.x)*vec2(.73,.41));
    c*=.33+1.01*grit+.54*powder;
    c+=light*.064*max(0.,powder-.18)*(.42+pool);
    c*=.967+.066*texture2D(grain,q*1.52).g;
    c+=light*.023*pool;
    if(s==1.)c+=a*.086*band(y+4.,1.95)*band(x,4.);
    if(s==2.)c+=a*.32*pool;
    if(s==3.)c+=a*.31*band(y+6.6,1.8);
    if(s==4.)c+=a*(.18*halo+.43*band(r-3.52*zoom,.078));
    if(s==5.){
      float beam=x-.62*y+1.;
      c+=a*.44*smoothstep(-2.,-.75,beam)*(1.-smoothstep(.6,1.18,beam))*mix(.65,1.4,grit);
    }
    if(s==6.||s==7.||s==11.||s==15.||s==18.){
      float edge=abs(x)-4.3;
      c+=mix(s==7.?secondary:a,a,smoothstep(-2.,2.,x))*.145*band(edge,.95)*(.3+.7*band(y+5.,3.));
    }
    if(s==8.||s==11.||s==16.||s==19.){
      c+=light*(.026+.074*grit)*smoothstep(2.,11.,r);
      if(s==8.||s==11.){
        vec2 st=p*2.2;
        float z=hash21(floor(st));
        float phase=fract(z+t*1.46);
        float rad=length(fract(st)-.5);
        c+=secondary*.082*band(rad-phase*.38,.027)*pow(1.-phase,2.)*haze;
      }
    }
    if(s==12.||s==13.)c+=secondary*(.068*pool+.038*halo);
    if(s==14.||s==9.)c+=secondary*.058*band(r-3.62,.21);
    if(s==17.)c+=a*.22*band(abs(x)-5.,.97);
    if(s==20.)c+=a*.19*band(y+6.,.8);
    if(s!=8.&&s!=9.&&s!=14.&&s!=16.&&s!=17.){
      vec2 tile=abs(fract(p*.38+.5)-.5);
      vec2 width=max(fwidth(p*.38),vec2(.0002));
      vec2 seam=1.-smoothstep(vec2(.0001),width+.00065,abs(tile-.5));
      c*=1.-.065*max(seam.x,seam.y);
    }
    float etched=band(r-3.46*zoom,.008)+band(r-3.5*zoom,.008);
    if(s==4.||s==11.||s==13.||s==15.)c*=1.-.36*etched;
    c+=sky*(mist*.8)*smoothstep(3.,16.,r);
  }
  if(s!=0.){
    float fog=clouds(q*vec2(.101,.078)+.051*salt);
    vec3 aerosol=mix(accent,secondary,.6);
    float air=smoothstep(2.7,7.95,r);
    c+=aerosol*(.054+mist*.13)*air*smoothstep(.3,.82,fog)*(1.-smoothstep(8.,22.,r));
    float gloss=(1.-roughness)*(.3+.7*grit);
    c+=light*.012*gloss*band(y+2.35,1.8);
    if(s==8.||s==11.||s==6.||s==15.||s==20.)c+=light*.031*band(abs(x)-3.72,.59)*gloss;
    if(s==16.||s==17.||s==14.)c+=light*.047*band(r-6.,1.4)*fog;
    if(s==12.||s==20.)c+=light*(s==12.?.23:.052)*smoothstep(5.,29.,r)*(.43+fog);
  }
  if(s==0.)c=mix(c,stone*.52,smoothstep(4.,6.,r));
  else c=mix(c,sky+light*(s==9.?.47:s==12.?.34:s==20.?.065:s==16.||s==17.||s==14.?.092:.056),smoothstep(8.,28.,r));
`+finish;
const seaShader=surfaceHeader+`
void main(){
  vec2 p=local.xz;
  float r=length(p),n=clouds(p*.083);
  float wave=sin(16.*r-t*2.+23.*n+2.*field(p*1.22))*(1.-smoothstep(.06,.24,fwidth(r)));
  vec3 c=stone*.26+secondary*(.021+.012*wave+.066*wave*wave*band(r-4.,1.6));
  if(variant==9.)c=mix(sky*.48,accent*.52,smoothstep(.18,.76,n))*(.62+.38*smoothstep(3.,5.,r));
  c=mix(c,sky+mix(accent,secondary,.54)*(variant==9.?.47:.092),smoothstep(6.,48.,r));
`+finish;

// World-space aerosol layers. The shells are sorted behind the subject and
// depth-tested, so a change of lens or crop does not stretch the mist.
const mistShader=surfaceHeader+`
void main(){
  if(dot(world.xz,normalize(cameraPosition.xz+.00001))>1.5)discard;
  float y=local.y;
  vec2 uv=vec2(local.x+local.z*.54,y);
  y+=.12*(clouds(uv*.47)-.5);
  float n=clouds(uv*vec2(.108,.34)+salt*.13);
  float a=band(y-.16,.24+mist*.83)*smoothstep(.26,.755,n)*(.044*mist+.195*haze);
  vec3 glow=mix(accent,secondary,.66);
  if(variant==9.||variant==12.)a*=2.6;
  if(variant==4.||variant==13.||variant==5.){
    float width=variant==5.?1.:2.1;
    float u=local.x+y*(variant==5.?1.5:.28);
    a+=haze*(.13+.33*n)*band(u,width)*smoothstep(0.,2.8,y);
  }
  if(variant==8.)a+=.12*haze*band(y,.22);
  gl_FragColor=vec4(glow,a*smoothstep(-.02,.24,y)*(1.-smoothstep(2.5,3.99,y)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function buildSpace(group,u,spec,coarse){
  const v=spec.variant;
  const mesh=(parent,geometry,shader,options={})=>{
    const material=new T.ShaderMaterial({vertexShader,fragmentShader:shader,uniforms:u,side:T.DoubleSide,...options});
    const m=new T.Mesh(geometry,material);
    parent.add(m);return m;
  };
  const backdrop=mesh(group,new T.SphereGeometry(102,32,14),skyShader,{side:T.BackSide,depthWrite:false});
  backdrop.userData.isBackdrop=true;backdrop.renderOrder=-9999;
  backdrop.material.userData.ownedTextures=[u.grain.value];
  const receiver=new T.Group();receiver.name='Floor & shadow catcher';group.add(receiver);
  const plinth=v===9||v===14;
  const radius=plinth?3.62:0;
  let cove;
  if(v===0||v===1){cove=mesh(group,cycle(),coveShader);cove.userData.isBackdrop=true;}
  const ground=()=> (plinth?new T.CircleGeometry(radius,192):new T.PlaneGeometry(142,142,10,10)).rotateX(-Math.PI/2);
  const floor=mesh(receiver,ground(),floorShader,{side:T.FrontSide});
  floor.position.y=-.012;
  const shadow=new T.Mesh(ground(),new T.ShadowMaterial({opacity:.34,depthWrite:false,fog:false}));
  shadow.position.y=-.01188;shadow.renderOrder=1;shadow.receiveShadow=true;receiver.add(shadow);
  if(plinth){
    const deck=new T.Mesh(new T.CylinderGeometry(radius,radius-.026,.37,160,1,true),new T.MeshStandardMaterial({color:0x282630,metalness:.65,roughness:.36}));
    deck.position.y=-.197;receiver.add(deck);
    mesh(receiver,new T.PlaneGeometry(140,140).rotateX(-Math.PI/2),seaShader).position.y=-.36;
  }
  const banks=new T.Group();group.add(banks);
  if(v)for(const r of coarse?[5.5]:[4.72,7.8]){
    const fog=mesh(banks,new T.CylinderGeometry(r,r,4.6,60,1,true).translate(0,1.7,0),mistShader,
      {transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending});
    fog.renderOrder=3;
  }
  return {backdrop,banks,receiver,reflectionRadius:radius,cove};
}
