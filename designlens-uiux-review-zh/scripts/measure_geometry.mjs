// Pass this self-contained function to page.evaluate after layout settles.
export function measureGeometry({selector, parts = {}, state}) {
  if (!selector || !state) throw Error("selector and state required")
  function box(el) {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el)
    if (!r.width || !r.height || s.visibility !== 'visible' ||
        (el.checkVisibility && !el.checkVisibility({opacityProperty:true,contentVisibilityAuto:true})))
      return null
    const [left,top,right,bottom] = ['Left','Top','Right','Bottom'].map(side =>
      parseFloat(s['padding'+side]) + parseFloat(s['border'+side+'Width']))
    return {x:r.x,y:r.y,width:r.width,height:r.height,cx:r.x+r.width/2,cy:r.y+r.height/2,
      content:{left:r.left+left,top:r.top+top,right:r.right-right,bottom:r.bottom-bottom}}
  }
  const groups=new Map()
  let prev
  const rows = [...document.querySelectorAll(selector)].map((el,index)=>{
    const b=box(el), row={index,id:el.id,box:b,parts:{}}
    if (b && prev) row.gapFromPrevious={x:b.x-prev.x-prev.width,y:b.y-prev.y-prev.height}
    prev=b
    if (!b) return row
    const css=getComputedStyle(el)
    row.style={fontSize:css.fontSize,fontWeight:css.fontWeight,lineHeight:css.lineHeight,color:css.color,
      backgroundColor:css.backgroundColor,opacity:css.opacity,padding:css.padding,gap:css.gap,borderRadius:css.borderRadius}
    row.node={tag:el.localName,role:el.getAttribute('role'),classes:el.getAttribute('class'),focused:el===document.activeElement,
      label:el.getAttribute('aria-label'),alt:el.getAttribute('alt')}
    row.svg = (el.matches('svg') ? [el] : [...el.querySelectorAll('svg')].filter(s=>s.closest(selector)===el)).map(svg=>{
      const frame=box(svg)
      if(!frame) return {unchecked:'hidden'}
      const v=svg.viewBox.baseVal
      const shapes=[]
      for(const node of [svg,...svg.querySelectorAll('path,circle,ellipse,line,polygon,polyline,rect,use')]){
        if(node.closest('defs,clipPath,mask,symbol,pattern') || !node.getClientRects().length) continue
        const m=node.getScreenCTM()
        if(!m) continue
        const {x,y,width,height}=node.getBBox()
        const center=new DOMPoint(x+width/2,y+height/2).matrixTransform(m)
        shapes.push({tag:node.localName,x,y,width,height,dx:center.x-frame.cx,dy:center.y-frame.cy})
      }
      return {frame,viewBox:[v.x,v.y,v.width,v.height],shapes}
    })
    // Record local comparisons without requiring the caller to know the DOM structure.
    const control=el.closest('button,a,[role=button],[role=tab],[role=menuitem]')
    const owner=control||el
    row.target=el.id||owner.id||owner.getAttribute('aria-label')||owner.labels?.[0]?.textContent?.trim().slice(0,60)||owner.localName
    if(control && owner===el && !el.id && !el.getAttribute('aria-label'))
      row.target=el.textContent.trim().slice(0,48)||el.localName
    if(el.matches('button,select,input,textarea,[role=button],[role=combobox]')){
      row.control=el.localName
      row.centered=getComputedStyle(el).textAlign==='center'
      const icons=[...el.querySelectorAll('svg,img')].map(box).filter(Boolean)
      row.iconBounds=icons.map(i=>[i.x-b.content.left,b.content.right-i.x-i.width,i.y-b.content.top,b.content.bottom-i.y-i.height])
    }
    if(el.matches('input:not([type=checkbox],[type=radio],[type=hidden]),select,textarea,[role=combobox]')){
      let item=el
      for(let depth=0;item.parentElement && depth<4;depth++,item=item.parentElement){
        const parent=item.parentElement, display=getComputedStyle(parent).display
        if(!display.includes('grid') && !display.includes('flex')) continue
        const grid=box(parent), cell=box(item)
        if(!grid||!cell) continue
        const width=grid.content.right-grid.content.left
        if(cell.width>width*.78 || cell.width<b.width-1) continue
        const peers=[...parent.children].filter(o=>o!==item).map(o=>({box:box(o),field:o.matches('input,textarea,select,[role=combobox]')||!!o.querySelector('input,textarea,select,[role=combobox]')})).filter(o=>o.box)
        if(peers.some(o=>Math.min(o.box.y+o.box.height,cell.y+cell.height)-Math.max(o.box.y,cell.y)>1)) break
        const full=peers.find(o=>o.field&&o.box.width>=width*.92)
        if(full) row.occupancy={field:b.width,slot:cell.width,available:width,peer:full.box.width}
        break
      }
    }
    if(row.svg.length){
      const host=control||el.parentElement
      if(host){
        const group=host.parentElement
        if(group){
          if(!groups.has(group)) groups.set(group,groups.size)
          row.peerGroup=groups.get(group)+'/'+host.localName+'/'+(host.getAttribute('role')||'')
          row.target=host.getAttribute('aria-label')||host.id||host.textContent.trim().slice(0,48)||row.target
        }
      }
    }
    if(row.control || row.svg.length || row.occupancy){
      const host=control||el, parent=host.parentElement
      const style=getComputedStyle(host)
      const layout=node=>{
        if(!node)return ''
        const st=getComputedStyle(node)
        return [node.localName,node.getAttribute('role'),st.display,st.flexDirection,st.gridTemplateColumns,st.justifyContent,st.alignItems]
      }
      row.context={
        role:[host.localName,host.getAttribute('role'),host.getAttribute('type'),host.getAttribute('name'),host.labels?.[0]?.textContent.trim().slice(0,60)],
        layout:[layout(parent),layout(parent?.parentElement),style.textAlign,style.direction,style.fontSize,style.padding],
        state:['disabled','checked','selected','expanded','pressed'].map(k=>host.getAttribute('aria-'+k)).concat(host.matches(':disabled'),host.matches(':checked'),host.matches(':focus'),host.matches(':hover')),
        size:[Math.round(b.width),Math.round(b.height)]
      }
    }
    const c=b.content
    for (const [key,sel] of Object.entries(parts)) {
      row.parts[key]=[...el.querySelectorAll(sel)].filter(p=>p.parentElement.closest(selector)===el).map(p=>{
        const a=box(p)
        return a ? {box:a,dx:a.cx-(c.left+c.right)/2,dy:a.cy-(c.top+c.bottom)/2,
          insetLeft:a.x-c.left,insetTop:a.y-c.top} : {box:null}
      })
    }
    return row
  })
  // Layout context only. Keep the original row order and candidate selection.
  const landmarks='header,nav,main,section,article,aside,footer,form,fieldset,table,ul,ol,dialog,[role=dialog],[role=group],[role=toolbar],[role=menu],[role=tablist],[role=alert],[role=status],[role=grid],[role=list],[role=navigation],[role=search],[role=region]'
  const areas=new Set(document.querySelectorAll(landmarks))
  for(const el of document.querySelectorAll(selector)){
    const host=el.parentElement
    if(host&&host.children.length>1&&/flex|grid/.test(getComputedStyle(host).display))areas.add(host)
  }
  const label=e=>e.getAttribute('aria-label')||e.id||e.getAttribute('role')||e.localName
  const sections=[]
  for(const el of areas){
    const b=box(el)
    if(!b||b.y>=innerHeight||b.y+b.height<=0||b.x>=innerWidth||b.x+b.width<=0)continue
    const st=getComputedStyle(el), rules=['P4','P6','F4','F5']
    if(el.matches('nav,[role=navigation],[role=tablist]'))rules.push('C7')
    if(el.matches('form,fieldset,[role=search]'))rules.push('C5')
    if(el.matches('table,[role=grid]'))rules.push('C8')
    if(el.matches('ul,ol,article,[role=list]'))rules.push('C6')
    if(el.matches('dialog,[role=dialog],[role=menu]'))rules.push('C3')
    if(el.matches('[role=alert],[role=status]'))rules.push('C4')
    const children=[...el.children].filter(e=>!['absolute','fixed'].includes(getComputedStyle(e).position))
      .map(e=>({name:label(e).slice(0,72),box:box(e)})).filter(c=>c.box)
    const gaps=[]
    for(let i=1;i<children.length;i++){
      const a=children[i-1].box,c=children[i].box
      const sharedY=Math.min(a.y+a.height,c.y+c.height)>Math.max(a.y,c.y)
      const sharedX=Math.min(a.x+a.width,c.x+c.width)>Math.max(a.x,c.x)
      if(sharedX===sharedY)continue
      const gap=sharedY?Math.max(a.x,c.x)-Math.min(a.x+a.width,c.x+c.width):
        Math.max(a.y,c.y)-Math.min(a.y+a.height,c.y+c.height)
      gaps.push({from:i,to:i+1,axis:sharedY?'X':'Y',gap})
    }
    sections.push({...b,rules,name:label(el).slice(0,72),display:st.display,cssGap:st.gap,children,gaps})
  }


  return {groups:sections,selector,state,viewport:[innerWidth,innerHeight],scroll:[scrollX,scrollY],
    matched:rows.length,measured:rows.filter(r=>r.box).length,rows}
}

