// Regenerate the two small alpha masks with node scripts/feather.mjs.
// The grain belongs to the transition, never to the renderer or the flat panel.
import {deflateSync,crc32} from 'node:zlib';
import {writeFileSync} from 'node:fs';
const word=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b;};
const chunk=(tag,body)=>{
  const bytes=Buffer.concat([Buffer.from(tag),body]);
  return Buffer.concat([word(body.length),bytes,word(crc32(bytes))]);
};
function mask(side){
  const [width,height]=side?[300,176]:[176,156];
  const stride=1+2*width, buf=Buffer.alloc(stride*height);
  let seed=81257;
  const noise=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)-.5;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const t=Math.max(0,Math.min(1,((side?x:y)-2)/((side?width:height)-5)));
    const f=t*t*t*(t*(t*6-15)+10);
    // Triangular dither, tapered into both end stops. No seams at the join.
    const delta=(noise()+noise())*4.4*Math.sqrt(4*f*(1-f));
    buf[stride*y+2*x+2]=Math.max(0,Math.min(255,Math.round(255*f+delta)));
  }
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR',Buffer.concat([word(width),word(height),Buffer.from([8,4,0,0,0])])),
    chunk('IDAT',deflateSync(buf,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
for(const side of [true,false]){
  writeFileSync(new URL('../src/feather-'+(side?'side':'bottom')+'.png',import.meta.url),mask(side));
}
