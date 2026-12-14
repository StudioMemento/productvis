import { IconLamp,IconCircleHalfTilt,IconCircleHalf2,IconArrowBarToDown,IconSun,IconLayersIntersect,IconCloud,IconLightning,IconSunHorizon,IconMoon,IconLampPendant,IconCubeTransparent,IconArrowUpRight,IconRectangle,IconRectangleDashed,IconMagnifyingGlassPlus,IconArrowUDownLeft,IconArrowDownRight,IconFocus2,IconMaximize,IconScan,IconArrowLeft,IconPlayerPause,IconWaveSine,IconRotateClockwise,IconPlanet,IconArrowsInLineHorizontal,IconAlignBottomSimple,IconAlignCenterVerticalSimple,IconAlignTopSimple } from './icons.jsx';
const icons={
  lighting:{strip:IconRectangle,chiaroscuro:IconCircleHalfTilt,prism:IconLayersIntersect,halo:IconLampPendant,softbox:IconLamp,rim:IconCircleHalfTilt,split:IconCircleHalf2,top:IconArrowBarToDown,warm:IconSun,bicolor:IconLayersIntersect,overcast:IconCloud,neon:IconLightning,sunset:IconSunHorizon,moon:IconMoon},
  camera:{campaign:IconCubeTransparent,runner:IconArrowDownRight,crown:IconArrowUpRight,signature:IconScan,optic:IconFocus2,wheel:IconCircleHalf2,hero:IconCubeTransparent,low:IconArrowUpRight,front:IconRectangle,profile:IconRectangleDashed,top:IconArrowBarToDown,macro:IconMagnifyingGlassPlus,rear:IconArrowUDownLeft,rearLow:IconArrowDownRight,overhead:IconFocus2,wide:IconMaximize,detail:IconScan,left:IconArrowLeft},
  motion:{still:IconPlayerPause,idle:IconWaveSine,turntable:IconRotateClockwise,orbit:IconPlanet,arc:IconArrowUDownLeft,dolly:IconArrowsInLineHorizontal},
};
const lightSketches={
  strip:<path d="M2 5h20v3H2zM4 10l-2 9m7-9-1 9m7-9 1 9m3-9 3 9"/>,
  chiaroscuro:<><path d="M18 5 5 18M6 17A8 8 0 0 1 17 6"/><path d="M19 7A8 8 0 0 1 7 19Z" fill="currentColor"/></>,
  prism:<path d="m12 4 8 15H4zM1 10l9 1m5 0 8-5m-6 7h6m-5 2 5 2"/>,
  showroom:<path d="M3 4h18M7 4v3h-2l-2 5h8L9 7H7m10-3v3h-2l-2 5h8l-2-5h-2M5.7 15l-1.9 4.7M8.3 15l1.9 4.7m5.5-4.7-1.9 4.7m4.5-4.7 1.9 4.7"/>,
  noir:<><path d="M17.3 4.8A9 9 0 1 0 19.2 17.3M3.5 20.5l17-17"/><path d="M9 19a7.8 7.8 0 0 0 10.1-9.9Z" fill="currentColor" stroke="none"/></>
};
export function PresetSymbol({category,id}) {
  if(category==='lighting'&&lightSketches[id])return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{lightSketches[id]}</svg>;
  const Icon=icons[category]?.[id];
  return Icon?<Icon size={28}/>:null;
}
export function CompositionSymbol({index}) {
  const Icon=[IconAlignBottomSimple,IconAlignCenterVerticalSimple,IconAlignTopSimple][index];
  return Icon?<Icon size={28}/>:null;
}
