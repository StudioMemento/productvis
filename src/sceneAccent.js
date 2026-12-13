// Adapt only the interface to the stage's accent. Keep a legible floor for dark
// and saturated colours. UI settings never get written back to the renderer.
export function sceneAccent(hex){
  if(!/^#[\da-f]{6}$/i.test(hex))return '#ffcca0';
  const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
  const hi=Math.max(...rgb),lo=Math.min(...rgb);
  if(hi-lo<12)return '#e8e9eb';
  const light=rgb.map(v=>v*255/hi);
  const mix=Math.max(.31, Math.min(.69,(156-Math.min(...light))/(255-Math.min(...light))));
  return '#'+light.map(v=>Math.round(v+(255-v)*mix).toString(16).padStart(2,'0')).join('');
}
