import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sceneAccent} from '../src/sceneAccent.js';
import {STAGES} from '../src/stageCatalog.js';
test('every scene has a readable accent including black, dim and fully saturated colours',()=>{
  for(const hex of [...STAGES.map(s=>s.theme.ringColor),'#000000','#010114','#ffffff','#00ff00','#ff0000','#0000ff',null]){
    const color=sceneAccent(hex);
    assert.match(color,/^#[0-9a-f]{6}$/);
    const [r,g,b]=color.slice(1).match(/../g).map(c=>parseInt(c,16));
    assert.ok(Math.max(r,g,b)>220&&Math.min(r,g,b)>150,hex);
  }
  assert.notEqual(sceneAccent('#ffb860'),sceneAccent('#71c9ff'));
});