// Playwright entry point. One viewport capture per batch. Estimates are evidence, never verdicts.
export async function measureRendered(page, options, onCapture) {
  await page.evaluate(async()=>{await document.fonts.ready})
  const report=await page.evaluate(measureGeometry,options)
  const png=await page.screenshot({scale:'device',type:'png'})
  onCapture?.(png)
  const samples=await page.evaluate(async ({data,report})=>{
    const image=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}))
    const canvas=document.createElement('canvas')
    canvas.width=image.width
    canvas.height=image.height
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    ctx.drawImage(image,0,0)
    image.close()
    const sx=canvas.width/innerWidth, sy=canvas.height/innerHeight
    const targets=document.querySelectorAll(report.selector)
    return report.rows.map(({box:b,index})=>{
      if(!b) return {unchecked:'hidden'}
      const el=targets[index], r=el?.getBoundingClientRect()
      if(!r || ['x','y','width','height'].some(k=>Math.abs(r[k]-b[k])>.1)) return {unchecked:'layout changed'}
      if(b.x<0||b.y<0||b.x+b.width>innerWidth||b.y+b.height>innerHeight) return {unchecked:'scroll into view'}
      if(!el.contains(document.elementFromPoint(b.cx,b.cy))) return {unchecked:'centre covered'}
      const s=getComputedStyle(el)
      const x=Math.ceil((b.x+parseFloat(s.borderLeftWidth))*sx)+1
      const end=Math.floor((b.x+b.width-parseFloat(s.borderRightWidth))*sx)-1
      const y=Math.ceil((b.y+b.height*.25)*sy),h=Math.floor(b.height*.5*sy)
      const w=end-x
      if(w<3||h<1) return {unchecked:'too small'}
      const a=ctx.getImageData(x,y,w,h).data
      const freq=new Map()
      let bg=0,max=0
      for(let i=0;i<a.length;i+=4){
        const key=a[i]*65536+a[i+1]*256+a[i+2], count=(freq.get(key)||0)+1
        freq.set(key,count)
        if(count>max){bg=key;max=count}
      }
      if(max<w*h*.45) return {unchecked:'complex background'}
      let lo=w,hi=-1
      for(let i=0;i<a.length;i+=4){
        const distance=Math.max(Math.abs(a[i]-(bg>>16)),Math.abs(a[i+1]-((bg>>8)&255)),Math.abs(a[i+2]-(bg&255)))
        if(distance<48) continue
        const col=(i/4)%w
        lo=Math.min(lo,col)
        hi=Math.max(hi,col)
      }
      if(hi<lo) return {unchecked:'no distinct foreground'}
      return {scale:[sx,sy],left:(x+lo)/sx-b.x,right:b.x+b.width-(x+hi+1)/sx,
        contentLeft:b.content.left-b.x,contentRight:b.x+b.width-b.content.right}
    })
  },{data:png.toString('base64'),report})
  report.rows.forEach((r,i)=>r.pixels=samples[i])
  report.candidates=screenGeometry(report)
  return report
}

