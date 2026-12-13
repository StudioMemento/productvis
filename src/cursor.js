// Pointer capture keeps target on the original control while dragging.
export function pointerMode(target,pressed=false) {
  const within=selector=>target.closest(selector);
  if(within('.viewport')){
    if(within('canvas.is-focusing'))return 'focus';
    return pressed?'orbit':'scene';
  }
  if(within(':disabled,.knob-field.is-disabled'))return 'panel';
  if(within('input[type=range],.resize-width'))return 'horizontal';
  if(within('.knob,.resize-height'))return 'vertical';
  if(within('.vary-local'))return pressed?(within('[data-drag=vertical]')?'vertical':'horizontal'):'generate';
  if(within('.delta-icon'))return pressed?'vertical':'generate';
  if(within('input:not([type=color]),.delta-editor,textarea,[contenteditable=true]'))return 'typing';
  if(within('button,a[href],select,input[type=color],.color-diamond'))return 'action';
  return within('.control-column,.credits-backdrop,.studio-header')?'panel':'scene';
}
