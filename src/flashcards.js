/* ---------- flashcards ---------- */
function fcInit(){
  const ids = S.pool.map((_,k)=>k);
  S.fc = { deck: ids, order: prefs.fcShuffle ? shuffle(ids) : ids.slice(), pos:0, flipped:false, know:new Set(), learn:new Set(), done:false };
}
function fcStart(which){
  const ids = which==='learn' ? [...S.fc.learn] : S.pool.map((_,k)=>k);
  const keepKnow = which==='learn' ? S.fc.know : new Set();
  S.fc = { deck: ids, order: prefs.fcShuffle ? shuffle(ids) : ids.slice().sort((a,b)=>a-b), pos:0, flipped:false, know:keepKnow, learn:new Set(), done:false };
  render();
}
function fcFace(e, p){
  const label = setLabel(p.s), num = entryNum(p.s,p.i), fields = fieldsFor(e);
  const dot = e.color ? `style="--c:${e.color}"` : '';
  const front = `<div class="fc-label">${esc(label)}</div><div class="fc-num">${num}</div>`
    + (e.html ? `${e.title?`<div class="fc-name sm">${esc(e.title)}</div>`:''}<div class="fc-prompt">${e.html}</div>` : '');
  const rows = fields.map(f=>`<div class="fc-row"><span>${esc(f.label)}</span><b>${esc(f.answer)}</b></div>`).join('');
  const back = `<div class="fc-label">${esc(label)} · ${esc(e.tag||'#')}${e.tag?' ':''}${num}</div>${e.title?`<div class="fc-name sm">${esc(e.title)}</div>`:''}`
    + (e.reveal ? `<div class="fc-prompt">${e.reveal}</div>` : `<div class="fc-rows">${rows}</div>`);
  return prefs.fcBack ? {front:back, back:front, dot} : {front, back, dot};
}
function renderCards(){
  if(!S.fc) fcInit();
  const F = S.fc, total = F.order.length;
  if(!total){ return headerHTML() + `<div class="card sum" style="text-align:center"><h2>No cards</h2><p>Nothing to study in this set.</p></div>`; }
  if(F.done){
    const k = F.know.size, l = F.learn.size, n = S.pool.length;
    return headerHTML() + `<div class="card sum fc-sum" style="text-align:center">
      <div class="confetti">${l? '📚' : '🏆'}</div>
      <h2>${l ? 'Keep going' : 'You know them all'}</h2>
      <p><b style="color:var(--electric-2)">${k}</b> know it · <b style="color:var(--orange-2)">${l}</b> still learning · ${n} cards</p>
      ${pbar({n, m:k, l})}
      <div class="actions" style="justify-content:center;margin-top:22px">
        ${l?`<button class="btn orange" id="fcLearn">Study the ${l} still learning →</button>`:''}
        <button class="btn" id="fcAll">Restart all ${n}</button>
        <button class="btn ghost" id="fcToLearn">Switch to Learn</button>
      </div></div>`;
  }
  const p = S.pool[F.order[F.pos]], e = SETS[p.s].entries[p.i], face = fcFace(e, p);
  const state = F.know.has(F.order[F.pos]) ? 'know' : F.learn.has(F.order[F.pos]) ? 'learn' : '';
  return headerHTML() + `
    <div class="fc-top">
      <div class="fc-count">Card <b>${F.pos+1}</b> of ${total}</div>
      <div class="fc-tally"><span class="t-l">${F.learn.size} still learning</span><span class="t-k">${F.know.size} know it</span></div>
    </div>
    <div class="segs fc-segs">${F.order.map((id,k)=>`<i class="${F.know.has(id)?'ok':F.learn.has(id)?'bad':k===F.pos?'cur':''}"></i>`).join('')}</div>
    <div class="fc ${state}" id="fc" ${face.dot} tabindex="0" aria-label="Flashcard, press space to flip">
      <div class="fc-inner ${F.flipped?'flipped':''}" id="fcInner">
        <div class="face front">${face.front}<div class="fc-hint">Tap or press Space to flip</div></div>
        <div class="face back">${face.back}</div>
      </div>
    </div>
    <div class="fc-sort">
      <button class="btn fc-l" id="fcNo">✗ Still learning <kbd>1</kbd></button>
      <button class="btn fc-nav" id="fcPrev" ${F.pos===0?'disabled':''} aria-label="Previous card">←</button>
      <button class="btn fc-nav" id="fcFlip" aria-label="Flip card">⟲</button>
      <button class="btn fc-nav" id="fcNext" aria-label="Next card">→</button>
      <button class="btn fc-k" id="fcYes">Know it ✓ <kbd>2</kbd></button>
    </div>
    <div class="fc-opts">
      <label class="toggle"><input type="checkbox" id="fcShuf" ${prefs.fcShuffle?'checked':''}> Shuffle</label>
      <label class="toggle"><input type="checkbox" id="fcBack" ${prefs.fcBack?'checked':''}> Answers first</label>
      <span class="spacer"></span>
      <span class="kbd"><kbd>Space</kbd> flip · <kbd>←</kbd><kbd>→</kbd> move · swipe on phones</span>
    </div>`;
}
function fcFlip(){ if(!S.fc || S.fc.done) return; S.fc.flipped=!S.fc.flipped; const el=document.getElementById('fcInner'); if(el) el.classList.toggle('flipped', S.fc.flipped); }
function fcGo(d){ const F=S.fc; if(!F||F.done) return; const n=F.pos+d; if(n<0) return; if(n>=F.order.length){ F.done=true; } else { F.pos=n; F.flipped=false; } render(); }
function fcMark(know){
  const F=S.fc; if(!F||F.done) return; const id=F.order[F.pos];
  (know?F.know:F.learn).add(id); (know?F.learn:F.know).delete(id);
  const el=document.getElementById('fc'); if(el){ el.classList.add(know?'fly-r':'fly-l'); setTimeout(()=>fcGo(1), 170); } else fcGo(1);
}
function bindCards(){
  const F=S.fc;
  if(F.done){
    const a=$('#fcLearn'); if(a) a.onclick=()=>fcStart('learn');
    $('#fcAll').onclick=()=>fcStart('all');
    $('#fcToLearn').onclick=()=>{ S.view='learn'; render(); };
    return;
  }
  const card=$('#fc');
  card.onclick=fcFlip; card.focus({preventScroll:true});
  let x0=null, y0=null;
  card.addEventListener('touchstart',ev=>{ x0=ev.touches[0].clientX; y0=ev.touches[0].clientY; },{passive:true});
  card.addEventListener('touchend',ev=>{
    if(x0==null) return; const dx=ev.changedTouches[0].clientX-x0, dy=ev.changedTouches[0].clientY-y0; x0=null;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)){ ev.preventDefault(); fcMark(dx>0); }
  });
  $('#fcFlip').onclick=fcFlip; $('#fcPrev').onclick=()=>fcGo(-1); $('#fcNext').onclick=()=>fcGo(1);
  $('#fcYes').onclick=()=>fcMark(true); $('#fcNo').onclick=()=>fcMark(false);
  $('#fcShuf').onchange=ev=>{ prefs.fcShuffle=ev.target.checked; save(); const ids=S.fc.deck; S.fc.order=prefs.fcShuffle?shuffle(ids):ids.slice().sort((a,b)=>a-b); S.fc.pos=0; S.fc.flipped=false; render(); };
  $('#fcBack').onchange=ev=>{ prefs.fcBack=ev.target.checked; save(); S.fc.flipped=false; render(); };
}
document.addEventListener('keydown', ev=>{
  if(!S || S.view!=='cards' || !S.fc) return;
  const tag=(document.activeElement&&document.activeElement.tagName)||'';
  if(tag==='INPUT'||tag==='TEXTAREA') return;
  if(S.fc.done) return;
  if(ev.key===' '||ev.key==='Enter'){ if(tag==='BUTTON' && document.activeElement.id!=='fc') return; ev.preventDefault(); fcFlip(); }
  else if(ev.key==='ArrowRight'){ ev.preventDefault(); fcGo(1); }
  else if(ev.key==='ArrowLeft'){ ev.preventDefault(); fcGo(-1); }
  else if(ev.key==='1'){ fcMark(false); }
  else if(ev.key==='2'){ fcMark(true); }
});
