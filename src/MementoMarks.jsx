import {useId} from 'react';

// Each symbol is one silhouette. Its counters stay open at every delta level.
const cut='M7 0H36V29L29 36H0V7Z';
const disc=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const spark='M15 4C17.9 15.6 19.5 17 30 20C19.5 23 17.9 24.4 15 36C12.1 24.4 10.5 23 0 20C10.5 17 12.1 15.6 15 4Z'+
  'M29.5 0C30.4 4.7 31.3 5.6 36 6.5C31.3 7.4 30.4 8.3 29.5 13C28.6 8.3 27.7 7.4 23 6.5C27.7 5.6 28.6 4.7 29.5 0Z';
const glyphs={
  mat:cut+disc(18,18,12.4)+'M8.6 18A9.4 9.4 0 0 1 27.4 18C23.8 12.3 15.8 23.7 8.6 18Z',
  env:cut+'M3.3 27L13.5 10.4L19.6 20L23.7 14L32.7 27Z'+disc(23.4,8.5,3.35)+
    'M9 22.8L13.5 15.4L17.6 22L13.3 19.8Z',
  light:cut+disc(18,18,7.4)+'M16.5 4H19.5V9H16.5ZM16.5 27H19.5V32H16.5ZM4 16.5H9V19.5H4ZM27 16.5H32V19.5H27Z'+
    'M7 9L9 7L12.7 10.7L10.7 12.7ZM23.3 25.3L25.3 23.3L29 27L27 29ZM23.3 10.7L27 7L29 9L25.3 12.7ZM7 27L10.7 23.3L12.7 25.3L9 29Z',
  cam:cut+'M4.6 13L6.9 10.7H11.4L14.2 7.5H21.8L24.6 10.7H31.4V25.3L29 27.7H4.6Z'+
    disc(18,19,6.6)+disc(18,19,4.2)+'M26 13H29V15H26Z',
  fx:cut+'M5 26.6L20.1 11.5L24.5 15.9L9.4 31ZM16.5 18.2L20 14.7L21.3 16L17.8 19.5Z'+
    'M12 5L13.6 9.3L18 11L13.6 12.6L12 17L10.4 12.6L6 11L10.4 9.3ZM25.8 18L27.4 22.5L32 24.1L27.4 25.7L25.8 30.3L24.1 25.7L19.6 24.1L24.1 22.5ZM26.5 4L27.5 7L30.5 8L27.5 9L26.5 12L25.5 9L22.5 8L25.5 7Z',
  global:spark
};

export function AxisMark({kind,value}){
  const id='delta-'+useId();
  const shape=glyphs[kind],level=value===undefined?null:Math.max(0,Math.min(100,value));
  const top=36*(100-level)/100;
  return <svg className="axis-mark" data-mark={kind} aria-hidden="true" focusable="false" viewBox="-2 -2 40 40" fill="currentColor">
    {kind!=='global'&&<path className="mark-shadow" d={cut}/>}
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
