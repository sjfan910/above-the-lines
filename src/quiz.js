/* ================= QUIZ (mixed test, built from the course's quiz bank) ================= */
const QZ_TYPES = [
  {k:'mc',    label:'Multiple choice'},
  {k:'match', label:'Matching'},
  {k:'short', label:'Short written'},
  {k:'long',  label:'Long written'},
  {k:'tf',    label:'True / False'}
];
let QZ = null;   // {cfg, qs:[...], submitted, answers:{}}
const pick = a => a[Math.floor(Math.random()*a.length)];
const nkey = s => norm(String(s), false);

/* ---------- distractors ---------- */
function kind(a){
  const s = String(a).trim();
  if(/^(Target|Indicator)s? \d/i.test(s)) return 'target';
  if(/^SDG \d+$/.test(s)) return 'sdg';
  if(/%/.test(s) && /\d/.test(s)) return 'pct';
  if(/\$/.test(s)) return 'money';
  if(/\d/.test(s) && /\b(million|billion|hectares|tons|tonnes|kg|minutes|years)\b/i.test(s)) return 'count';
  if(/\b\d+[ -]in[ -]\d+\b|^\d+\/\d+$|\b(half|quarter|third)\b/i.test(s)) return 'ratio';
  if(/^(19|20)\d\d(\s*[–-]\s*(19|20)?\d\d)?$/.test(s) || /^(19|20)\d\d (to|and) (19|20)\d\d$/.test(s)) return 'year';
  if(/\d/.test(s)) return 'num';
  const w = s.split(/\s+/).length; return w<=2 ? 'term' : w<=5 ? 'phrase' : 'long';
}
/* a believable wrong number: scale the numbers (or shift years) in the answer */
function perturb(s){
  const k = kind(s), out = new Set();
  const f = k==='year' ? null : pick([[0.5,2],[0.75,1.5],[0.6,1.3],[0.4,2.5]]);
  for(let t=0; t<12 && out.size<4; t++){
    let v;
    if(k==='year') v = s.replace(/\b(19|20)\d\d\b/g, y=>String(+y + pick([-3,-2,-1,1,2,3])));
    else if(k==='ratio') v = s.replace(/(\d+)(?!.*\d)/, n=>String(Math.max(2, Math.round(+n * pick(f))))).replace(/\bhalf\b/i,pick(['a third','a quarter','two-thirds'])).replace(/\bquarter\b/i,pick(['third','tenth','half']));
    else { const mul = pick(f) * (0.9 + Math.random()*0.2);
      v = s.replace(/\d+(?:\.\d+)?/g, n=>{ const d=(n.split('.')[1]||'').length; let x=+n*mul; if(/%/.test(s)) x=Math.min(x,99);
        return d ? x.toFixed(d) : String(Math.max(1, Math.round(x))); }); }
    if(v && nkey(v)!==nkey(s)) out.add(v);
  }
  return [...out];
}
function distractors(q, n=3){
  const ans = q.ans, a = nkey(ans), seen = new Set([a]), out = [];
  const take = list => { for(const x of shuffle(list)){ if(!x) continue; const kx=nkey(x); if(seen.has(kx)) continue; seen.add(kx); out.push(x); if(out.length===n) return true; } return false; };
  if(q.fixed) return take(q.fixed) ? out : null;
  const shown = q.ctx ? norm(q.ctx.replace(/<[^>]+>/g,' '), false) : '';
  const ok = x => !shown || !shown.includes(nkey(x));
  if(q.anyKind) return take(q.pool.filter(ok)) ? out : null;
  const k = kind(ans), same = x => x && kind(x)===k && ok(x);
  for(const t of (q.tiers||[])) if(take(t.filter(same))) return out;
  const numeric = ['pct','money','count','ratio','year','num'].includes(k);
  if(numeric && Math.random()<0.5 && take(perturb(ans))) return out;
  const near = q.pool.filter(same).sort((x,y)=>Math.abs(String(x).length-String(ans).length)-Math.abs(String(y).length-String(ans).length)).slice(0,16);
  if(take(near)) return out;
  if(numeric && take(perturb(ans))) return out;
  return null;
}

