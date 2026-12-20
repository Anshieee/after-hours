// Original After Hours atmosphere experiment; no renderer or assets required.
// One existing batch of line segments; the two attributes share seed and alternate tip.
export function rainSheetAttributes(count) {
  if(!Number.isSafeInteger(count)||count<0||count>100000)throw new RangeError('Invalid streak count');
  const attr=new Float32Array(count*4);
  let seed=48159461;
  for(let i=0;i<count;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const tone=.23+.77*(seed/4294967296), offset=i*4;
    attr[offset]=tone;attr[offset+1]=1;
    attr[offset+2]=tone;attr[offset+3]=0;
  }
  return attr;
}

export function rainSheetWind(seconds) {
  return .64+.28*Math.sin(seconds*.75)+.11*Math.sin(seconds*1.41+.34);
}

export const rainSheetVertex="attribute vec2 rainSheetInfo;\nvarying float rainTone, rainTip, rainDepth;\nvarying vec3 rainWorld;\nvoid main() {\n  vec4 w=modelMatrix*vec4(position,1.);\n  vec4 v=viewMatrix*w;\n  rainWorld=w.xyz;\n  rainTone=rainSheetInfo.x;\n  rainTip=rainSheetInfo.y;\n  rainDepth=-v.z;\n  gl_Position=projectionMatrix*v;\n}";
export const rainSheetFragment="uniform float rainZone, rainReflection;\nvarying float rainTone, rainTip, rainDepth;\nvarying vec3 rainWorld;\nvoid main() {\n  float distanceFade=smoothstep(.42,2.3,rainDepth)*(1.-smoothstep(17.,34.,rainDepth));\n  float taper=.36+.64*smoothstep(.06,.86,rainTip);\n  float cover=0.;\n  if(rainZone==1.) {\n    // Local Night Mart roof. Negative X is inside; Z is up.\n    cover=(1.-smoothstep(-3.67,-3.48,rainWorld.x))\n         *(1.-smoothstep(5.4,5.58,abs(rainWorld.y)))\n         *(1.-smoothstep(2.91,3.14,rainWorld.z));\n  }\n  float opacity=(.051+.128*rainTone)*distanceFade*taper*(1.-cover);\n  if(rainReflection>.5)opacity*=.67;\n  vec3 tint=mix(vec3(.48,.56,.65),vec3(.68,.77,.86),rainTone);\n  gl_FragColor=vec4(tint,opacity);\n}";

