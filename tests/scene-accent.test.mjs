import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AXES} from '../src/axisState.js';
import {TAB_LABELS} from '../src/state.js';
const source=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');

test('controls keep the five cool blues independently of stage and user lighting',()=>{
  const style=source('styles.css'), app=source('App.jsx');
  const palette={ice:'#a4c8ff',accent:'#80beff',steel:'#4b7eba',deep:'#1f4c7a',navy:'#0f2f4d'};
  const sheets=['styles.css','controls.css','quick-controls.css','dock.css'].map(source).join('\n');
  for(const [key,hex] of Object.entries(palette)){
    assert.ok(style.includes('--'+key+':'+hex),key);
    assert.ok(sheets.includes('var(--'+key+')'),key);
  }
  assert.doesNotMatch(app,/sceneAccent|['"]--accent['"]/);
  assert.doesNotMatch(sheets,/#ffd29e|#ffcca0|var\(--warm\)/i);
  assert.match(sheets,/\.delta-level\{fill:currentColor\}/);
});
test('public axis codes and stable project identifiers are independent',()=>{
  assert.deepEqual(AXES.map(a=>a.id),['mat','env','light','cam','fx']);
  assert.deepEqual(AXES.map(a=>TAB_LABELS[a.tab]),['MAT','ENV','LIGHT','CAM','VFX']);
  assert.ok(AXES.every(a=>a.label===TAB_LABELS[a.tab]));
});
