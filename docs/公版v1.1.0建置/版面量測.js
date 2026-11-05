// 版面量測（只讀，use_figma）。2026-11-05 建立：抽樣 W／M 各 10 張，統計字級（依節點與字元量）、卡片內距與間距、卡片之間的距離。PAGE_ID 換成目標頁，ROOT 換成 Section id（空字串＝整頁）。不得加入任何寫入。
// 2026-11-05 第九段：IDS 填畫面 id 陣列時只量這幾張（例 ["11179:4776"]），不抽樣；空陣列＝照 ROOT 抽樣。
const PAGE_ID='__PAGE__'; const ROOT='__ROOT__'; const IDS=__IDS__;
const page=await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page);
figma.skipInvisibleInstanceChildren=true;
const root= ROOT? await figma.getNodeByIdAsync(ROOT) : page;
const cand=[];
if (IDS.length) { for (const id of IDS) { const f=await figma.getNodeByIdAsync(id); if (f) cand.push(f); } }
else (function scan(n,d){ for(const c of n.children||[]){ if(c.type==='FRAME' && c.visible!==false && c.height>=560 && ((c.width>=1280&&c.width<=1920)||(c.width>=360&&c.width<=430))) cand.push(c); else if((c.type==='SECTION'||c.type==='GROUP'||(c.type==='FRAME'&&c.width>2000)) && d<3) scan(c,d+1); } })(root,0);
const W=cand.filter(f=>f.width>=1280), M=cand.filter(f=>f.width<430);
const pick=(a,k)=>{ if(a.length<=k) return a; const o=[]; for(let i=0;i<k;i++) o.push(a[Math.floor(i*a.length/k)]); return o; };
const styleName=new Map(); async function sn(id){ if(!id||typeof id!=='string') return ''; if(!styleName.has(id)){ const s=await figma.getStyleByIdAsync(id); styleName.set(id,s?s.name:'?'); } return styleName.get(id); }
const inc=(o,k,v=1)=>{o[k]=(o[k]||0)+v;};
const lum=c=>0.2126*c.r+0.7152*c.g+0.0722*c.b;
async function measure(list){
  const R={screens:[], text:{}, textChars:{}, style:{}, cardPad:{}, cardGap:{}, cardRad:{}, betweenCards:{}, gaps:{}, pads:{}, titleMax:{}};
  for(const f of list){
    let nText=0, maxContent=0;
    const stack=[[f,false,0]];
    while(stack.length){ const [n,inInst,depth]=stack.pop();
      if(n.type==='TEXT'){ if(n.absoluteBoundingBox && n.absoluteBoundingBox.y - f.absoluteBoundingBox.y < 60 && f.width<430) {} 
        const segs=n.getStyledTextSegments(['fontSize','fontWeight','textStyleId']); nText++;
        for(const s of segs){ const k=s.fontSize+'/'+s.fontWeight; inc(R.text,k); inc(R.textChars,k,s.characters.length); const nm=await sn(s.textStyleId); inc(R.style,nm||'(none) '+k); }
        const y=n.absoluteBoundingBox? n.absoluteBoundingBox.y-f.absoluteBoundingBox.y:0;
        if(y>100 && segs[0] && segs[0].fontSize>maxContent) maxContent=segs[0].fontSize;
        continue; }
      const isCardish=(n.type==='FRAME'||n.type==='INSTANCE') && n!==f && n.width>=240 && n.height>=60 && typeof n.cornerRadius==='number' && n.cornerRadius>=8 && Array.isArray(n.fills) && n.fills.some(p=>p.type==='SOLID'&&p.visible!==false&&lum(p.color)>0.97&&(p.opacity??1)>0.9) && !inInst;
      if(isCardish){ inc(R.cardPad,[n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft].join('/')); inc(R.cardGap,String(n.itemSpacing)); inc(R.cardRad,String(n.cornerRadius)); const p=n.parent; if(p && p.layoutMode && p.layoutMode!=='NONE') inc(R.betweenCards,p.layoutMode[0]+':'+p.itemSpacing+' pad'+[p.paddingTop,p.paddingRight,p.paddingBottom,p.paddingLeft].join('/')); }
      if(n.type==='FRAME' && !inInst && n.layoutMode && n.layoutMode!=='NONE' && n!==f){ if(n.primaryAxisAlignItems!=='SPACE_BETWEEN') inc(R.gaps,n.layoutMode[0]+n.itemSpacing); const pd=[n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft]; if(pd.some(x=>x>0)) inc(R.pads,pd.join('/')); }
      if('children' in n) for(const c of n.children) stack.push([c, inInst||n.type==='INSTANCE', depth+1]);
    }
    R.screens.push(f.name.slice(0,40)+' '+Math.round(f.width)+'x'+Math.round(f.height)+' t'+nText+' max'+maxContent);
    inc(R.titleMax,String(maxContent));
  }
  const top=(o,k)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,k).map(([a,b])=>a+'='+b).join(' | ');
  return {n:list.length, screens:R.screens, text:top(R.text,16), textChars:top(R.textChars,10), style:top(R.style,18), cardPad:top(R.cardPad,8), cardGap:top(R.cardGap,6), cardRad:top(R.cardRad,4), betweenCards:top(R.betweenCards,8), gaps:top(R.gaps,14), pads:top(R.pads,12), titleMax:top(R.titleMax,6)};
}
const out={total:{W:W.length,M:M.length}, W:await measure(pick(W,10)), M:await measure(pick(M,10))};
const s=JSON.stringify(out); return s.length>19000? s.slice(0,19000): out;
