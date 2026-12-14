import {BufferTarget, CanvasSource, Mp4OutputFormat, Output, WebMOutputFormat, canEncodeVideo, QUALITY_HIGH} from 'mediabunny';

// The clock is the frame number. Backpressure from the GPU or encoder changes
// render time but never the camera trajectory, effect phase or sample count.
export async function renderTimeline({fps,duration,signal,onProgress},renderFrame,writeFrame,yieldUI) {
  const count=Math.round(duration*fps);
  for(let i=0;i<count;i++){
    signal?.throwIfAborted();
    if(globalThis.document?.hidden)throw Error('Per esportare la clip mantieni visibile la scheda.');
    const time=i/fps;
    renderFrame(time);
    await writeFrame(time,1/fps);
    onProgress?.((i+1)/count);
    if(i%2===0&&yieldUI)await yieldUI();
  }
  signal?.throwIfAborted();
  return count;
}

export async function encodeFrames(canvas,renderFrame,settings,options){
  const {width,height,fps}=settings;
  const {signal,onProgress}=options;
  const request={width,height,frameRate:fps,quality:QUALITY_HIGH};
  let codec;
  for(const candidate of ['avc','vp9','vp8']){
    signal?.throwIfAborted();
    if(await canEncodeVideo(candidate,request).catch(()=>false)){
      codec=candidate;break;
    }
  }
  if(!codec)throw Error('Codifica per frame non disponibile. Prova la modalità Tempo reale.');
  if(canvas.width!==width||canvas.height!==height)throw Error('Risoluzione non disponibile. Prova a 720p.');
  const mp4=codec==='avc',extension=mp4?'mp4':'webm';
  const output=new Output({
    format:mp4?new Mp4OutputFormat({fastStart:'in-memory'}):new WebMOutputFormat(),
    target:new BufferTarget()
  });
  const source=new CanvasSource(canvas,{codec,quality:QUALITY_HIGH,keyFrameInterval:2});
  output.addVideoTrack(source,{frameRate:fps});
  try{
    await output.start();
    await renderTimeline({...settings,signal,onProgress},renderFrame,
      (timestamp,duration)=>source.add(timestamp,duration),
      ()=>new Promise(resolve=>setTimeout(resolve,0)));
    await output.finalize();
    signal?.throwIfAborted();
    if(!output.target.buffer?.byteLength)throw Error('Clip vuota. Riprova in Tempo reale.');
    const blob=new Blob([output.target.buffer],{type:'video/'+extension});
    return {blob,extension,...settings};
  }catch(error){
    if(output.state!=='finalized')await output.cancel().catch(()=>{});
    if(error.name==='AbortError'||error.message.includes('mantieni visibile'))throw error;
    throw Error('Codifica interrotta. Riprova a 720p o scegli Tempo reale.');
  }
}
