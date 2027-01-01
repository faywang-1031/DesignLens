#!/usr/bin/env node
// Resolve same-capture evidence; never silently replace an existing image.
// node locate_boxes.mjs findings.json findings.resolved.json
// Preferred: screen.image + screen.evidence (capture_flow sidecar), and finding
// selectors/measureSelectors identical to state.findings at capture time.
// All states including default come from capture_flow. This tool is offline.
import fs from 'fs';
import path from 'path';
import {requestSignature,sha256,uniqueIds} from './evidence_capture.mjs';

const [inPath,outPath]=process.argv.slice(2);
if(!inPath||!outPath)throw new Error('Usage: node locate_boxes.mjs findings.json findings.resolved.json');
const spec=JSON.parse(fs.readFileSync(inPath,'utf8'));
const inDir=path.dirname(path.resolve(inPath)),outDir=path.dirname(path.resolve(outPath));
fs.mkdirSync(outDir,{recursive:true});
const items=[...(spec.issues||[]),...(spec.ai_taste||[])];
uniqueIds((spec.screens||[]).map(s=>s.id),'screen ids');
uniqueIds(items.map(i=>i.id),'finding ids');
let errors=0;
 for(const screen of spec.screens||[]){
  const related=items.filter(i=>(i.screen||spec.screens[0].id)===screen.id);
  screen.locateErrors=[];
  let image=screen.image?path.resolve(inDir,screen.image):null;
  let evidenceFile=screen.evidence?path.resolve(inDir,screen.evidence):null;
  let evidence;
  try{
   if(evidenceFile){
    evidence=JSON.parse(fs.readFileSync(evidenceFile,'utf8'));
    if(!image)image=path.resolve(path.dirname(evidenceFile),evidence.image);
    if(evidence.schemaVersion!==1||sha256(fs.readFileSync(image))!==evidence.imageSha256)throw new Error('Evidence/image hash mismatch');
    if(!['observed','verified'].includes(evidence.stateStatus))throw new Error(`State is ${evidence.stateStatus}; diagnostic image cannot supply confirmed geometry`);
   }else if(screen.capture){
    throw new Error('Use capture_flow.mjs with state.findings and supply the resulting image and evidence.');
   }else {if(image)screen.image=path.relative(outDir,image);continue;}
   screen.imageSha256=evidence.imageSha256;
   screen.captureMetadata={state:evidence.state,stateStatus:evidence.stateStatus,viewport:evidence.viewport,scale:evidence.scale,scroll:evidence.scroll,theme:evidence.theme,fullPage:evidence.fullPage};
   for(const item of related){
    if(!item.selectors&&!item.measureSelectors)continue;
    const found=evidence.items.find(x=>x.id===item.id);
    if(!found||requestSignature(found.request)!==requestSignature(item))throw new Error(`${item.id}: capture request missing or changed; recapture the same state with the required selectors`);
    item.boxes=found.boxes;item.measures=found.measures;
    item.geometryImageSha256=evidence.imageSha256;
    item.geometryWarnings=found.warnings;
    if(found.warnings.length){screen.locateErrors.push(...found.warnings.map(w=>`${item.id}: ${w}`));errors++;}
   }
  }catch(e){screen.locateErrors.push(e.message);errors++;}
  if(screen.locateErrors.length)console.error(`warn: ${screen.id}: ${screen.locateErrors.join('; ')}`);
  if(image)screen.image=path.relative(outDir,image);
  if(evidenceFile)screen.evidence=path.relative(outDir,evidenceFile);
 }

fs.writeFileSync(outPath,JSON.stringify(spec,null,2));
console.log(`wrote ${outPath}${errors?' (unresolved geometry; inspect locateErrors)':''}`);
if(errors)process.exitCode=2;
