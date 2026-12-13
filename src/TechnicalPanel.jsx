import { useLayoutEffect, useRef } from 'react';

export function TechnicalPanel({id,title,scrollPositions,children}) {
  const viewport=useRef(null);
  useLayoutEffect(()=>{viewport.current.scrollTop=scrollPositions?.[id]||0;},[id,scrollPositions]);
  return <section className="technical-panel category" id={`controls-${id}`} role="region" aria-label={title}>
    <div ref={viewport} className="technical-content dropdown-scroll" tabIndex={0} onScroll={event=>{if(scrollPositions)scrollPositions[id]=event.currentTarget.scrollTop;}}>
      {children}
    </div>
  </section>;
}
