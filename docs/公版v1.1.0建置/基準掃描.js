// 公版基準掃描（只讀，use_figma）。批 0 建立，2026-11-02。一個 Section 一支；PAGE_ID 與 ROOT_IDS 換成目標。
// 定義見 批0_紀錄.md 第二節。不得加入任何 create*／寫入呼叫。
const PAGE_ID = '__PAGE__';
let ROOT_IDS = __ROOTS__; // 例 ["9287:5699"]；空陣列＝整頁頂層節點
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
if (!ROOT_IDS.length) ROOT_IDS = page.children.map(n=>n.id);
figma.skipInvisibleInstanceChildren = false;
const TERMS = ['慈濟','欣晨','萬事通','iTrade','復華','行政','法務','承億','宥俐','雪物','SeeSEA','見海','OPAL','英緹','Uneed','富川','哲煜','www.','.com','.tw','http'];
const DEFAULT_RE = /^(Frame|Rectangle|Group|Ellipse|Vector|Line|Polygon|Star|Union|Subtract|Intersect|Exclude|Slot|Section|Component|Instance|Property \d+|Variant\d*)( \d+)?$/;
const SP = ['itemSpacing','counterAxisSpacing','paddingLeft','paddingRight','paddingTop','paddingBottom'];
const RAD = ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'];
const varCache = new Map(), styleCache = new Map(), srcCache = new Map();
async function varState(id){ if(!varCache.has(id)){ const v = await figma.variables.getVariableByIdAsync(id); varCache.set(id, v ? (v.remote?'remote':'local') : 'missing'); } return varCache.get(id); }
async function styleState(id){ if(typeof id !== 'string' || !id) return null; if(!styleCache.has(id)){ const s = await figma.getStyleByIdAsync(id); styleCache.set(id, s ? (s.remote?'remote':'local') : 'missing'); } return styleCache.get(id); }
function push(o,k,id){ if(!o[k]) o[k]={n:0,ids:[]}; o[k].n++; if(o[k].ids.length<5) o[k].ids.push(id); }
const out = {};
for (const rid of ROOT_IDS) {
  const root = await figma.getNodeByIdAsync(rid);
  const R = {terms:{}, remote:{}, extVar:{}, extStyle:{}, defaultName:{}, unbound0:{}, unboundNZ:{}, txtMismatch:{n:0,ids:[]}, hiddenByHand:{n:0,ids:[]}, textNoStyle:{n:0,ids:[]}, counts:{comp:0,set:0,inst:0,text:0,nodes:0,spChecked:0,txtCompared:0,bound:0}};
  async function walk(node, inInst, inComp){
    const t = node.type; R.counts.nodes++;
    const name = node.name || '';
    for (const w of TERMS) if (name.includes(w)) push(R.terms,'name:'+w,node.id);
    if (t==='TEXT'){ R.counts.text++; const c=node.characters; for (const w of TERMS) if (c.includes(w)) push(R.terms,'text:'+w,node.id); }
    if (t==='COMPONENT'||t==='COMPONENT_SET'){
      if (t==='COMPONENT') R.counts.comp++; else R.counts.set++;
      if (node.remote) push(R.remote,'remoteComp',node.id);
      const d=node.description||''; for (const w of TERMS) if (d.includes(w)) push(R.terms,'desc:'+w,node.id);
      if (t==='COMPONENT_SET' || (node.parent && node.parent.type!=='COMPONENT_SET')){
        let defs={}; try{ defs=node.componentPropertyDefinitions; }catch(e){ push(R.terms,'defsError',node.id); }
        for (const k in defs){ const s=k+'|'+String(defs[k].defaultValue)+'|'+(defs[k].variantOptions||[]).join(','); for (const w of TERMS) if (s.includes(w)) push(R.terms,'prop:'+w,node.id); }
      }
    }
    if (!inInst && DEFAULT_RE.test(name)) push(R.defaultName,t,node.id);
    if (t==='INSTANCE'){
      R.counts.inst++;
      const mc = await node.getMainComponentAsync();
      if (!mc) push(R.remote,'missingMain',node.id); else if (mc.remote) push(R.remote,'remoteMain',node.id);
      let props={}; try{ props=node.componentProperties; }catch(e){}
      const keys = Object.keys(props).filter(k=>props[k].type==='TEXT');
      if (keys.length){
        const texts = node.findAll(n=>n.type==='TEXT');
        for (const tx of texts){
          let p=tx.parent; while(p && p.type!=='INSTANCE') p=p.parent;
          if (p!==node) continue;
          const ref = tx.componentPropertyReferences && tx.componentPropertyReferences.characters;
          if (ref && props[ref]){ R.counts.txtCompared++; if (props[ref].value !== tx.characters){ R.txtMismatch.n++; if(R.txtMismatch.ids.length<5) R.txtMismatch.ids.push(tx.id); } }
        }
      }
    }
    const bv = node.boundVariables || {};
    for (const k in bv){ const v=bv[k]; const arr=Array.isArray(v)?v:[v]; for (const a of arr){ if(a && a.id){ R.counts.bound++; const s=await varState(a.id); if(s!=='local') push(R.extVar,s+':'+k,node.id); } } }
    for (const sk of ['fillStyleId','strokeStyleId','effectStyleId','gridStyleId']){ if (sk in node){ const s=await styleState(node[sk]); if (s && s!=='local') push(R.extStyle,s+':'+sk,node.id); } }
    if (t==='TEXT'){
      const segs = node.getStyledTextSegments(['textStyleId']);
      let anyNo=false; for (const sg of segs){ if(!sg.textStyleId) anyNo=true; else { const s=await styleState(sg.textStyleId); if(s!=='local') push(R.extStyle,s+':text',node.id); } }
      if (anyNo && !inInst){ R.textNoStyle.n++; if(R.textNoStyle.ids.length<5) R.textNoStyle.ids.push(node.id); }
    }
    if (inInst && node.visible===false){
      const ref = node.componentPropertyReferences && node.componentPropertyReferences.visible;
      if (!ref){
        const srcId = node.id.split(';').pop();
        let src = srcCache.get(srcId); if (src===undefined){ src = await figma.getNodeByIdAsync(srcId); srcCache.set(srcId, src); }
        if (src && src.visible===true && !(src.componentPropertyReferences && src.componentPropertyReferences.visible)){ R.hiddenByHand.n++; if(R.hiddenByHand.ids.length<5) R.hiddenByHand.ids.push(node.id); }
      }
    }
    const isFrameLike = (t==='FRAME'||t==='COMPONENT'||t==='SLOT'||t==='COMPONENT_SET');
    if (!inInst && (inComp || t==='COMPONENT' || t==='COMPONENT_SET') && isFrameLike){  // 2026-11-06：最外層元件組外框也檢查（Codex 複查 RV-1）
      const kind = t==='COMPONENT_SET' ? 'set' : 'node';
      if (node.layoutMode && node.layoutMode!=='NONE'){
        for (const p of SP){
          if (p==='counterAxisSpacing' && node.layoutWrap!=='WRAP') continue;
          if (p==='itemSpacing' && node.primaryAxisAlignItems==='SPACE_BETWEEN') continue;
          const val=node[p]; if (typeof val!=='number') continue;
          R.counts.spChecked++;
          if (!bv[p]) push(val===0?R.unbound0:R.unboundNZ, kind+':'+p, node.id);
        }
      }
      for (const p of RAD){ const val=node[p]; if (typeof val!=='number') continue; R.counts.spChecked++; if(!bv[p]) push(val===0?R.unbound0:R.unboundNZ, kind+':radius', node.id); }
    }
    if (!inInst && inComp && t==='RECTANGLE'){ for (const p of RAD){ const val=node[p]; if (typeof val==='number' && val!==0 && !bv[p]) push(R.unboundNZ,'rect:radius',node.id); } }
    if ('children' in node) for (const c of node.children) await walk(c, inInst || t==='INSTANCE', inComp || t==='COMPONENT' || t==='COMPONENT_SET');
  }
  await walk(root, false, false);
  const sum = o => Object.values(o).reduce((a,b)=>a+b.n,0);
  out[rid] = {name: root.name, counts: R.counts, totals:{terms:sum(R.terms), remote:sum(R.remote), extVar:sum(R.extVar), extStyle:sum(R.extStyle), defaultName:sum(R.defaultName), unbound0:sum(R.unbound0), unboundNZ:sum(R.unboundNZ), txtMismatch:R.txtMismatch.n, hiddenByHand:R.hiddenByHand.n, textNoStyle:R.textNoStyle.n},
    detail:{terms:R.terms, remote:R.remote, extVar:R.extVar, extStyle:R.extStyle, defaultName:R.defaultName, unbound0:R.unbound0, unboundNZ:R.unboundNZ, txtMismatch:R.txtMismatch, hiddenByHand:R.hiddenByHand, textNoStyle:R.textNoStyle}};
}
const s = JSON.stringify(out);
return s.length > 18000 ? {tooBig: s.length, totals: Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{name:v.name,counts:v.counts,totals:v.totals}]))} : out;
