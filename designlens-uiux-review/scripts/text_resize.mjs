// Temporary text-resizing stress test. This changes only the disposable browser
// document, not product files. It is not native browser zoom or a WCAG certificate.
export async function applyTextScale(page,factor=2){
  if(!Number.isFinite(factor)||factor<1||factor>4)throw Error('Invalid text scale');
  await page.evaluate(factor=>{
    const key='__designlensTextResize';
    for(const r of window[key]||[])if(r.el.isConnected){
      if(r.value)r.el.style.setProperty('font-size',r.value,r.priority);
      else r.el.style.removeProperty('font-size');
    }
    const all=[];
    function walk(root){for(const el of root.querySelectorAll('*')){if(el.style&&el.nodeType===1)all.push(el);if(el.shadowRoot)walk(el.shadowRoot);}}
    walk(document);
    const records=all.filter(el=>!['SCRIPT','STYLE','LINK','META','TITLE'].includes(el.tagName)).map(el=>({el,value:el.style.getPropertyValue('font-size'),priority:el.style.getPropertyPriority('font-size'),size:parseFloat(getComputedStyle(el).fontSize)})).filter(r=>Number.isFinite(r.size)&&r.size>0);
    for(const r of records)r.el.style.setProperty('font-size',`${r.size*factor}px`,'important');
    window[key]=records;
  },factor);
  await page.waitForTimeout(150);
  return page.evaluate(factor=>{
    const visible=(window.__designlensTextResize||[]).filter(r=>r.el.isConnected&&r.el.getClientRects().length&&(r.el.textContent?.trim()||['INPUT','TEXTAREA','SELECT'].includes(r.el.tagName)));
    const ratios=visible.map(r=>parseFloat(getComputedStyle(r.el).fontSize)/r.size);
    return {method:'temporary-text-css',requestedScale:factor,visibleElements:visible.length,minComputedRatio:ratios.length?Math.min(...ratios):null,maxComputedRatio:ratios.length?Math.max(...ratios):null,limitations:'Text-only layout stress test, not native browser zoom. Closed shadow roots, iframe contents and independently sized pseudo-elements are not covered. Functional usability requires task evidence.'};
  },factor);
}
