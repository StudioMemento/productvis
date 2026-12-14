import models from './models.json' with {type:'json'};

const revision='e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea';
const repository='KhronosGroup/glTF-Sample-Assets';
export const MODELS=models.map(m=>({...m,
  src:`https://raw.githubusercontent.com/${repository}/${revision}/Models/${m.id}/glTF-Binary/${m.id}.glb`,
  source:`https://github.com/${repository}/tree/${revision}/Models/${m.id}`,
  terms:m.license==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':'https://creativecommons.org/licenses/by/4.0/'
}));
export const findModel=id=>MODELS.find(m=>m.id===id);
export const thumbnail=id=>typeof document==='undefined'?id:new URL(`./previews/${id}.webp`,import.meta.url).href;
export const sizeLabel=bytes=>(bytes/1000000).toFixed(1).replace('.',',')+' MB';
export const matchModels=(query,category)=>MODELS.filter(m=>(category==='Tutti'||m.category===category)&&
  query.trim().toLowerCase().split(/\s+/).every(word=>[m.name,m.tags,m.category,m.author,m.id,m.license].join(' ').toLowerCase().includes(word)));

// One request to a fixed repository revision, only on explicit selection.
// A project saves the original binary, never a remote URL or an expiring token.
export async function fetchModel(id,{signal,progress=()=>{},request=fetch}={}){
  const item=findModel(id);
  if(!item)throw Error('Modello fuori catalogo.');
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
      progress(Math.round(89*offset/item.bytes));
    }
    if(offset!==item.bytes)throw failed();
  }else bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.length!==item.bytes||new DataView(bytes.buffer).getUint32(0,true)!==0x46546c67)throw failed();
  if(globalThis.crypto?.subtle){
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    const hex=Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('');
    if(hex!==item.sha256)throw failed();
  }
  signal?.throwIfAborted();progress(92);
  return bytes.buffer;
}
