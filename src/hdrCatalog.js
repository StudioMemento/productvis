export const HDRIS=[
  {
    "id": "studio_small_08",
    "name": "Studio Small 08",
    "author": "Sergej Majboroda",
    "gain": 0.300825
  },
  {
    "id": "monochrome_studio_02",
    "name": "Monochrome Studio 02",
    "author": "Grzegorz Wronkowski",
    "gain": 0.284338
  },
  {
    "id": "neon_photostudio",
    "name": "Neon Photostudio",
    "author": "Sergej Majboroda",
    "gain": 0.2786
  },
  {
    "id": "hangar_interior",
    "name": "Hangar Interior",
    "author": "Dimitrios Savva, Jarod Guest",
    "gain": 0.255684
  },
  {
    "id": "industrial_sunset_02_puresky",
    "name": "Industrial Sunset 02 (Pure Sky)",
    "author": "Jarod Guest, Sergej Majboroda",
    "gain": 0.367862
  },
  {
    "id": "kloofendal_overcast_puresky",
    "name": "Kloofendal Overcast (Pure Sky)",
    "author": "Greg Zaal",
    "gain": 0.277706
  },
  {
    "id": "blue_lagoon_night",
    "name": "Blue Lagoon Night",
    "author": "Greg Zaal",
    "gain": 0.284139
  },
  {
    "id": "parking_garage",
    "name": "Parking Garage",
    "author": "Greg Zaal, Rico Cilliers",
    "gain": 0.484694
  },
  {
    "id": "venice_sunset",
    "name": "Venice Sunset",
    "author": "Greg Zaal",
    "gain": 0.505878
  },
  {
    "id": "studio_small_03",
    "name": "Studio Small 03",
    "author": "Greg Zaal",
    "gain": 0.113365
  }
];
const lighting={
 'carbon-studio':1,'rosso-studio':9,'polar-studio':0,'duo-studio':2,
 'set-softbox':0,'set-pearl':5,'set-horizon':4,'set-halo':3,'set-concrete':8,
 'set-gate':1,'set-blades':9,'set-veil':7,'set-island':5,'set-traces':2,'set-nave':7,
 'set-pillars':8,'set-atrium':4,'set-eclipse':6,'set-warp':7,'set-boreal':6,
 'set-rift':4,'set-kinetic':2,'set-garden':2,'set-terrace':6
};
export function resolveHDR(preset,id='auto'){
  if(id==='off')return null;
  if(id==='auto')return HDRIS[lighting[preset]]||null;
  return HDRIS.find(m=>m.id===id)||null;
}
