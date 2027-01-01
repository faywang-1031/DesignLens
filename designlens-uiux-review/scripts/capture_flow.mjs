#!/usr/bin/env node
// DesignLens: capture every page and state of a flow, cut zoomed tiles for the
// geometry check, and list system-default controls and same-kind button sizes.
//
// Usage:
//   node capture_flow.mjs --rules C5 D-C5
//   node capture_flow.mjs plan.json <out-dir> [--inventory] [--no-native-popups]
//   node capture_flow.mjs --tile-image <screenshot.png> <out-dir> [--scale 2] [--tile-height 600]
//
// plan.json (relative paths resolve against the plan file):
// {
//   "target": { "url": "http://localhost:5173/" } | { "file": "path/to/index.html" },
//   "viewports": [ { "name": "desktop", "width": 1440, "height": 900 },
//                  { "name": "mobile",  "width": 390,  "height": 844 } ],
//   "themes": ["light"],            // "light" and/or "dark" (prefers-color-scheme)
//   "scale": 2,                     // device scale factor; 2 is best for the geometry check
//   "tiles": false,                  // also save zoomed tiles per screenshot
//   "tileHeight": 600,              // tile height in CSS px
//   "waitMs": 600,                  // wait after load and after each step
//   "allowLiveInteraction": false,  // see "Read-only" below
//   "states": [
//     { "id": "orders-default" },
//     { "id": "orders-filter-open", "path": "#/orders", "steps": [ { "click": ".filter-button" } ], "expect":[{"selector":".filter-panel","state":"visible"}] },
//     { "id": "signup-invalid", "steps": [ { "fill": ["#email", "abc"] }, { "click": "button[type=submit]" } ] },
//     { "id": "card-hover", "steps": [ { "hover": ".card" } ], "fullPage": true },
//     { "id": "name-focus", "steps": [ { "focus": "#name" } ] },
//     { "id": "scrolled", "steps": [ { "scroll": 900 } ], "fullPage": true },
//     { "id": "menu-closed", "steps": [ { "click": ".menu" }, { "press": "Escape" }, { "wait": 300 } ] }
//   ]
// }
// Examples with steps but no expect produce diagnostic evidence only.
// WC8 adds a 320 CSS px viewport and temporary 200% text-style runs.
// textResize metadata identifies the stress test; this is not native browser zoom.
// Each state uses an isolated browser context (not a reset of server data).
// Steps: click, hover, focus, fill [selector, text], press (key), scroll, wait,
// select [selector,value], check, uncheck, drag [from,to], back:true,
// scrollIntoView, scrollInside [selector,top], waitFor (visible selector).
// Use expect:[{selector:'#panel',state:'visible',text:'optional'}] to verify a
// target state. A failed step stops that state. Failed/unverified screenshots
// are diagnostic only; exit 2 signals partial capture. Add state.findings with
// {id,selectors,measureSelectors} to obtain geometry from that same screenshot.
//
// Outputs (in <out-dir>): shot-{state}-{viewport}-{theme}.png, its evidence
// sidecar, tiles, manifest.json, and with --inventory
// inventory.json (system-default controls and button groups per viewport,
// values read from the DOM = Measured).
//
// On Windows, desktop captures also open visible native selects and dates in a foreground browser (Python + Pillow). Use --no-native-popups for background-only capture. Their implementation
// is inventory evidence, not proof of appearance or a C5-7 defect. Dismissed
// native dialogs invalidate state verification and are recorded explicitly.
//
// Read-only: never writes to the reviewed project (the output folder must be
// outside it). Interaction steps run on local files and localhost; on any other
// host only steps that open and look (hover, focus, scroll, wait) run unless
// "allowLiveInteraction" is true, which you set only when the user has agreed,
// and never for steps that submit, buy, delete, or post.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { captureEvidence, assertState, uniqueIds, outputPath } from './evidence_capture.mjs';
import {createHash} from 'node:crypto';
import { measureRendered, describeGeometry } from './measure_geometry.mjs';
import { applyTextScale } from './text_resize.mjs';

async function launchBrowser(){ const channel=process.env.DESIGNLENS_BROWSER; if(channel)return chromium.launch({channel}); try{return await chromium.launch();}catch(first){try{return await chromium.launch({channel:"msedge"});}catch{throw first;}} }
const require = createRequire(import.meta.url);
const chromium = { launch: options => require('playwright').chromium.launch(options) };

