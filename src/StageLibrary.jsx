import { STAGES } from './stageCatalog.js';
import { StageIllustration } from './StageIllustration.jsx';
import { VariantGrid } from './VariantGrid.jsx';
function StagePreview({stage}){
  if(!stage.variant)return <StageIllustration id={stage.id}/>;
  const src=typeof document==='undefined'?stage.id:new URL(`./sets/small/${stage.variant}.webp`,import.meta.url).href;
  return <img loading="lazy" decoding="async" alt="" src={src} draggable={false}/>;
}
export function StageLibrary({selected,onChoose,disabled}){
  return <div className="stage-library"><VariantGrid items={STAGES} selected={selected} onChoose={onChoose} disabled={disabled} label="Stage" className="stage-variants" renderSymbol={stage=><StagePreview stage={stage}/>}/></div>;
}
