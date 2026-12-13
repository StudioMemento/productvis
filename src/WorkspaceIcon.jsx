const latch='M4.5 11.5 6 10h13.5v9L18 20.5H4.5Z M12 14v2.5';
const paths={
  lock:latch+' M8 10V7.5a4 4 0 1 1 8 0V10',
  unlock:latch+' M8 10V7.5a4 4 0 0 1 7.9-.9',
  reset:'M4.2 3.8v5.5h5.5 M4.4 9a8.1 8.1 0 1 1 .8 7.6',
  model:'M12 2.5 21 7.4v9.2l-9 4.9-9-4.9V7.4Z M3.4 7.5 12 12.3l8.6-4.8 M12 12.3v9',
  project:'M3 6h8m4 0h6M3 12h3m4 0h11M3 18h11m4 0h3 M11 4h4v4h-4z M6 10h4v4H6z M14 16h4v4h-4z',
  export:'M12 15V3m-5 5 5-5 5 5 M4 13v7.5h14l2-2V13',
  inspect:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M4 12h16',
  render:'M3 5h18v12l-2 2H3ZM10 9l5 3-5 3Z'
};
export function WorkspaceIcon({name,size=20}) {
  if(!paths[name])return null;
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d={paths[name]}/>
  </svg>;
}