const args = process.argv.slice(2);
const flag = (name, def) => {
  const i = args.indexOf(name);
  if (i < 0) return def;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
// Native crops supplement page shots. Inspect actual pixels before describing an open panel.
const nativePopups=!args.includes('--no-native-popups');
for(const name of ['--native-popups','--no-native-popups'])if(args.includes(name))args.splice(args.indexOf(name),1);
const inventory = args.includes("--inventory");
if (inventory) args.splice(args.indexOf("--inventory"), 1);

const isInside = (child, parent) => {
  const rel = path.relative(parent, child);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
};

async function tileImage(imgPath, outDir, scale, tileH) {
  const buf = fs.readFileSync(imgPath);
  const ext = path.extname(imgPath).slice(1).toLowerCase() || "png";
  const b64 = buf.toString("base64");
  const browser = await launchBrowser();
  try {
    const probe = await browser.newPage();
    await probe.setContent(`<img id=i src="data:image/${ext === "jpg" ? "jpeg" : ext};base64,${b64}">`);
    const { w, h } = await probe.$eval("#i", (el) => ({ w: el.naturalWidth, h: el.naturalHeight }));
    await probe.close();
    const ctx = await browser.newContext({ viewport: { width: w, height: Math.min(h, 2000) }, deviceScaleFactor: scale });
    const page = await ctx.newPage();
    await page.setContent(`<style>html,body{margin:0;background:#fff}img{display:block}</style><img src="data:image/${ext === "jpg" ? "jpeg" : ext};base64,${b64}">`);
    await page.waitForTimeout(200);
    const base = path.basename(imgPath).replace(/\.[^.]+$/, "");
    const files = await cutTiles(page, w, h, tileH, path.join(outDir, base));
    console.log(`wrote ${files.length} tiles for ${imgPath} (image ${w}×${h}, enlarged ×${scale})`);
    await ctx.close();
  } finally {
    await browser.close();
  }
}

async function cutTiles(page, width, height, tileH, prefix) {
  const cols = width > 800 ? 2 : 1;
  const colW = Math.ceil(width / cols);
  const files = [];
  let n = 1;
  for (let y = 0; y < height; y += tileH) {
    for (let c = 0; c < cols; c++) {
      const x = c * colW;
      const clip = { x, y, width: Math.min(colW, width - x), height: Math.min(tileH, height - y) };
      if (clip.width <= 0 || clip.height <= 0) continue;
      const f = `${prefix}.t${String(n++).padStart(2, "0")}.png`;
      await page.screenshot({ path: f, clip, fullPage: true });
      files.push(path.basename(f));
    }
  }
  return files;
}

const INVENTORY_JS = () => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
  };
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return [r.left + scrollX, r.top + scrollY, r.width, r.height].map((v) => Math.round(v));
  };
  const name = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    else if (el.classList.length) s += "." + [...el.classList].slice(0, 2).join(".");
    return s;
  };
  const label = (el) => (el.getAttribute("aria-label") || el.innerText || el.value || el.getAttribute("placeholder") || "").trim().slice(0, 40);
  const nativeTypes = ["date", "time", "datetime-local", "month", "week", "color", "file", "range"];
  const native = [];
  for (const el of document.querySelectorAll("select")) {
    native.push({ kind: "select (native pop-up list)", el: name(el), label: label(el), visible: visible(el), box: box(el), appearance: getComputedStyle(el).appearance, options: el.options.length });
  }
  for (const el of document.querySelectorAll("input")) {
    if (nativeTypes.includes(el.type)) native.push({ kind: `input[type=${el.type}] (native picker)`, el: name(el), label: label(el), visible: visible(el), box: box(el) });
    if (el.getAttribute("list")) native.push({ kind: "input with datalist (native suggestion list)", el: name(el), label: label(el), visible: visible(el), box: box(el) });
  }
  const titled = [...document.querySelectorAll("[title]")].filter(visible);
  if (titled.length) native.push({ kind: "title attribute (native tooltip)", count: titled.length, examples: titled.slice(0, 5).map(name) });
  for (const el of document.querySelectorAll("dialog")) native.push({ kind: "dialog element", el: name(el), open: el.open });

  const btnSel = "button, [role=button], input[type=button], input[type=submit], a[class*=btn], a[class*=button]";
  const buttons = [...document.querySelectorAll(btnSel)].filter(visible);
  const groups = new Map();
  for (const el of buttons) {
    const p = el.parentElement;
    if (!groups.has(p)) groups.set(p, []);
    groups.get(p).push(el);
  }
  const buttonGroups = [];
  for (const [p, els] of groups) {
    if (els.length < 2) continue;
    const items = els.map((el) => {
      const cs = getComputedStyle(el);
      const b = box(el);
      return { el: name(el), text: label(el), width: b[2], height: b[3], fontSize: cs.fontSize, padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(" ") };
    });
    const hs = items.map((i) => i.height);
    const ws = items.map((i) => i.width);
    buttonGroups.push({
      parent: name(p),
      box: box(p),
      heightsDiffer: Math.max(...hs) - Math.min(...hs) > 2,
      widthsDiffer: Math.max(...ws) - Math.min(...ws) > 2,
      items,
    });
  }
  return { native, buttonGroups };
};

async function capturePopups(page, browser, outDir, base, wait, canInteract) {
  const session=await browser.newBrowserCDPSession();
  const {processInfo}=await session.send('SystemInfo.getProcessInfo').finally(()=>session.detach());
  const pid=processInfo.find(p=>p.type==='browser').id;
  const items=page.locator('select:not([multiple]):visible:enabled,input[type=date]:visible:enabled');
  const captures=[];
  for(let i=0,n=await items.count();i<n;i++){
    const el=items.nth(i);
    if(!canInteract())break;
    if(await el.evaluate(e=>e.size>1 && e.localName==='select'))continue;
    const entry={control:await el.evaluate(e=>e.id||e.name||e.localName),index:i};
    captures.push(entry);
    let opened=false;
    try {
      await page.bringToFront();
      await el.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      await page.waitForTimeout(wait);
      const rect=await el.boundingBox();
      if(!rect)throw Error('Control not visible');
      const size=page.viewportSize()||await page.evaluate(()=>({width:innerWidth,height:innerHeight}));
      const file=base+'-native-'+i+'.png';
      if(!canInteract())throw Error('Interaction not allowed');
      await el.evaluate(e=>e.showPicker());
      opened=true;
      await page.waitForTimeout(Math.max(600,wait));
      const args=[pid,rect.x,rect.y,rect.width,rect.height,size.width,size.height].map(v=>String(Math.round(v)));
      const run=require('node:child_process').spawnSync('python',[fileURLToPath(new URL('./native_crop.py',import.meta.url)),...args,outputPath(outDir,file)],{encoding:'utf8',timeout:5000,windowsHide:true});
      if(run.status!==0)throw Error(run.error?.message||run.stderr.trim()||'Desktop capture unavailable');
      entry.file=file;
    }catch(e){entry.warning=e.message;}
    finally{if(opened)await page.keyboard.press('Escape').catch(()=>{});}
  }
  return captures;
}



