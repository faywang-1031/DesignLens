// Shared screenshot/geometry contract. No interaction is performed here.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
export const inside = (child, parent) => {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith('..' + path.sep) && rel !== '..' && !path.isAbsolute(rel));
};
export function safeId(value) {
  if (typeof value !== 'string' || !/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]{0,63}$/u.test(value) || /[. ]$/.test(value))
    throw new Error(`Invalid output identifier: ${JSON.stringify(value)}; use letters, numbers, _ or - (up to 64 characters)`);
  return value;
}
export function outputPath(dir, name) {
  const root = fs.realpathSync(dir), dest = path.resolve(root, name);
  if (!inside(dest, root) || path.dirname(dest) !== root || (fs.existsSync(dest) && fs.lstatSync(dest).isSymbolicLink()))
    throw new Error(`Output must stay in its directory: ${name}`);
  return dest;
}
export function uniqueIds(values, label) {
  if (new Set(values).size !== values.length) throw new Error(`Duplicate ${label}`);
  values.forEach(safeId);
}
export function requestOf(item) {
  return { selectors: item.selectors || [], measureSelectors: item.measureSelectors || [], maxPerSelector: item.maxPerSelector ?? 6 };
}
export function requestSignature(item) {
  const stable = value => Array.isArray(value) ? value.map(stable) : value && typeof value==='object' ? Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])])) : value;
  return JSON.stringify(stable(requestOf(item)));
}
export async function assertState(page, checks = []) {
  if (!Array.isArray(checks) || !checks.length) throw new Error('expect must be a nonempty array');
  for (const q of checks) {
    if (!q || !q.selector || !['visible','hidden','attached','detached'].includes(q.state || 'visible')) throw new Error('Invalid state assertion');
    await page.locator(q.selector).waitFor({state:q.state || 'visible',timeout:5000});
    if (q.text !== undefined && !(await page.locator(q.selector).innerText()).includes(q.text)) throw new Error(`Expected text not found: ${q.selector}`);
  }
}

