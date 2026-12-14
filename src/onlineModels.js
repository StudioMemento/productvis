import additions from './imports.json' with {type:'json'};
import models from './models.json' with {type:'json'};

const revision='e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea';
const repository='KhronosGroup/glTF-Sample-Assets';
const samples=models.map(m=>({...m,provider:'Khronos',
  src:`https://raw.githubusercontent.com/${repository}/${revision}/Models/${m.id}/glTF-Binary/${m.id}.glb`,
  source:`https://github.com/${repository}/tree/${revision}/Models/${m.id}`,
  terms:m.license==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':'https://creativecommons.org/licenses/by/4.0/'
}));
export const MODELS=[...samples,...additions.map(m=>({...m,terms:'https://creativecommons.org/publicdomain/zero/1.0/'}))];
export const findModel=id=>MODELS.find(m=>m.id===id);
export const thumbnail=id=>typeof document==='undefined'?id:new URL(`./previews/${id}.webp`,import.meta.url).href;
export const sizeLabel=bytes=>(bytes/1000000).toFixed(1).replace('.',',')+' MB';
export const matchModels=(query,category,provider="Tutte")=>MODELS.filter(m=>(provider==="Tutte"||provider===m.provider)&&(category==='Tutti'||m.category===category)&&
  query.trim().toLowerCase().split(/\s+/).every(word=>[m.provider,m.name,m.tags,m.category,m.author,m.id,m.license].join(' ').toLowerCase().includes(word)));

// Only fetch the listed resources. URIs inside a glTF can look up those bytes,
// never trigger an additional request. The stored project remains self-contained.
async function readPart(item,signal,request,advance){
  const failed=()=>Error('Il file ricevuto è incompleto o diverso da quello in catalogo.');
  signal?.throwIfAborted();
  const response=await request(item.src,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Modello non disponibile al momento. Riprova tra poco.');
  let bytes;
  if(response.body){
    const reader=response.body.getReader();
    bytes=new Uint8Array(item.bytes);
    let offset=0;
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      if(offset+value.length>item.bytes){await reader.cancel();throw failed();}
      bytes.set(value,offset);offset+=value.length;
      advance(value.length);
    }
    if(offset!==item.bytes)throw failed();
  }else bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.length!==item.bytes)throw failed();
  if(globalThis.crypto?.subtle){
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    const hex=Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('');
    if(hex!==item.sha256)throw failed();
  }
  return bytes;
}
const align=value=>Math.ceil(value/4)*4;
const magic=0x46546c67;
export function packGLB(parts){
  const main=parts.get('main'),view=new DataView(main.buffer,main.byteOffset,main.byteLength);
  const binary=view.getUint32(0,true)===magic, length=binary?view.getUint32(12,true):0;
  const source=binary?main.subarray(20,20+length):main;
  const doc=JSON.parse(new TextDecoder().decode(source));
  if(doc?.asset?.version!=='2.0'||doc.buffers?.length!==1)throw Error('Struttura glTF non supportata.');
  const buffer=doc.buffers[0];
  const geometry=binary?main.subarray(28+length,28+length+buffer.byteLength):parts.get(buffer.uri);
  if(!geometry||geometry.length!==buffer.byteLength)throw Error('Geometria incompleta.');
  const chunks=[{offset:0,data:geometry}];
  let total=align(geometry.byteLength);
  for(const image of doc.images||[]){
    if(image.uri===undefined)continue;
    const data=parts.get(image.uri);
    if(!data)throw Error('Texture mancante.');
    image.mimeType=image.mimeType||(/\.png$/i.test(image.uri)?'image/png':'image/jpeg');
    delete image.uri;
    image.bufferView=doc.bufferViews.length;
    doc.bufferViews.push({buffer:0,byteOffset:total,byteLength:data.byteLength});
    chunks.push({offset:total,data});
    total+=align(data.byteLength);
  }
  doc.buffers=[{byteLength:total}];
  const json=new TextEncoder().encode(JSON.stringify(doc)),size=align(json.byteLength);
  const output=new Uint8Array(28+size+total),head=new DataView(output.buffer);
  [magic,2,output.byteLength,size,0x4e4f534a].forEach((value,i)=>head.setUint32(i*4,value,true));
  output.fill(32,20,20+size);output.set(json,20);
  head.setUint32(20+size,total,true);head.setUint32(24+size,0x004e4942,true);
  for(const {offset,data} of chunks)output.set(data,28+size+offset);
  return output.buffer;
}
export async function fetchModel(id,{signal,progress=()=>{},request=fetch}={}){
  const item=findModel(id);
  if(!item)throw Error('Modello fuori catalogo.');
  signal?.throwIfAborted();
  const controller=new AbortController(),cancel=()=>controller.abort();
  signal?.addEventListener('abort',cancel,{once:true});
  const tasks=item.parts||[item],parts=new Map();
  let idx=0,bytes=0;
  async function worker(){
    while(idx<tasks.length){
      const part=tasks[idx++];
      const data=await readPart(part,controller.signal,request,n=>{bytes+=n;progress(Math.round(89*bytes/item.bytes));});
      parts.set(part.key||'main',data);
    }
  }
  try{
    await Promise.all(Array.from({length:Math.min(tasks.length,4)},worker));
    signal?.throwIfAborted();
    const result=item.parts?packGLB(parts):parts.get('main').buffer;
    if(new DataView(result).getUint32(0,true)!==magic)throw Error('Il file ricevuto è incompleto o diverso da quello in catalogo.');
    progress(92);return result;
  }finally{controller.abort();signal?.removeEventListener('abort',cancel);}
}
