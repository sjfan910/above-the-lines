/* INTA 2050: turns SDG_DATA into Learn sets, SDG pages and a quiz bank. */
COURSES.push((function(D, T){
  const keyList = s => [...s.matchAll(/\{([^}]*)\}/g)].map(m=>m[1]);
  const plainText = s => s.replace(/[{}]/g,'');
  const isStat = k => /\d|\bhalf\b|\bquarter\b/i.test(k);
  const H = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const parts = s => s.split(/(\{[^}]*\})/).filter(Boolean).map(p=>{ const m=p.match(/^\{([^}]*)\}$/); return m?{key:m[1]}:{text:p}; });
  const chunks = [[1,6],[7,12],[13,17]];
  const inRange = (a,b) => D.filter(d=>d.n>=a && d.n<=b);

  /* ---------- Learn sets ---------- */
  function goalEntry(d){
    return {id:'g'+d.n, num:d.n, tag:'SDG', color:d.color, name:d.name,
      lines:[{t:'name', a:d.name}, {t:'goal', a:d.goal}]};
  }
  function statEntry(d){
    const all = !d.facts.some(f=>keyList(f).some(isStat));      // no numbers in this SDG's facts → blank its key terms
    const lines = []; let k = 0;
    const html = '<ul class="qfacts">' + d.facts.map(f=>'<li>' + parts(f).map(p=>{
      if(p.text!=null) return H(p.text);
      if(all || isStat(p.key)){ lines.push({t:'stat', a:p.key}); return `<span class="qb">${++k}</span>`; }
      return H(p.key);
    }).join('') + '</li>').join('') + '</ul>';
    const reveal = '<ul class="qfacts">' + d.facts.map(f=>'<li>' + parts(f).map(p=>
      p.text!=null ? H(p.text) : (all||isStat(p.key)) ? `<b>${H(p.key)}</b>` : H(p.key)).join('') + '</li>').join('') + '</ul>';
    return {id:'s'+d.n, num:d.n, tag:'SDG', color:d.color, title:d.name, name:d.name, html, reveal, lines};
  }
  const sets = [];
  chunks.forEach(([a,b])=>sets.push({label:`SDGs ${a}–${b}`, group:'goals', entries:inRange(a,b).map(goalEntry)}));
  chunks.forEach(([a,b])=>sets.push({label:`SDGs ${a}–${b}`, group:'stats', entries:inRange(a,b).map(statEntry)}));

  T.sections.forEach(sec=>{
    const cs = T.cards.filter(c=>c.sec===sec.k), size = Math.ceil(cs.length/Math.ceil(cs.length/12));
    for(let i=0, k=1; i<cs.length; i+=size, k++){
      const chunk = cs.slice(i, i+size);
      sets.push({label:`Set ${k}`, group:sec.k, meta:`${chunk.length} questions · ${chunk[0].q.slice(0,38)}…`, entries:chunk.map((c,j)=>({
        id:'q-'+sec.k+'-'+(i+j), num:i+j+1, tag:'#', title:c.q, lines:c.a.map(a=>({t:'ans', a}))}))});
    }
  });

  /* ---------- SDG pages ---------- */
  const pages = [{n:0, tab:'All 17', card:'All 17', name:'Every name & goal statement', font:'sans', blocks:[
    {t:'title', x:'The 17 Sustainable Development Goals'},
    {t:'table', cls:'sdgtable', head:['#','Name','Goal statement'], rows:D.map(d=>[`[[${d.n}]]`, `{${d.name}}`, `{${d.goal}}`]), colors:D.map(d=>d.color)}
  ]}].concat(D.map(d=>({n:d.n, tab:String(d.n), card:'SDG '+d.n, name:d.name, color:d.color, font:'sans', blocks:[
    {t:'title', x:'SDG '+d.n, color:d.color},
    {t:'h', x:'Name', u:1}, {t:'p', x:`{${d.name}}`},
    {t:'h', x:'Goal statement (as on the UN site)', u:1}, {t:'p', x:`{${d.goal}}`},
    {t:'h', x:'Lecture 23 facts', u:1}, ...d.facts.map(f=>({t:'li', m:'•', x:f})),
    {t:'h', x:'Description (250 words max)', u:1}, {t:'p', x:d.desc, desc:1}
  ]}))).concat(T.pages.map(pg=>({...pg, n:pg.id, font:'sans'})));

  /* ---------- quiz bank ---------- */
  const names = D.map(d=>d.name), goals = D.map(d=>d.goal), nums = D.map(d=>'SDG '+d.n);
  const factKeys = D.flatMap(d=>d.facts.flatMap(keyList));
  const descKeys = D.flatMap(d=>keyList(d.desc));
  const SYN = [['Ensure','Guarantee'],['Promote','Encourage'],['End ','Eliminate '],['everywhere','worldwide'],['for all','for everyone'],['Achieve','Attain'],
    ['Build','Develop'],['Protect','Preserve'],['Strengthen','Enhance'],['Reduce','Narrow'],['Make','Transform'],['Take urgent action','Take immediate action'],
    ['Conserve','Protect'],['inclusive','fair'],['sustainable','green'],['empower','support'],['revitalize','renew'],['combat','fight'],['Global Partnership','Global Alliance']];
  const DROP = ['sustainable ','inclusive ','equitable ','modern ','reliable ','affordable ','resilient ','effective, ','accountable ','urgent ','safe, ','quality ','lifelong ','full and productive ','improved ','healthy ','peaceful and '];
  function mutate(g){
    const out = new Set();
    DROP.forEach(w=>{ const re = new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')); if(re.test(g)) out.add(g.replace(re,'')); });
    SYN.forEach(([a,b])=>{ const re = new RegExp('\\b'+a); if(re.test(g)) out.add(g.replace(re,b)); });
    const m = g.match(/(\w+(?: \w+)?), (\w+(?: \w+)?)(,? and )(\w+(?: \w+)?)/);
    if(m) out.add(g.replace(m[0], `${m[2]}, ${m[1]}${m[3]}${m[4]}`));
    if(/ for all$/.test(g)) out.add(g.replace(/ for all$/,''));
    out.delete(g);
    return [...out].map(x=>x.replace(/\s+/g,' ').replace(/^./,c=>c.toUpperCase()));
  }
  function sentences(desc){ return desc.split(/(?<=[.!?])\s+(?=[A-Z{])/); }
  function cloze(src, ki){ let k=-1; return parts(src).map(p=> p.text!=null ? H(p.text) : (++k===ki ? '_____' : H(p.key))).join(''); }

  function bank(topics, picked){
    const on = new Set(topics), sel = D.filter(d=>picked.includes(d.n));
    const B = {names:[], goals:[], facts:[], desc:[]}, longs = [];
    const M = [];
    sel.forEach(d=>{
      const tag = 'SDG '+d.n, sd = `<b>SDG ${d.n}</b>`, nm = `<b>${H(d.name)}</b>`;
      if(on.has('names')){
        B.names.push({id:'nm'+d.n, tag, q:`What is the name of ${sd}?`, ans:d.name, pool:names, anyKind:1,
          tf:v=>`${sd} is <b>${H(v)}</b>.`});
        B.names.push({id:'no'+d.n, tag, q:`Which SDG is ${nm}?`, qShort:`What number is the SDG ${nm}? (just the number)`, ans:'SDG '+d.n, pool:nums, anyKind:1, digits:1,
          tf:v=>`${nm} is <b>${H(v)}</b>.`});
      }
      if(on.has('goals')){
        B.goals.push({id:'gn'+d.n, tag, q:`Which SDG has this goal statement?<div class="qz-quote">“${H(d.goal)}”</div>`, ans:d.name, pool:names, anyKind:1,
          tf:v=>`“${H(d.goal)}” is the goal statement of <b>${H(v)}</b>.`});
        B.goals.push({id:'ng'+d.n, tag, q:`What is the goal statement of ${sd} · ${nm}?`, ans:d.goal, pool:goals, anyKind:1, noShort:1,
          tf:v=>`The goal statement of ${sd} (${nm}) is “${H(v)}”.`});
        const mut = mutate(d.goal);
        if(mut.length>=3) B.goals.push({id:'gx'+d.n, tag, sub:'exact wording', q:`Which is the <u>exact</u> UN goal statement of ${sd} · ${nm}?`, ans:d.goal, fixed:mut, noShort:1,
          tf:v=>`The UN goal statement of ${sd} (${nm}) reads, word for word: “${H(v)}”.`});
        longs.push({id:'Lg'+d.n, tag, sub:'Goal statement', q:`Write the goal statement of ${sd} · ${nm} word for word.`, ans:d.goal});
      }
      if(on.has('facts')){
        const sec = d.facts.flatMap(keyList);
        d.facts.forEach((f,fi)=>{
          keyList(f).forEach((ans,ki)=>{
            const ctx = cloze(f, ki);
            B.facts.push({id:`f${d.n}.${fi}.${ki}`, tag, sub:'Lecture 23 fact', q:`<span class="qz-ctx">${sd} · ${H(d.name)}</span>${ctx.replace('_____','<span class="qz-blank">_____</span>')}`,
              ans, pool:factKeys, tiers:[sec], ctx, tf:v=>ctx.replace('_____',`<b>${H(v)}</b>`)});
          });
          const ft = plainText(f);
          B.facts.push({id:`fs${d.n}.${fi}`, tag:'Lecture 23 fact', q:`Which SDG does this lecture fact belong to?<div class="qz-quote">“${H(ft)}”</div>`, ans:d.name, pool:names, anyKind:1,
            tf:v=>`“${H(ft)}” is a lecture fact for <b>${H(v)}</b>.`});
          if(ft.split(' ').length>=8) longs.push({id:`Lf${d.n}.${fi}`, tag, sub:'Lecture 23 fact', q:`${sd} · ${nm}: write out the lecture fact that starts “<b>${H(ft.split(' ').slice(0,4).join(' '))}</b> …”`, ans:ft});
        });
      }
      if(on.has('desc')){
        const sec = keyList(d.desc);
        sentences(d.desc).forEach((s,si)=>{
          const ks = keyList(s);
          ks.forEach((ans,ki)=>{
            let ctx = cloze(s, ki);
            if(/^Target \d/.test(ans)){   // a sentence listing several targets: keep just this target's clause
              const at = ctx.indexOf('_____'), before = ctx.slice(0, at), after = ctx.slice(at);
              const cut = Math.max(before.lastIndexOf('; '), before.lastIndexOf(', and '), before.lastIndexOf(': '));
              const head = cut<0 ? before : before.slice(before.indexOf(' ', cut+1)+1);
              const end = after.search(/; |, and Target |, and \(?Target /);
              ctx = (head + (end<0 ? after : after.slice(0,end))).replace(/^and /,'').replace(/[.;,]?$/,'.');
              ctx = ctx.charAt(0).toUpperCase() + ctx.slice(1);
            }
            const rest = ctx.replace('_____',' ');
            if(norm(rest,false).includes(norm(ans,false))) return;   // answer visible elsewhere in the sentence
            if(norm(ans,false).length<3) return;
            B.desc.push({id:`d${d.n}.${si}.${ki}`, tag, sub:'Description', q:`<span class="qz-ctx">${sd} · ${H(d.name)}</span>${ctx.replace('_____','<span class="qz-blank">_____</span>')}`,
              ans, pool:descKeys, tiers:[sec], ctx, tf:v=>ctx.replace('_____',`<b>${H(v)}</b>`)});
          });
        });
      }
    });
    /* matching sets of 5 */
    const five = a => shuffle(a).slice(0,5);
    if(on.has('names') && sel.length>=4) M.push(()=>{ const s=five(sel); return {title:'Match each SDG number to its name', left:s.map(d=>'SDG '+d.n), right:s.map(d=>d.name), tag:'Names & numbers'}; });
    if(on.has('goals') && sel.length>=4) M.push(()=>{ const s=five(sel); return {title:'Match each SDG to its goal statement', left:s.map(d=>`SDG ${d.n} · ${d.name}`), right:s.map(d=>d.goal), tag:'Goal statements'}; });
    if(on.has('facts') && sel.length>=4) M.push(()=>{ const s=five(sel); return {title:'Match each lecture fact to its SDG', left:s.map(d=>plainText(pick(d.facts))), right:s.map(d=>`SDG ${d.n} · ${d.name}`), tag:'Lecture 23 facts'}; });
    if(on.has('facts')){ const st = B.facts.filter(q=>q.ctx && isStat(q.ans));
      if(st.length>=4) M.push(()=>{ const ch=[]; const seen=new Set(); for(const q of shuffle(st)){ const k=norm(q.ans,false); if(seen.has(k)) continue; seen.add(k); ch.push(q); if(ch.length===5) break; }
        return {title:'Lecture facts: match each line to the missing number', left:ch.map(q=>q.tag+' · '+q.ctx.replace(/<[^>]+>/g,'')), right:ch.map(q=>q.ans), tag:'Lecture 23 facts', blanks:1}; }); }
    if(on.has('desc')){ const tg = B.desc.filter(q=>/^Target \d/.test(q.ans));
      if(tg.length>=4) M.push(()=>{ const ch=[]; const seen=new Set(); for(const q of shuffle(tg)){ if(seen.has(q.ans)) continue; seen.add(q.ans); ch.push(q); if(ch.length===5) break; }
        return {title:'Match each description line to its target number', left:ch.map(q=>q.ctx.replace(/<[^>]+>/g,'')), right:ch.map(q=>q.ans), tag:'Description', blanks:1}; }); }
    /* other threads: question cards + key terms from their pages */
    T.sections.filter(sec=>on.has(sec.k)).forEach(sec=>{
      const cs = T.cards.filter(c=>c.sec===sec.k), first = a => a.split('|')[0];
      const answers = cs.filter(c=>c.a.length===1).map(c=>first(c.a[0]));
      const pool = [];
      cs.forEach((c,ci)=>{
        if(c.a.length===1){
          const ans = first(c.a[0]);
          pool.push({id:`t${sec.k}${ci}`, tag:sec.title.split(':')[0], q:H(c.q), ans, alts:c.a[0].split('|'), pool:answers, tiers:[answers],
            tf:v=>`<span class="qz-ctx">${H(c.q)}</span><b>${H(v)}</b>`});
        } else longs.push({id:`L${sec.k}${ci}`, tag:sec.title.split(':')[0], sub:'List', q:H(c.q)+' <span class="muted">(separate with commas)</span>', ans:c.a.map(first).join(', ')});
      });
      T.pages.filter(pg=>pg.sec===sec.k).forEach(pg=>{
        const keys = pg.blocks.flatMap(b=>b.x?keyList(b.x):[]);
        pg.blocks.forEach((b,bi)=>{
          if(!b.x || b.t==='title' || b.t==='h') return;
          keyList(b.x).forEach((ans,ki)=>{
            const ctx = cloze(b.x, ki), rest = ctx.replace('_____',' ');
            if(norm(rest,false).includes(norm(ans,false)) || norm(ans,false).length<3) return;
            if(ctx.replace(/<[^>]+>/g,'').length>260) return;
            pool.push({id:`p${pg.id}.${bi}.${ki}`, tag:pg.card, sub:sec.title.split(':')[0], q:`<span class="qz-ctx">${H(pg.card)}</span>${ctx.replace('_____','<span class="qz-blank">_____</span>')}`,
              ans, pool:keys, tiers:[keys], ctx, tf:v=>ctx.replace('_____',`<b>${H(v)}</b>`)});
          });
        });
      });
      if(pool.length) B[sec.k] = pool;
      const single = cs.filter(c=>c.a.length===1 && first(c.a[0]).length<=40);
      if(single.length>=5) M.push(()=>{ const ch=[], seen=new Set(); for(const c of shuffle(single)){ const k=norm(first(c.a[0]),false); if(seen.has(k)) continue; seen.add(k); ch.push(c); if(ch.length===5) break; }
        return {title:`${sec.title.split(':')[0]}: match each question to its answer`, left:ch.map(c=>c.q), right:ch.map(c=>first(c.a[0])), tag:sec.title.split(':')[0]}; });
    });
    return {pools:Object.entries(B).filter(([,v])=>v.length).map(([,v])=>v), matches:M, longs};
  }

  return {
    id:'inta2050', code:'INTA 2050', name:'Introduction to Global Development', term:'Fall 2026',
    topic:'UN Sustainable Development Goals', accent:'#19a3ff',
    exam:{at:'2026-12-11T14:40:00-05:00', end:'2026-12-11T17:30:00-05:00', label:'Final exam · Fri Dec 11, 2:40–5:30pm'},
    blurb:'Every SDG’s name and goal statement word for word, the Lecture 23 facts, and a 250-word description of each goal.',
    fields:{
      name:{label:'Name', ph:'Official short name', wide:1},
      goal:{label:'Goal statement', ph:'Word for word, as on the UN site', long:1},
      stat:{label:'Blank', ph:'Missing number or term', multi:1},
      ans:{label:'Answer', ph:'Type the answer', multi:1}
    },
    groups:[
      {k:'goals', title:'Names & goal statements', sub:'SDG number → its name and goal, word for word', unit:'SDGs'},
      {k:'stats', title:'Lecture 23 facts', sub:'Fill in the numbers from the slides', unit:'SDGs'},
      ...T.sections.map(sec=>({k:sec.k, title:'Quick-fire questions', sub:'Names, numbers and dates from the slides', unit:'questions'}))
    ],
    home:[
      {short:'1–2 · SDGs', title:'Parts 1 & 2 · The 17 SDGs', sub:'Taglines and goals word for word, the Lecture 23 facts, and your 250-word descriptions', learn:['goals','stats'], pages:'sdg', pagesSub:'One page per SDG: name, goal, facts and a 250-word description'},
      {short:'3 · Lasts', title:'Part 3 · Innovation thread: the Lasts', sub:'Microfinance · Vitamin A in Nepal · HIV, HAART & PEPFAR · Bed nets · Guinea worm · ORS', learn:['innov'], pages:'innov'},
      {short:'3 · Methods & ethics', title:'Part 3 · Methods matter', sub:'Bone marrow transplants, research design, research ethics', learn:['methods'], pages:'methods'},
      {short:'4 · Germany', title:'Part 4 · Cross-cultural thread: Germany', sub:'Know at least 3 of the 7 backgrounds (from our team report)', learn:['culture'], pages:'culture'},
      {short:'Midterm basics', title:'Foundations (midterm material)', sub:'Course frame, measuring poverty, hunger and health, MLK', learn:['found'], pages:'found'}
    ],
    sets,
    pages:{title:'SDG pages', sub:'Read each SDG, then fill it in: key words or the whole page', kicker:'SDG page', items:pages,
      sections:[{k:'sdg', title:'SDG pages', kicker:'SDG page'}, ...T.sections.map(x=>({k:x.k, title:x.title, kicker:x.kicker}))]},
    quiz:{
      intro:'A fresh mix every time from every part of the final: SDG names, goals, facts and descriptions, the Lasts, methods and ethics, Germany, and the midterm basics. The SDG filter only applies to the SDG topics.',
      topics:[{k:'names', label:'Names & numbers', items:1}, {k:'goals', label:'Goal statements', items:1}, {k:'facts', label:'Lecture 23 facts', items:1}, {k:'desc', label:'Description key terms', items:1},
        {k:'innov', label:'Innovations (Lasts)'}, {k:'methods', label:'Methods & ethics'}, {k:'culture', label:'Germany'}, {k:'found', label:'Midterm basics'}],
      itemsLabel:'SDGs', items:D.map(d=>({k:d.n, label:String(d.n), title:d.name, color:d.color})),
      bank
    }
  };
})(SDG_DATA, INTA_THREADS));
