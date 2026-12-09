/* Chino Signal Desk — pilot app. Plain JS, no build step, runs from file:// */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TODAY = new Date(); TODAY.setHours(0,0,0,0);
const D = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const days = (a,b) => Math.round((b-a)/864e5);
const fmt = s => D(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const MK = {IT:'Italy', DE:'Germany', US:'Non-EU'};
const USER = 'Pedro Balloni (SDR)';

/* ---------- state (kept in this browser only) ---------- */
const KEY = 'chino-signal-desk-pilot-v1';
const blank = () => ({scanned:false, approvals:{}, rejected:{}, suppressed:[], consent:{}, edits:{}, queue:[], audit:[]});
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch(e) { S = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
const log = (action, account, detail) => { S.audit.unshift({time:new Date().toLocaleString('en-GB'), user:USER, action, account, detail:detail||''}); save(); renderCRM(); };

/* ---------- scoring ---------- */
const score = a => {
  const rec = Math.max(0, Math.round(30 - days(D(a.trigger.date), TODAY)/6));
  const dd = DEADLINES[a.deadline].d; let urg = 30;
  if (dd) { const u = days(TODAY, D(dd)); urg = u <= 0 ? 30 : Math.max(4, Math.min(30, Math.round(30 - u/30))); }
  if (a.partner) urg = Math.min(urg, 10);
  return {fit:a.fit, rec, urg, tot:a.fit+rec+urg};
};
ACCOUNTS.forEach(a => { a.s = score(a); a.seqKey = CHANNELS[a.market].emailCold ? 'email' : 'noemail'; });
ACCOUNTS.sort((x,y) => y.s.tot - x.s.tot);

/* ---------- tabs ---------- */
document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x===t));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id===t.dataset.tab));
});

/* ---------- clock ---------- */
$('#clock').innerHTML = Object.values(DEADLINES).filter(x => x.d).map(x => {
  const u = days(TODAY, D(x.d));
  return `<a class="ck ${u<=0?'live':''}" href="${esc(x.src)}" target="_blank" rel="noopener"><b>${esc(x.t)}</b><div class="d">${u<=0?'Live now':u+' days'}</div><div class="s">${esc(x.s)} · ${fmt(x.d)}</div></a>`;
}).join('');

/* ---------- pipeline ---------- */
const ST = [['Signals','Funding, CE marks, DiGA rules, regulatory calendar'],['Enrich','Company, decision makers, public contact data'],['Score','Fit + recency + urgency'],['Gate','Market rules, opt-out, claims, verification'],['Draft','Multi-touch sequence in IT or EN'],['Approve','Human sign-off, then CRM']];
$('#pipe').innerHTML = ST.map((s,i) => `<div class="st" id="st${i}"><div class="n">0${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p><div class="c" id="c${i}">–</div></div>`).join('');
const counts = () => {
  const contacts = ACCOUNTS.reduce((n,a)=>n+a.contacts.length,0);
  return [ACCOUNTS.length+' signals', contacts+' contacts', ACCOUNTS.filter(a=>a.s.tot>=60).length+' high priority',
    ACCOUNTS.filter(a=>a.market==='DE').length+' DE · no cold email', ACCOUNTS.length*5+' touches drafted', Object.keys(S.approvals).length+' approved'];
};
function renderKPIs(){
  const appr = S.queue.length, high = ACCOUNTS.filter(a=>a.s.tot>=60).length;
  $('#kpis').innerHTML = `<div class="kpi"><b>${ACCOUNTS.length}</b>accounts</div><div class="kpi"><b>${high}</b>high priority</div><div class="kpi"><b>${appr}</b>touches approved</div><div class="kpi"><b>${S.suppressed.length}</b>suppressed</div><div class="kpi"><b>€2,712</b>minimum ACV per startup win (public €226/month)</div>`;
}

