/* Chino Signal Desk — pilot account data
   Source of every fact: the public link in `sources`. Researched 8–9 Dec 2026.
   Contact policy (see docs/02-security-gdpr.md):
   - Names and roles come only from public press or company pages, in a professional capacity.
   - LinkedIn links are search links, not scraped profiles.
   - Email status: "public" = published by the company itself; "pattern" = a format hypothesis that
     MUST be verified by the enrichment tool before use; "none" = not collected.
   - No home addresses, private phones or personal social accounts are ever stored. */

const li = q => 'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(q);
const lic = q => 'https://www.linkedin.com/search/results/companies/?keywords=' + encodeURIComponent(q);

window.ACCOUNTS = [
{
  id:'vera', name:'Vera Health', market:'US', hq:'San Francisco, US', segment:'Clinical AI search (CE-marked)',
  website:'https://verahealth.ai', companyLinkedIn:lic('Vera Health clinical AI'), lang:'EN', fit:38, deadline:'eu',
  trigger:{date:'2026-12-03', text:'Vera Search CE-marked under the EU MDR; $28.5M Series A on 27 Oct 2026'},
  about:'Clinical AI search engine with over one million registered clinicians; the company reports that nearly one in three physicians in Spain and Italy use it.',
  why:'A US company with heavy EU usage and a fresh CE mark. Typical next questions: an EU Representative under GDPR Art. 27 if there is no EU entity, international transfers, and AI Act duties for AI in medical devices from 2 Aug 2028.',
  frameworks:['GDPR Art. 27','AI Act','MDR','HIPAA'],
  hook:'congratulations on the CE mark for Vera Search last week, and on the Series A',
  pain:'With so many physicians in Spain and Italy already on Vera, the EU questions get concrete: an EU Representative under GDPR Art. 27 if there is no EU entity, transfers of clinician data, and the AI Act timeline for medical-device AI in August 2028.',
  ask:'Would a 20-minute EU-readiness check be useful before your next EU release?',
  verify:['Does Vera already have an EU establishment? If yes, the Art. 27 angle drops; lead with AI Act + MDR.'],
  contacts:[
    {name:'Taieb Bennani', role:'Co-founder', li:li('Taieb Bennani Vera Health'), email:'', emailStatus:'none'},
    {name:'Maxime Allouch', role:'Co-founder', li:li('Maxime Allouch Vera Health'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['Securities.io, CE mark (3 Dec 2026)','https://www.securities.io/vera-healths-search-engine-gains-ce-mark-as-users-top-one-million/'],
    ['PR Newswire, CE mark','https://www.prnewswire.com/news-releases/vera-health-passes-one-million-registered-clinicians-and-becomes-a-ce-marked-medical-device-302955578.html'],
    ['tech.eu / AlphaMaven, Series A','https://alpha-maven.com/news/venture-capital/vera-health-scores-285m-series-a-financing']
  ]
},
{
  id:'agora', name:'Agora Labs', market:'IT', hq:'Rome, Italy', segment:'Federated hospital data for research',
  website:'', companyLinkedIn:lic('Agora Labs'), lang:'IT', fit:38, deadline:'ehds',
  trigger:{date:'2026-10-27', text:'€4.3M round led by P101; plans to double its hospital network and expand to the US, Middle East and India'},
  about:'Installs an on-premise node in each hospital where specialised LLMs structure clinical data, which is then anonymised; federated AI lets researchers and pharma run multicentre studies. Network from Harvard Medical School to San Raffaele.',
  why:'Every new hospital will scrutinise the anonymisation claim, controller/processor roles and secondary use under the EHDS. In Oct 2026 the Garante fined IQVIA €7M where health data was found not to be truly anonymous: hospitals will ask harder questions.',
  frameworks:['GDPR','EHDS','DPIA','ISO 27001'],
  hook:'complimenti per il round da 4,3 milioni guidato da P101 e per l’obiettivo di raddoppiare la rete di ospedali',
  pain:'Con l’anonimizzazione al centro del modello, ogni nuovo ospedale farà domande precise: DPIA, ruoli di titolare e responsabile, uso secondario in vista dell’EHDS. Sono le domande che allungano i tempi di firma.',
  ask:'Le andrebbe una revisione di 20 minuti del pacchetto privacy che presentate agli ospedali?',
  verify:['Company domain not confirmed: find it on the company LinkedIn page before any email.'],
  contacts:[
    {name:'Davide Zaccagnini', role:'Co-founder & CEO', li:li('Davide Zaccagnini Agora Labs'), email:'', emailStatus:'none'},
    {name:'Fabio Giulietto', role:'Co-founder', li:li('Fabio Giulietto Agora Labs'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['Forbes Italia (27 Oct 2026)','https://forbes.it/2026/10/27/agora-labs-43-milioni-mettere-dati-clinici-disposizione-ricerca'],
    ['tech.eu','https://tech.eu/2026/10/27/agora-labs-raises-eur43m-to-expand-clinical-data-infrastructure-for-medical-research/'],
    ['StartupItalia','https://startupitalia.eu/?p=712449']
  ]
},
{
  id:'hf', name:'Health Force', market:'IT', hq:'Barcelona, Spain · operations hub in Milan', segment:'AI agents for hospital operations',
  website:'https://healthforce.ai', companyLinkedIn:lic('Health Force AI agents hospitals'), lang:'IT', fit:36, deadline:'nis2',
  trigger:{date:'2026-09-17', text:'€4.2M seed led by LUMO Labs; Italy is the main market; next: Germany (KHVVG reporting), France, Spain'},
  about:'Pre-trained AI agents that log into hospital systems with their own credentials and run admin processes (authorisations, insurance files) for groups such as Humanitas and Gruppo San Donato.',
  why:'Agents with credentials inside hospital systems is exactly what NIS2 supplier questionnaires target. Hospitals in Italy are under ACN inspections since Nov 2026; Germany adds cloud expectations.',
  frameworks:['NIS2','GDPR','ISO 27001','C5'],
  hook:'complimenti per il seed da 4,2 milioni e per il prossimo passo in Germania',
  pain:'Agenti che accedono ai sistemi ospedalieri con credenziali proprie sono proprio ciò su cui si concentrano i questionari di sicurezza NIS2 che gli ospedali mandano ai fornitori. E in Germania le aspettative sul cloud salgono ancora.',
  ask:'Le va un check di 15 minuti su cosa chiede oggi un ospedale ai suoi fornitori?',
  verify:['Email below was published by the company in a 2022 investor deck: re-verify before use.'],
  contacts:[
    {name:'Fadi Haddad', role:'Co-founder & CEO', li:li('Fadi Haddad Health Force'), email:'fadi@healthforce.ai', emailStatus:'public', emailSource:'https://www.inits.at/dd17-healthforce'},
    {name:'Dr. Juan Suárez', role:'Co-founder', li:li('Juan Suárez Health Force'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['Forbes Italia (17 Sep 2026)','https://forbes.it/2026/09/17/health-force-round-agenti-ai-ospedali-europa/'],
    ['Startup Researcher','https://www.startupresearcher.com/news/health-force-raises-4-2-million-seed-funding-for-hospital-ai-agents'],
    ['EconomyUp','https://www.economyup.it/startup/gli-agenti-ai-negli-ospedali-italiani-li-fa-health-force-startup-che-punta-sullitalia/']
  ]
},
{
  id:'kranus', name:'Kranus Health', market:'DE', hq:'Munich, Germany', segment:'DiGA · urology (Mictera, Edera, Lutera)',
  website:'https://kranushealth.com', companyLinkedIn:lic('Kranus Health'), lang:'EN', fit:36, deadline:'diga',
  trigger:{date:'2026-02-01', text:'Mictera permanently listed; DiGAV reform (in force 1 Feb 2026) adds outcome-data measurement'},
  about:'Digital urology care with three DiGA; Mictera was listed permanently in the BfArM directory in Oct 2025.',
  why:'Since Q3 2026 permanently listed DiGA must collect usage and outcome data; the first report to BfArM is due 15 Apr 2027. New processing means DPIA, consent and anonymisation work now.',
  frameworks:['GDPR','DiGAV','BSI TR-03161','BSI C5'],
  hook:'congrats on Mictera’s permanent DiGA listing',
  pain:'With the new outcome-data measurement and the first BfArM report due 15 April 2027, many DiGA teams are revisiting DPIAs and consent flows.',
  ask:'Open to a short exchange on how other DiGA teams are preparing?',
  verify:[],
  contacts:[
    {name:'Thilo Kleinschmidt', role:'Co-founder & Co-CEO', li:li('Thilo Kleinschmidt Kranus'), email:'', emailStatus:'none'},
    {name:'Jens Nörtershäuser', role:'Co-founder & Co-CEO', li:li('Jens Nörtershäuser Kranus'), email:'', emailStatus:'none'},
    {name:'Nikolay Dimolarov', role:'Co-founder & CTO', li:li('Nikolay Dimolarov Kranus'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['KBV (Mar 2026)','https://www.kbv.de/praxis/tools-und-services/praxisnachrichten/2026/03-26/verguetung-fuer-neue-diga-im-ebm-geregelt'],
    ['Physitrack, DiGAV reform 2026','https://www.physitrack.com/insights/germany-diga-2026-digital-physiotherapy-reimbursement'],
    ['Preqin, founders','https://www.preqin.com/data/profile/asset/kranus-health-gmbh/413716']
  ]
},
{
  id:'ema', name:'Ema Health (Rosso)', market:'IT', hq:'Milan, Italy', segment:'Blood and plasma donation platform',
  website:'', companyLinkedIn:lic('Ema Health Rosso'), lang:'IT', fit:34, deadline:'nis2',
  trigger:{date:'2026-06-10', text:'€3M seed led by 360 Capital with CDP Venture Capital; SaaS for transfusion centres going live'},
  about:'Rosso is the donor app plus management software for transfusion centres and associations, co-designed with transfusion doctors.',
  why:'Donor health data at national scale, and public-health customers that now ask suppliers for security evidence under NIS2. The company already says privacy is part of its architecture: a natural partner for a fast, credible answer to buyers.',
  frameworks:['GDPR','NIS2','DPO'],
  hook:'complimenti per il round da 3 milioni con 360 Capital e CDP',
  pain:'Con il gestionale per i centri trasfusionali, arriveranno più dati sanitari dei donatori e più richieste di prove di sicurezza da parte delle strutture, oggi anche per la NIS2.',
  ask:'Possiamo sentirci 15 minuti per vedere cosa vi chiederanno le prossime strutture?',
  verify:['Company domain not confirmed.'],
  contacts:[
    {name:'Chiara Schettino', role:'Co-founder & CEO', li:li('Chiara Schettino Rosso'), email:'', emailStatus:'none'},
    {name:'Filippo Toni', role:'Co-founder', li:li('Filippo Toni Rosso Ema Health'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['Forbes Italia (10 Jun 2026)','https://forbes.it/2026/06/10/questi-due-under-30-hanno-raccolto-3-milioni-di-euro-per-digitalizzare-la-donazione-di-sangue-in-italia'],
    ['Startupbusiness','https://www.startupbusiness.it/en/ema-health-raises-three-million-euros-to-develop-rosso/175594/'],
    ['Crunchbase','https://crunchbase.com/organization/rosso-f976']
  ]
},
{
  id:'una', name:'Una Health', market:'DE', hq:'Berlin, Germany', segment:'DiGA · type 2 diabetes',
  website:'https://unahealth.de', companyLinkedIn:lic('Una Health'), lang:'EN', fit:36, deadline:'diga',
  trigger:{date:'2026-02-01', text:'Permanent DiGA (per partner listing); DiGAV reform adds outcome reporting'},
  about:'Digital therapy for type 2 diabetes combining continuous glucose monitoring, nutrition and lifestyle; reimbursed by statutory insurers.',
  why:'Glucose data plus new outcome measurement: consent design and DPIA updates before the first report on 15 Apr 2027. The company says it plans to expand beyond Germany.',
  frameworks:['GDPR','DiGAV','BSI TR-03161','BSI C5'],
  hook:'the DiGAV reform is adding outcome reporting for permanently listed DiGA',
  pain:'Glucose and lifestyle data are about as sensitive as it gets, and the first BfArM report is due 15 April 2027.',
  ask:'Happy to share how other DiGA teams are preparing?',
  verify:['Listing status (permanent) taken from a partner page: confirm in the BfArM directory.'],
  contacts:[
    {name:'Pascal Grimm', role:'Co-founder & CEO', li:li('Pascal Grimm Una Health'), email:'', emailStatus:'none'},
    {name:'Dr. Matthew Fenech', role:'Co-founder & CMO', li:li('Matthew Fenech Una Health'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['Dealroom','https://app.dealroom.co/companies/una_health'],
    ['avi medical, DiGA listing','https://www.avimedical.com/en/services/diga/una-health/'],
    ['Tech Funding News','https://techfundingnews.com/una-health-secures-25m-to-expand-its-battle-against-diabetes/']
  ]
},
{
  id:'elona', name:'elona health', market:'DE', hq:'Düsseldorf, Germany', segment:'DiGA · mental health',
  website:'https://elona.health', companyLinkedIn:'https://www.linkedin.com/company/elona-health', lang:'EN', fit:34, deadline:'diga',
  trigger:{date:'2026-02-01', text:'elona therapy and elona explore listed as DiGA; DiGAV reform in force'},
  about:'Apps that support outpatient psychotherapy for depression and anxiety, adapted by the therapist to each patient.',
  why:'Mental-health data and therapist–patient data flows face the hardest consent questions under the new outcome measurement.',
  frameworks:['GDPR','DiGAV','BSI TR-03161'],
  hook:'with the DiGAV reform bringing outcome measurement to DiGA',
  pain:'Mental-health apps face the hardest consent and data-sharing questions, especially where therapists and patients share the same data.',
  ask:'Open to a short exchange?',
  verify:['Check listing status in the BfArM directory.'],
  contacts:[
    {name:'Magnus Schückes', role:'Co-founder & Managing Director', li:li('Magnus Schückes elona'), email:'', emailStatus:'pattern', pattern:'{first}.{last}@elona.health (third-party pattern, unverified)'},
    {name:'Alexander Braden', role:'Co-founder & Managing Director', li:li('Alexander Braden elona health'), email:'', emailStatus:'none'},
    {name:'Johanna von Lobenstein', role:'Co-founder & Chief Therapy Officer', li:li('Johanna von Lobenstein elona'), email:'', emailStatus:'none'}
  ],
  sources:[
    ['NRW.BANK','https://www.nrwbank.de/de/info-und-service/presseinformationen/erfolgsgeschichten/elona_health.html'],
    ['Startbase, management','https://www.startbase.com/organization/elona-health-gmbh/'],
    ['GKV price groups (Mar 2026)','https://www.gkv-spitzenverband.de/media/dokumente/krankenversicherung_1/telematik/digitales/2026-03-02_DiGA-Hoechstbetragsgruppenzuordnung.pdf']
  ]
},
{
  id:'doctorsa', name:'Doctorsa', market:'IT', hq:'Milan, Italy', segment:'Telemedicine for travellers',
  website:'', companyLinkedIn:lic('Doctorsa'), lang:'IT', fit:28, deadline:'eu',
  trigger:{date:'2026-07-13', text:'€1M round led by PranaVentures for international expansion'},
  about:'Connects travellers with a network of 550+ doctors in 40 countries.',
  why:'Health data of travellers flowing to doctors outside the EU: transfer safeguards and agreements with every doctor in the network.',
  frameworks:['GDPR transfers','DPO'],
  hook:'complimenti per il round con PranaVentures',
  pain:'Con medici in 40 Paesi, i dati sanitari dei viaggiatori attraversano molti confini: garanzie per i trasferimenti extra UE e accordi con ogni medico del network.',
  ask:'Le va una verifica di 15 minuti?',
  verify:['Company domain not confirmed.'],
  contacts:[
    {name:'Nadia Neytcheva', role:'Co-founder', li:li('Nadia Neytcheva Doctorsa'), email:'', emailStatus:'none'},
    {name:'Francesco Maria Serino', role:'Co-founder', li:li('Francesco Maria Serino Doctorsa'), email:'', emailStatus:'none'}
  ],
  sources:[['Forbes Italia (13 Jul 2026)','https://forbes.it/2026/07/13/doctorsa-chiude-un-round-da-un-milione-di-euro-guidato-da-pranaventures']]
},
{
  id:'teia', name:'TeiaCare', market:'IT', hq:'Milan, Italy', segment:'AI monitoring in care homes (Ancelia)',
  website:'https://teiacare.com', companyLinkedIn:lic('TeiaCare Ancelia'), lang:'IT', fit:32, deadline:'ai1',
  trigger:{date:'2026-04-09', text:'€7M round led by P101; expanding to healthcare, home care and abroad'},
  about:'Ancelia uses optical sensors and computer vision to monitor residents of care homes and support nurses with decisions.',
  why:'Camera-based monitoring of vulnerable people needs strong DPIAs and clear notices; if the system is a medical device, AI Act duties apply from 2 Aug 2028. New countries multiply the rules.',
  frameworks:['GDPR','AI Act','MDR'],
  hook:'complimenti per il round da 7 milioni e per l’apertura verso sanità, domicilio ed estero',
  pain:'Il monitoraggio con sensori ottici di persone fragili è un caso in cui DPIA e informative fanno la differenza, e se il sistema rientra tra i dispositivi medici l’AI Act si applica da agosto 2028.',
  ask:'Le va una mappa di 20 minuti degli obblighi per i nuovi mercati?',
  verify:[],
  contacts:[
    {name:'Guido Magrin', role:'Co-founder & CEO', li:li('Guido Magrin TeiaCare'), email:'', emailStatus:'pattern', pattern:'{f}.{last}@teiacare.com (third-party pattern, unverified)'},
    {name:'Luca Iozzia', role:'Co-founder & CTO', li:li('Luca Iozzia TeiaCare'), email:'', emailStatus:'none'},
    {name:'Company inbox', role:'General contact', li:'', email:'info@teiacare.com', emailStatus:'public', emailSource:'https://mindmaps.femtech.health/firms/15044'}
  ],
  sources:[
    ['Forbes Italia (9 Apr 2026)','https://forbes.it/2026/04/09/teiacare-7-milioni-assistenza-ia-rsa/'],
    ['TeiaCare, about us','https://teiacare.com/en/about-us/']
  ]
},
{
  id:'dux', name:'DUX Healthcare', market:'DE', hq:'Germany', segment:'DTx platform · partner, not prospect', partner:true,
  website:'https://dux-healthcare.com', companyLinkedIn:lic('DUX Healthcare'), lang:'EN', fit:22, deadline:'diga',
  trigger:{date:'2026-07-17', text:'First company certified against BSI TR-03185 (secure software lifecycle)'},
  about:'Platform that re-implements and certifies DTx apps to move them into and out of Germany and Europe.',
  why:'Same buyers, complementary offer: DUX covers the secure software lifecycle and certification; Chino covers GDPR, DPO and EU Representative. A referral partner, not a customer.',
  frameworks:['Partner channel'],
  hook:'congrats on being the first company certified against BSI TR-03185',
  pain:'Your DTx clients entering new markets often need GDPR, a DPO and an EU Representative too, which is Chino.io’s core.',
  ask:'Open to exploring a referral partnership?',
  verify:['Identify the partnerships lead before outreach.'],
  contacts:[{name:'(to identify)', role:'Partnerships / BD lead', li:li('DUX Healthcare partnerships'), email:'', emailStatus:'none'}],
  sources:[
    ['DUX, EU DTx market map 2026','https://dux-healthcare.com/en/knowledge/international-markets/eu-dtx-market-map-2026/'],
    ['Bits & Pretzels profile','https://www.bitsandpretzels.com/st-startups/dux-healthcare']
  ]
}
];

/* Existing Chino customers (from chino.io logos): never prospect these. */
window.EXISTING_CUSTOMERS = ['Tired of Cancer','Meliva','Physikit','Nuralogix','Euleria','Tensor Medical','Qiagen','Henesis','Seer Medical','Eumaco'];
