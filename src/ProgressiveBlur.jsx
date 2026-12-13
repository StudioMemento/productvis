import { blurLayers } from './blurProfile.js';

export function ProgressiveBlur({className=''}){
  return <div className={`progressive-blur ${className}`} aria-hidden="true">
    {blurLayers.map(({radius,mask})=><i key={radius} style={{'--radius':radius+'px','--mask':mask}}/>)}
  </div>;
}