/* ---------- board ---------- */
let sel = null, contactIdx = 0, stepIdx = 0;
function renderRows(){
  if (!S.scanned) return;
  const f = $('#flt').value;
  const list = ACCOUNTS.filter(a => f==='all' || a.market===f);
  $('#rows').innerHTML = list.map(a => {
    const ch = CHANNELS[a.market], n = Object.keys(S.approvals).filter(k=>k.startsWith(a.id+'|')).length;
    const tags = (a.partner?'<span class="chip y">Partner</span>':'') + (S.suppressed.includes(a.id)?'<span class="chip de">Suppressed</span>':'') + (S.rejected[a.id]?'<span class="chip de">Rejected</span>':'') + (n?`<span class="chip ok">${n} approved</span>`:'');
    return `<tr class="row ${sel===a.id?'sel':''}" data-id="${a.id}"><td><div class="nm">${esc(a.name)}</div><div class="sub">${esc(a.hq)}</div><div class="sub">${esc(a.segment)}</div>${tags}</td>
    <td>${esc(a.trigger.text)}<div class="sub mono">${fmt(a.trigger.date)} · ${esc(DEADLINES[a.deadline].t)}</div></td>
    <td><span class="chip ${a.market==='DE'?'de':'ok'}">${esc(ch.label)}</span><div class="sub">${MK[a.market]}</div></td>
    <td><div class="sc">${a.s.tot}</div><div class="bar"><i style="width:${a.s.tot}%"></i></div></td></tr>`;
  }).join('') || '<tr><td colspan="4" class="empty">No accounts in this market.</td></tr>';
}
$('#rows').addEventListener('click', e => { const tr = e.target.closest('tr.row'); if (tr) openAcc(tr.dataset.id); });
$('#flt').addEventListener('change', renderRows);