// Use the installed reference text so the review view follows the same edition as the skill.
// Source sections are authoritative. Keys locate sections; they never decide applicability.
const localize=(zh,en)=>false?zh:en;
const guideCache=new Map();
function ruleSections(){
  if(guideCache.size)return guideCache;
  function add(id,name,body){
    guideCache.set(id,{name,body:body.trim(),label:body.trim().split('\n')[0].replace(/^#+\s*/,'')});
  }
  for(const name of ['ui-component-rules','ui-foundation-rules','ui-page-rules','ai-taste-rules',
    'quick-checklist','input-modes','redline-page','geometry-check','aesthetic-creativity','task-walkthrough','ux-principles','interaction-containers',
    'component-glossary','platform-routing','platform-web-wcag','evidence-and-severity','finding-taxonomy','report-template','repair-reference','repair-resource-catalog','repair-execution']){
    const raw=fs.readFileSync(new URL('../references/'+name+'.md',import.meta.url),'utf8').replace(/\r\n/g,'\n');
    add(name,name,raw);
    const hs=[...raw.matchAll(/^(#{2,4}) +(.+)$/gm)];
    for(const [i,m] of hs.entries()){
      const id=m[2].match(/^(C\d+|F\d+|P\d+|AI\d+)\s/)?.[1]
        ||m[2].match(/^([ABCD]) §(C\d+)\s/)?.slice(1).join('-')
        ||(name==='ui-component-rules'&&/^### [ABCD]\./.test(m[0])?'platform-'+m[2][0]:null)
        ||(name==='ui-component-rules'&&/^## (扩展规则|Extended rules)/.test(m[0])?'CX':null)
        ||(name==='ui-page-rules'&&m[2].startsWith('0.4 ')?'focus':null)
        ||(/^0\. /.test(m[2])?name+'-intro':null);
      if(!id)continue;
      const end=hs.slice(i+1).find(n=>n[1].length<=m[1].length)?.index??raw.length;
      add(id,name,raw.slice(m.index,end));
    }
  }
  return guideCache;
}
function ruleText(keys){
  return [...new Set(keys)].map(k=>{
    const r=ruleSections().get(k);
    if(!r)throw Error('Unknown section '+k+' · '+[...ruleSections().keys()].join(' '));
    return 'references/'+r.name+'.md\n'+r.body;
  }).join('\n\n');
}
function saveRules(outDir){
  const dir=path.join(outDir,'rules');
  fs.mkdirSync(dir,{recursive:true});
  const index=[];
  for(const [k,r] of ruleSections()){
    fs.writeFileSync(path.join(dir,k+'.md'),ruleText([k]));
    index.push(k+'  '+r.label);
  }
  fs.writeFileSync(path.join(dir,'index.txt'),index.join('\n'));
}
function showRules(keys){
  return [...new Set(keys)].filter(k=>ruleSections().has(k)).map(k=>'<a href="rules/'+k+'.md">'+escapeText(ruleSections().get(k).label)+'</a>').join(' · ');
}
const ruleMenu=[
  ['1–2','quick-checklist','input-modes'],['3','task-walkthrough','focus'],['4','platform-routing','platform-web-wcag'],
  ['5','ui-foundation-rules','ui-component-rules','ui-component-rules-intro','component-glossary','CX','ui-page-rules','geometry-check'],
  ['5 · A/B/C/D','platform-A','platform-B','platform-C','platform-D'],
  ['6','ux-principles','interaction-containers'],['7','ai-taste-rules','aesthetic-creativity','repair-reference','repair-resource-catalog'],
  ['8–11','evidence-and-severity','finding-taxonomy','report-template','repair-reference','repair-execution','redline-page']
];
function guideNotes(){
  return ruleMenu.map(([n,...keys])=>n+'  '+keys.map(k=>'rules/'+k+'.md').join('  ')).join('\n');
}
function relatedRules(report,inside){
  const keys=new Set();
  for(const g of report.groups)if(inside(g.x,g.y,g.width,g.height))for(const k of g.rules)keys.add(k);
  for(const r of report.rows){
    const b=r.box;
    if(!b||!inside(b.x,b.y,b.width,b.height))continue;
    if(['select','input','textarea'].includes(r.node.tag)||r.node.role==='combobox')keys.add('C5');
    if(r.node.tag==='button'||r.node.role==='button')keys.add('C1');
    if(r.svg.length)keys.add('F9');
    if(r.control)keys.add('C2');
    if(r.control||r.svg.length)keys.add('C12');
  }
  return [...keys];
}


function readingGuide(){
  const doc=name=>fs.readFileSync(new URL('../references/'+name+'.md',import.meta.url),'utf8').split(/\r?\n/);
  const page=doc('ui-page-rules'), start=page.findIndex(l=>/^### 0\.4\b/.test(l));
  const focus=page.slice(start+1).join('\n').split('\n#')[0].split('\n').filter(l=>/^[1-4]\. /.test(l)).slice(0,4);
  const geometry=doc('geometry-check').filter(l=>/^\| G[1-9] \|/.test(l)).map(l=>l.split('|').slice(1,4).join(' '));
  return ['ui-page-rules.md §0.4',...focus,'geometry-check.md',...geometry].join('\n').replaceAll('**','');
}
const controls='a,button,input,select,textarea,summary,[role=button],[role=combobox],[role=tab],[role=menuitem],svg:not(a svg,button svg,[role=button] svg,[role=tab] svg,[role=menuitem] svg)';
const fmt=n=>Math.round(n*100)/100;
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Browser layout boxes include generated content that querySelectorAll cannot return.
// Nearby centres are references for inspection, not inferred design constraints.
async function axes(page){
  const cdp=await page.context().newCDPSession(page);
  try{
    const {documents:[{nodes,layout}],strings}=await cdp.send('DOMSnapshot.captureSnapshot',{computedStyles:[]});
    const pseudo=new Map(nodes.pseudoType.index.map((n,i)=>[n,strings[nodes.pseudoType.value[i]]]));
    const boxes=[];
    for(let i=0;i<layout.nodeIndex.length;i++){
      const n=layout.nodeIndex[i],tag=strings[nodes.nodeName[n]].toLowerCase();
      if(nodes.nodeType[n]!==1&&!pseudo.has(n))continue;
      const [x,y,w,h]=layout.bounds[i];
      if(w<=0||h<=0)continue;
      const attrs=nodes.attributes[n]||[],keys={};
      for(let j=0;j<attrs.length;j+=2)if(['class','id'].includes(strings[attrs[j]]))keys[strings[attrs[j]]]=strings[attrs[j+1]];
      const name=keys.id?'#'+keys.id:keys.class?'.'+keys.class.trim().split(/\s+/)[0]:tag;
      boxes.push({n,x,y,w,h,name:pseudo.has(n)?'::'+pseudo.get(n):name});
    }
    const result=[];
    for(const line of boxes){
      const {n,x,y,w,h}=line,vertical=h>w;
      if(Math.min(w,h)>6||Math.max(w,h)<4*Math.min(w,h))continue;
      const parent=nodes.parentIndex[n],start=vertical?y:x,length=vertical?h:w;
      const mid=vertical?x+w/2:y+h/2;
      const refs=[];
      for(const a of boxes){
        if(a.n===n||a.n===parent||Math.min(a.w,a.h)<6)continue;
        const pos=vertical?a.y+a.h/2:a.x+a.w/2,span=vertical?a.h:a.w;
        const cross=vertical?a.w:a.h,centre=vertical?a.x+a.w/2:a.y+a.h/2;
        if(pos<start-span||pos>start+length+span||Math.abs(centre-mid)>cross/2+8||span>length*1.5)continue;
        let p=nodes.parentIndex[a.n];
        while(p>0&&p!==parent)p=nodes.parentIndex[p];
        if(p!==parent)continue;
        refs.push({name:a.name,x:a.x,y:a.y,w:a.w,h:a.h,centre:fmt(centre),delta:fmt(mid-centre)});
      }
      result.push({...line,axis:vertical?'X':'Y',mid:fmt(mid),refs});
    }
    return result;
  }finally{await cdp.detach();}
}

// Prefer a boundary near a grid line, retain overlapping coverage for large or unstructured layouts.
function edges(length,limit,rects,axis){
  const n=Math.ceil(length/limit),step=length/n,points=[0];
  const spans=rects.map(b=>[b[axis],b[axis]+b[axis==='x'?'width':'height']])
    .filter(([a,b])=>a<length&&b>0&&b-a>0&&b-a<=limit);
  for(let i=1;i<n;i++){
    const centre=i*step;
    const options=[centre,...new Set(spans.flat().filter(k=>Math.abs(k-centre)<step*.25))];
    const score=k=>spans.reduce((s,[a,b])=>s+(k>a&&k<b?1:0),Math.abs(k-centre)/step);
    let best=centre,cost=score(best);
    for(const k of options){const c=score(k);if(c<cost){best=k;cost=c;if(c<1)break}}
    points.push(Math.round(best));
  }
  return [...points,length];
}
const uiStyle='body{margin:3% auto;padding:0 3%;max-width:1400px;font:15px/1.65 system-ui;color:#183844}a{color:#00665d}small{display:block}section{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:2%;border-top:1px solid #bcc;padding:18px 0}img{max-width:100%;height:auto}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.65 monospace}summary{cursor:pointer}article{display:flex;gap:14px;overflow:auto}figure{margin:0;min-width:min(560px,90vw)}details{padding:8px 0}@media(max-width:760px){section{display:block}}';
function comparison(outDir,manifest){
  const sets=new Map(),txt=[],parts=[];
  const add=(key,file,s,link)=>{
    if(!sets.has(key))sets.set(key,new Map());
    const digest=createHash('sha256').update(fs.readFileSync(outputPath(outDir,file))).digest('hex');
    const set=sets.get(key);
    if(!set.has(digest))set.set(digest,{file,states:[]});
    set.get(digest).states.push({shot:s,link});
  };
  for(const s of manifest.shots){
    if(!s.review)continue;
    const scope=s.viewport+' / '+s.theme+(['observed','verified'].includes(s.stateStatus)?'':' / '+s.stateStatus);
    for(const v of s.views){
      const {scroll,viewport}=JSON.parse(fs.readFileSync(outputPath(outDir,v.file),'utf8'));
      const key=scope+' · '+viewport.join('×')+' @ '+scroll.join(',');
      add(key,v.image,s,v.file);
      v.regions.forEach((file,i)=>add(key+' · '+v.rects[i].join(','),file,s,v.file));
    }
    for(const p of s.nativePopups)if(p.file)add(scope+' · '+p.control+' #'+p.index,p.file,s,s.notes);
  }
  for(const [k,set] of sets){
    txt.push('\n'+k);
    const cards=[];
    for(const {file,states} of set.values()){
      txt.push(file+'  '+states.map(({shot,link})=>shot.state+' ['+shot.stateStatus+'] → '+shot.notes+' / '+link).join('  '));
      const links=states.map(({shot,link})=>'<a href="'+encodeURIComponent(shot.review)+'">'+escapeText(shot.state+' ['+shot.stateStatus+']')+'</a> · <a href="'+encodeURIComponent(link)+'">'+escapeText(link)+'</a>').join('<br>');
      cards.push('<figure><figcaption>'+links+'</figcaption><a href="'+encodeURIComponent(file)+'"><img loading="lazy" src="'+encodeURIComponent(file)+'"></a></figure>');
    }
    parts.push('<details'+(set.size>1?' open':'')+'><summary>'+escapeText(k)+' · '+set.size+'</summary><article>'+cards.join('')+'</article></details>');
  }
  const title=localize('同视口状态对照','State comparison');
  const note=localize('只合并同位置的相同图像。状态数据分别保留。展开单图组检查未变化或仅出现一次的区域。','Only identical views at matching locations share an image. Inspect single entries too. State data stays separate.');
  const nav=manifest.shots.map(s=>s.review?'<a href="'+encodeURIComponent(s.review)+'">'+escapeText(s.file)+'</a>':escapeText(s.file+' · '+s.stateStatus)).join(' · ');
  fs.writeFileSync(outputPath(outDir,'review.html'),'<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+uiStyle+'</style><h1>'+title+'</h1><p>'+note+'</p><p><a href="rules/index.txt">'+localize('规则目录','Rule index')+'</a> · '+nav+'</p>'+parts.join(''));
  fs.writeFileSync(outputPath(outDir,'review.txt'),[note,'rules/index.txt',...manifest.shots.map(s=>s.file+'  '+s.stateStatus+'  '+(s.notes||'—')),...txt].join('\n'));
  manifest.comparison='review.html';manifest.reading='review.txt';
}


// Cut the same PNG used for the pixel sample; keep device pixels intact.
async function crops(page,png,report,lines,base,outDir){
  const [vw,vh]=report.viewport,[sx,sy]=report.scroll,regions=[];
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20);
  const rects=[...report.groups,...report.rows.map(r=>r.box).filter(Boolean)].map(b=>({
    x:b.x*width/vw,y:b.y*height/vh,width:b.width*width/vw,height:b.height*height/vh}));
  const xs=edges(width,1400,rects,'x'),ys=edges(height,1150,rects,'y');
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){
    const x=Math.max(0,xs[i]-36),y=Math.max(0,ys[j]-36);
    const w=Math.min(width,xs[i+1]+36)-x,h=Math.min(height,ys[j+1]+36)-y;
    const file=base+'-'+(regions.length+1)+'.png';
    const data=await page.evaluate(async({src,x,y,w,h})=>{
      const bitmap=await createImageBitmap(new Blob([Uint8Array.from(atob(src),s=>s.charCodeAt(0))],{type:'image/png'}));
      const tile=document.createElement('canvas');tile.width=w;tile.height=h;
      tile.getContext('2d').drawImage(bitmap,x,y,w,h,0,0,w,h);bitmap.close();
      return tile.toDataURL().split(',')[1];
    },{src:png.toString('base64'),x,y,w,h});
    fs.writeFileSync(outputPath(outDir,file),Buffer.from(data,'base64'));
    const inside=(a,b,c,d)=>a<(x+w)*vw/width&&a+c>x*vw/width&&b<(y+h)*vh/height&&b+d>y*vh/height;
    const notes=['origin '+fmt(sx+x*vw/width)+','+fmt(sy+y*vh/height)+' · scale '+fmt(width/vw)];
    const keys=relatedRules(report,inside);
    if(keys.length)notes.push(keys.map(k=>'rules/'+k+'.md').join(' '));
    for(const g of report.groups)if(inside(g.x,g.y,g.width,g.height))notes.push(g.description);
    for(const row of report.rows){
      const b=row.box;
      if(!b||!inside(b.x,b.y,b.width,b.height))continue;
      const px=row.pixels,info=[row.target+' #'+row.index,fmt(b.width)+'×'+fmt(b.height),'cx,y '+fmt(sx+b.cx)+','+fmt(sy+b.cy)];
      if(px?.unchecked)info.push('pixels? '+px.unchecked);
      else if(px)info.push('ink L/R '+fmt(px.left)+'/'+fmt(px.right)+' · inset '+fmt(px.contentLeft)+'/'+fmt(px.contentRight));
      info.push(...row.relations);
      if(row.occupancy)info.push('slot '+fmt(row.occupancy.slot)+' / '+fmt(row.occupancy.available));
      for(const c of report.candidates)if(c.row===row.index)info.push(c.kind+' '+JSON.stringify(c.values,(k,v)=>typeof v==='number'?fmt(v):v));
      notes.push(info.join(' · '));
    }
    for(const l of lines)if(inside(l.x-sx,l.y-sy,l.w,l.h))
      notes.push(l.name+' '+l.axis+'='+l.mid+' ['+[l.x,l.y,l.w,l.h].map(fmt).join(',')+'] '+l.refs.map(a=>a.name+' '+a.centre+' Δ'+a.delta+' ('+a.relative+')').join(' / '));
    regions.push({file,notes,rect:[x,y,w,h]});
  }
  return regions;
}

async function captureReview(page,{outDir,base,stateStatus,selector=controls,parts={},fullPage=true,nativePopups=true,desktopUnavailable=false,panelReason,allowLiveInteraction=false,waitMs=300}){
  if(typeof base!=="string"||!/^[\p{L}\p{N}_.-]+$/u.test(base||''))throw Error('Use a simple unique capture name');
  if(page.url().startsWith('file:')&&isInside(path.resolve(outDir),path.dirname(fileURLToPath(page.url()))))throw Error('Choose output outside the app');
  fs.mkdirSync(outDir,{recursive:true});
  const initial=await page.evaluate(()=>[scrollX,scrollY]);
  const result={stateStatus,overview:base+'.png',views:[],nativePopups:[],warnings:[]};
  if(stateStatus==='unverified')result.warnings.push('Diagnostic only: add an observable expect and replay before counting this state or annotating it.');
  const save=(file,data)=>fs.writeFileSync(outputPath(outDir,file),data);
  const local=()=>{const u=new URL(page.url());return u.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(u.hostname)};
  const canInteract=()=>local()||allowLiveInteraction===true;
  const scroll=async(x,y)=>{await page.evaluate(([x,y])=>window.scrollTo({left:x,top:y,behavior:'instant'}),[x,y]);await page.waitForTimeout(waitMs)};
  const {h,v}=await page.evaluate(()=>({h:document.documentElement.scrollHeight,v:innerHeight}));
  const stops=new Set([initial[1]]);
  if(fullPage&&v>0)for(let y=0;y<h;y+=v)stops.add(Math.min(y,Math.max(0,h-v)));
  const text=[];
  try{
    for(const y of stops){
      if(y!==initial[1])await scroll(initial[0],y);
      try{
      let png;
        const id=base+'.v'+(result.views.length+1);
        const report=await measureRendered(page,{selector,state:id,parts},buf=>{png=buf});
        report.stateStatus=stateStatus;
        report.axes=await axes(page).catch(e=>{result.warnings.push('Axis data unavailable: '+e.message);return []});
        describeGeometry(report,localize('zh','en'));
        const image=id+'.png';
        save(image,png);
        const regions=await crops(page,png,report,report.axes,id,outDir);
        save(id+'.json',JSON.stringify(report));
        result.views.push({file:id+'.json',image,rects:regions.map(r=>r.rect),regions:regions.map(r=>r.file)});
        text.push(image+'  ['+id+'.json] '+localize('完整视口','Full viewport')+' · '+report.scroll.join(','));
        for(const r of regions)text.push(r.file+'  ['+id+'.json]\n'+r.notes.join('\n'));
      }catch(e){result.warnings.push('Measurement incomplete at y='+y+': '+e.message);}
    }
    if(stops.size>1)await scroll(...initial);
    if((nativePopups||desktopUnavailable||panelReason)&&await page.evaluate(()=>innerWidth>=600)&&await page.locator('select:not([multiple]):visible:enabled,input[type=date]:visible:enabled').count()){
      if(panelReason)result.warnings.push(panelReason);
      else if(desktopUnavailable||process.platform!=='win32'||!canInteract())result.warnings.push('Native panels not captured: Windows desktop or permitted interaction required.');
      else try{result.nativePopups=await capturePopups(page,page.context().browser(),outDir,base,waitMs,canInteract);}catch(e){result.warnings.push('Native panels unavailable: '+e.message);}
    }
  }finally{
    if(!page.isClosed()&&(result.nativePopups.length||result.views.length<stops.size))await scroll(...initial);
  }
  for(const item of result.nativePopups)if(item.warning)result.warnings.push(item.control+' '+item.warning);
  const panels=result.nativePopups.filter(p=>p.file).map(p=>p.file+'  '+p.control+' · rules/C5.md · '+localize('对照触发器和页面风格','Compare with the trigger and page'));
  text.unshift(...panels);
  const heading=stateStatus+localize(' · CSS px · 中心用文档坐标 · Δ = 线轴减邻近中心 · 看原图确认参照',' · CSS px · document centres · Δ = line − nearby centre · inspect actual images');
  const guide=readingGuide();
  const keys=[...new Set(text.flatMap(s=>[...s.matchAll(/rules\/([A-Z]+\d+)\.md/g)].map(m=>m[1]).filter(k=>ruleSections().has(k))))];
  result.rules=keys;
  const summary=[heading,result.overview,...result.warnings,guideNotes(),...text,guide].join('\n\n');
  result.notes=base+'.txt';result.review=base+'.html';
  save(result.notes,summary);
  const block=t=>{
    const [file,...rest]=t.split('  ');
    const json=rest.join('  ').split('\n')[0].match(/\[([^\]]+\.json)\]/)?.[1];
    const refs=rest.join('  ').match(/rules\/[A-Z]+\d+\.md/g)||[];
    return '<section><a href="'+file+'"><img loading="lazy" src="'+file+'"></a><div>'+showRules(refs.map(n=>n.slice(6,-3)))+'<br>'+(json?'<a href="'+encodeURIComponent(json)+'">JSON</a>':'')+'<pre>'+escapeText(rest.join('  '))+'</pre></div></section>';
  };
  const menu=ruleMenu.map(([n,...ids])=>'<p>'+n+' · '+showRules(ids)+'</p>').join('');
  const full=keys.map(k=>'<details><summary>'+escapeText(ruleSections().get(k).label)+'</summary><pre>'+escapeText(ruleText([k]))+'</pre></details>').join('');
  save(result.review,'<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>DesignLens</title><style>'+uiStyle+'</style><a href="review.html">'+localize('状态对照','Compare states')+'</a><h2>'+escapeText(base)+'</h2><p>'+heading+'</p><pre>'+escapeText(result.warnings.join('\n'))+'</pre><details><summary>'+localize('按步骤查阅规则','Step references')+'</summary>'+menu+'</details>'+full+'<details><summary>'+localize('页面与几何观察','Page and geometry')+'</summary><pre>'+escapeText(guide)+'</pre></details><a href="'+encodeURIComponent(result.overview)+'"><img alt="Overview" src="'+encodeURIComponent(result.overview)+'"></a>'+text.map(block).join(''));
  const cues=text.flatMap(block=>{
    const [title,...notes]=block.split('\n');
    const local=notes.filter(s=>/content-inset|icon-alignment|visual-balance|unused-column| [XY]=[0-9.-]+ .*Δ/.test(s));
    return local.length?[title,...local]:[];
  });
  console.log([result.review+' · '+result.notes,localize('查正文','Read sections')+' · node scripts/capture_flow.mjs --rules '+keys.join(' '),...result.warnings,...panels,...cues].join('\n'));
  return result;
}

async function runPlan(planPath, outDir) {
  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
  const planDir = path.dirname(path.resolve(planPath));
  const t = plan.target || {};
  let baseUrl;
  let live = false;
  if (t.file) {
    const f = path.resolve(planDir, t.file);
    if (isInside(outDir, path.dirname(f))) {
      console.error(`refused: the output folder ${outDir} is inside the reviewed project (${path.dirname(f)}). Choose a folder outside it.`);
      process.exit(2);
    }
    baseUrl = pathToFileURL(f).href;
  } else if (t.url) {
    baseUrl = t.url;
    const host = new URL(t.url).hostname;
    live = !["localhost", "127.0.0.1", "::1", "[::1]"].includes(host);
  } else {
    console.error("plan.target needs a url or a file");
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });
  saveRules(outDir);
  const normal = plan.viewports || [{ name: "desktop", width: 1440, height: 900 }, { name:"mobile",width:390,height:844 }];
  const viewports = [...normal, {name:"wc8-reflow-320",width:320,height:900,wc8:"reflow"},
    ...normal.map(v=>({...v,name:`${v.name}-wc8-text200`,textScale:2,wc8:"text-resize"}))];
  const themes = plan.themes || ["light"];
  const scale = plan.scale || 2;
  const waitMs = plan.waitMs ?? 600;
  const tileH = plan.tileHeight || 600;
  const states = plan.states && plan.states.length ? plan.states : [{ id: "default" }];
  uniqueIds(states.map(s=>s.id),'state ids');
  uniqueIds(viewports.map(v=>v.name),'viewport names');
  uniqueIds(themes,'themes');
  const outputNames=states.flatMap(s=>viewports.flatMap(v=>themes.map(t=>`${s.id}-${v.name}-${t}`)));
  if(new Set(outputNames).size!==outputNames.length)throw new Error('Ambiguous state/viewport combinations produce duplicate output names');
  if(themes.some(t=>!['light','dark'].includes(t)))throw new Error('Themes must be light or dark');
  if(!Number.isFinite(scale)||scale<=0)throw new Error('Invalid scale');
  const lookOnly = new Set(["waitFor","scrollInside","scrollIntoView","hover", "focus", "scroll", "wait"]);
  const manifest = { target: t, scale, shots: [], warnings: [] };
  const inv = {};

  let browser,desktop;
  try {
    for (const vp of viewports) {
      for (const theme of themes) {
        for (const st of states) {
        const popupMode=nativePopups && (!live||plan.allowLiveInteraction===true) && !vp.wc8 && vp.width>=600;
        if(popupMode && process.platform==='win32' && !desktop){
          try{desktop=await launchDesktop();}
          catch(e){manifest.warnings.push(e.message);}
        }
        if(!(popupMode && desktop) && !browser) browser=await launchBrowser();
        const ctx = await (popupMode && desktop || browser).newContext({
          viewport: { width: vp.width, height: vp.height || 900 },
          deviceScaleFactor: scale,
          colorScheme: theme === "dark" ? "dark" : "light",
          isMobile: vp.width < 600,
          hasTouch: vp.width < 600,
        });
          const page = await ctx.newPage();
          const failed = [];
          const stepErrors = [];
          let stateStatus='observed';
          page.on("requestfailed", (r) => failed.push(r.url()));
          page.on("dialog", (d) => { stepErrors.push(`Native ${d.type()} dialog dismissed for capture cleanup; its state was not verified`); d.dismiss().catch(() => {}); });
          const url = st.path ? new URL(st.path, baseUrl).href : baseUrl;
          try { await page.goto(url, { waitUntil: "load", timeout: 45000 });
            await page.evaluate(() => Promise.race([document.fonts?.ready || Promise.resolve(),new Promise(r=>setTimeout(r,3000))]));await page.waitForTimeout(waitMs);
          } catch(e) { stepErrors.push(`Navigation/load failed: ${e.message.split('\n')[0]}`); }
          let textResize=null;
          if(vp.textScale&&!stepErrors.length)try{textResize=await applyTextScale(page,vp.textScale);}catch(e){stepErrors.push("Text resize failed: "+e.message);}
          for (const step of st.steps || []) {
            if(stepErrors.length)break;
            if(!step||Object.keys(step).length!==1){stepErrors.push('Each step must contain exactly one operation');break;}
            const [kind, val] = Object.entries(step)[0];
            const current=new URL(page.url());
            const isLive=current.protocol!=='file:'&&!["localhost","127.0.0.1","[::1]"].includes(current.hostname);
            if ((live||isLive) && plan.allowLiveInteraction!==true && !lookOnly.has(kind)) {
              stepErrors.push(`${kind} skipped: live site, interaction not allowed`);
              stateStatus='skipped';break;
            }
            try {
              if (kind === "click") await page.click(val, { timeout: 5000 });
              else if (kind === "hover") await page.hover(val, { timeout: 5000 });
              else if (kind === "focus") await page.focus(val, { timeout: 5000 });
              else if (kind === "fill") await page.fill(val[0], val[1], { timeout: 5000 });
              else if (kind === "select") await page.selectOption(val[0], {value:val[1]}, {timeout:5000});
              else if (kind === "check" || kind === "uncheck") await page[kind](val, {timeout:5000});
              else if (kind === "drag") await page.dragAndDrop(val[0],val[1],{timeout:5000});
              else if (kind === "back" && val===true) await page.goBack({timeout:10000});
              else if (kind === "waitFor") await page.locator(val).waitFor({state:'visible',timeout:5000});
              else if (kind === "scrollIntoView") await page.locator(val).scrollIntoViewIfNeeded({timeout:5000});
              else if (kind === "scrollInside") await page.locator(val[0]).evaluate((el,top)=>el.scrollTo({top,behavior:'instant'}),val[1],{timeout:5000});
              else if (kind === "press") await page.keyboard.press(val);
              else if (kind === "scroll") await page.mouse.wheel(0, val);
              else if (kind === "wait") await page.waitForTimeout(val);
              else stepErrors.push(`unknown step ${kind}`);
              if (kind !== "wait") await page.waitForTimeout(st.waitMs ?? waitMs);
              if(vp.textScale)textResize=await applyTextScale(page,vp.textScale);
            } catch (e) {
              stepErrors.push(`${kind} ${JSON.stringify(val)}: ${String(e.message).split("\n")[0]}`);
            }
          }
          if(vp.textScale&&!stepErrors.length)try{textResize=await applyTextScale(page,vp.textScale);}catch(e){stepErrors.push("Text resize failed: "+e.message);}
          if(stepErrors.length){if(stateStatus!=='skipped')stateStatus='failed';}
          else if(st.expect){try {await assertState(page,st.expect);stateStatus='verified';}catch(e){stepErrors.push(e.message.split('\n')[0]);stateStatus='failed';}}
          else if((st.steps||[]).length)stateStatus='unverified';
          if(stepErrors.length&&stateStatus==='verified')stateStatus='failed';
          const base = `shot-${st.id}-${vp.name}-${theme}`;
          const file = outputPath(outDir, `${base}.png`);
          const fullPage = st.fullPage !== false;
          const {evidence,evidenceFile}=await captureEvidence(page,{file,state:st.id,stateStatus,theme,fullPage,requests:['verified','observed'].includes(stateStatus)?(st.findings||[]):[]});
          const dims = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
          const shot = { file: `${base}.png`, state: st.id, stateStatus, viewport: vp.name, width: vp.width, theme, fullPage,
            evidence:path.basename(evidenceFile), imageSha256:evidence.imageSha256, geometryStable:evidence.geometryStable };
          shot.wc8=vp.wc8||null;shot.textResize=textResize;
          if (plan.tiles) shot.tiles = await cutTiles(page, vp.width, fullPage ? dims.h : vp.height || 900, tileH, path.join(outDir, base));
          if (failed.length) {
            shot.failedRequests = failed.slice(0, 20);
            console.error(`warn: ${base}: ${failed.length} request(s) failed; the screen may not match what users see`);
          }
          if (stepErrors.length) {
            shot.stepErrors = stepErrors;
            console.error(`warn: ${base}: ${stepErrors.join("; ")}`);
          }
          if (inventory && ['observed','verified','unverified'].includes(stateStatus)){
            const list=await page.evaluate(INVENTORY_JS);
            shot.inventory=base+'.inventory.json';
            fs.writeFileSync(outputPath(outDir,shot.inventory),JSON.stringify({stateStatus,...list}));
            if(st===states[0]&&theme===themes[0]&&stateStatus!=='unverified')inv[vp.name]=list;
          }
          if(['observed','verified','unverified'].includes(stateStatus)){
            try{
            const review=await captureReview(page,{outDir,base,stateStatus,fullPage,
              selector:st.selector?controls+','+st.selector:controls,parts:st.parts,nativePopups:popupMode&&!!desktop,desktopUnavailable:popupMode&&!desktop,
              panelReason:!vp.wc8&&!popupMode&&vp.width>=600?'Native panels not checked: disabled or interaction not authorized.':null,
              allowLiveInteraction:plan.allowLiveInteraction===true,waitMs:Math.min(waitMs,300)});

            shot.rules=review.rules;shot.review=review.review;shot.notes=review.notes;shot.views=review.views;
            shot.nativePopups=review.nativePopups;shot.warnings=review.warnings;
            for(const warning of review.warnings)manifest.warnings.push(base+': '+warning);
            }catch(e){
              shot.warnings=['Detailed capture incomplete: '+e.message];
              manifest.warnings.push(base+': '+shot.warnings[0]);
            }
          }
          manifest.shots.push(shot);
          await ctx.close();
        }
      }
    }
  } finally {
    await desktop?.close();
    await browser?.close();
  }
  try { comparison(outDir,manifest); } catch(e){ console.warn('Comparison unavailable: '+e.message); }
  if(manifest.reading)console.log('review.txt · review.html · rules/index.txt');
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  if (inventory) fs.writeFileSync(path.join(outDir, "inventory.json"), JSON.stringify(inv, null, 2));
  console.log(`wrote ${manifest.shots.length} screenshot(s)${inventory ? " and inventory.json" : ""} to ${outDir}`);
  for(const warning of manifest.warnings) console.warn(warning);
  if(manifest.shots.some(s=>!['observed','verified'].includes(s.stateStatus)||s.warnings?.some(w=>/incomplete/i.test(w))))process.exitCode=2;
}

function launchDesktop(){
  return chromium.launch({channel:process.env.DESIGNLENS_BROWSER||(process.platform==='win32'?'msedge':undefined),headless:false,
    args:['--window-position=0,0','--force-device-scale-factor=1']});
}

if(process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
const tileImg = flag("--tile-image", null);
const scaleArg = Number(flag("--scale", 2)) || 2;
const tileHArg = Number(flag("--tile-height", 600)) || 600;
if(args[0]==='--rules'){
  console.log(args.length>1?ruleText(args.slice(1)):[...ruleSections().keys()].join(' '));
}else if (tileImg) {
  const outDir = path.resolve(args[0] || ".");
  fs.mkdirSync(outDir, { recursive: true });
  await tileImage(path.resolve(tileImg), outDir, scaleArg, tileHArg);
} else {
  const [planPath, out] = args;
  if (!planPath || !out) {
    console.error("Usage: node capture_flow.mjs plan.json <out-dir> [--inventory] [--no-native-popups]\n       node capture_flow.mjs --tile-image <screenshot.png> <out-dir> [--scale 2] [--tile-height 600]");
    process.exit(1);
  }
  await runPlan(planPath, path.resolve(out));
}
}
