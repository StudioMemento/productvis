// One optical weight for the stage sketches. Each is legible in silhouette
// without the scene colour, including the two different ring environments.
const stagePaths={
  'carbon-studio':<path d="M1 7h22M4 10h16M8 13h8M3 19q9-4 18 0"/>,
  'rosso-studio':<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M5 16h14M8 19h8"/></>,
  'duo-studio':<><path d="M3 5v14l8-4V9ZM21 5v14l-8-4V9Z"/><path d="M6 10v4m12-4v4"/></>,
  'polar-studio':<path d="M4 4v7q0 8 8 8h8M9 4v7q0 3 3 3h8M16 4v6m-3-3h6"/>,
  'amber-halo':<><ellipse cx="12" cy="16.5" rx="10" ry="3.3"/><path d="M5.5 13a6.6 6.6 0 0 1 13 0M12 2.2V4M3.3 6l1.5 1.5M20.7 6l-1.5 1.5"/></>,
  water:<path d="M1.8 7.3Q4.35 4.7 6.9 7.3T12 7.3T17.1 7.3T22.2 7.3M1.8 12Q4.35 9.4 6.9 12T12 12T17.1 12T22.2 12M1.8 16.7Q4.35 14.1 6.9 16.7T12 16.7T17.1 16.7T22.2 16.7"/>,
  cloud:<path d="M9.1 7.7a6.25 6.25 0 1 1 5.4 9.4H6.1a4.25 4.25 0 1 1 3.8-6.2M6.7 20.1h8.1"/>,
  aurora:<path d="M2.2 6.5v11m3.3-9v11.2M8.8 7.7v10.5m3.3-13.8v10m3.3-12v10m3.3-8v10.7M22 7v11.8"/>,
  dust:<>{[[3.2,12,1],[6.5,6.6,.6],[5.8,17,1.3],[11,11.3,1.7],[15,5,1.2],[11.3,20,.65],[16,16.9,.85],[20.7,13,1.35],[19.9,6.4,.5]].map(([x,y,r])=><circle key={x} cx={x} cy={y} r={r} fill="currentColor" stroke="none"/>)}</>,
  void:<><circle cx="12" cy="12" r="6.8"/><path d="M4.6 15.1C-.4 19.7 2.7 20.6 9 17.4S24.2 6.8 21.3 5.2C20.8 5 19.3 5.4 17.8 6.1"/></>,
  cubes:<path d="M12 2.2 21 7.1v9.8L12 21.8 3 16.9V7.1ZM3 7.1l9 5 9-5M12 12.1v9.7"/>,
  studio:<path d="M2.6 19.5V6.8L17 2.9l4.4 3.9v12.7ZM7.3 19.5v-8.8H17v8.8m-9.7-5.3H17"/>,
  rain:<path d="M4.5 13.4a3.7 3.7 0 1 1 2.6-6.9A6.2 6.2 0 1 1 17.2 14M10 11.6l-4.1 7m8-6L9 21.2m7.4-4.8-1.8 3.2"/>,
  ring:<><ellipse cx="12" cy="11.3" rx="10" ry="5.6"/><path d="M10.6 8.5c-7.3.8-7.3 4.9 0 5.6m2.8-5.6c7.3.8 7.3 4.9 0 5.6M2 11.3v2.2a10 5.6 0 0 0 20 0v-2.2"/></>,
  'velocity-lines':<path d="M3 8h9l5.5-5.5M1.7 12H14l8-8M3 16h13l6-6M6 20h12l4-4"/>
};
export function StageIllustration({id}){
  if(!stagePaths[id])return null;
  return <svg className="stage-illustration" aria-hidden="true" width="26" height="26" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{stagePaths[id]}</svg>;
}