/* ---------- detail ---------- */
const stepKey = (a,ci,si) => a.id+'|'+ci+'|'+si;
function draftFor(a,c,si){
  const k = stepKey(a,contactIdx,si);
  if (S.edits[k]) return S.edits[k];
  return SEQUENCES[a.seqKey][si].build(a,c);
}
function openAcc(id){
  if (sel !== id) { contactIdx = 0; stepIdx = 0; }
  sel = id;
  const a = ACCOUNTS.find(x => x.id===id), ch = CHANNELS[a.market], seq = SEQUENCES[a.seqKey];
  const c = a.contacts[contactIdx];
  $('#det').innerHTML = `
  <p class="sub">${MK[a.market]} · ${esc(a.hq)}</p>
  <h2>${esc(a.name)} ${a.partner?'<span class="chip y">Partner</span>':''}</h2>
  <p class="sub">${esc(a.segment)} ${a.website?`· <a href="${esc(a.website)}" target="_blank" rel="noopener">${esc(a.website.replace('https://',''))}</a>`:''} · <a href="${esc(a.companyLinkedIn)}" target="_blank" rel="noopener">Company on LinkedIn</a></p>
  <h4>What they do</h4><p>${esc(a.about)}</p>
  <h4>Why now</h4><p class="why">${esc(a.why)}</p>
  ${a.verify.map(v=>`<p class="flag">⚑ To verify: ${esc(v)}</p>`).join('')}
  <h4>Score ${a.s.tot}/100</h4>
  <div class="brk"><div>Fit<b>${a.s.fit}/40</b></div><div>Recency<b>${a.s.rec}/30</b></div><div>Urgency<b>${a.s.urg}/30</b></div></div>
  <h4>In scope · offer</h4><p>${a.frameworks.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</p><p><b>Give first:</b> ${esc(OFFERS[a.deadline])}</p>
  <h4>Decision makers (public, professional capacity)</h4>
  <table class="ct">${a.contacts.map((p,i)=>`<tr class="${i===contactIdx?'pick':''}">
    <td><label class="chk"><input type="radio" name="ct" value="${i}" ${i===contactIdx?'checked':''}> <b>${esc(p.name)}</b></label><div class="sub">${esc(p.role)}</div></td>
    <td>${p.li?`<a href="${esc(p.li)}" target="_blank" rel="noopener">LinkedIn search</a>`:''}</td>
    <td class="em">${p.emailStatus==='public'?`${esc(p.email)}<div class="sub"><a href="${esc(p.emailSource)}" target="_blank" rel="noopener">public source</a></div>`:p.emailStatus==='pattern'?`<span class="sub">pattern only:<br>${esc(p.pattern)}</span>`:'<span class="sub">not collected</span>'}</td></tr>`).join('')}</table>
  <h4>Outreach rule · ${esc(ch.label)}</h4>
  <div class="rule"><ul>${ch.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
   ${a.market==='DE'?`<label class="chk"><input type="checkbox" id="consent" ${S.consent[a.id]?'checked':''}> Reply or explicit consent received (unlocks email)</label>`:''}</div>
  <h4>Sequence for ${esc(c.name)}</h4>
  <div class="steps">${seq.map((s,i)=>`<button data-si="${i}" class="${i===stepIdx?'on':''} ${S.approvals[stepKey(a,contactIdx,i)]?'done':''}">${s.day===null?'After reply':'Day '+s.day} · ${s.ch}</button>`).join('')}</div>
  <p class="sub"><b>${esc(seq[stepIdx].title)}</b></p>
  <div id="ed"></div>
  <h4>Compliance gate</h4><div class="gate" id="gate"></div><div id="fix"></div>
  <div class="acts">
    <button class="ok" id="ap">Approve touch → CRM</button>
    <button id="cp">Copy text</button>
    <button id="mail">Open in mail (you send)</button>
    <select id="why"><option>Wrong fit</option><option>Existing customer</option><option>Bad timing</option><option>Asked not to be contacted</option></select>
    <button id="rj">Reject</button><button id="sp">Suppress</button>
  </div>
  <p class="status" id="stt">${S.approvals[stepKey(a,contactIdx,stepIdx)]?'Status: approved '+esc(S.approvals[stepKey(a,contactIdx,stepIdx)]):'Status: waiting for approval'}</p>
  <h4>Sources</h4><p class="sub">${a.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`;

  /* editor */
  const step = seq[stepIdx], d = draftFor(a,c,stepIdx);
  $('#ed').innerHTML = (d.subject!==undefined?'<input class="subj" id="subj" aria-label="Subject">':'') + '<textarea id="msg" aria-label="Draft"></textarea>';
  if ($('#subj')) $('#subj').value = d.subject;
  $('#msg').value = d.body;
  const persist = () => { S.edits[stepKey(a,contactIdx,stepIdx)] = {subject: $('#subj')?$('#subj').value:undefined, body: $('#msg').value}; save(); runGate(a,c,step); };
  $('#msg').addEventListener('input', persist); if ($('#subj')) $('#subj').addEventListener('input', persist);

  document.querySelectorAll('input[name=ct]').forEach(r => r.onchange = () => { contactIdx = +r.value; openAcc(a.id); });
  document.querySelectorAll('.steps button').forEach(b => b.onclick = () => { stepIdx = +b.dataset.si; openAcc(a.id); });
  if ($('#consent')) $('#consent').onchange = e => { S.consent[a.id] = e.target.checked; save(); log(e.target.checked?'Consent recorded':'Consent removed', a.name, 'UWG §7 email unlock'); openAcc(a.id); };
  $('#ap').onclick = () => approve(a,c,step);
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(($('#subj')?'Subject: '+$('#subj').value+'\n\n':'')+$('#msg').value); $('#cp').textContent='Copied'; } catch(e){ $('#msg').select(); } };
  $('#mail').onclick = () => { location.href = 'mailto:'+encodeURIComponent(c.email)+'?subject='+encodeURIComponent($('#subj')?$('#subj').value:'')+'&body='+encodeURIComponent($('#msg').value); log('Opened in mail client (not sent)', a.name, c.name); };
  $('#rj').onclick = () => { S.rejected[a.id] = $('#why').value; save(); log('Rejected', a.name, $('#why').value); renderRows(); openAcc(a.id); };
  $('#sp').onclick = () => { if (!S.suppressed.includes(a.id)) S.suppressed.push(a.id); save(); log('Suppressed', a.name, 'No further contact'); renderRows(); openAcc(a.id); renderKPIs(); };
  runGate(a,c,step);
  renderRows();
}

function runGate(a,c,step){
  const txt = ($('#subj')?$('#subj').value+'\n':'') + $('#msg').value;
  const res = GATE.map(g => ({g, ok: !!g.run(a,c,step,S,txt)}));
  $('#gate').innerHTML = res.map(r => `<div class="${r.ok?'p':'f'}">${r.ok?'✓':'✗'} <span>${esc(r.g.label)}${r.ok?'':' (fails)'}</span></div>`).join('');
  const fails = res.filter(r => !r.ok);
  $('#fix').innerHTML = fails.filter(r=>r.g.fix).map(r=>`<p class="fix">→ ${esc(r.g.fix)}</p>`).join('');
  const blocked = fails.length > 0;
  $('#ap').disabled = blocked;
  $('#mail').disabled = blocked || step.ch!=='email' || !S.approvals[stepKey(a,contactIdx,stepIdx)];
  return !blocked;
}