// Screening tolerances suppress sampling noise. Only a reviewer decides what to report.
export function screenGeometry(report) {
  const candidates=[], groups=new Map()
  const emit=(row,kind,values)=>{
    candidates.push({id:report.state+'/'+report.viewport.join('x')+'/'+report.scroll.join(',')+'/'+report.selector+'/'+row.index+'/'+kind,
      row:row.index,target:row.target,kind,values,context:row.context})
  }
  for(const r of report.rows){
    if(!r.box || ['centre covered','layout changed','hidden'].includes(r.pixels?.unchecked)) continue
    if(r.occupancy) emit(r,'unused-column',r.occupancy)
    const p=r.pixels
    if(r.control){
      const intrusions=r.iconBounds?.filter(gaps=>Math.min(...gaps)<-1.5)
      const valid=Number.isFinite(p?.left)
      const excess=valid?Math.max(p.contentLeft-p.left,p.contentRight-p.right):0
      const uneven=valid&&r.centered&&Math.abs(p.left-p.right)>Math.max(5,r.box.height*.18)
      if(intrusions?.length||excess>2||uneven)
        emit(r,intrusions?.length||excess>2?'content-inset':'visual-balance',{pixels:p,iconGaps:intrusions})
    }
    for(const [i,s] of (r.svg||[]).entries()){
      const art=s.shapes?.[0]
      if(!s.frame||!art||art.tag!=='svg')continue
      const size=Math.min(s.frame.width,s.frame.height)
      if(!size || Math.max(s.frame.width,s.frame.height)>96)continue
      const margin=Math.max(.65,size*.04)
      const ring=s.shapes.slice(1).find(a=>['circle','ellipse'].includes(a.tag)&&Math.hypot(a.dx,a.dy)<margin*.6)
      const shell=s.shapes.slice(1).find(a=>a!==ring&&['path','rect','circle','ellipse','polygon'].includes(a.tag)&&Math.hypot(a.dx-art.dx,a.dy-art.dy)<.5)
      const inner=ring&&shell&&Math.hypot(shell.dx-ring.dx,shell.dy-ring.dy)>margin
      const key=r.peerGroup+'/'+i+'/'+Math.round(s.frame.width)+'x'+Math.round(s.frame.height)
      if(!groups.has(key))groups.set(key,[])
      groups.get(key).push({r,i,art,margin,inner,ring,shell})
    }
  }
  for(const group of groups.values()){
    const median=key=>group.map(o=>o.art[key]).sort((a,b)=>a-b)[Math.floor(group.length/2)]
    const x=median('dx'),y=median('dy')
    for(const {r,i,art,margin,inner,ring,shell} of group){
      const outlier=group.length>=3 && Math.hypot(art.dx-x,art.dy-y)>margin
      if(inner||outlier)emit(r,'icon-alignment-'+i,{center:[art.dx,art.dy],
        ...(inner?{inner:[ring.dx,ring.dy],outer:[shell.dx,shell.dy]}:{}),
        ...(outlier?{peerMedian:[x,y],count:group.length}:{})})
    }
  }
  return candidates
}