/* ---------- question generators ---------- */
function makeQuestion(type, B, used){
  for(let attempt=0; attempt<40; attempt++){
    if(type==='match'){ if(!B.matches.length) return null; const m = makeMatch(pick(B.matches)()); if(m && !used.has(m.id)) return m; continue; }
    if(type==='long'){ const L = B.longs.filter(x=>!used.has(x.id)); if(!L.length) return null; return {...pick(L), type:'long'}; }
    if(!B.pools.length) return null;
    const base = pick(pick(B.pools)); if(!base || used.has(base.id+type)) continue;
    if(type==='short'){ if(base.noShort || String(base.ans).length>45) continue;
      return {...base, id:base.id+type, type:'short', q: base.qShort||base.q}; }
    const ds = distractors(base); if(!ds) continue;
    if(type==='mc'){ const opts = shuffle([base.ans, ...ds]); return {...base, id:base.id+type, type:'mc', opts, correct:opts.indexOf(base.ans)}; }
    if(type==='tf'){ const truth = Math.random()<0.5, v = truth ? base.ans : ds[0];
      return {...base, id:base.id+type, type:'tf', stmt: base.tf(v), correct: truth, shown:v}; }
  }
  return null;
}
function makeMatch(m){
  if(!m || m.left.length<4) return null;
  if(new Set(m.right.map(nkey)).size !== m.right.length) return null;
  const order = shuffle(m.right.map((_,i)=>i));
  return {id:'m:'+m.left.join('|'), type:'match', tag:m.tag, q:esc(m.title), left:m.left, right:order.map(i=>m.right[i]), key:m.left.map((_,i)=>order.indexOf(i)), blanks:m.blanks};
}

/* ---------- build a quiz ---------- */
function buildQuiz(cfg, onlyQs){
  if(onlyQs) return {cfg, qs: shuffle(onlyQs.map(q=>({...q}))), submitted:false, answers:{}};
  const B = C.quiz.bank(cfg.topics, cfg.items), types = cfg.types.slice();
  const weight = {mc:4, short:2, match:1.5, tf:1.5, long:1.5};
  const total = types.reduce((a,t)=>a+weight[t],0);
  const plan = []; types.forEach(t=>{ for(let i=0;i<Math.max(1,Math.round(cfg.n*weight[t]/total));i++) plan.push(t); });
  while(plan.length>cfg.n) plan.splice(plan.lastIndexOf('mc')>=0?plan.lastIndexOf('mc'):plan.length-1,1);
  while(plan.length<cfg.n) plan.push(types.includes('mc')?'mc':types[0]);
  const used = new Set(), qs = [];
  shuffle(plan).forEach(t=>{ const q = makeQuestion(t, B, used) || makeQuestion(types.includes('mc')?'mc':t, B, used); if(q){ used.add(q.id); used.add(q.id.replace(/(mc|tf|short)$/,'')+q.type); qs.push(q); } });
  return {cfg, qs, submitted:false, answers:{}};
}

/* ---------- grading ---------- */
function gradeQ(q, a, i){
  if(i!=null && QZ && QZ.wrong && QZ.wrong[i]) return 0;   // you marked a close answer as wrong
  if(q.type==='mc' || q.type==='tf') return a===q.correct ? 1 : 0;
  if(q.type==='match'){ if(!a) return 0; let k=0; q.key.forEach((r,i)=>{ if(a[i]===r) k++; }); return k/q.key.length; }
  if(q.type==='short'){
    if(q.digits) return (a||'').replace(/\D/g,'')===String(q.ans).replace(/\D/g,'') ? 1 : 0;
    const g = gradeAny({type:'short', accept:q.alts||[q.ans]}, a||''); return g==='ok' ? 1 : g==='close' ? 0.99 : 0;
  }
  if(q.type==='long'){ const g = grade('long', a||'', q.ans); return g==='ok' ? 1 : g==='close' ? 0.99 : 0; }
  return 0;
}

