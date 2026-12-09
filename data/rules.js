/* Chino Signal Desk — rules: deadlines, channel policy, sequence templates, compliance gate.
   The legal policy here is a proposal for Chino's legal team to approve; it is not legal advice. */

window.DEADLINES = {
  nis2:{t:'NIS2 Italy', s:'ACN inspections of essential and important entities', d:'2026-11-01', src:'https://www.puntosicuro.it/sicurezza-informatica-C-90/scadenza-nis-2-entro-il-31-ottobre-2026-l-adeguamento-delle-misure-AR-26868/'},
  ehds:{t:'EHDS applies', s:'General application of Reg. (EU) 2025/327', d:'2027-03-26', src:'https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en'},
  diga:{t:'DiGA outcome report', s:'First AbEM report to BfArM', d:'2027-04-15', src:'https://www.physitrack.com/insights/germany-diga-2026-digital-physiotherapy-reimbursement'},
  ai3:{t:'AI Act, stand-alone', s:'Annex III high-risk duties', d:'2027-12-02', src:'https://www.cuatrecasas.com/en/portugal/intellectual-property/art/council-eu-approves-digital-omnibus-ai'},
  ai1:{t:'AI Act, medical devices', s:'High-risk AI embedded in MDR products', d:'2028-08-02', src:'https://www.cuatrecasas.com/en/portugal/intellectual-property/art/council-eu-approves-digital-omnibus-ai'},
  eu:{t:'GDPR Art. 27', s:'EU Representative from the first EU user', d:null}
};

window.OFFERS = {
  nis2:'15-min NIS2 supplier-questionnaire check',
  diga:'DiGA outcome-data GDPR check (DPIA, consent, anonymisation)',
  ehds:'Privacy pack review before new hospitals sign',
  ai1:'AI Act + MDR readiness map for Aug 2028',
  ai3:'AI Act readiness map',
  eu:'EU-entry checklist; EU Representative from €75/month'
};

/* Channel policy by market. emailCold=false means the gate blocks a first email. */
window.CHANNELS = {
  IT:{label:'Email + LinkedIn + call', emailCold:true, lia:'LIA-IT-01',
      rules:['Legal basis: legitimate interest, GDPR Art. 6(1)(f), assessment LIA-IT-01','Opt-out line in every email; objections suppressed the same day','Calls to business lines only']},
  DE:{label:'LinkedIn + call · no cold email', emailCold:false, lia:'LIA-DE-01',
      rules:['UWG §7: prior consent needed for advertising email, even B2B','B2B call allowed on presumed consent; LinkedIn note first','Email only after a reply or explicit consent']},
  US:{label:'Email + LinkedIn', emailCold:true, lia:'LIA-INT-01',
      rules:['Chino processes the data in the EU, so GDPR applies to us','Legitimate interest, LIA-INT-01; opt-out in every email','Business address only']}
};

const SIG_EN = '\n\nPedro Balloni\nSales Development · Chino.io\nChino S.r.l. · chino.io';
const SIG_IT = '\n\nPedro Balloni\nSales Development · Chino.io\nChino S.r.l. · chino.io';
const OPT_EN = '\n\nIf this isn’t relevant, reply “no” and I won’t contact you again.';
const OPT_IT = '\n\nSe non è di suo interesse, risponda “no” e non la ricontatterò.';
const PROOF_EN = 'Companies like Seer Medical and Nuralogix worked with Chino.io to get GDPR-ready for the EU market: lawyers and engineers in one team, on one platform.';
const PROOF_IT = 'Aziende come Seer Medical e Nuralogix hanno lavorato con Chino.io per essere pronte al mercato UE: legali e ingegneri nello stesso team, su un’unica piattaforma.';

