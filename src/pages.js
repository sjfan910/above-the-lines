/* ================= FILL-IN PAGES =================
   Markup: {…} = key word (underlined in Read, a blank in Key words) · [[…]] = always printed · | = split point in Full page.
   ^nd^ = superscript. Every other character is printed as written. */
let H = null;            // {n, mode, blanks:[{id,ans}], peek}
let shSaveT = null;
const MODES = [{k:'read', label:'Read'}, {k:'key', label:'Key words'}, {k:'full', label:'Full page'}];

function supHTML(s){ return esc(s).replace(/\^([a-z]+)\^/g,'<sup>$1</sup>'); }
function plain(s){ return s.replace(/\^([a-z]+)\^/g,'$1'); }

function tok(str){
  const out=[]; const re=/\{([^}]*)\}|\[\[(.*?)\]\]|\|/g; let m, last=0;
  while((m=re.exec(str))){
    if(m.index>last) out.push({k:'text', v:str.slice(last,m.index)});
    if(m[1]!==undefined) out.push({k:'key', v:m[1]});
    else if(m[2]!==undefined) out.push({k:'label', v:m[2]});
    else out.push({k:'split'});
    last=re.lastIndex;
  }
  if(last<str.length) out.push({k:'text', v:str.slice(last)});
  return out;
}
function blankHTML(ans){
  const id='b'+H.blanks.length; H.blanks.push({id, ans:plain(ans)});
  const a=plain(ans), long = a.length>58;
  const style = long ? '' : `style="width:calc(${(Math.max(3,a.length)*0.95).toFixed(1)}ch + 18px)"`;
  return long
    ? `<textarea class="blank long" id="${id}" rows="${a.length>400?6:1}" spellcheck="false" autocomplete="off"></textarea>`
    : `<input class="blank" id="${id}" ${style} spellcheck="false" autocomplete="off" autocapitalize="off">`;
}
function line(str){
  const t=tok(str);
  if(H.mode==='read') return t.map(x=> x.k==='key' ? `<u class="kw">${supHTML(x.v)}</u>` : x.k==='split' ? '' : supHTML(x.v)).join('');
  if(H.mode==='key'){
    // keep opening/closing punctuation next to its box, e.g. "(____)"
    const s=t.filter(x=>x.k!=='split').map(x=>({k:x.k==='key'?'key':'txt', v:x.v, pre:'', post:''}));
    s.forEach((x,i)=>{
      if(x.k!=='key') return;
      const p=s[i-1], n=s[i+1];
      if(p && p.k==='txt'){ const m=p.v.match(/([(“])$/); if(m){ x.pre=m[1]; p.v=p.v.slice(0,-1); } }
      if(n && n.k==='txt'){ const m=n.v.match(/^[)\].,:;”’]+/); if(m){ x.post=m[0]; n.v=n.v.slice(m[0].length); } }
    });
    return s.map(x=> x.k==='key' ? `<span class="nw">${supHTML(x.pre)}${blankHTML(x.v)}${supHTML(x.post)}</span>` : supHTML(x.v)).join('');
  }
  // full: everything except [[labels]] becomes blanks, split at |
  let html='', buf='';
  const flush=()=>{
    if(!buf) return;
    const lead=buf.match(/^\s*/)[0], trail=buf.match(/\s*$/)[0], core=buf.trim();
    html += esc(lead) + (/[A-Za-z0-9]/.test(core) ? blankHTML(core) : supHTML(core)) + (core?esc(trail):'');
    buf='';
  };
  t.forEach(x=>{ if(x.k==='label'){ flush(); html+=supHTML(x.v); } else if(x.k==='split') flush(); else buf+=x.v; });
  flush();
  return html;
}
const lvlPad = l => `style="margin-left:${(l||0)*1.6}em"`;
function wordCount(s){ return plain(s.replace(/[{}|]|\[\[|\]\]/g,'')).split(/\s+/).filter(Boolean).length; }
function block(b){
  switch(b.t){
    case 'title': return `<div class="s-title">${b.color?`<span class="s-dot" style="background:${b.color}"></span>`:''}${esc(b.x)}</div>`;
    case 'h': return `<div class="s-h ${b.u?'u':''} ${b.b?'bo':''} ${b.tight?'tight':''}" ${lvlPad(b.lvl)}>${esc(b.x)}</div>`;
    case 'gap': return `<div class="s-gap"></div>`;
    case 'p': return `<div class="s-p ${b.indent?'ind':''} ${b.desc?'desc':''}">${line(b.x)}</div>`
      + (b.desc && H.mode==='read' ? `<div class="s-count">${wordCount(b.x)} words · ${tok(b.x).filter(x=>x.k==='key').length} key terms underlined</div>` : '');
    case 'li': return `<div class="s-li" style="margin-left:${(b.lvl??0)*1.6}em"><span class="mk">${esc(b.m)}</span><span class="tx">${line(b.x)}</span></div>`;
    case 'ln': return `<div class="s-ln ${b.i?'it':''}" ${lvlPad(b.lvl)}>${line(b.x)}</div>`;
    case 'kv': return `<div class="s-kv" ${lvlPad(b.lvl)}><span>${esc(b.k)}</span><span>${line(b.x)}</span></div>`;
    case 'table': return `<table class="s-table ${b.cls||''}"><thead><tr>${b.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r,ri)=>`<tr>${r.map((c,ci)=>`<td ${ci===0&&b.colors?`style="border-left:6px solid ${b.colors[ri]}"`:''}>${line(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  return '';
}

function page(n){ return PAGES.find(p=>String(p.n)===String(n)); }
function secOf(pg){ return pg.sec || 'sdg'; }
function secInfo(k){ return (C.pages.sections||[]).find(x=>x.k===k) || {k, title:C.pages.title, kicker:C.pages.kicker}; }
function pagesIn(k){ return PAGES.filter(p=>secOf(p)===k); }
function shKey(){ return H.n+'-'+H.mode; }
function valKey(){ return shKey()+'-'+H.blanks.length; }
function startSheet(n){
  H = { n:String(n), mode:CS.sh.mode||'read', blanks:[], peek:false };
  renderSheet();
}
function renderSheet(){
  const sh = page(H.n);
  H.blanks=[]; H.peek=false;
  const paper = sh.blocks.map(block).join('');
  const best = CS.sh.best[shKey()], read = H.mode==='read';
  const SEC = pagesIn(secOf(sh)), si = secInfo(secOf(sh)), i = SEC.indexOf(sh), prev = SEC[i-1], next = SEC[i+1];
  $('#app').innerHTML = `
    <div class="lhead">
      <button class="btn ghost small" id="back">← ${esc(C.code)}</button>
      <div class="title">${esc(si.title)}</div>
      <div class="spacer"></div>
      <div class="tabs pgtabs" id="shtabs">${SEC.map(s=>`<button data-n="${s.n}" class="${String(s.n)===H.n?'on':''}" ${s.color?`style="--c:${s.color}"`:''} title="${esc(s.name)}">${esc(s.tab)}</button>`).join('')}</div>
    </div>
    <div class="shbar">
      <div class="tabs" id="shmode">${MODES.map(m=>`<button data-m="${m.k}" class="${H.mode===m.k?'on':''}">${m.label}</button>`).join('')}</div>
      <div class="score" id="score"></div>
      <div class="spacer"></div>
      ${read ? `<button class="btn small primary" id="tryKey">Test me on the key words →</button>` : `
      <button class="btn small" id="peek">Peek</button>
      <button class="btn small" id="retry" disabled>Retry missed</button>
      <button class="btn small ghost" id="clr">Clear</button>
      <button class="btn small primary" id="chk">Check</button>`}
    </div>
    <div class="paper ${sh.font==='sans'?'sans':''}" ${sh.color?`style="--c:${sh.color}"`:''}>${paper}</div>
    <div class="pgnav">${prev?`<button class="btn small" id="pgPrev">← ${esc(prev.card)}</button>`:'<span></span>'}${next?`<button class="btn small" id="pgNext">${esc(next.card)} →</button>`:'<span></span>'}</div>
    <div class="shfoot">${read ? 'Underlined = key terms. Switch to <b>Key words</b> to fill them in, or <b>Full page</b> to write everything from memory.'
      : 'Tip: <kbd>Enter</kbd> jumps to the next box. Caps, punctuation and accents are ignored. A small typo counts but is shown (≈).'}</div>`;
  $('#back').onclick=()=>{ location.hash=C.id; };
  document.querySelectorAll('#shtabs button').forEach(b=>b.onclick=()=>{ location.hash=C.id+'/page-'+b.dataset.n; });
  document.querySelectorAll('#shmode button').forEach(b=>b.onclick=()=>{ CS.sh.mode=b.dataset.m; save(); H.mode=b.dataset.m; renderSheet(); });
  if(prev) $('#pgPrev').onclick=()=>{ location.hash=C.id+'/page-'+prev.n; };
  if(next) $('#pgNext').onclick=()=>{ location.hash=C.id+'/page-'+next.n; };
  if(read){ $('#tryKey').onclick=()=>{ CS.sh.mode='key'; save(); H.mode='key'; renderSheet(); }; return; }
  $('#score').textContent = `${H.blanks.length} box${H.blanks.length===1?'':'es'}` + (best!=null?` · best ${Math.round(best*100)}%`:'');
  const saved = CS.sh.vals[valKey()]||{};
  const els = H.blanks.map(b=>document.getElementById(b.id));
  els.forEach((el,i)=>{
    if(saved[i]) el.value=saved[i];
    autoGrow(el);
    el.addEventListener('input',()=>{ clearMark(i); autoGrow(el); (CS.sh.vals[valKey()] ||= {})[i]=el.value; clearTimeout(shSaveT); shSaveT=setTimeout(save,300); });
    el.addEventListener('keydown',ev=>{ if(ev.key==='Enter' && !(el.tagName==='TEXTAREA' && ev.shiftKey)){ ev.preventDefault(); const nx=els[i+1]; if(nx) nx.focus(); else checkSheet(); } });
  });
  $('#chk').onclick=checkSheet;
  $('#peek').onclick=()=>{ H.peek=!H.peek; $('#peek').classList.toggle('orange',H.peek); $('#peek').textContent=H.peek?'Hide peek':'Peek';
    H.blanks.forEach((b,i)=>{ els[i].placeholder = H.peek ? b.ans : ''; autoGrow(els[i]); }); };
  $('#retry').onclick=()=>{ let first=null; H.blanks.forEach((b,i)=>{ const el=els[i]; if(el.classList.contains('bad')||el.classList.contains('close')){ el.value=''; delete (CS.sh.vals[valKey()]||{})[i]; clearMark(i); first ||= el; } }); save(); $('#retry').disabled=true; if(first) first.focus(); };
  $('#clr').onclick=()=>confirmBox('Clear this page?','Removes everything you typed on this page in this mode.',()=>{ CS.sh.vals[valKey()]={}; save(); renderSheet(); }, 'Clear');
}
function autoGrow(el){ if(el.tagName==='TEXTAREA'){ el.style.height='auto'; el.style.height=Math.max(el.scrollHeight, el.placeholder?0:0)+'px'; } }
function clearMark(i){
  const el=document.getElementById(H.blanks[i].id); if(!el) return;
  el.classList.remove('ok','bad','close');
  const nx=el.nextElementSibling; if(nx && nx.classList.contains('ans')) nx.remove();
}
function gradeBlank(given, ans){
  const a=norm(ans,false), g=norm(given,false);
  if(!g) return 'bad';
  if(a===g || a.replace(/\s/g,'')===g.replace(/\s/g,'')) return 'ok';
  const sim = 1 - lev(a,g)/Math.max(a.length,g.length);
  const need = a.length>120 ? 0.97 : 0.85;
  return (sim>=need && a.length>=6) ? 'close' : 'bad';
}
/* word diff: answer with wrong/missing words highlighted */
function wordDiffHTML(ans, given){
  const A=ans.split(/\s+/).filter(Boolean), G=given.split(/\s+/).filter(Boolean);
  const na=A.map(w=>norm(w,false)), ng=G.map(w=>norm(w,false));
  const m=na.length, n=ng.length, L=Array.from({length:m+1},()=>new Uint16Array(n+1));
  for(let i=m-1;i>=0;i--) for(let j=n-1;j>=0;j--) L[i][j]= na[i]===ng[j] ? L[i+1][j+1]+1 : Math.max(L[i+1][j],L[i][j+1]);
  const hit=new Array(m).fill(false); let i=0,j=0;
  while(i<m&&j<n){ if(na[i]===ng[j]){hit[i]=true;i++;j++;} else if(L[i+1][j]>=L[i][j+1]) i++; else j++; }
  const miss=hit.filter((h,k)=>!h && na[k]).length;
  return {miss, total:na.filter(Boolean).length, html:A.map((w,k)=> hit[k]||!na[k] ? esc(w) : `<mark>${esc(w)}</mark>`).join(' ')};
}
function checkSheet(){
  let ok=0;
  H.blanks.forEach((b,i)=>{
    clearMark(i);
    const el=document.getElementById(b.id), g=gradeBlank(el.value,b.ans);
    el.classList.add(g);
    if(g!=='bad') ok++;
    if(g!=='ok'){
      const s=document.createElement('span'); s.className='ans'+(el.tagName==='TEXTAREA'?' blk':'');
      if(el.tagName==='TEXTAREA' && el.value.trim()){
        const d=wordDiffHTML(b.ans, el.value);
        s.innerHTML = `<span class="dhead">${g==='close'?'≈ Almost':'✗'} · ${d.total-d.miss} of ${d.total} words right, ${d.miss} wrong or missing:</span> ${d.html}`;
      } else s.textContent=(g==='close'?'≈ ':'')+b.ans;
      el.after(s);
    }
  });
  const pct=ok/H.blanks.length, k=shKey();
  if(CS.sh.best[k]==null || pct>CS.sh.best[k]) CS.sh.best[k]=pct; save();
  $('#score').innerHTML = `<b>${ok} / ${H.blanks.length}</b> correct · ${Math.round(pct*100)}% · best ${Math.round(CS.sh.best[k]*100)}%`;
  $('#retry').disabled = ok===H.blanks.length;
  const firstBad=document.querySelector('.paper .blank.bad'); if(firstBad) firstBad.scrollIntoView({block:'center',behavior:'smooth'});
}
function pageCardsHTML(sec){
  return pagesIn(sec||'sdg').map(s=>{
    const bf=CS.sh.best[s.n+'-full'], bk=CS.sh.best[s.n+'-key'];
    const tag = bf!=null ? `Full ${Math.round(bf*100)}%` : bk!=null ? `Key ${Math.round(bk*100)}%` : 'New';
    return `<button class="set mini pagecard" data-page="${s.n}" ${s.color?`style="--c:${s.color}"`:''}>
      <span class="badge ${bf===1||bk===1?'done':''}">${tag}</span>
      <div class="ord">${esc(s.n===0?'Overview':secInfo(secOf(s)).kicker||C.pages.kicker)}</div><h3>${esc(s.card)}</h3>
      <div class="meta">${esc(s.name)}</div></button>`;
  }).join('');
}
