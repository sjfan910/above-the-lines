/* ---------- trace (first look at a card: type over the answers) ---------- */
function traced(s,i){ return seen(s,i) || !!(prog[pid(s,i)]||{}).tr; }
function markTraced(s,i){ if(!traced(s,i)){ prog[pid(s,i)] = Object.assign({lv:0}, prog[pid(s,i)]||{}, {tr:1}); save(); } }
function traceDisplay(f){ return f.answer; }
function renderTrace(again){
  const {p,e} = cur(), fds = fieldsFor(e);
  const fields = fds.map((f,k)=>`<div class="field ${f.wide?'wide':''}">
      <label for="${f.key}"><span class="k">${k+1}</span>${f.label}</label>
      <div class="trace"><div class="ghost" aria-hidden="true"><span class="done"></span><span class="todo">${esc(traceDisplay(f))}</span></div>
      <textarea id="${f.key}" class="tr-in" rows="1" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Trace: ${esc(traceDisplay(f))}"></textarea></div>
    </div>`).join('');
  return `<div class="card trace-card">
    <div class="qtop">${qHeadHTML(p,e,again?'Trace again':'Trace')}
      <div class="qhint"><b style="color:var(--orange-2)">${again?'That was way off: trace it once':'First look: trace it'}</b><br>Type over the grey text<br><span style="color:var(--dim)">Each box turns blue when it matches</span></div></div>
    ${promptHTML(e)}
    <div class="fields">${fields}</div>
    <div class="actions">
      <button class="btn primary" id="trNext" disabled>Next →</button>
      <button class="btn ghost" id="trSkip">Skip this card</button>
      ${again?'':'<button class="btn ghost small" id="trSkipAll">Skip tracing for this round</button>'}
      <span class="kbd"><kbd>Enter</kbd> next box · <kbd>Enter</kbd> when done</span>
    </div></div>`;
}
function bindTrace(){
  const {p} = cur(), fds = fieldsFor(cur().e);
  const tas = fds.map(f=>document.getElementById(f.key));
  const ok = new Array(fds.length).fill(false);
  const update = (k)=>{
    const ta=tas[k], f=fds[k], v=ta.value;
    const want = traceDisplay(f), g = grade(f.type, v, f.answer);
    ok[k] = g==='ok';
    const box = ta.parentElement, ghost = box.querySelector('.ghost');
    ghost.querySelector('.done').textContent = want.slice(0, Math.min(v.length, want.length));
    ghost.querySelector('.todo').textContent = want.slice(Math.min(v.length, want.length));
    box.classList.toggle('ok', ok[k]);
    box.classList.toggle('off', !ok[k] && v.length>0 && !want.toLowerCase().startsWith(v.toLowerCase()) && grade(f.type,v,f.answer)!=='close');
    ta.style.height='auto'; ta.style.height=ta.scrollHeight+'px';
    $('#trNext').disabled = !ok.every(Boolean);
  };
  tas.forEach((ta,k)=>{
    ta.addEventListener('input',()=>update(k));
    ta.addEventListener('keydown',ev=>{
      if(ev.key!=='Enter') return; ev.preventDefault(); ev.stopPropagation();
      if(ok.every(Boolean)) return traceNext();
      const nx = tas.findIndex((t,j)=>j>k && !ok[j]); const first = ok.findIndex(x=>!x);
      (tas[nx>=0?nx:first]||ta).focus();
    });
    update(k);
  });
  if(tas[0]) tas[0].focus();
  $('#trNext').onclick=traceNext;
  $('#trSkip').onclick=traceNext;
  const sa=$('#trSkipAll'); if(sa) sa.onclick=()=>{ S.queue.forEach(q=>markTraced(q.s,q.i)); S.trace=false; nextRound(); };
}
function traceNext(){
  if(S.phase==='retrace'){ S.dread=false; S.phase='feedback'; cont(); return; }   // back to the round, result stays “missed”
  const {p} = cur(); markTraced(p.s,p.i); S.results[S.pos]=true;
  S.pos++;
  if(S.pos>=S.queue.length){ S.phase='summary'; render(); return; }
  render();
}
