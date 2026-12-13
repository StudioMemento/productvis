import {useId} from 'react';

// One path per mark keeps the same negative spaces in the delta mask,
// the small monochrome tabs and the primary action.
const disc=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const glint=(x,y,r)=>{
  const k=.195*r;
  return `M${x} ${y-r} Q${x+k} ${y-k} ${x+r} ${y} Q${x+k} ${y+k} ${x} ${y+r} Q${x-k} ${y+k} ${x-r} ${y} Q${x-k} ${y-k} ${x} ${y-r}Z`;
};
// Separate the satellite from the amount so it stays optically stable.
const star='M15 4C16.9 13.7 20.5 18.1 30 20C20.5 21.9 16.9 26.3 15 36C13.1 26.3 9.5 21.9 0 20C9.5 18.1 13.1 13.7 15 4Z';
const satellite=glint(30,6,5.75);
const glyphs={
  mat:'M18 1L36 10 18 19 0 10Z M0 18L5.1 15.45 18 21.9 30.9 15.45 36 18 18 27Z M0 26L5.1 23.45 18 29.9 30.9 23.45 36 26 18 35Z',
  env:disc(24.8,8,4.6)+'M0 31L13.5 8 27 31Z M8.1 23.5L13.5 14.3 18.5 22.9 13.4 20.4Z M22 18L24.8 13.8 36 31H29.6Z',
  light:disc(18,18,8.5)+'M16.4 0H19.6V6.4H16.4Z M16.4 29.6H19.6V36H16.4Z M0 16.4H6.4V19.6H0Z M29.6 16.4H36V19.6H29.6Z '+
    'M4.2 6.5 6.5 4.2 11 8.7 8.7 11Z M25 27.3 27.3 25 31.8 29.5 29.5 31.8Z M25 8.7 29.5 4.2 31.8 6.5 27.3 11Z M4.2 29.5 8.7 25 11 27.3 6.5 31.8Z',
  cam:'M0 13L4 9H9.4L13.4 4.5H22.6L26.6 9H36V27L32 31H0Z'+disc(18,19.5,8.4)+disc(18,19.5,5.1)+'M28 12H32V14H28Z',
  fx:'M0 30 13 7H17L4 30Z M8 30 21 7H26L13 30Z M17 30 23 19.5 26.4 25.4 23.8 30Z'+glint(29.5,16.3,6.5),
  global:star+satellite
};

export function AxisMark({kind,value}){
  const id='delta-'+useId();
  const shape=glyphs[kind],level=value===undefined?null:Math.max(0,Math.min(100,value));
  const top=36*(100-level)/100;
  if(kind==='global'&&level!==null){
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
  return <svg className="axis-mark" data-mark={kind} aria-hidden="true" focusable="false" viewBox="-2 -2 40 40" fill="currentColor">
    {level===null?<path d={shape} fillRule="evenodd"/>:<>
      <defs><clipPath id={id}><path clipRule="evenodd" d={shape}/></clipPath></defs>
      <path className="delta-base" d={shape} fillRule="evenodd"/>
      <g clipPath={`url(#${id})`}>
        <rect className="delta-level" x={0} width={36} y={top} height={36*level/100}/>
      </g>
    </>}
  </svg>;
}

export function Crest({className='',size=21}){
  return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
    <path d="M19 .6L5 12L19 23.4L17 18.7L9.3 12L17 5.3Z"/>
  </svg>;
}
