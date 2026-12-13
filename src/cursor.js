// Vector cursors stay on the system pointer plane, even while the GPU renders
// a slow frame. The hotspot of every variant is the exact hit-test position.
const cross='M16 3V9M16 23V29M3 16H9M23 16H29';
const paths={
  rest:'M7 16a9 9 0 1 1 18 0a9 9 0 1 1-18 0Z',
  action:'M9 16a7 7 0 0 1 7-7M23 16a7 7 0 0 1-7 7',
  surface:'M5 13V9L9 5H13M27 19V23L23 27H19M19 5H27V13M13 27H5V19',
  orbit:'M6 17A10 10 0 0 1 24 10M24 5V10H19M26 15A10 10 0 0 1 8 22M8 27V22H13',
  focus:cross+'M12 16a4 4 0 1 1 8 0a4 4 0 1 1-8 0Z',
  vertical:'M11 10L16 5L21 10M11 22L16 27L21 22',
  horizontal:'M10 11L5 16L10 21M22 11L27 16L22 21'
};
function cursor(path,color,radius){
  const shape=`<path d="${path}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><g stroke="#060607" stroke-opacity=".68" stroke-width="3">${shape}</g><g stroke="${color}" stroke-width="1.35">${shape}</g><circle cx="16" cy="16" r="${radius}" fill="${color}" stroke="#0a0a0a" stroke-width=".85"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 16 16`;
}
let key,cached;
export function cursorStyles(accent){
  if(key!==accent){
    key=accent;
    cached=Object.fromEntries(Object.entries(paths).map(([name,d])=>[
      '--pointer-'+name,cursor(d,name==='rest'?'#fafafa':accent,name==='action'?3:1.9)
    ]));
  }
  return cached;
}
