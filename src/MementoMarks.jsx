import {useId} from 'react';

// One path per mark keeps the same negative spaces in the delta mask,
// the small monochrome tabs and the primary action.
const disc=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const glint=(x,y,r)=>{
  const k=.195*r;
  return `M${x} ${y-r} Q${x+k} ${y-k} ${x+r} ${y} Q${x+k} ${y+k} ${x} ${y+r} Q${x-k} ${y+k} ${x-r} ${y} Q${x-k} ${y-k} ${x} ${y-r}Z`;
};
const glyphs={
  mat:'M18 1L36 10 18 19 0 10Z M0 18L5.1 15.45 18 21.9 30.9 15.45 36 18 18 27Z M0 26L5.1 23.45 18 29.9 30.9 23.45 36 26 18 35Z',
  env:disc(24.8,8,4.6)+'M0 31L13.5 8 27 31Z M8.1 23.5L13.5 14.3 18.5 22.9 13.4 20.4Z M22 18L24.8 13.8 36 31H29.6Z',
  light:disc(18,18,8.5)+'M16.4 0H19.6V6.4H16.4Z M16.4 29.6H19.6V36H16.4Z M0 16.4H6.4V19.6H0Z M29.6 16.4H36V19.6H29.6Z '+
    'M4.2 6.5 6.5 4.2 11 8.7 8.7 11Z M25 27.3 27.3 25 31.8 29.5 29.5 31.8Z M25 8.7 29.5 4.2 31.8 6.5 27.3 11Z M4.2 29.5 8.7 25 11 27.3 6.5 31.8Z',
  cam:'M0 13L4 9H9.4L13.4 4.5H22.6L26.6 9H36V27L32 31H0Z'+disc(18,19.5,8.4)+disc(18,19.5,5.1)+'M28 12H32V14H28Z',
  fx:'M0 30 13 7H17L4 30Z M8 30 21 7H26L13 30Z M17 30 23 19.5 26.4 25.4 23.8 30Z'+glint(29.5,16.3,6.5),
  global:glint(14.9,20.8,14.9)+glint(29.65,6.45,6.1)
};

export function AxisMark({kind,value}){
  const id='delta-'+useId();
  const shape=glyphs[kind],level=value===undefined?null:Math.max(0,Math.min(100,value));
  const top=36*(100-level)/100;
  return <svg className="axis-mark" data-mark={kind} aria-hidden="true" focusable="false" viewBox="-2 -2 40 40" fill="currentColor">
    {level===null?<path d={shape} fillRule="evenodd"/>:<>
      <defs><clipPath id={id}><path clipRule="evenodd" d={shape}/></clipPath></defs>
      <path className="delta-base" d={shape} fillRule="evenodd"/>
      <g clipPath={`url(#${id})`}>
        <rect className="delta-level" x={0} width={36} y={top} height={36*level/100}/>
        {level>0&&level<100&&<path className="delta-edge" d={`M0 ${top}H36`}/>}
      </g>
      {kind==='global'&&<><path className="spark-keyline" d={shape}/><path className="spark-outline" d={shape}/></>}
    </>}
  </svg>;
}

export function Crest({className='',size=21}){
  return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
    <path d="M19 .6L5 12L19 23.4L17 18.7L9.3 12L17 5.3Z"/>
  </svg>;
}
