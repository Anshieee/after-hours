import test from 'node:test';
import assert from 'node:assert/strict';
import {rainSheetAttributes,rainSheetWind,rainSheetVertex,rainSheetFragment} from './rain-sheet.mjs';

test('one seed per line, two different tips, deterministic setup', () => {
  const data=rainSheetAttributes(3400);
  assert.equal(data.length,13600);
  assert.deepEqual(data,rainSheetAttributes(3400));
  const seen=new Set;
  for(let i=0;i<data.length;i+=4){
    assert.equal(data[i],data[i+2]);assert.equal(data[i+1],1);assert.equal(data[i+3],0);
    assert(data[i]>=.23&&data[i]<=1);
    seen.add(data[i]);
  }
  assert(seen.size>3300);
});

test('render-budget prefix stays identical and invalid counts are rejected', () => {
  assert.deepEqual(rainSheetAttributes(1600),rainSheetAttributes(3400).slice(0,6400));
  assert.equal(rainSheetAttributes(0).length,0);
  for(const count of [-1,0.4,NaN,Infinity,100001])assert.throws(()=>rainSheetAttributes(count),RangeError);
});

test('gentle wind remains bounded, continuous and repeatable', () => {
  let previous=rainSheetWind(0);
  for(let f=1;f<=6000;f++){
    const sec=f/60,gust=rainSheetWind(sec);
    assert(gust>=.24&&gust<=1.04);assert(Math.abs(gust-previous)<.009);
    assert.equal(gust,rainSheetWind(sec));previous=gust;
  }
});

test('shader contract uses world-space roof cover, depth fade and reflection attenuation', () => {
  assert.match(rainSheetVertex,/attribute vec2 rainSheetInfo/);
  assert.match(rainSheetFragment,/if\(rainZone==1\.\)/);
  assert.match(rainSheetFragment,/distanceFade/);
  assert.match(rainSheetFragment,/rainReflection>\.5\)opacity\*=/);
  assert.doesNotMatch(rainSheetFragment,/texture\d?D\(/);
});

