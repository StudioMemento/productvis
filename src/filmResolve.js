import {Vector2} from 'three';

// Thin highlights on metallic edges can be much brighter than the tone-map
// white point, even when geometry MSAA is enabled. Resolve high-contrast
// neighbours in a bounded working range, before the final display transform.
// This runs inside OutputPass, without allocating an additional HDR target.
export function filmResolve(pass) {
  const pitch=pass.uniforms.pvPitch={value:new Vector2()};
  pass.uniforms.pvSmooth={value:0};
  pass.setSize=(width,height)=>pitch.value.set(1/width,1/height);
  pass.material.fragmentShader=pass.material.fragmentShader.replace('varying vec2 vUv;',`
    varying vec2 vUv;
    uniform vec2 pvPitch;
    uniform float pvSmooth;
    float pvPeak(vec3 c){return max(max(c.x,c.y),c.z);}
    vec3 pvBound(vec3 c){return c/(1.+pvPeak(c));}
    float pvLight(vec3 c){return sqrt(max(0.,dot(c,vec3(.23,.64,.13))));}
    vec3 pvResolve(vec3 source){
      vec3 c=pvBound(source);
      vec2 dx=vec2(pvPitch.x,0.),dy=vec2(0.,pvPitch.y);
      vec3 w=pvBound(texture2D(tDiffuse,vUv-dx).rgb);
      vec3 e=pvBound(texture2D(tDiffuse,vUv+dx).rgb);
      vec3 n=pvBound(texture2D(tDiffuse,vUv+dy).rgb);
      vec3 s=pvBound(texture2D(tDiffuse,vUv-dy).rgb);
      vec4 l=vec4(pvLight(w),pvLight(e),pvLight(n),pvLight(s));
      float m=pvLight(c);
      float hi=max(m,max(max(l.r,l.g),max(l.b,l.a)));
      float lo=min(m,min(min(l.r,l.g),min(l.b,l.a)));
      float strength=smoothstep(.072,.245,hi-lo)*pvSmooth;
      if(strength<.001)return source;
      vec2 tangent=vec2(l.z-l.w,l.x-l.y);
      tangent*=.88*pvPitch/max(.1,max(abs(tangent.x),abs(tangent.y)));
      vec3 along=.5*(pvBound(texture2D(tDiffuse,vUv-tangent).rgb)+pvBound(texture2D(tDiffuse,vUv+tangent).rgb));
      vec3 avg=.25*(n+s+w+e);
      float isolated=smoothstep(.1,.45,abs(m-.25*dot(l,vec4(1.))));
      vec3 blend=mix(c,along,.59*strength);
      blend=mix(blend,avg,(.11+.28*isolated)*strength);
      return blend/max(.0001,1.-pvPeak(blend));
    }`).replace('gl_FragColor = texture2D( tDiffuse, vUv );',`
      gl_FragColor = texture2D( tDiffuse, vUv );
      if(pvSmooth>.0)gl_FragColor.rgb=pvResolve(gl_FragColor.rgb);`);
  return pass;
}