function approve(a,c,step){
  if (!runGate(a,c,step)) return;
  const k = stepKey(a,contactIdx,stepIdx), when = new Date().toLocaleString('en-GB');
  S.approvals[k] = 'by '+USER+' · '+when;
  S.queue = S.queue.filter(q => q.key !== k);
  S.queue.push({key:k, company:a.name, market:MK[a.market], website:a.website, contact:c.name, role:c.role,
    linkedin:c.li, email:c.emailStatus==='public'?c.email:'', email_status:c.emailStatus,
    trigger:a.trigger.text, trigger_date:a.trigger.date, deadline:DEADLINES[a.deadline].t, score:a.s.tot,
    touch:step.title, channel:step.ch, subject:$('#subj')?$('#subj').value:'', message:$('#msg').value,
    legal_basis:'Legitimate interest, GDPR Art. 6(1)(f) · '+CHANNELS[a.market].lia + (a.market==='DE'&&step.ch==='email'?' · consent recorded':''),
    source:a.sources[0][1], approved_by:USER, approved_at:when, retention:'Delete 12 months after last touch if no opportunity'});
  save(); log('Approved touch', a.name, c.name+' · '+step.title);
  $('#c5').textContent = Object.keys(S.approvals).length+' approved'; renderKPIs(); openAcc(a.id);
}