// Describe geometry without assigning a defect or prescribing a CSS change.
export function describeGeometry(report,lang='en'){
  const t=(a,b)=>lang==='zh'?a:b, f=n=>Math.round(n*100)/100
  const offset=(v,axis)=>{
    const n=f(v)
    if(!n)return axis+' 0'
    const word=axis==='X'?(n<0?t('向左','left'):t('向右','right')):(n<0?t('向上','up'):t('向下','down'))
    return axis+' '+word+' '+Math.abs(n)
  }
  for(const r of report.rows){
    if(!r.box)continue
    const a=[],p=r.pixels
    if(Number.isFinite(p?.left)){
      const dl=f(p.left-p.contentLeft),dr=f(p.right-p.contentRight)
      a.push(t('可见留白减布局内缩（含边框），左 / 右 ','Visible inset minus layout inset (incl. border), L / R ')+dl+' / '+dr)
    }
    for(const [i,s] of r.svg.entries()){
      const g=s.shapes?.find(o=>o.tag==='svg')
      if(g)a.push('SVG '+(i+1)+t(' 图形中心相对外框 ',' artwork centre vs frame ')+offset(g.dx,'X')+' · '+offset(g.dy,'Y'))
    }
    for(const [i,edges] of (r.iconBounds||[]).entries()){
      const sides=t(['左','右','上','下'],['left','right','top','bottom'])
      edges.forEach((v,j)=>{if(f(v)<0)a.push(t('图标框','Icon box ')+(i+1)+t(' 越出内容区',' exceeds content box ')+sides[j]+' '+f(-v))})
    }
    for(const [key,parts] of Object.entries(r.parts))parts.forEach((p,i)=>{
      if(p.box)a.push(key+' '+(i+1)+t(' 中心相对内容区中心 ',' centre vs content centre ')+offset(p.dx,'X')+' · '+offset(p.dy,'Y'))
    })
    if(r.occupancy)a.push(t('当前字段宽 / 同组参照字段宽 ','Field / peer width ')+f(r.occupancy.field)+' / '+f(r.occupancy.peer))
    r.relations=a
  }
  for(const l of report.axes)for(const ref of l.refs){
    ref.relative=t('线轴相对邻近中心 ','line vs nearby centre ')+offset(ref.delta,l.axis)
  }
  for(const g of report.groups){
    const part=i=>i+' '+g.children[i-1].name.slice(0,24)
    const entries=g.gaps.slice(0,8).map(p=>part(p.from)+' ↔ '+part(p.to)+' '+p.axis+' '+f(p.gap))
    g.description=g.name+' · '+g.display+t(' · 内容宽 ',' · content width ')+f(g.content.right-g.content.left)+
      t(' · 流内直接子项 ',' · in-flow children ')+g.children.length+' · CSS gap '+g.cssGap+
      (entries.length?t(' · 外框净距 ',' · box spacing ')+entries.join(', ')+(g.gaps.length>8?' … JSON':''):'')
  }
}

