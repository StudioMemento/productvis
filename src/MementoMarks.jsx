import {useId} from 'react';

// Each axis is a single compound path. Its silhouette is identical in the
// inspector and in the cut-out of the quick control (including interior holes).
const plate='M7 0H36V29L29 36H0V7Z';
const marks={
  mat: 'M4 11 16 5H20L32 11 20 17H16Z '+
       'M4 15 16 21H20L32 15V20L20 26H16L4 20Z '+
       'M4 23 16 29H20L32 23V27L20 33H16L4 27Z',
  env: 'M3 28 15 7 27 28Z M10 21 15 12.5 19.5 20.5 14.8 18Z '+
       'M22 15.5 24 12 33 28H29Z M23 4H27L29 6V9L27 11H23L21 9V6Z',
  light: 'M15 11H21L25 15V21L21 25H15L11 21V15Z '+
         'M16.5 3H19.5V9H16.5Z M16.5 27H19.5V33H16.5Z '+
         'M3 16.5H9V19.5H3Z M27 16.5H33V19.5H27Z '+
         'M6 8.5 8.5 6 13 10.5 10.5 13Z M23 25.5 25.5 23 30 27.5 27.5 30Z '+
         'M23 10.5 27.5 6 30 8.5 25.5 13Z M6 27.5 10.5 23 13 25.5 8.5 30Z',
  cam: 'M4 13 7 10H11L14 6H22L25 10H32V26L29 29H4Z '+
       'M15 12H21L25 16V22L21 26H15L11 22V16Z '+
       'M16 15H20L22 17V21L20 23H16L14 21V17Z M26 12H30V14H26Z',
  fx: 'M3 29 14 7H18.5L7.5 29Z M10 29 21 7H25.5L14.5 29Z '+
      'M17 29 21 21 23.5 25 21.5 29Z M27.5 10 29.5 15 34 17 29.5 19 27.5 24 25.5 19 22 17 25.5 15Z'
};
const glint=(x,y,r)=>{
  const k=.195*r;
  return `M${x} ${y-r} Q${x+k} ${y-k} ${x+r} ${y} Q${x+k} ${y+k} ${x} ${y+r} Q${x-k} ${y+k} ${x-r} ${y} Q${x-k} ${y-k} ${x} ${y-r}Z`;
};
// Separate the satellite from the amount so it stays optically stable.
const star='M15 4C16.9 13.7 20.5 18.1 30 20C20.5 21.9 16.9 26.3 15 36C13.1 26.3 9.5 21.9 0 20C9.5 18.1 13.1 13.7 15 4Z';
const satellite=glint(30,6,5.75);
export function AxisMark({kind,value}){
  const id='delta-'+useId();
  const shape=kind==='global'?star+satellite:marks[kind];
  if(value===undefined){
    return <svg className="axis-mark" data-mark={kind} aria-hidden="true" focusable="false"
      viewBox={kind==='global'?'-2 -2 40 40':'2 2 32 32'} fill="currentColor">
      <path d={shape} fillRule="evenodd"/>
    </svg>;
  }
  const level=Math.max(0,Math.min(100,value));
  if(kind==='global'){
    const fillTop=4+32*(100-level)/100;
    return <svg className="axis-mark" data-mark="global" aria-hidden="true" focusable="false" viewBox="-2 -2 40 40">
      <defs>
        <clipPath id={id}><path d={star}/></clipPath>
        <linearGradient id={id+'-fill'} x2="0" y2="1">
          <stop stopColor="currentColor"/><stop offset="1" stopColor="currentColor" stopOpacity=".84"/>
        </linearGradient>
      </defs>
      <path className="spark-shadow" d={shape}/>
      <path className="spark-base" d={star}/>
      <g clipPath={`url(#${id})`}>
        <rect x={0} width={30} y={fillTop} height={32*level/100} fill={`url(#${id}-fill)`}/>
      </g>
      <path className="spark-outline" d={star}/>
      <path className="spark-satellite" d={satellite}/>
    </svg>;
  }
  // The ink behind the aperture is opaque. Pale stages and bright reflections
  // cannot wash out the pictogram or affect the apparent level.
  return <svg className="axis-mark" data-mark={kind} aria-hidden="true" focusable="false" viewBox="0 0 36 36">
    <defs><clipPath id={id}><path clipRule="evenodd" d={plate+' '+shape}/></clipPath></defs>
    <path className="delta-ink" d={plate}/>
    <g clipPath={`url(#${id})`}>
      <rect className="delta-base" width={36} height={36}/>
      <rect className="delta-level" width={36} y={36*(100-level)/100} height={36*level/100}/>
    </g>
  </svg>;
}

export function Crest({className='',size=21}){
  return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
    <path d="M19 .6L5 12L19 23.4L17 18.7L9.3 12L17 5.3Z"/>
  </svg>;
}