/* ---------- CRM + audit ---------- */
function renderCRM(){
  $('#qn').textContent = '('+S.queue.length+')';
  $('#queue').innerHTML = '<tr><th>Company</th><th>Contact</th><th>Touch</th><th>Channel</th><th>Legal basis</th><th>Approved</th></tr>' +
    (S.queue.map(q=>`<tr><td><b>${esc(q.company)}</b><div class="sub">${esc(q.market)} · score ${q.score}</div></td><td>${esc(q.contact)}<div class="sub">${esc(q.role)}</div></td><td>${esc(q.touch)}</td><td>${esc(q.channel)}</td><td class="sub">${esc(q.legal_basis)}</td><td class="sub">${esc(q.approved_at)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">Nothing approved yet.</td></tr>');
  $('#audit').innerHTML = '<tr><th>Time</th><th>User</th><th>Action</th><th>Account</th><th>Detail</th></tr>' +
    (S.audit.map(r=>`<tr><td class="mono">${esc(r.time)}</td><td>${esc(r.user)}</td><td>${esc(r.action)}</td><td>${esc(r.account)}</td><td class="sub">${esc(r.detail)}</td></tr>`).join('') || '<tr><td colspan="5" class="empty">No actions yet.</td></tr>');
}
const CSV_COLS = ['company','website','contact','role','linkedin','email','email_status','market','trigger','trigger_date','deadline','score','touch','channel','subject','message','legal_basis','source','approved_by','approved_at','retention'];
$('#csv').onclick = () => {
  const q = v => '"'+String(v??'').replace(/"/g,'""')+'"';
  const csv = [CSV_COLS.join(',')].concat(S.queue.map(r => CSV_COLS.map(k=>q(r[k])).join(','))).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download = 'chino-signal-desk-hubspot-import.csv'; a.click(); log('Exported CSV', '—', S.queue.length+' rows');
};
$('#copyjson').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S.queue,null,2)); $('#copyjson').textContent='Copied'; } catch(e){} };
$('#reset').onclick = () => { S = blank(); save(); location.reload(); };

/* ---------- architecture ---------- */
const MODS = [
 ['1 · Signals','Funding news, CE marks, BfArM DiGA directory, Garante/ACN updates, job posts','A'],
 ['2 · Enrich','Company facts; decision makers by role from public sources','B'],
 ['3 · Score','Fit + recency + urgency; ICP rules owned by sales','A'],
 ['4 · Compliance gate','Market rules, opt-out, claims, verification, suppression','B','g'],
 ['5 · Draft','LLM under a DPA drafts from templates; no health data in prompts','B'],
 ['6 · Human approval','SDR approves every touch; nothing auto-sends','B','h'],
 ['7 · CRM sync','HubSpot / Salesforce with source and legal basis per contact','B'],
 ['8 · Report','Meetings, conversion, reply rate by segment; weekly to sales lead','A']
];
$('#flow').innerHTML = MODS.map(m=>`<div class="mod ${m[3]||''}"><b>${m[0]}</b>${m[1]}<div class="z">Zone ${m[2]}</div></div>`).join('');
const SPEC = [
 ['Module','Tool options (pilot → production)','Personal data held','Access','Retention'],
 ['Signals','RSS + news APIs, BfArM directory, LinkedIn Sales Navigator alerts','None','SDR team','12 months'],
 ['Enrichment','Sales Navigator, Apollo / Cognism (EU-hosted, GDPR-sourced data, DPA signed)','Name, role, business email, LinkedIn URL','SDR, AE','12 months after last touch'],
 ['Scoring','This pilot’s rules → CRM workflow or a small Python job','None','Sales ops','n/a'],
 ['Compliance gate','Rules from Chino legal; suppression list synced with CRM unsubscribes','Suppression IDs only','Legal sets rules, SDR runs','Suppression kept indefinitely (minimal)'],
 ['Drafting','LLM (e.g. Claude / OpenAI) via business API, zero data retention, DPA','Name and role only in prompts','SDR','Not stored by provider'],
 ['Approval & sending','HubSpot sequences / Outreach; mail from Chino domain with SPF, DKIM, DMARC','Message history','SDR','Per CRM policy'],
 ['CRM','HubSpot or Salesforce, EU data centre, SSO + MFA, role-based access','Contact record, legal basis, consent flag','SDR, AE, sales lead','Per CRM policy'],
 ['Reporting','CRM dashboards','Aggregates only','Sales lead, CEO','n/a']
];
$('#spec').innerHTML = SPEC.map((r,i)=>'<tr>'+r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')+'</tr>').join('');
const CTRLS = [
 ['Lawful basis','Legitimate interest with a written LIA per market; Germany: consent before any email (UWG §7).'],
 ['Data minimisation','Business contact data only. No private phones, home addresses, personal socials or health data.'],
 ['Transparency','Sender identified in every message; opt-out in every email; Art. 14 notice on first contact on request.'],
 ['Right to object','“No” or unsubscribe → suppression list the same day, synced to every tool.'],
 ['Processors','Every tool under a DPA, EU hosting preferred; LLM with zero data retention.'],
 ['Access','SSO + MFA, least privilege by role, offboarding checklist.'],
 ['Human in the loop','No auto-send. Every touch approved and logged.'],
 ['Audit trail','Who approved what, when, on which source and legal basis.'],
 ['Retention','Prospect records deleted 12 months after last touch if no opportunity.']
];
$('#ctrls').innerHTML = CTRLS.map(c=>`<div class="ctrl"><b>${esc(c[0])}</b>${esc(c[1])}</div>`).join('');
$('#roles').innerHTML = [
 ['SDR owns',['Signals, lists and scoring','First touch and follow-up','Discovery call: product, data, markets, deadline, decision maker, budget band','Qualified meeting booked with notes in CRM']],
 ['Goes to AE / experts',['Scoping of frameworks and effort','Pricing beyond the public list, contract, DPA','Architecture and security questionnaires','Any legal interpretation']],
 ['Never',['Legal advice or promising “compliant”','Collecting patient or health data','Documents before an NDA','Overstating certifications or timelines']]
].map(r=>`<div class="ctrl"><b>${esc(r[0])}</b><ul>${r[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

/* ---------- run ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
$('#run').onclick = async e => {
  const b = e.currentTarget; b.disabled = true; b.textContent = 'Scanning…';
  S.scanned = false; $('#rows').innerHTML = '<tr><td colspan="4" class="empty">Pulling signals…</td></tr>';
  for (let i=0;i<6;i++){ $('#st'+i).className='st'; $('#c'+i).textContent='–'; }
  const c = counts();
  for (let i=0;i<6;i++){
    $('#st'+i).className='st on'; await sleep(i===0?800:500);
    $('#c'+i).textContent = c[i]; $('#st'+i).className='st done';
    if (i===2){ S.scanned = true; renderRows(); }
  }
  save(); log('Scan run', '—', ACCOUNTS.length+' accounts'); b.disabled=false; b.textContent='Run scan again';
  openAcc(ACCOUNTS[0].id);
};

renderKPIs(); renderCRM();
if (S.scanned){ const c = counts(); c.forEach((v,i)=>{ $('#c'+i).textContent=v; $('#st'+i).className='st done'; }); renderRows(); }
}
