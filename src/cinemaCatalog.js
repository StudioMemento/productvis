// Composition adjustments as a multiple of the fitted distance, degrees and mm.
// Applied by the direction command only. Browsing sets preserves a manual shot.
const shot={
 'set-softbox':{elevation:4.7,distance:1.39,focal:48},
 'set-pearl':{elevation:4.1,distance:1.4,focal:49},
 'set-horizon':{elevation:5.7,distance:1.35},
 'set-halo':{elevation:9.2,distance:1.5},
 'set-concrete':{azimuth:31,elevation:5.3,distance:1.39,focal:52},
 'set-gate':{elevation:4.1,distance:1.24,focal:45},
 'set-blades':{elevation:3.85,distance:1.34},
 'set-veil':{elevation:3.55,distance:1.33},
 'set-island':{elevation:6.9,distance:1.55,focal:52},
 'set-traces':{elevation:3.7,distance:1.32,focal:42},
 'set-nave':{elevation:3.3,distance:1.43,focal:39},
 'set-pillars':{elevation:4.2,distance:1.44,focal:45},
 'set-atrium':{elevation:2.9,distance:1.46,focal:40},
 'set-eclipse':{elevation:3.2,distance:1.5,focal:47},
 'set-warp':{elevation:3.2,distance:1.44,focal:39},
 'set-boreal':{elevation:3.4,distance:1.5,focal:47},
 'set-rift':{elevation:4.85,distance:1.4,focal:41},
 'set-kinetic':{elevation:3.2,distance:1.44,focal:39},
 'set-garden':{elevation:3.6,distance:1.45,focal:48},
 'set-terrace':{elevation:3.7,distance:1.43,focal:44}
};
// Scene identities are stable so that saved V012 projects keep their chosen set.
function set(id, name, variant, rig, camera, sky, floor, accent, fill, fog, haze, particles, surface, reflection, effect='dust', power=1) {
  return {id,name,variant,lighting:rig,camera,shot:shot[id],fill:'#'+fill,effect,power,factory:'cinema',
    theme:{background:'#'+sky,groundColor:'#'+floor,ringColor:'#'+accent,fog,weather:haze,particles,
      floorRoughness:surface,reflection,speed:effect==='rain'?.83:effect==='speed'?.64:.38,
      height:1,spread:1,density:.45,scale:1}};
}
export const CINEMA_SETS=[
  // Infinite sweeps. These four have no baked imagery.
  set('carbon-studio','Carbon',0,'strip','campaign','07080b','15161a','e7eeff','fff6ed',.09,0,0,.29,.45,'studio'),
  set('rosso-studio','Rosso',0,'chiaroscuro','campaign','350108','21030a','ff1739','ffe4dc',.11,.12,.04,.11,.73,'studio'),
  set('polar-studio','Polar',0,'strip','campaign','f4f4f6','d8dce2','ffffff','dae8ff',.06,0,0,.26,.38,'studio',1.14),
  set('duo-studio','Duotone',0,'prism','runner','110618','1a081a','ff1690','05dafa',.16,.19,.09,.18,.67,'studio'),
  set('set-softbox','Softbox',1,'strip','campaign','14151c','37383f','f1f3ff','dae6ff',.16,.24,.13,.35,.47),
  set('set-pearl','Pearl',2,'strip','campaign','ddd9cf','c8c0b9','ffedd1','aacafa',.09,.08,.07,.29,.45,'dust',1.12),
  set('set-horizon','Horizon',3,'chiaroscuro','runner','160e0b','31211a','ff922b','f9e9d8',.22,.31,.26,.32,.55,'embers'),
  set('set-halo','Ignition',4,'halo','campaign','0c111a','282a31','ff9c40','c1ddff',.22,.46,.27,.39,.45,'embers'),
  set('set-concrete','Solstice',5,'sunset','campaign','32251e','766348','ffbf6a','afcaff',.15,.42,.49,.43,.39,'beam'),
  set('set-gate','Ion Gate',6,'strip','runner','0a111c','222e40','83bfff','e1edff',.21,.38,.16,.29,.58),
  set('set-blades','Twin Light',7,'chiaroscuro','runner','0a0a0c','292631','ffc287','b5e3ff',.2,.36,.15,.25,.58),
  set('set-veil','Rain Veil',8,'moon','runner','091321','293446','dbecff','90cfff',.29,.49,.84,.19,.63,'rain'),
  set('set-island','Stratus',9,'overcast','campaign','3b3856','545065','f7e9fd','b6cdff',.28,.6,.16,.41,.42,'mist'),
  set('set-traces','Flux',10,'prism','runner','110d0c','343233','ff993b','9fcaff',.14,.18,.42,.28,.5,'speed'),
  set('set-nave','Cathedral',11,'moon','runner','0b1720','213544','86d3ff','ffc490',.21,.47,.68,.26,.63,'rain'),
  set('set-pillars','Monoliths',12,'sunset','campaign','483b53','645662','ffc569','d6ceff',.32,.56,.27,.29,.46,'beam'),
  set('set-atrium','Oculus',13,'sunset','runner','38291b','644422','ffaf51','fff2e1',.21,.34,.5,.38,.46,'beam'),
  set('set-eclipse','Eclipse',14,'chiaroscuro','campaign','131323','303243','ffd398','c2ceff',.23,.38,.18,.26,.6,'tide'),
  set('set-warp','Hyperdrive',15,'prism','runner','131b29','334054','ffa558','8edaff',.16,.24,.45,.28,.53,'speed'),
  set('set-boreal','Borealis',16,'prism','campaign','0a1028','243048','51ffdb','af76ff',.21,.31,.28,.25,.55,'aurora'),
  set('set-rift','Ember Rift',17,'chiaroscuro','runner','1a1622','30222b','ff6d13','c7e1ff',.17,.35,.61,.41,.37,'embers'),
  set('set-kinetic','Kinetic',18,'prism','runner','251427','4a2c3b','fa7ad6','ffc38d',.2,.29,.32,.24,.55,'speed'),
  set('set-garden','Signal',19,'prism','campaign','1a1525','3a2f46','cd93ff','ffd7a3',.21,.31,.36,.24,.55,'signal'),
  set('set-terrace','Skydeck',20,'moon','campaign','0b1c22','3a3b3e','ffb855','8fe2fa',.17,.29,.18,.29,.54),
];
export const CINEMA=Object.fromEntries(CINEMA_SETS.map(set=>[set.id,set]));
export const STUDIO_RIGS={
  strip:{key:1.26,fill:.6,rim:1.7,temperature:6100,tint:'neutral',softness:93,elevation:60,ambient:.1,environment:1.04,keyColor:'#f6f7ff',fillColor:'#d2defa',rimColor:'#ffffff'},
  chiaroscuro:{key:1.8,fill:.18,rim:2.55,temperature:5400,tint:'warm',softness:72,elevation:39,ambient:.07,environment:.96,keyColor:'#fff5ed',fillColor:'#a5bdde',rimColor:'#ffc382'},
  prism:{key:1.15,fill:1.2,rim:2.45,temperature:5600,tint:'cool',softness:85,elevation:51,ambient:.08,environment:.89,keyColor:'#ffeaff',fillColor:'#52d9ff',rimColor:'#ff72c6'}
};
export const FILM_ANGLES={
  campaign:{azimuth:35,elevation:6.15,distance:1.32,focal:54},
  runner:{azimuth:-51,elevation:4.1,distance:1.24,focal:45},
  crown:{azimuth:-37,elevation:47,distance:1.01,focal:72},
  signature:{azimuth:-146,elevation:9,distance:.29,focal:110},
  optic:{azimuth:33,elevation:14,distance:.32,focal:90},
  wheel:{azimuth:71,elevation:6,distance:.29,focal:105}
};
export const CLOSEUPS=['signature','optic','wheel'];

