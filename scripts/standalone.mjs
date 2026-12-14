// Secondary output for local reviews. Vercel keeps its own split, cacheable build.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const read = name => readFile(name, 'utf8');
const inline = async (name, type) =>
  `data:${type};base64,${(await readFile(name)).toString('base64')}`;
const template = await read('index.html');
const title = template.match(/<title>([^<]+)<\/title>/)[1];
const version = title.match(/V\d+/)[0];
const {output} = await build({
  configFile: false, base: '/', assetsInclude:['**/*.hdr'], plugins:[react()],
  build: {
    target: 'es2022', write: false, copyPublicDir: false, modulePreload: false,
    cssCodeSplit: false, assetsInlineLimit: 2_000_000,
    rollupOptions: {input: 'src/main.jsx', output: {inlineDynamicImports:true}}
  }
});
const chunks=output.filter(f=>f.type==='chunk');
const assets=output.filter(f=>f.type==='asset');
if(chunks.length!==1||assets.length!==1||!assets[0].fileName.endsWith('.css')){
  throw Error('Expected one script and one stylesheet. Check the asset inlining limit.');
}
let js=chunks[0].code;
let css=String(assets[0].source);
const icon=await inline('public/assets/memento-icon.svg','image/svg+xml');
for(const [name,url] of Object.entries({
  'memento.svg': await inline('public/assets/memento.svg','image/svg+xml'),
  'memento-icon.svg':icon,
  'studio-fallback.webp':await inline('public/assets/studio-fallback.webp','image/webp'),
  'studio-fallback-mobile.webp':await inline('public/assets/studio-fallback-mobile.webp','image/webp')
})){
  js=js.replaceAll('/assets/'+name,url);
  css=css.replaceAll('/assets/'+name,url);
}
js=js.replaceAll(/(["'])\/models\/demo\.glb\1/g,'__pvModelURL');
if(!js.includes('__pvModelURL') || /(?:^|["'\x60(=\s])\/(?:assets|models)\/[\w-]+\./.test(js+css)){
  throw Error('Local paths remain in the offline build.');
}
const credits=await Promise.all(['licenses/MODEL.md','licenses/ONLINE.md','licenses/EXTRA.md','licenses/HDRI.md','licenses/MEDIABUNNY.txt','licenses/PHOSPHOR.txt','licenses/INTER.txt',
  'licenses/MICHROMA.txt','licenses/THREE.txt','node_modules/react/LICENSE','node_modules/react-dom/LICENSE'].map(read));
const model=gzipSync(await readFile('public/models/demo.glb'),{level:9}).toString('base64');
const escapeScript=s=>s.replace(/<\/script/gi,'<\\/script');
const html=`<!doctype html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#070809">
<link rel="icon" href="${icon}">
<title>${title}</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script id="credits" type="text/plain">${escapeScript(credits.join('\n\n'))}</script>
<script id="productvis-glb" type="application/octet-stream">${model}</script>
<script type="module">
const __pvModelURL=await (async()=>{
  const tag=document.getElementById('productvis-glb');
  const data=atob(tag.textContent.trim());
  tag.remove();
  const bytes=new Uint8Array(data.length);
  for(let i=0;i<bytes.length;i++)bytes[i]=data.charCodeAt(i);
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const model=await new Response(stream).blob();
  return URL.createObjectURL(model);
})();
${escapeScript(js)}
</script>
</body>
</html>`;
await mkdir('dist',{recursive:true});
await writeFile('dist/ProductVis-'+version+'.html',html);
console.log('Offline HTML saved as dist/ProductVis-'+version+'.html');
