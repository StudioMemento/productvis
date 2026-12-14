// Calibrated cyclorama and ray/plane intersection. The horizon anchor is
// the projected contact point, not the centre of the browser (lens shift).
export const backVertex=`
  uniform vec2 framing;
  varying vec2 ndc;
  varying vec2 origin;
  varying vec3 vRay;
  varying vec2 axis;
  varying float aspect;
  void main(){
    ndc=position.xy;
    vec4 projected=projectionMatrix*viewMatrix*vec4(0.,0.,0.,1.);
    origin=projected.xy/max(.01,projected.w);
    axis=-projectionMatrix[2].xy;
    aspect=projectionMatrix[1][1]/projectionMatrix[0][0]*framing.y/framing.x;
    vec2 p=(ndc-axis)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    vRay=vec3(p,-1.)*mat3(viewMatrix);
    gl_Position=vec4(ndc,.99999,1.);
  }`;

export const backFragment=`
  uniform sampler2D plate, grain;
  uniform vec3 sky, accent, secondary, stone, skyGain, groundGain;
  uniform float platform, t, mode, haze, mist, pivot, style, hasImage, roughness, reach, rise, salt, zoom, performanceLevel;
  uniform vec2 framing;
  varying vec2 ndc; varying vec2 origin; varying vec3 vRay; varying vec2 axis; varying float aspect;
  float sq(float x){return x*x;}
  float noise(vec2 p){return texture2D(grain,p).r;}
  float dither(vec2 v){return fract(52.982*.999*fract(dot(v,vec2(.06711056,.00583715))));}
  void main(){
    vec3 ray=normalize(vRay);
    float pitch=clamp(viewMatrix[1][2],-.2,1.);
    float yaw=atan(viewMatrix[0][2],viewMatrix[2][2]);
    // Image stays uniformly scaled. For portrait crops extend the near floor
    // and the upper cove, never squeeze a circle into an ellipse.
    float fullWidth=aspect/1.7777778;
    float scale=clamp(.895/max(.9,fullWidth),.13,1.02);
    scale=max(scale,.475/fullWidth)/max(.84,zoom);
    vec2 shift=clamp((origin-axis)*framing,vec2(-.65),vec2(.65));
    vec2 xy=((ndc-axis)*framing-.91*shift)*.5*scale*vec2(fullWidth,1.);
    xy.y+=platform*.022;
    float tilt=smoothstep(.24,.56,pitch);
    vec2 p=vec2(.5,1.-pivot)+xy;
    if(mode==6.||mode==8.)p.y-=.036;
    p.y-=.21*tilt;
    float edgeFade=smoothstep(.90,1.065,p.y);
    if(p.y>.93) p.y=.93+.069*(1.-exp(-14.49*(p.y-.93)));
    float lateral=sin(yaw-.59)*(.035+.045*max(0.,1.-fullWidth));
    p.x+=lateral;
    float planeDistance=clamp((cameraPosition.y+.012)/max(.0001,-ray.y),.1,140.);
    vec3 ground=cameraPosition+planeDistance*ray;
    float r=length(ground.xz);
    float plane=(1.-smoothstep(4.5,15.,r))*smoothstep(.0,.04,-ray.y);
    float detail=noise(ground.xz*.19)*.65+noise(ground.zx*.62)*.35;
    float speck=texture2D(grain,ground.xz*.9).g;
    float footprint=exp(-.045*r*r)*plane;
    float floorShade=1.+roughness*(.38*(detail-.5)+.22*(speck-.5));
    float pool=.45+.55*exp(-.04*r*r);
    vec3 floorLight=(stone*.5+.035*(accent+secondary))*pool*floorShade;
    float edgeLight=exp(-sq((xy.y-.12)/.12)-sq(xy.x/.55));
    float contact=exp(-sq(r/2.95));
    vec3 base;
    if(hasImage>.5){
      // Soft film toe and shoulder before the shared ACES output pass.
      vec2 uv;
      uv.x=1.-abs(mod(p.x,2.)-1.);
      uv.y=clamp(p.y,.083,.998);
      vec3 image=texture2D(plate,uv).rgb;
      float farPlane=smoothstep(.06,.18,xy.y);
      vec3 gain=mix(groundGain,skyGain,farPlane);
      base=image*(.72+image*image*1.65)*gain;
      base*=mix(1.,floorShade,plane);
      float extend=1.-smoothstep(.085,.225,p.y);
      vec3 highSurface=floorLight*(.55+.45*footprint);
      if(tilt>.001){
        float band=r-3.78*zoom;
        vec2 brushed=ground.xz*vec2(.25,1.4);
        float mottling=noise(brushed)*.4+noise(ground.xz*.52)*.5+speck*.1;
        highSurface*=.48+mottling;
        highSurface+=secondary*exp(-sq((ground.x-1.6)*.52)-sq((ground.y+ground.z+2.6)*.21))*.083*mottling;
        float rim=exp(-abs(band)*6.)*.115+1.24*(1.-smoothstep(.007,.018+fwidth(r),abs(band)));
        highSurface+=accent*platform*rim;
      }
      base=mix(base,highSurface,max(extend,tilt));
      base=mix(base,sky*.48,edgeFade*(1.-tilt));
      image*=(1.-extend)*(1.-edgeFade)*(1.-tilt);
      base*=1.-.24*contact;
      // Light reflected from the world-space floor at the foot of the model.
      base+=.014*footprint*accent*floorShade;
      if(mode==4.){
        float pulse=.5+.5*sin(p.x*19.+noise(vec2(p.x*1.4,p.y*.82)) * 6.+t*.84);
        base+=smoothstep(.55,.88,p.y)*pulse*haze*image.g*accent*.42;
      }
      if(mode==5.){
        float window=exp(-sq((p.x-.23-.4*(.77-p.y))/.115));
        float striation=noise(vec2(1.9*(p.x+.4*p.y)+t*.008,p.y*.068));
        base+=haze*accent*window*striation*.33;
      }
      if(mode==6.){
        float ripple=sin(93.*p.y+noise(ground.xz*.08+vec2(.01*t,0.))*6.+t);
        base+=accent*max(0.,ripple)*smoothstep(3.,6.,r)*image.r*.28*(1.-smoothstep(.15,.40,p.y));
      }
      if(mode==7.){
        base+=image*secondary*.6*pow(max(0.,cos(p.x*33.+t*.9)),8.);
      }
      if(mode==3.)base+=.14*image*accent*pow(max(0.,cos(p.x*15.+t*2.7)),6.);
      if(mode==2.)base+=.065*image.r*accent*(sin(1.72*t)+sin(2.42*t))*.5;
    }else{
      // Four seamless studio sweeps. Reflection and shadow are separate passes.
      float u=xy.x*.94;
      float h=xy.y-.12-tilt*.46;
      float band=exp(-sq((h-.005)/.115)-sq(u/.46));
      float wash=exp(-sq((h-.285)/.43)-sq(u/.66));
      float run=exp(-sq((h+.055)/.105)-sq(u/.34));
      float groundMask=1.-smoothstep(-.15,.036,h);
      vec3 floorColor=(stone*.74+vec3(.022))*floorShade;
      base=sky*(.25+.75*wash)+accent*(.09*band+.009*wash);
      if(style==2.){
        base=sky*.18+accent*(1.2*wash*smoothstep(-.2,.26,h)+.025*band);
        floorColor+=accent*.11*exp(-sq(u/.55));
      }
      if(style==3.){
        base=sky*(.67+1.3*wash+.96*band);
        floorColor=stone*(.79+.18*pool)*floorShade;
      }
      if(style==4.){
        vec3 gel=mix(accent,secondary,smoothstep(-.29,.29,u));
        base=sky+.032*gel*wash+.11*gel*band;
        floorColor+=gel*.086;
      }
      base=mix(base,floorColor*(.42+.58*pool),max(groundMask,tilt));
      base+=run*mix(secondary,accent,.5)*(style==3.?.17:.092)*floorShade;
      base*=1.-.53*contact;
    }
    // Integrate forward-scattered light behind the clear product corridor.
    // Sampling positions are world coordinates, so the mist has parallax.
    if(haze>.001){
      float z=dot(-cameraPosition,ray);
      float volume=0.;
      float phase=dither(gl_FragCoord.xy);
      for(int i=0;i<8;i++){
        if(float(i)>=performanceLevel)break;
        float d=z+2.35+(float(i)+phase)*10./performanceLevel;
        vec3 q=cameraPosition+d*ray;
        float vertical=exp(-abs(q.y-.23)*2.1/rise);
        vec2 drift=vec2(.018,-.012)*t+salt*.17;
        float n=noise(q.xz*.104+drift+q.y*.051);
        float b=noise(q.zx*.238-drift*.67+vec2(0.,q.y*.25));
        float billow=smoothstep(.22,.85,.67*n+.33*b);
        volume+=vertical*billow*step(d,planeDistance)*smoothstep(2.5,4.7,length(q.xz));
      }
      volume/=performanceLevel;
      vec3 smoke=mix(secondary,accent,.28);
      base+=smoke*volume*haze*(mode==8.?.8:.38);
    }
    float veil=mist*(.11+.13*edgeLight)*(1.-.94*plane);
    base=mix(base,sky*.63+secondary*.048,veil);
    base+=max(.009,dot(base,vec3(.25,.6,.15)))*.014*(dither(gl_FragCoord.xy)-.5);
    gl_FragColor=vec4(max(vec3(.00008),base),1.);
  }`;
