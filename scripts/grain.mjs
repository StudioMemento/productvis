// Generate both lossless tiles used in the mask ramps and final colour.
// A high-pass kernel removes low-frequency clumps and wraps at tile edges.
import {deflateSync,crc32} from 'node:zlib';
import {writeFileSync} from 'node:fs';
const word=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b;};
const chunk=(tag,body)=>{
  const bytes=Buffer.concat([Buffer.from(tag),body]);
  return Buffer.concat([word(body.length),bytes,word(crc32(bytes))]);
};
function tile(mask){
  const width=192,height=192,stride=1+2*width,buf=Buffer.alloc(stride*height);
  let seed=81257;
  const noise=Float32Array.from({length:width*height},()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296-.5;
  });
  const at=(x,y)=>noise[(y+height)%height*width+(x+width)%width];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const v=at(x,y)-(at(x-1,y)+at(x+1,y)+at(x,y-1)+at(x,y+1))*.25;
    buf[stride*y+2*x+1]=mask||v>0?255:0;
    buf[stride*y+2*x+2]=mask?
      Math.max(0,Math.min(128,Math.round(128*(.5+v*.9)))):
      Math.min(4,Math.round(6*Math.abs(v)));
  }
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR',Buffer.concat([word(width),word(height),Buffer.from([8,4,0,0,0])])),
    chunk('IDAT',deflateSync(buf,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
writeFileSync(new URL('../src/grain.png',import.meta.url),tile(false));
writeFileSync(new URL('../src/blur-grain.png',import.meta.url),tile(true));