export async function collectGeometry(page, requests, fullPage) {
  return page.evaluate(({requests,fullPage}) => {
    const round = x => Math.round(x * 10) / 10;
    const offset = fullPage ? [scrollX,scrollY] : [0,0];
    const rect = el => {const r=el.getBoundingClientRect();return [r.x+offset[0],r.y+offset[1],r.width,r.height]};
    const visible = el => {const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
    const transformed = el => {for(let p=el;p;p=p.parentElement){const c=getComputedStyle(p);if(c.transform!=='none'||(c.zoom && Number(c.zoom)!==1))return true}return false};
    const length = (v,base) => {if(/^[-\d.]+%$/.test(v))return parseFloat(v)*base/100;if(/^[-\d.]+px$/.test(v)||v==='0')return parseFloat(v);throw new Error(`Unsupported CSS length: ${v}`)};
    return requests.map(item => {
      const request={selectors:item.selectors||[],measureSelectors:item.measureSelectors||[],maxPerSelector:item.maxPerSelector??6};
      const out={id:item.id,request,boxes:[],measures:[],warnings:[]};
      if(fullPage&&(scrollX||scrollY)){out.warnings.push('Full-page geometry from a scrolled viewport is unsupported; capture at the top or use fullPage:false');return out}
      const select = (s,index=0) => {const el=document.querySelectorAll(s)[index];if(!el||!visible(el))throw new Error(`No visible match: ${s}`);return el};
      for(const s of request.selectors)try{
        const all=[...document.querySelectorAll(s)].filter(visible);
        if(!all.length)throw new Error(`No visible match: ${s}`);
        if(all.length>request.maxPerSelector)out.warnings.push(`${s}: ${all.length} matches; only ${request.maxPerSelector} included`);
        out.boxes.push(...all.slice(0,request.maxPerSelector).map(el=>rect(el).map(round)));
      }catch(e){out.warnings.push(e.message)}
      out.boxes=[...new Map(out.boxes.map(b=>[JSON.stringify(b),b])).values()];
      for(const q of request.measureSelectors)try{
        const el=select(q.selector || q.selectors?.[0],q.index||0),[x,y,w,h]=rect(el),s=getComputedStyle(el);
        const add=m=>out.measures.push({...m,...(q.bad?{bad:true}:{})});
        if(q.type==='size')add({type:'size',box:[x,y,w,h].map(round),label:`${round(w)} × ${round(h)}`,basis:'rendered bounding box'});
        else if(q.type==='gap'){
          const b=select(q.selectors[1],q.index||0),B=rect(b),A=[x,y,w,h];let box,dir,g;
          if(B[1]>=y+h||y>=B[1]+B[3]){
            const [u,d]=B[1]>=y?[A,B]:[B,A],lo=Math.max(u[0],d[0]),hi=Math.min(u[0]+u[2],d[0]+d[2]);
            if(hi<=lo)throw new Error('Gap has no shared horizontal span');g=d[1]-u[1]-u[3];dir='y';box=[lo,u[1]+u[3],hi-lo,g];
          }else{
            const [l,r]=B[0]>=x?[A,B]:[B,A],lo=Math.max(l[1],r[1]),hi=Math.min(l[1]+l[3],r[1]+r[3]);g=r[0]-l[0]-l[2];
            if(hi<=lo||g<=0)throw new Error('Overlapping objects have no positive gap');dir='x';box=[l[0]+l[2],lo,g,hi-lo];
          }
          if(g<=0)throw new Error('No positive gap');add({type:'gap',dir,box:box.map(round),label:String(round(g)),basis:'rendered gap'});
        }else if(q.type==='radius'){
          if(transformed(el))throw new Error('Radius of a transformed/zoomed element is not measured');
          const corners=['tl','tr','br','bl'],keys=['borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius'];
          const rs=keys.map(k=>{const a=s[k].trim().split(/\s+/);return [length(a[0],w),length(a[1]||a[0],h)]});
          // CSS corner-overlap reduction uses one factor for all radii.
          const ratio=(axis,sum)=>sum?axis/sum:Infinity;
          const f=Math.min(1,ratio(w,rs[0][0]+rs[1][0]),ratio(w,rs[3][0]+rs[2][0]),ratio(h,rs[0][1]+rs[3][1]),ratio(h,rs[1][1]+rs[2][1]));
          const corner=q.corner||'tr',i=corners.indexOf(corner);if(i<0)throw new Error('Unknown corner');
          const rx=rs[i][0]*f,ry=rs[i][1]*f;
          if((rx===0)!==(ry===0))throw new Error('Degenerate elliptical corner: no reliable arc annotation');
          add({type:'radius',corner,rx:round(rx),ry:round(ry),box:[x,y,w,h].map(round),label:rx===ry?`r ${round(rx)}`:`r ${round(rx)} × ${round(ry)}`,basis:'computed CSS radius resolved to border box'});
        }else if(q.type==='padding'||q.type==='margin'){
          if(transformed(el))throw new Error('Padding/margin of a transformed/zoomed element is not measured');
          const names={t:'Top',r:'Right',b:'Bottom',l:'Left'};
          for(const side of q.sides||'trbl'){
            const name=names[side];if(!name)throw new Error('Unknown side');
            const v=length(s[q.type+name],side==='t'||side==='b'?h:w);if(v<=0)continue;
            const T=length(s.borderTopWidth,h),R=length(s.borderRightWidth,w),B=length(s.borderBottomWidth,h),L=length(s.borderLeftWidth,w);
            const boxes=q.type==='padding'?{t:[x+L,y+T,w-L-R,v],b:[x+L,y+h-B-v,w-L-R,v],l:[x+L,y+T,v,h-T-B],r:[x+w-R-v,y+T,v,h-T-B]}:{t:[x,y-v,w,v],b:[x,y+h,w,v],l:[x-v,y,v,h],r:[x+w,y,v,h]};
            add({type:'gap',dir:'lr'.includes(side)?'x':'y',box:boxes[side].map(round),label:q.type==='margin'?`margin ${round(v)}`:String(round(v)),basis:q.type==='margin'?'computed margin; not actual separation (may collapse)':'computed padding'});
          }
        }else throw new Error(`Unsupported measure: ${q.type}`);
      }catch(e){out.warnings.push(`${q.type}: ${e.message}`)}
      return out;
    });
  },{requests,fullPage});
}

export async function captureEvidence(page,{file,state,stateStatus,theme,fullPage,requests=[]}) {
  uniqueIds(requests.map(x=>x.id),'finding ids');
  const meta=await page.evaluate(()=>({scroll:{x:scrollX,y:scrollY},scale:devicePixelRatio,url:location.href}));
  const before=await collectGeometry(page,requests,fullPage);
  const bytes=await page.screenshot({path:file,fullPage});
  const after=await collectGeometry(page,requests,fullPage);
  const geometryStable=JSON.stringify(before)===JSON.stringify(after);
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20),scale=meta.scale;
  const scaled=before.map(item=>{
    if(!geometryStable)return {...item,boxes:[],measures:[],warnings:[...item.warnings,'Geometry changed during capture; locate manually on this image']};
    const inBounds=b=>b.length===4&&b.every(Number.isFinite)&&b[2]>0&&b[3]>0&&b[0]>=0&&b[1]>=0&&b[0]+b[2]<=width+.1&&b[1]+b[3]<=height+.1;
    const box=b=>b.map(v=>Math.round(v*scale*10)/10);
    const boxes=item.boxes.map(box).filter(b=>{if(inBounds(b))return true;item.warnings.push('Partially/outside-image object omitted; annotate its visible portion manually');return false});
    const measures=item.measures.map(m=>({...m,box:box(m.box),...(m.rx!==undefined?{rx:m.rx*scale,ry:m.ry*scale}:{}),unit:'CSS px'})).filter(m=>{if(inBounds(m.box))return true;item.warnings.push('Measurement outside image omitted');return false});
    return {...item,boxes,measures};
  });
  const evidence={schemaVersion:1,image:path.basename(file),imageSha256:sha256(bytes),imageWidth:width,imageHeight:height,viewport:page.viewportSize(),...meta,theme,fullPage,state,stateStatus,geometryStable,items:scaled};
  const evidenceFile=outputPath(path.dirname(file),path.basename(file)+'.evidence.json');
  fs.writeFileSync(evidenceFile,JSON.stringify(evidence,null,2));
  return {evidence,evidenceFile};
}