/* Each step: day, channel, title, build(account, contact) -> {subject?, body} */
window.SEQUENCES = {
  email:[
    {day:0, ch:'email', title:'Email 1 · trigger + pain',
      build:(a,c)=> a.lang==='IT'
        ? {subject:'Domanda su '+a.name+' e '+DEADLINES[a.deadline].t, body:'Buongiorno '+first(c)+',\n'+a.hook+'.\n\n'+a.pain+'\n\n'+PROOF_IT+'\n\n'+a.ask+SIG_IT+OPT_IT}
        : {subject:a.name+' and '+DEADLINES[a.deadline].t, body:'Hi '+first(c)+',\n'+cap(a.hook)+'.\n\n'+a.pain+'\n\n'+PROOF_EN+'\n\n'+a.ask+SIG_EN+OPT_EN}},
    {day:2, ch:'linkedin', title:'LinkedIn connection note',
      build:(a,c)=>({body: a.lang==='IT'
        ? 'Buongiorno '+first(c)+', '+a.hook+'. Seguo il tema '+DEADLINES[a.deadline].t+' per le health-tech in Chino.io: mi farebbe piacere essere in contatto.'
        : 'Hi '+first(c)+', '+a.hook+'. I work on '+DEADLINES[a.deadline].t+' readiness for health-tech teams at Chino.io. Would be glad to connect.'})},
    {day:5, ch:'call', title:'Call opener (30 seconds)',
      build:(a,c)=>({body: a.lang==='IT'
        ? 'Buongiorno '+first(c)+', sono Pedro di Chino.io. La chiamo perché '+a.hook+'. Lavoriamo con aziende health-tech su GDPR e sicurezza. Le rubo 30 secondi per dirle perché la chiamo, poi decide lei se ha senso continuare?\n→ Domanda di scoperta: oggi chi risponde ai questionari privacy e sicurezza dei vostri clienti?'
        : 'Hi '+first(c)+', it’s Pedro from Chino.io. I’m calling because '+a.hook+'. We work with health-tech teams on GDPR and security. Can I take 30 seconds to say why I called, and you decide if it’s worth continuing?\n→ Discovery question: who answers your customers’ privacy and security questionnaires today?'})},
    {day:9, ch:'email', title:'Email 2 · give first',
      build:(a,c)=> a.lang==='IT'
        ? {subject:'Re: '+a.name, body:'Buongiorno '+first(c)+',\nnessuna pressione: le lascio una risorsa utile. La checklist GDPR e i template di Chino.io (registro dei trattamenti, DPA, informativa) sono gratuiti.\n\nSe preferisce un confronto diretto, l’offerta è semplice: '+OFFERS[a.deadline]+'.'+SIG_IT+OPT_IT}
        : {subject:'Re: '+a.name, body:'Hi '+first(c)+',\nno pressure: here is something useful. Chino.io’s GDPR checklist and templates (records of processing, DPA, privacy policy) are free.\n\nIf a direct conversation is easier, the offer is simple: '+OFFERS[a.deadline]+'.'+SIG_EN+OPT_EN}},
    {day:16, ch:'email', title:'Email 3 · close the loop',
      build:(a,c)=> a.lang==='IT'
        ? {subject:'Chiudo il cerchio', body:'Buongiorno '+first(c)+',\nnon la disturbo oltre. Se tra qualche mese '+DEADLINES[a.deadline].t+' diventa prioritario, mi scriva e ripartiamo da lì.'+SIG_IT}
        : {subject:'Closing the loop', body:'Hi '+first(c)+',\nI won’t keep writing. If '+DEADLINES[a.deadline].t+' becomes a priority in a few months, just reply and we’ll pick it up from there.'+SIG_EN}}
  ],
  /* Germany: no cold email. LinkedIn and call first; email only after a reply or consent. */
  noemail:[
    {day:0, ch:'linkedin', title:'LinkedIn connection note',
      build:(a,c)=>({body:'Hi '+first(c)+', '+a.hook+'. '+a.pain+' Chino.io supports DiGA makers on GDPR, TR-03161 and C5. '+a.ask})},
    {day:3, ch:'call', title:'Business call (presumed consent, B2B)',
      build:(a,c)=>({body:'Guten Tag '+first(c)+', this is Pedro from Chino.io, calling in English if that’s OK. I’m calling because '+a.hook+'. Can I take 30 seconds to say why, and you decide if it’s worth continuing?\n→ Discovery question: how are you handling consent and the DPIA for the new outcome measurement?'})},
    {day:7, ch:'linkedin', title:'LinkedIn message · give first',
      build:(a,c)=>({body:'Thanks for connecting, '+first(c)+'. One useful thing, no strings: '+OFFERS[a.deadline]+'. If you want it, I’ll send details by email (with your OK).'})},
    {day:null, ch:'email', title:'Email only after a reply or explicit consent', consentOnly:true,
      build:(a,c)=>({subject:'As discussed: '+OFFERS[a.deadline], body:'Hi '+first(c)+',\nas agreed on LinkedIn, here are the details of the '+OFFERS[a.deadline]+'.\n\n'+PROOF_EN+SIG_EN+OPT_EN})}
  ]
};

function first(c){ if(!c||!c.name||c.name.startsWith('(')||c.name==='Company inbox') return 'team'; const p=c.name.replace(/^Dr\.\s*/,'').split(' '); return p[0]; }
function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }

/* Compliance gate: automated checks run on every draft before it can be approved. */
window.GATE = [
  {id:'customer', label:'Not an existing Chino customer', run:(a)=>!EXISTING_CUSTOMERS.some(n=>a.name.toLowerCase().includes(n.toLowerCase()))},
  {id:'suppressed', label:'Not on the suppression list', run:(a,c,step,st)=>!st.suppressed.includes(a.id)},
  {id:'channel', label:'Channel allowed in this market', run:(a,c,step,st)=> step.ch!=='email' || CHANNELS[a.market].emailCold || st.consent[a.id]===true,
     fix:'Germany: needs a reply or explicit consent first (UWG §7). Tick “consent received” only if true.'},
  {id:'optout', label:'Opt-out line present (emails)', run:(a,c,step,st,txt)=> step.ch!=='email' || /won’t contact you again|non la ricontatterò|reply “no”|risponda “no”|unsubscribe|won't|I won’t keep writing|non la disturbo/i.test(txt)},
  {id:'identity', label:'Sender and company identified', run:(a,c,step,st,txt)=> step.ch!=='email' || /Chino\.io/.test(txt)},
  {id:'claims', label:'No guarantees or legal advice', run:(a,c,step,st,txt)=> !/(guarantee|garantiamo|garantito|100% compliant|fully compliant|conformi al 100|you are not compliant|non siete conformi|illegal)/i.test(txt),
     fix:'Remove promises of compliance or legal conclusions; the SDR qualifies, experts advise.'},
  {id:'email', label:'Email address verified (emails)', run:(a,c,step)=> step.ch!=='email' || (c && c.emailStatus==='public' && c.email),
     fix:'Verify the address in the enrichment tool and record the source before sending.'},
  {id:'health', label:'No patient or health data in the message', run:(a,c,step,st,txt)=> !/(diagnos[ie]s of|patient [A-Z][a-z]+ |paziente [A-Z][a-z]+ )/.test(txt)},
  {id:'length', label:'Under 160 words', run:(a,c,step,st,txt)=> txt.trim().split(/\s+/).length<=160}
];