/* ---------- UI ---------- */
function renderQuizSetup(){
  S=null; H=null;
  const Q = C.quiz, all = Q.items.map(t=>t.k);
  const c = Object.assign({n:20, types:QZ_TYPES.map(t=>t.k), topics:Q.topics.map(t=>t.k), items:all}, CS.quiz||{});
  const chip = (name, t, on, title)=>`<label class="qz-chk" ${title?`title="${esc(title)}"`:''}><input type="checkbox" name="${name}" value="${t.k}" ${on?'checked':''}><span ${t.color?`style="--c:${t.color}"`:''} class="${t.color?'dot':''}">${esc(t.label)}</span></label>`;
  $('#app').innerHTML = `
    <div class="lhead"><button class="btn ghost small" id="back">← ${esc(C.code)}</button><div class="title">Quiz</div></div>
    <div class="card qz-setup">
      <h2>Test yourself</h2>
      <p class="muted">${esc(Q.intro)}</p>
      <div class="qz-row"><span class="qz-lab">Questions</span><div class="tabs" id="qzN">${[10,20,30,50].map(n=>`<button data-n="${n}" class="${c.n===n?'on':''}">${n}</button>`).join('')}</div></div>
      <div class="qz-row"><span class="qz-lab">Question types</span><div class="qz-checks">${QZ_TYPES.map(t=>chip('qt', t, c.types.includes(t.k))).join('')}</div></div>
      <div class="qz-row"><span class="qz-lab">Topics</span><div class="qz-checks">${Q.topics.map(t=>chip('qs', t, c.topics.includes(t.k))).join('')}</div></div>
      <div class="qz-row"><span class="qz-lab">${esc(Q.itemsLabel)}</span><div class="qz-checks">${Q.items.map(t=>chip('qi', t, c.items.includes(t.k), t.title)).join('')}
        <span class="qz-allnone"><button class="btn ghost small" id="qzAll" type="button">All</button><button class="btn ghost small" id="qzNone" type="button">None</button></span></div></div>
      <div class="actions"><button class="btn primary" id="qzGo">Start quiz →</button><span class="err" id="qzErr"></span></div>
    </div>`;
  $('#back').onclick=()=>{ location.hash=C.id; };
  let n = c.n;
  const setItems = on => document.querySelectorAll('input[name=qi]').forEach(x=>x.checked=on);
  $('#qzAll').onclick=()=>setItems(true); $('#qzNone').onclick=()=>setItems(false);
  document.querySelectorAll('#qzN button').forEach(b=>b.onclick=()=>{ n=+b.dataset.n; document.querySelectorAll('#qzN button').forEach(x=>x.classList.toggle('on',x===b)); });
  $('#qzGo').onclick=()=>{
    const val = nm => [...document.querySelectorAll(`input[name=${nm}]:checked`)].map(x=>x.value);
    const types=val('qt'), topics=val('qs'), items=val('qi').map(v=>isNaN(+v)?v:+v);
    const needItems = topics.some(k=>(Q.topics.find(t=>t.k===k)||{}).items);
    if(!types.length||!topics.length||(needItems && !items.length)){ $('#qzErr').textContent=`Pick at least one question type, one topic and one ${Q.itemsLabel.replace(/s$/,'')}.`; return; }
    CS.quiz={n,types,topics,items}; save();
    QZ = buildQuiz({n,types,topics,items});
    if(!QZ.qs.length){ $('#qzErr').textContent='No questions for that mix. Try adding a topic.'; return; }
    renderQuiz(); window.scrollTo(0,0);
  };
}
function qzAnswered(i){ const a=QZ.answers[i], q=QZ.qs[i]; if(q.type==='match') return a && a.every(x=>x!=null&&x!==''); return a!=null && a!==''; }
function renderQuiz(){
  const done = QZ.submitted;
  let score=0; if(done) QZ.qs.forEach((q,i)=>score+=Math.min(1,gradeQ(q,QZ.answers[i],i)));
  const pct = done ? Math.round(score/QZ.qs.length*100) : 0;
  const cards = QZ.qs.map((q,i)=>quizCard(q,i,done)).join('');
  const byType = {}; if(done) QZ.qs.forEach((q,i)=>{ const t=byType[q.type] ||= {n:0,s:0}; t.n++; t.s+=Math.min(1,gradeQ(q,QZ.answers[i],i)); });
  $('#app').innerHTML = `
    <div class="lhead"><button class="btn ghost small" id="back">← ${esc(C.code)}</button><div class="title">Quiz</div><div class="spacer"></div><button class="btn small ghost" id="qzNew">New quiz</button></div>
    ${done?`<div class="card qz-result"><div class="qz-score">${pct}%</div><div><h2>${pct>=90?'Excellent':pct>=70?'Solid':pct>=50?'Getting there':'Keep studying'}</h2>
      <p class="muted">${Math.round(score*10)/10} / ${QZ.qs.length} correct · ${Object.entries(byType).map(([k,v])=>`${QZ_TYPES.find(t=>t.k===k).label} ${Math.round(v.s/v.n*100)}%`).join(' · ')}</p>
      <div class="actions"><button class="btn orange" id="qzMissed" ${score===QZ.qs.length?'disabled':''}>Retake the ones I missed</button><button class="btn" id="qzAgain">New quiz, same settings</button></div></div></div>`
      :`<div class="qz-bar"><span id="qzProg">0 of ${QZ.qs.length} answered</span><span class="spacer"></span><button class="btn primary small" id="qzSubmit">Submit</button></div>`}
    <div class="qz-list">${cards}</div>
    ${done?'':`<div class="actions" style="justify-content:center;margin-top:20px"><button class="btn primary" id="qzSubmit2">Submit quiz</button></div>`}`;
  $('#back').onclick=()=>{ location.hash=C.id; };
  $('#qzNew').onclick=()=>{ QZ=null; renderQuizSetup(); };
  if(done){
    document.querySelectorAll('.qz-wrong').forEach(b=>b.onclick=()=>{ (QZ.wrong ||= {})[+b.dataset.i]=true; const y=window.scrollY; renderQuiz(); window.scrollTo(0,y); });
    const m=$('#qzMissed'); if(m) m.onclick=()=>{ const miss=QZ.qs.filter((q,i)=>gradeQ(q,QZ.answers[i],i)<0.99); QZ=buildQuiz(QZ.cfg, miss.map(q=>({...q, opts:q.opts?shuffle(q.opts):q.opts}))); QZ.qs.forEach(q=>{ if(q.type==='mc') q.correct=q.opts.indexOf(q.ans); }); renderQuiz(); window.scrollTo(0,0); };
    $('#qzAgain').onclick=()=>{ QZ=buildQuiz(QZ.cfg); renderQuiz(); window.scrollTo(0,0); };
    return;
  }
  bindQuiz();
}
function quizCard(q,i,done){
  const a = QZ.answers[i], g = done ? gradeQ(q,a,i) : null;
  const state = done ? (g>=0.99?'ok':g>0?'part':'bad') : '';
  const typeLabel = QZ_TYPES.find(t=>t.k===q.type).label;
  let body = '';
  if(q.type==='mc') body = `<div class="qz-opts ${q.opts.some(o=>String(o).length>60)?'wide':''}">${q.opts.map((o,k)=>`<button class="qz-opt ${a===k?'chosen':''} ${done&&k===q.correct?'right':''} ${done&&a===k&&k!==q.correct?'wrong':''}" data-i="${i}" data-k="${k}" ${done?'disabled':''}><span class="qz-l">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  if(q.type==='tf') body = `<div class="qz-stmt">${q.stmt}</div><div class="qz-opts tf">${[true,false].map(v=>`<button class="qz-opt ${a===v?'chosen':''} ${done&&v===q.correct?'right':''} ${done&&a===v&&v!==q.correct?'wrong':''}" data-i="${i}" data-v="${v}" ${done?'disabled':''}>${v?'True':'False'}</button>`).join('')}</div>
    ${done&&!q.correct?`<div class="qz-ans">Correct answer: <b>${esc(q.ans)}</b></div>`:''}`;
  if(q.type==='short') body = `<input class="qz-in ${state}" data-i="${i}" value="${esc(a||'')}" placeholder="Type your answer" autocomplete="off" spellcheck="false" ${q.digits?'inputmode="numeric"':''} ${done?'disabled':''}>
    ${done&&g<1?`<div class="qz-ans">${g>=0.99?'≈ Close enough · ':''}Answer: <b>${esc(q.ans)}</b>${g>=0.99?` <button class="btn small ghost qz-wrong" data-i="${i}">I was wrong</button>`:''}</div>`:''}`;
  if(q.type==='long'){ body = `<textarea class="qz-in long ${state}" data-i="${i}" rows="3" placeholder="Write it out word for word" spellcheck="false" ${done?'disabled':''}>${esc(a||'')}</textarea>`;
    if(done && g<1){ const d = (a||'').trim() ? wordDiffHTML(q.ans, a) : null; body += `<div class="qz-ans long">${d?`<span class="dh">${g>=0.99?'≈ Almost · ':''}${d.miss} word${d.miss===1?'':'s'} wrong or missing:</span> ${d.html}`:`Answer: ${esc(q.ans)}`}${g>=0.99?` <button class="btn small ghost qz-wrong" data-i="${i}">I was wrong</button>`:''}</div>`; } }
  if(q.type==='match'){
    const L='ABCDEFG';
    body = `<div class="qz-match"><div class="qz-left">${q.left.map((l,r)=>{ const v=a?a[r]:null, ok=done&&v===q.key[r];
        return `<div class="qz-mrow ${done?(ok?'ok':'bad'):''}"><select class="qz-sel" data-i="${i}" data-r="${r}" ${done?'disabled':''}><option value="">–</option>${q.right.map((_,k)=>`<option value="${k}" ${v===k?'selected':''}>${L[k]}</option>`).join('')}</select>
          <span>${q.blanks?esc(l).replace('_____','<span class="qz-blank">_____</span>'):esc(l)}</span>${done&&!ok?`<em>→ ${L[q.key[r]]}</em>`:''}</div>`; }).join('')}</div>
      <div class="qz-right">${q.right.map((x,k)=>`<div class="qz-ropt"><span class="qz-l">${L[k]}</span>${esc(x)}</div>`).join('')}</div></div>`;
  }
  return `<div class="card qz-q ${state}" id="qz${i}"><div class="qz-head"><span class="qz-n">${i+1}</span><span class="qz-type">${typeLabel}</span><span class="qz-tag">${esc(q.tag||'')}${q.sub?` · ${esc(q.sub)}`:''}</span>
      ${done?`<span class="qz-mark">${g>=0.99?'✓':g>0?Math.round(g*100)+'%':'✗'}</span>`:''}</div>
    ${q.type!=='tf'?`<div class="qz-text">${q.q}</div>`:'<div class="qz-text muted">True or false?</div>'}${body}</div>`;
}
function bindQuiz(){
  const prog = ()=>{ const n=QZ.qs.filter((_,i)=>qzAnswered(i)).length; $('#qzProg').textContent=`${n} of ${QZ.qs.length} answered`; };
  document.querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; QZ.answers[i] = b.dataset.k!=null ? +b.dataset.k : b.dataset.v==='true';
    b.parentElement.querySelectorAll('.qz-opt').forEach(x=>x.classList.toggle('chosen',x===b)); prog(); });
  document.querySelectorAll('.qz-in').forEach(el=>{
    const grow=()=>{ if(el.tagName==='TEXTAREA'){ el.style.height='auto'; el.style.height=el.scrollHeight+'px'; } };
    el.addEventListener('input',()=>{ QZ.answers[+el.dataset.i]=el.value; grow(); prog(); }); grow();
    if(el.tagName==='INPUT') el.addEventListener('keydown',ev=>{ if(ev.key==='Enter'){ ev.preventDefault(); const all=[...document.querySelectorAll('.qz-in')]; const nx=all[all.indexOf(el)+1]; if(nx) nx.focus(); } });
  });
  document.querySelectorAll('.qz-sel').forEach(s=>s.onchange=()=>{ const i=+s.dataset.i, r=+s.dataset.r; const q=QZ.qs[i]; const arr = QZ.answers[i] ||= new Array(q.left.length).fill(null); arr[r] = s.value===''?null:+s.value; prog(); });
  const submit=()=>{
    const left = QZ.qs.filter((_,i)=>!qzAnswered(i)).length;
    const go=()=>{ QZ.submitted=true; renderQuiz(); window.scrollTo(0,0); };
    if(left) confirmBox(`Submit with ${left} unanswered?`, 'Unanswered questions count as wrong.', go, 'Submit'); else go();
  };
  $('#qzSubmit').onclick=submit; $('#qzSubmit2').onclick=submit;
  prog();
}
