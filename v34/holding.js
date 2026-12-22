// ================= HOLDING DÉTAILLÉE + CLUB DE FOOT =================
const HCATS={media:'🎬 Médias & divertissement',conso:'🍽️ Conso & services',luxe:'💎 Commerce & luxe',indus:'🏭 Industrie & énergie',tech:'💻 Tech & santé',immo:'🏢 Immobilier',sport:'🏆 Sport'};
const OWNERS=['Henri de La Tour','la famille Vasseur','KKR','Viktor Orlov','Clara Delmas','le cheikh Al-Mansour','Jean-Marc Lebrun','les héritiers Duval'];
// p = prix, ca = chiffre d'affaires annuel, m = marge, g = croissance annuelle, emp = employés ; ups = [nom, coût en % du prix, effets]
const HOLDS=[
 {k:'vin',cat:'conso',n:'🍷 Château Pavie (Saint-Émilion)',p:8e6,ca:3e6,m:0.12,g:0.02,vol:0.08,emp:25,happy:3,ups:[['🏺 Nouveau chai high-tech',0.2,{m:0.05}],['🚌 Œnotourisme',0.15,{g:0.04}],['🏅 Grand cru classé',0.3,{ca:0.3,rep:2}]]},
 {k:'resto',cat:'conso',n:'🍔 Chaîne de restaurants « Big Fernand »',p:15e6,ca:20e6,m:0.08,g:0.05,vol:0.1,emp:400,ups:[['🏪 20 nouveaux restaurants',0.4,{ca:0.3}],['🛵 Appli de livraison',0.15,{g:0.05}],['🍟 Menu star signé par un chef',0.1,{m:0.02}]]},
 {k:'supermarche',cat:'conso',n:'🛒 Supermarchés « Grand Frais »',p:250e6,ca:900e6,m:0.025,g:0.02,vol:0.05,emp:9000,ups:[['🤖 Caisses automatiques',0.1,{m:0.01}],['🏷️ Marque distributeur',0.12,{m:0.012}],['🏬 100 nouveaux magasins',0.4,{ca:0.25}]]},
 {k:'journal',cat:'media',n:'📰 Journal « Libération »',p:20e6,ca:30e6,m:-0.02,g:-0.02,vol:0.05,emp:350,inf:5,ups:[['💻 Passage au numérique',0.25,{g:0.06,m:0.04}],['✍️ Plumes stars',0.15,{inf:3}],['🎙️ Podcast d’enquête',0.1,{ca:0.1}]]},
 {k:'radio',cat:'media',n:'📻 Radio « Skyrock »',p:12e6,ca:8e6,m:0.1,g:0.01,vol:0.06,emp:90,inf:3,ups:[['🎤 Animateur star',0.2,{ca:0.2}],['🎧 Podcasts',0.1,{g:0.04}],['📡 Réseau national',0.3,{inf:3,ca:0.15}]]},
 {k:'disques',cat:'media',n:'🎵 Maison de disques « Because Music »',p:60e6,ca:40e6,m:0.15,g:0.04,vol:0.25,emp:200,ups:[['🌟 Signer une superstar',0.3,{ca:0.35}],['🎶 Catalogue streaming',0.2,{m:0.05}],['🎪 Festival géant',0.15,{rep:2,ca:0.1}]]},
 {k:'jeux',cat:'media',n:'🎮 Jeux vidéo « Don’t Nod »',p:120e6,ca:60e6,m:0.2,g:0.1,vol:0.35,emp:600,ups:[['🗺️ Jeu AAA en monde ouvert',0.4,{ca:0.5}],['📱 Studio mobile',0.15,{g:0.06}],['🏆 Équipe e-sport',0.1,{rep:2}]]},
 {k:'cinema',cat:'media',n:'🎬 Studio de cinéma « Pathé »',p:150e6,ca:110e6,m:0.08,g:0.03,vol:0.3,emp:800,rep:3,ups:[['💥 Blockbuster international',0.35,{ca:0.4}],['📺 Plateforme de streaming',0.3,{g:0.08}],['🏆 Campagne pour les Oscars',0.1,{rep:4}]]},
 {k:'tv',cat:'media',n:'📺 Chaîne de télévision « M6 »',p:300e6,ca:250e6,m:0.1,g:0.01,vol:0.1,emp:1500,inf:12,ups:[['🏝️ Téléréalité phare',0.1,{ca:0.15}],['🗞️ Chaîne info en continu',0.2,{inf:6}],['⚽ Droits du foot',0.3,{ca:0.25}]]},
 {k:'mode',cat:'luxe',n:'👗 Marque de mode « Sézane »',p:40e6,ca:30e6,m:0.14,g:0.07,vol:0.2,emp:250,rep:2,ups:[['👠 Défilé à la Fashion Week',0.15,{g:0.06,rep:3}],['🌟 Égérie hollywoodienne',0.25,{ca:0.25}],['🛍️ Boutique avenue Montaigne',0.2,{m:0.03}]]},
 {k:'palace',cat:'luxe',n:'🏨 Palace « Hôtel de Crillon »',p:180e6,ca:60e6,m:0.18,g:0.03,vol:0.1,emp:450,rep:4,ups:[['⭐ Restaurant 3 étoiles',0.1,{rep:4,ca:0.1}],['🧖 Spa de luxe',0.08,{m:0.04}],['🌍 Palaces à Dubaï et New York',0.5,{ca:0.6}]]},
 {k:'luxe',cat:'luxe',n:'👜 Maison de luxe « Balmain »',p:200e6,ca:120e6,m:0.22,g:0.06,vol:0.12,emp:900,rep:4,ups:[['🏯 Boutiques en Asie',0.3,{ca:0.3}],['🎨 Collaboration avec un artiste',0.1,{g:0.05}],['👜 Sac iconique',0.15,{m:0.04}]]},
 {k:'joaillier',cat:'luxe',n:'💍 Joaillier « Boucheron »',p:350e6,ca:180e6,m:0.25,g:0.04,vol:0.15,emp:700,rep:3,ups:[['⛏️ Mine de diamants partenaire',0.3,{m:0.06}],['👑 Haute joaillerie',0.15,{ca:0.2}],['💎 Bijoux de la reine',0.2,{rep:4}]]},
 {k:'startup',cat:'tech',n:'🤖 Startup d’IA « LightOn »',p:50e6,ca:5e6,m:-0.4,g:0.6,vol:0.5,emp:80,ups:[['🧠 Chercheurs stars',0.3,{g:0.3}],['🎖️ Contrat avec l’armée',0.2,{m:0.3}],['💬 Assistant grand public',0.25,{ca:0.5}]]},
 {k:'clinique',cat:'tech',n:'🏥 Cliniques privées « Elsan »',p:70e6,ca:90e6,m:0.07,g:0.04,vol:0.06,emp:1800,ups:[['🤖 Bloc opératoire robotisé',0.2,{m:0.03}],['🏥 Nouvelles cliniques',0.3,{ca:0.3}],['💆 Médecine esthétique',0.15,{m:0.03}]]},
 {k:'pharma',cat:'tech',n:'💊 Laboratoire « Valneva »',p:600e6,ca:300e6,m:0.2,g:0.05,vol:0.25,emp:3000,ups:[['💉 Recherche sur un vaccin',0.2,{g:0.08}],['🏭 Usine de production',0.15,{m:0.04}],['🧴 Pilule anti-calvitie',0.1,{ca:0.2}]]},
 {k:'social',cat:'tech',n:'📱 Réseau social « BeReal »',p:1e9,ca:150e6,m:0.05,g:0.25,vol:0.4,emp:1200,inf:8,ups:[['🌀 Algorithme addictif',0.15,{g:0.1}],['🎯 Publicité ciblée',0.2,{m:0.1}],['🕶️ Lunettes connectées',0.3,{ca:0.3}]]},
 {k:'telecom',cat:'tech',n:'📡 Opérateur télécom « Free »',p:1.5e9,ca:2e9,m:0.08,g:0.01,vol:0.06,emp:15000,ups:[['📶 Réseau 6G',0.25,{g:0.04}],['💸 Fibre à prix cassé',0.1,{ca:0.15}],['🛰️ Satellites',0.3,{m:0.02}]]},
 {k:'solaire',cat:'indus',n:'☀️ Énergie solaire « Voltalia »',p:90e6,ca:40e6,m:0.15,g:0.12,vol:0.2,emp:300,rep:2,ups:[['🌞 Ferme solaire géante',0.4,{ca:0.4}],['🔋 Batteries maison',0.2,{g:0.06}],['🌱 Label vert',0.05,{rep:3}]]},
 {k:'lithium',cat:'indus',n:'⛏️ Mines de lithium « Eramet »',p:300e6,ca:150e6,m:0.25,g:0.08,vol:0.3,emp:2000,ups:[['🗻 Nouveau gisement',0.3,{ca:0.3}],['⚗️ Raffinerie',0.25,{m:0.05}],['🤝 Contrat avec les constructeurs',0.1,{g:0.04}]]},
 {k:'auto',cat:'indus',n:'🚗 Constructeur « Alpine »',p:800e6,ca:3e9,m:0.04,g:0.02,vol:0.15,emp:25000,ups:[['⚡ Voiture électrique',0.3,{g:0.06}],['🤖 Usine robotisée',0.25,{m:0.02}],['🏎️ Supercar de prestige',0.1,{rep:3}]]},
 {k:'air',cat:'indus',n:'✈️ Compagnie « Corsair »',p:500e6,ca:1.5e9,m:0.04,g:0.03,vol:0.25,emp:9000,ups:[['🛫 Nouvelle flotte',0.4,{m:0.02,g:0.03}],['🥂 Classe affaires de luxe',0.1,{m:0.01}],['🌏 Lignes vers l’Asie',0.2,{ca:0.2}]]},
 {k:'petrole',cat:'indus',n:'🛢️ Pétrolière « Maurel & Prom »',p:2e9,ca:4e9,m:0.12,g:0.01,vol:0.25,emp:20000,ups:[['🌊 Forage offshore',0.2,{ca:0.2}],['🌿 Virage vert',0.1,{rep:4}],['⛽ Réseau de stations',0.15,{m:0.02}]]},
 {k:'fonciere',cat:'immo',n:'🏢 Foncière immobilière « Icade »',p:100e6,ca:12e6,m:0.5,g:0.02,vol:0.06,emp:40,ups:[['🏙️ Tour de bureaux neuve',0.4,{ca:0.35}],['♻️ Rénovation énergétique',0.15,{m:0.05}],['🏘️ Résidences seniors',0.25,{g:0.04}]]},
 {k:'club',cat:'sport',n:'⚽ Club de football de Ligue 1',p:80e6,ca:90e6,m:0,g:0.02,vol:0.1,emp:300,rep:5,happy:5,club:1,ups:[['🏟️ Nouveau stade',0.6,{ca:0.3,rep:4}],['🎓 Centre de formation',0.2,{academy:1}],['🧪 Centre médical de pointe',0.1,{med:1}]]},
 {k:'f1',cat:'sport',n:'🏎️ Écurie de Formule 1 « Williams Racing »',p:400e6,ca:300e6,m:-0.02,g:0.03,vol:0.2,emp:900,rep:8,happy:6,ups:[['🏆 Pilote champion du monde',0.15,{rep:5,ca:0.1}],['🔧 Moteur révolutionnaire',0.25,{m:0.05}],['🌍 Sponsor géant',0.1,{ca:0.2}]]}
];
const HD=Object.fromEntries(HOLDS.map(d=>[d.k,d]));
const STRATS={equilibre:{t:'⚖️ Équilibrée',d:'Rien de spécial',g:0,m:0},croissance:{t:'🚀 Croissance',d:'+6 % de croissance/an, −3 pts de marge',g:0.06,m:-0.03},rentab:{t:'💰 Rentabilité',d:'+4 pts de marge, −3 % de croissance',g:-0.03,m:0.04},prestige:{t:'👑 Prestige',d:'+réputation et +influence chaque mois, −2 pts de marge',g:0,m:-0.02,rep:0.15,inf:0.3}};
const SYNS=[
 {n:'🏦 Banque & entreprises',d:'Ta banque prête à tes entreprises à taux réduit : +1 pt de marge partout',ok:()=>!!S.bank,m:0.01,on:'all'},
 {n:'📺 Empire médiatique',d:'2 médias ou plus : +2 pts de marge sur les médias et +5 influence',ok:()=>hc('media')>=2,m:0.02,on:'media',inf:5},
 {n:'⚽ Médias & sport',d:'Tes médias font la promo de ton sport : +15 % de CA sport',ok:()=>hc('media')>=1&&hc('sport')>=1,ca:0.15,on:'sport'},
 {n:'💎 Pôle luxe',d:'2 entreprises de luxe ou plus : +3 pts de marge',ok:()=>hc('luxe')>=2,m:0.03,on:'luxe'},
 {n:'🥖 De la ferme à l’assiette',d:'Supermarchés + resto ou vin : +2 pts de marge conso',ok:()=>hk('supermarche')&&(hk('resto')||hk('vin')),m:0.02,on:'conso'},
 {n:'💊 Santé intégrée',d:'Labo + cliniques : +3 pts de marge tech & santé',ok:()=>hk('pharma')&&hk('clinique'),m:0.03,on:'tech'},
 {n:'⚡ Énergie & transport',d:'Énergie + auto ou aérien : +2 pts de marge industrie',ok:()=>(hk('petrole')||hk('solaire')||hk('lithium'))&&(hk('auto')||hk('air')),m:0.02,on:'indus'},
 {n:'📱 Tech & banque',d:'Réseau social ou télécom + banque : +10 % de nouveaux clients pour ta banque',ok:()=>!!S.bank&&(hk('social')||hk('telecom')),bank:0.1},
 {n:'🏨 Palace & stars',d:'Palace + luxe/mode/joaillier : +2 pts de marge luxe et +réputation',ok:()=>hk('palace')&&(hk('luxe')||hk('mode')||hk('joaillier')),m:0.02,on:'luxe',rep:0.1}
];
function hc(cat){return S.holding?S.holding.cos.filter(c=>HD[c.k].cat===cat).length:0}
function hk(k){return !!(S.holding&&S.holding.cos.find(c=>c.k===k))}
function activeSyns(){return S.holding?SYNS.filter(s=>{try{return s.ok()}catch(e){return false}}):[]}
function holdingBankBonus(){return activeSyns().reduce((s,x)=>s+(x.bank||0),0)}
function companyInf(){if(!S.holding)return 0;return S.holding.cos.reduce((s,c)=>s+(HD[c.k].inf||0)+(c.inf||0)+(c.strat==='prestige'?3:0),0)+activeSyns().reduce((s,x)=>s+(x.inf||0),0)}
function priceOf(D){return Math.round(D.p*Math.pow(1.03,S.week/52))}
function ceoComp(c){return c.ceo?(c.ceo.type==='toi'?Math.min(100,S.skill):c.ceo.comp):35}
function coM(c){const D=HD[c.k];return c.m+STRATS[c.strat].m+(ceoComp(c)-50)/1000+activeSyns().reduce((s,x)=>s+((x.on==='all'||x.on===D.cat)?(x.m||0):0),0)+c.fx.reduce((s,f)=>s+(f.m||0),0)}
function coG(c){const D=HD[c.k];return D.g+c.gb+STRATS[c.strat].g+(ceoComp(c)-50)/1000+c.fx.reduce((s,f)=>s+(f.g||0),0)}
function coVal(c){const D=HD[c.k];if(c.club)return Math.max(5e6,clubVal(c));return Math.max(D.p*0.05,c.ca*(D.p/D.ca)*clamp(1+(coM(c)-D.m)*4,0.3,4))}
function coEmp(c){const D=HD[c.k];return Math.round(D.emp*c.ca/D.ca)}
function holdValue(){return S.holding?S.holding.cos.reduce((s,c)=>s+coVal(c)*c.own,0):0}
function newCo(k){const D=HD[k];const c={id:uid(),k,ca:D.ca*Math.pow(1.03,S.week/52),m:D.m,gb:0,own:1,ceo:null,strat:'equilibre',ups:{},hist:[],listed:false,last:0,fx:[],inf:0,since:S.week};if(D.club)c.club=newClub();return c}
function ensureHolding(o){if(!o.holding)return;o.holding.cos=(o.holding.cos||[]).map(c=>{if(c.id)return c;const D=HD[c.k];if(!D)return null;const n={id:uid(),k:c.k,ca:D.ca*(c.v||D.p)/D.p,m:D.m,gb:0,own:1,ceo:null,strat:'equilibre',ups:{},hist:[],listed:false,last:0,fx:[],inf:0,since:o.week||0};if(D.club)n.club=newClub(o);return n}).filter(Boolean);o.holding.cos.forEach(c=>{c.fx??=[];if(HD[c.k].club&&!c.club)c.club=newClub(o)})}

// ---- Mois ----
function holdingMonth(imp){if(!S.holding)return;const krach=S.market.regime==='krach',mo=curDate().getUTCMonth();let tot=0;
 S.holding.cos.forEach(c=>{const D=HD[c.k];
  c.ca*=Math.max(0.3,1+coG(c)/12+gauss()*D.vol/Math.sqrt(12)+(krach?-0.015:0)+(D.cat==='indus'&&S.macro.events.find(e=>e.n==='Crise pétrolière')?(c.k==='petrole'?0.02:-0.01):0));
  let pr;const sal=c.ceo&&c.ceo.type!=='toi'?c.ceo.sal/12:0;
  if(c.club){pr=clubMonth(c,imp)-sal}else pr=c.ca*coM(c)/12-sal;
  if(pr>0)pr*=DIF().biz*(1-0.25*DIF().tax);c.last=pr;tot+=pr*c.own;if(D.happy)S.happy=clamp(S.happy+D.happy/12);
  const st=STRATS[c.strat];if(st.rep)mod({rep:st.rep});
  if(c.ceo&&c.ceo.type==='toi')mod({stress:0.8});
  c.fx.forEach(f=>f.w--);c.fx=c.fx.filter(f=>f.w>0);
  c.hist.push(coVal(c));if(c.hist.length>60)c.hist.shift()});
 activeSyns().forEach(x=>{if(x.rep)mod({rep:x.rep})});
 S.cash+=tot;S.inc+=Math.max(0,tot)*0.5;S.holding.last=tot;
 // OPA hostile sur une de tes entreprises cotées
 const ls=S.holding.cos.filter(c=>c.listed&&c.own<0.8);if(ls.length&&Math.random()<0.02)openModal(hostileOnYou(pick(ls).id));
 else if(S.holding.cos.length&&Math.random()<0.25)openModal(holdingEvent())}

// ---- Fiches ----
function holdingSection(){if(!S.holding)return sec('e_hold','🏛️ Holding',()=>`<p class="muted">Une holding te permet de racheter des entreprises de tous les secteurs, de les diriger et de bâtir un empire.</p>`+abtn('holdingCreate','🏛️ Créer ma holding','50 000 €'),true);
 const H=S.holding,cos=H.cos,caT=cos.reduce((s,c)=>s+c.ca,0),empT=cos.reduce((s,c)=>s+coEmp(c),0),sy=activeSyns();let h='';
 h+=sec('e_hold',`🏛️ ${esc(H.name)} · ${fmt(holdValue())}`,()=>fbtn('holdRename','✏️ Renommer la holding','Nom au choix ou au hasard 🎲')+`<div class="grid2"><div><span>Valeur (ta part)</span><br><b>${fmt(holdValue())}</b></div><div><span>Bénéfice du mois</span><br><b class="${H.last>=0?'up':'down'}">${fmt(H.last||0)}</b></div><div><span>Chiffre d’affaires</span><br><b>${fmt(caT)}/an</b></div><div><span>Employés</span><br><b>${nb(empT)}</b></div></div>`+
  (cos.length?cos.map(c=>{const D=HD[c.k];return `<div class="stock" onclick="doAct('company','${c.id}')"><div class="nm"><b>${D.n}</b><small>${c.club?`${clubName(c)} · ${clubRankTxt(c)} · `:''}${fmt(c.last)}/mois · ${STRATS[c.strat].t}${c.ceo?` · ${c.club?'entraîneur':'PDG'} ${esc(c.ceo.n)}`:' · ⚠️ sans dirigeant'}${c.listed?` · coté (${pc(c.own,0)})`:''}</small></div><div class="px">${fmt(coVal(c)*c.own)}<br><span class="${c.last>=0?'up':'down'}">›</span></div></div>`}).join(''):'<p class="muted" style="margin-top:8px">Aucune entreprise. Rachètes-en une ci-dessous !</p>')+
  `<p class="muted" style="margin-top:10px">🔗 Synergies</p>`+SYNS.map(s=>`<div class="stock"><div class="nm"><b>${sy.includes(s)?'✅':'▫️'} ${s.n}</b><small>${s.d}</small></div></div>`).join(''),true);
 h+=sec('e_cat','🛒 Racheter des entreprises',()=>Object.entries(HCATS).map(([cat,lbl])=>`<p class="muted" style="margin-top:8px">${lbl}</p>`+HOLDS.filter(d=>d.cat===cat).map(D=>{const own=cos.find(c=>c.k===D.k);return `<div class="stock" onclick="${own?`doAct('company','${own.id}')`:`doAct('company','${D.k}')`}"><div class="nm"><b>${D.n}</b><small>${own?'✅ À toi':`${fmt(priceOf(D))} · CA ${fmt(D.ca)}/an · marge ${pc(D.m,0)} · à ${OWNERS[HOLDS.indexOf(D)%OWNERS.length]}`}</small></div><div class="px">›</div></div>`}).join('')).join(''));
 return h}
function companyModal(id){const c=S.holding.cos.find(x=>x.id===id);if(!c)return null;const D=HD[c.k],v=coVal(c),L=c.club?'Entraîneur':'PDG';
 const ups=D.ups.map(([n,f,e],i)=>{const done=c.ups[i];return `<div class="stock"><div class="nm"><b>${done?'✅':'🔧'} ${n}</b><small>${upTxt(e)}${done?'':` · ${fmt(priceOf(D)*f)}`}</small></div></div>`}).join('');
 return {title:D.n,rt:D.n,text:`${chartSVG(c.hist.length>1?c.hist:[v,v],300,90)}<div class="grid2" style="margin-top:6px"><div><span>Valeur totale</span><br><b>${fmt(v)}</b></div><div><span>Ta part</span><br><b>${pc(c.own,0)}${c.listed?' (cotée)':''}</b></div><div><span>Chiffre d’affaires</span><br><b>${fmt(c.ca)}/an</b></div><div><span>Bénéfice du mois</span><br><b class="${c.last>=0?'up':'down'}">${fmt(c.last)}</b></div><div><span>Marge</span><br><b>${c.club?'—':pc(coM(c))}</b></div><div><span>Croissance</span><br><b>${pc(coG(c))}/an</b></div><div><span>Employés</span><br><b>${nb(coEmp(c))}</b></div><div><span>${L}</span><br><b>${c.ceo?`${esc(c.ceo.n)} (${ceoComp(c)})`:'Intérim (35)'}</b></div></div><p class="muted">Stratégie : ${STRATS[c.strat].t} — ${STRATS[c.strat].d}</p>${ups}`,
  choices:[...(c.club?[{l:'⚽ Gérer le club',f:()=>clubModal(c.id)}]:[]),
   {l:`👔 Nommer ${c.club?'un entraîneur':'un dirigeant'}`,f:()=>ceoModal(c.id)},
   {l:'🎯 Changer de stratégie',f:()=>({title:'🎯 Stratégie',text:`<p>${D.n}</p>`,choices:Object.entries(STRATS).map(([k,s])=>({l:s.t+(c.strat===k?' ✓':''),sub:s.d,f:()=>{c.strat=k;return companyModal(c.id)}}))})},
   {l:'🔧 Investir pour développer',f:()=>({title:'🔧 Investissements',text:`<p>${D.n} — payé avec ton cash perso (${fmt(S.cash)}).</p>`,choices:D.ups.map(([n,f,e],i)=>({l:n,sub:c.ups[i]?'Déjà fait ✓':`${fmt(priceOf(D)*f)} · ${upTxt(e)}`,dis:c.ups[i]||S.cash<priceOf(D)*f,f:()=>{S.cash-=priceOf(D)*f;c.ups[i]=1;if(e.m)c.m+=e.m;if(e.g)c.gb+=e.g;if(e.ca)c.ca*=1+e.ca;if(e.rep)mod({rep:e.rep});if(e.inf)c.inf+=e.inf;if(e.academy&&c.club)c.club.academy=1;if(e.med&&c.club)c.club.med=1;if(e.ca&&c.club)c.club.caBonus=(c.club.caBonus||0)+e.ca;stat('coUps');return companyModal(c.id)}})).concat([{l:'Retour',f:()=>companyModal(c.id)}])})},
   c.listed?{l:'🔁 Retirer de la bourse (racheter les parts)',sub:fmt(v*(1-c.own)*1.2),dis:S.cash<v*(1-c.own)*1.2,f:()=>{S.cash-=v*(1-c.own)*1.2;c.own=1;c.listed=false;return `${D.n} t’appartient de nouveau à 100 %.`}}:{l:'🔔 Introduire en bourse',sub:v>=5e7?`Tu vends 30 % pour ≈ ${fmt(v*0.3*1.1)}`:'Valeur de 50 M€ requise',dis:v<5e7,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';S.cash+=v*0.3*1.1;S.inc+=v*0.03;c.own=0.7;c.listed=true;stat('coIpo');pushNews(`${D.n.replace(/^\S+ /,'')} fait son entrée en bourse.`,'big');return `🔔 ${D.n} entre en bourse ! Tu encaisses ${fmt(v*0.3*1.1)} et gardes 70 %.`}},
   {l:'✂️ Céder une branche (30 % de l’activité)',sub:`+${fmt(v*0.35*c.own)}`,f:()=>{S.cash+=v*0.35*c.own;c.ca*=0.7;if(c.club)c.club.caBonus=(c.club.caBonus||0)-0.3;stat('cession');return `Branche cédée : +${fmt(v*0.35*c.own)}.`}},
   {l:'🏷️ Revendre l’entreprise',sub:`≈ ${fmt(v*c.own*0.95)}`,f:()=>({title:'🏷️ Revendre ?',text:`<p>${D.n} pour ${fmt(v*c.own*0.95)} ?</p>`,choices:[{l:'Oui, vendre',f:()=>{S.cash+=v*c.own*0.95;S.holding.cos=S.holding.cos.filter(x=>x!==c);return `${D.n} vendue ${fmt(v*c.own*0.95)}.`}},{l:'Non',f:()=>companyModal(c.id)}]})},
   {l:'Fermer'}]}}
function upTxt(e){const p=[];if(e.m)p.push(`+${(e.m*100).toFixed(1).replace('.0','')} pt de marge`);if(e.g)p.push(`+${Math.round(e.g*100)} % de croissance/an`);if(e.ca)p.push(`+${Math.round(e.ca*100)} % de chiffre d’affaires`);if(e.rep)p.push(`+${e.rep} réputation`);if(e.inf)p.push(`+${e.inf} influence`);if(e.academy)p.push('1 jeune talent par an');if(e.med)p.push('blessures 2× plus courtes');return p.join(', ')}
function ceoModal(id){const c=S.holding.cos.find(x=>x.id===id),D=HD[c.k],base=Math.min(2e6,Math.max(80000,D.ca*0.002));const club=!!c.club;
 const pros=[0,1,2].map(()=>{const comp=RI(45,95);return {n:`${Math.random()<0.5?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`,comp,sal:Math.round(base*(0.5+comp/100)/1000)*1000,type:'pro'}});
 const ch=pros.map(p=>({l:`${club?'Entraîneur':'Pro'} : ${p.n}`,sub:`Compétence ${p.comp} · ${fmt(p.sal)}/an`,f:()=>{c.ceo=p;return companyModal(c.id)}}));
 S.friends.slice(0,2).forEach(f=>ch.push({l:`🤝 Ton ami ${f.n} (${f.type})`,sub:'Compétence incertaine · petit salaire · ton ami sera ravi',f:()=>{c.ceo={n:f.n,comp:RI(25,75),sal:Math.round(base*0.4/1000)*1000,type:'ami'};f.rel=clamp(f.rel+15);return companyModal(c.id)}}));
 S.kids.filter(k=>ageOf(k.bornW)>=18).concat(S.family.sibs.filter(s=>s.alive)).slice(0,2).forEach(k=>ch.push({l:`👪 ${k.n} (famille)`,sub:`Compétence ≈ ${k.smart?Math.round(k.smart*0.9):'?'} · loyauté totale`,f:()=>{c.ceo={n:k.n,comp:k.smart?clamp(Math.round(k.smart*0.9)):RI(30,70),sal:Math.round(base*0.5/1000)*1000,type:'famille'};k.rel=clamp(k.rel+10);mod({rep:-1});return companyModal(c.id)}}));
 ch.push({l:'🙋 Diriger toi-même',sub:`Compétence = la tienne (${Math.round(Math.min(100,S.skill))}) · gratuit · +stress chaque mois`,f:()=>{c.ceo={n:S.name,comp:0,sal:0,type:'toi'};return companyModal(c.id)}});
 ch.push({l:'Retour',f:()=>companyModal(c.id)});return {title:club?'👔 Choisir l’entraîneur':'👔 Choisir le dirigeant',text:`<p>${D.n}. ${club?'L’entraîneur augmente la force de l’équipe.':'Le dirigeant joue sur la marge et la croissance.'}</p>`,choices:ch}}

// ---- Rachat (amical, négocié ou OPA hostile) ----
function buyCoModal(k){const D=HD[k];if(!D)return null;const p=priceOf(D),owner=OWNERS[HOLDS.indexOf(D)%OWNERS.length];
 return {title:D.n,rt:'Rachat',text:`<p>Propriétaire actuel : <b>${owner}</b>.</p><div class="grid2"><div><span>Prix demandé</span><br><b>${fmt(p)}</b></div><div><span>Chiffre d’affaires</span><br><b>${fmt(D.ca)}/an</b></div><div><span>Marge</span><br><b>${pc(D.m,0)}</b></div><div><span>Croissance</span><br><b>${pc(D.g,0)}/an</b></div><div><span>Bénéfice ≈</span><br><b>${fmt(D.ca*D.m/12)}/mois</b></div><div><span>Employés</span><br><b>${nb(D.emp)}</b></div></div>${D.club?'<p>⚽ Gestion complète : mercato, championnat, Ligue des champions !</p>':''}`,choices:[
  {l:'🤝 Offre amicale au prix demandé',sub:'25 % de risque de refus',dis:S.cash<p,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(Math.random()<0.25)return `${owner} refuse de vendre. « Pas à ce prix-là, pas à vous. »`;return buyCo(D,p)}},
  {l:'💬 Négocier (mini-jeu)',sub:'Tu peux faire baisser le prix… ou faire fuir le vendeur',dis:S.cash<p*0.6,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';return negoGame({item:D.n,ask:p,min:p*R(0.68,0.92),pat:RI(3,4),buy:x=>buyCo(D,x)})}},
  {l:'⚔️ OPA hostile (+30 %)',sub:`${fmt(p*1.3)} · 70 % de réussite · ${owner} deviendra ton ennemi`,dis:S.cash<p*1.3,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(Math.random()<0.7){addEnemy(owner,`l’ancien propriétaire de ${D.n.replace(/^\S+ /,'')}, dépossédé par ton OPA`,65,45);stat('hostile');return buyCo(D,p*1.3)}S.cash-=p*0.05;addEnemy(owner,'qui a repoussé ton OPA hostile',50,45);return `${owner} repousse ton OPA. Frais de banques d’affaires : ${fmt(p*0.05)}.`}},
  {l:'Fermer'}]}}
function buyCo(D,p){if(S.cash<p)return 'Pas assez d’argent.';S.cash-=p;const c=newCo(D.k);S.holding.cos.push(c);if(D.rep)mod({rep:D.rep});stat('companies');if(S.holding.cos.length>=5)stat('holding5');if(S.holding.cos.length>=10)stat('holding10');if(activeSyns().length>=3)stat('syn3');
 return `🎉 ${D.n} rejoint ta holding pour ${fmt(p)} ! Pense à nommer un ${D.club?'entraîneur':'dirigeant'} et à choisir une stratégie.`}
function hostileOnYou(id){const c=S.holding.cos.find(x=>x.id===id);if(!c)return null;const D=HD[c.k],v=coVal(c),raider=pick(OWNERS);
 return {title:'⚔️ OPA hostile contre toi !',rt:'OPA hostile',text:`<p>${raider} lance une OPA hostile sur <b>${D.n}</b>, ta société cotée. Offre : ${fmt(v*c.own*1.5)} pour tes parts.</p>`,choices:[
  {l:'Racheter des actions pour bloquer',sub:fmt(v*0.15),dis:S.cash<v*0.15,f:()=>{S.cash-=v*0.15;c.own=Math.min(1,c.own+0.15);return `Tu montes à ${pc(c.own,0)}. L’OPA échoue !`}},
  {l:'Pilule empoisonnée',sub:'La société perd 20 % de valeur, mais l’assaillant renonce',f:()=>{c.ca*=0.8;addEnemy(raider,'dont tu as fait échouer l’OPA',40,50);return 'Tu fais exploser la dette de la société. L’assaillant abandonne.'}},
  {l:'Vendre au prix proposé',f:()=>{S.cash+=v*c.own*1.5;S.holding.cos=S.holding.cos.filter(x=>x!==c);return `Tu encaisses ${fmt(v*c.own*1.5)}. Belle plus-value !`}}]}}

// ---- Événements ----
function holdingEvent(){const c=pick(S.holding.cos),D=HD[c.k],nm=D.n,M=Math.max(20000,c.ca/12);const fx=(o,w)=>c.fx.push({...o,w});
 if(c.club&&Math.random()<0.7)return clubEvent(c);
 const T={
  media:[['🎉 Énorme succès',`${nm} cartonne : un programme fait un carton historique.`,[['Surfer sur la vague (pub)',`−${fmt(M*0.3)} · +25 % de CA pendant 6 mois`,()=>{S.cash-=M*0.3;fx({g:0.25*12/6*0.5},6);c.ca*=1.1;return 'Le succès se prolonge.'}],['Encaisser',`+${fmt(M*0.5)}`,()=>{S.cash+=M*0.5;return 'Bonus encaissé.'}]]],
   ['📢 Scandale interne',`Une affaire de harcèlement éclate chez ${nm}.`,[['Virer les responsables','−5 % de CA, +2 réputation',()=>{c.ca*=0.95;mod({rep:2});return 'Ménage fait. Image sauvée.'}],['Étouffer l’affaire','−6 réputation si ça sort (50 %)',()=>{if(Math.random()<0.5){mod({rep:-6,heat:4});return 'Ça sort quand même. Désastre.'}return 'L’affaire est enterrée.'}]]],
   ['🌟 Une star veut partir',`La plus grande star de ${nm} reçoit une offre d’un concurrent.`,[['La retenir',`−${fmt(M*0.6)}`,()=>{S.cash-=M*0.6;return 'Elle reste et signe pour 3 ans.'}],['La laisser partir','−12 % de CA',()=>{c.ca*=0.88;return 'Elle part. Le public suit.'}]]]],
  conso:[['🦠 Intoxication alimentaire',`Des clients de ${nm} tombent malades.`,[['Rappel massif des produits',`−${fmt(M*0.8)}`,()=>{S.cash-=M*0.8;mod({rep:1});return 'Transparence saluée.'}],['Nier',`−6 réputation, +soupçons`,()=>{mod({rep:-6,heat:5});c.ca*=0.93;return 'Le scandale enfle.'}]]],
   ['📈 Produit viral',`Un produit de ${nm} devient viral sur les réseaux.`,[['En profiter','+15 % de CA',()=>{c.ca*=1.15;return 'Ruptures de stock partout !'}]]],
   ['✊ Grève',`Les salariés de ${nm} se mettent en grève.`,[['Augmenter les salaires','−1 pt de marge pour toujours',()=>{c.m-=0.01;return 'La grève s’arrête.'}],['Tenir bon',`−${fmt(M)}`,()=>{S.cash-=M;return 'Trois semaines de grève coûteuses.'}]]]],
  luxe:[['🌟 Une star porte tes créations',`Une superstar s’affiche avec ${nm} sur les réseaux.`,[['Lui offrir un contrat d’égérie',`−${fmt(M*0.5)} · +20 % de CA`,()=>{S.cash-=M*0.5;c.ca*=1.2;return 'Ventes record !'}],['Remercier',`+8 % de CA`,()=>{c.ca*=1.08;return 'Joli coup de pub gratuit.'}]]],
   ['🕵️ Contrefaçons',`Des contrefaçons de ${nm} inondent le marché.`,[['Procès international',`−${fmt(M*0.4)}`,()=>{S.cash-=M*0.4;return 'Les contrefacteurs sont condamnés.'}],['Ignorer','−7 % de CA',()=>{c.ca*=0.93;return 'L’image de la marque en souffre.'}]]],
   ['🛍️ Ouverture à Dubaï',`${nm} peut ouvrir un flagship à Dubaï.`,[['Ouvrir',`−${fmt(M)} · +12 % de CA`,()=>{S.cash-=M;c.ca*=1.12;return 'Inauguration en grande pompe.'}],['Pas maintenant','',()=>'Tant pis.']]]],
  indus:[['✊ Grève à l’usine',`Les ouvriers de ${nm} bloquent les sites.`,[['Négocier une prime',`−${fmt(M*0.5)}`,()=>{S.cash-=M*0.5;return 'Accord signé.'}],['Faire intervenir des intérimaires','−4 réputation',()=>{mod({rep:-4});addEnemy('Le syndicat CGT-Métaux','les syndicats de ta société',55,40);return 'Les syndicats te déclarent la guerre.'}]]],
   ['💥 Accident industriel',`Un accident grave sur un site de ${nm}.`,[['Indemniser les victimes',`−${fmt(M*1.5)} · +2 réputation`,()=>{S.cash-=M*1.5;mod({rep:2});return 'Tu assumes. Respect.'}],['Minimiser','+10 soupçons',()=>{mod({heat:10,rep:-5});return 'Une enquête est ouverte.'}]]],
   ['📜 Gros contrat d’État',`L’État propose un énorme contrat à ${nm}.`,[['Signer','+20 % de CA',()=>{c.ca*=1.2;return 'Contrat signé !'}],['Utiliser tes relations pour un meilleur prix',inf()>=30?'+35 % de CA, +soupçons':'Il faut 30 d’influence',()=>{if(inf()<30){c.ca*=1.1;return 'Tes relations ne suffisent pas. Contrat signé quand même.'}c.ca*=1.35;mod({heat:5});return 'Contrat en or. Merci les amis.'}]]]],
  tech:[['🔓 Faille de sécurité',`Une faille expose les données des clients de ${nm}.`,[['Corriger et prévenir',`−${fmt(M*0.5)}`,()=>{S.cash-=M*0.5;return 'Crise gérée.'}],['Cacher la faille','40 % : −8 réputation',()=>{if(Math.random()<0.4){mod({rep:-8,heat:5});return 'Le scandale éclate.'}return 'Personne ne l’a vue.'}]]],
   ['🚀 Produit révolutionnaire',`Les ingénieurs de ${nm} ont une idée de génie.`,[['Investir',`−${fmt(M)} · +10 % de croissance pendant 1 an`,()=>{S.cash-=M;fx({g:0.1},12);return 'Le produit est en route.'}],['Prudence','',()=>'L’idée attendra.']]],
   ['⚖️ Procès antitrust',`Bruxelles accuse ${nm} d’abus de position dominante.`,[['Transiger',`−${fmt(M*1.2)}`,()=>{S.cash-=M*1.2;return 'Amende payée, dossier clos.'}],['Se battre','50 % : rien · 50 % : −'+fmt(M*3),()=>{if(Math.random()<0.5)return 'Tu gagnes en appel !';S.cash-=M*3;return 'Lourde amende.'}]]]],
  immo:[['🏗️ Opportunité foncière',`${nm} peut racheter un terrain en or.`,[['Acheter',`−${fmt(M*2)} · +15 % de loyers`,()=>{S.cash-=M*2;c.ca*=1.15;return 'Bonne affaire !'}],['Laisser passer','',()=>'Un concurrent l’achète.']]]],
  sport:[['🏆 Victoire !',`${nm} remporte une grande course !`,[['Fêter ça','+5 réputation, +10 % de CA',()=>{mod({rep:5,happy:5});c.ca*=1.1;return 'Champagne sur le podium !'}]]],['💥 Crash spectaculaire',`Un accident spectaculaire pour ${nm}.`,[['Reconstruire',`−${fmt(M*0.5)}`,()=>{S.cash-=M*0.5;return 'Prêt pour la prochaine course.'}]]]]};
 const G=[['💰 Offre de rachat',`Un fonds propose de racheter ${nm} pour ${fmt(coVal(c)*c.own*1.4)}.`,[['Accepter',`+${fmt(coVal(c)*c.own*1.4)}`,()=>{S.cash+=coVal(c)*c.own*1.4;S.holding.cos=S.holding.cos.filter(x=>x!==c);return 'Vendu avec une belle plus-value !'}],['Refuser','',()=>'Pas à vendre.']]],
  ...(c.ceo&&c.ceo.type==='pro'?[['🤑 Ton dirigeant veut une augmentation',`${c.ceo.n} (${nm}) réclame +30 %.`,[['Accepter',`+30 % de salaire`,()=>{c.ceo.sal=Math.round(c.ceo.sal*1.3);return 'Il reste motivé.'}],['Refuser','Il risque de partir',()=>{if(Math.random()<0.5){const n=c.ceo.n;c.ceo=null;return `${n} démissionne. Trouve vite un remplaçant.`}return 'Il reste… en grognant.'}]]]]:[])];
 const list=(T[D.cat]||[]).concat(G);const [t,x,chs]=pick(list);
 return {title:t,rt:t,text:`<p>${x}</p><p class="muted">${D.n}</p>`,choices:chs.map(([l,sub,f])=>({l,sub,f}))}}

// ================= CLUB DE FOOT =================
const LIGUE1=[['Paris Saint-Germain',86],['Olympique de Marseille',79],['AS Monaco',77],['LOSC Lille',76],['Olympique lyonnais',76],['RC Lens',73],['OGC Nice',72],['Stade rennais',72],['RC Strasbourg',72],['Toulouse FC',68],['Stade brestois',68],['FC Nantes',67],['Paris FC',66],['AJ Auxerre',64],['Angers SCO',63],['Le Havre AC',63],['FC Lorient',62]];
const LIGUE2=[['AS Saint-Étienne',67],['Montpellier HSC',66],['Stade de Reims',66],['FC Metz',64],['ESTAC Troyes',62],['EA Guingamp',62],['Clermont Foot',61],['Grenoble Foot 38',60],['SC Bastia',60],['Amiens SC',60],['Red Star FC',59],['USL Dunkerque',59],['Pau FC',59],['Annecy FC',58],['Stade lavallois',58],['Rodez AF',58],['Le Mans FC',57]];
const CL_OPP=['Real Madrid','FC Barcelone','Bayern Munich','Manchester City','Liverpool FC','Juventus','Inter Milan','Borussia Dortmund','Arsenal FC','Chelsea FC','Ajax Amsterdam','Benfica'];
const POS=['GB','DEF','DEF','DEF','DEF','MIL','MIL','MIL','ATT','ATT','ATT','GB','DEF','MIL','MIL','ATT','DEF','ATT'];
function genPlayer(lo,hi,pos,age){const ovr=RI(lo,hi),a=age||RI(19,32);return {id:uid(),n:`${pick(MALE.concat(['Kylian','Ousmane','Antoine','Moussa','Théo','Wissam','Aurélien','Bradley','Randal','Youssouf']))} ${pick(NOMS.concat(['Diallo','Camara','Traoré','Mendy','Kanté','Silva','Kovac','Müller']))}`,pos:pos||pick(['DEF','MIL','ATT']),ovr,age:a,pot:Math.min(95,ovr+(a<23?RI(3,12):0)),inj:0}}
function pVal(p){return Math.round(Math.pow(Math.max(1,p.ovr-50)/10,3.2)*1.2e6*(p.age<24?1.4:p.age>30?0.6:1)/1e5)*1e5}
function pSal(p){return Math.round(Math.pow(Math.max(1,p.ovr-50)/10,2.6)*180000/1000)*1000}
function newClub(o){const sur=(o||S).family?(o||S).family.sur:'Gaulois';return {name:`FC ${sur}`,squad:POS.map(pos=>genPlayer(60,72,pos)),div:1,table:null,season:null,cl:false,clStage:null,trophies:{l1:0,cl:0,cup:0},log:[],caBonus:0}}
function clubName(c){return c.club.name}
function clubStr(c){const sq=c.club.squad.filter(p=>!p.inj).sort((a,b)=>b.ovr-a.ovr).slice(0,11);const avg=sq.reduce((s,p)=>s+p.ovr,0)/Math.max(1,sq.length);return avg+(ceoComp(c)-50)/10-(sq.length<11?(11-sq.length)*3:0)}
function clubWages(c){return c.club.squad.reduce((s,p)=>s+pSal(p),0)}
function clubVal(c){return c.club.squad.reduce((s,p)=>s+pVal(p),0)*0.8+c.ca*0.6+c.club.trophies.l1*15e6+c.club.trophies.cl*80e6}
function leagueTeams(c){return (c.club.div===1?LIGUE1:LIGUE2)}
function seasonStart(c){const cl=c.club;cl.table={};leagueTeams(c).forEach(([n])=>cl.table[n]=0);cl.table[cl.name]=0;cl.played=0;cl.season=curDate().getUTCFullYear();cl.lastRes=''}
function clubRankTxt(c){const cl=c.club;if(!cl.table)return `${cl.div===1?'Ligue 1':'Ligue 2'} · avant-saison`;return `${clubRank(c)}e de ${cl.div===1?'Ligue 1':'Ligue 2'}`}
function clubRank(c){const t=c.club.table;return 1+Object.entries(t).filter(([n,p])=>p>t[c.club.name]).length}
function matchP(a,b){return 1/(1+Math.exp(-(a-b)/5))}
function clubMonth(c,imp){const cl=c.club,mo=curDate().getUTCMonth(),inSeason=[7,8,9,10,11,0,1,2,3,4].includes(mo);
 cl.squad.forEach(p=>{if(p.inj>0)p.inj-=cl.med?2:1;if(p.inj<0)p.inj=0});
 if(mo===7&&(!cl.table||cl.season!==curDate().getUTCFullYear()))seasonStart(c);
 let prize=0;
 if(inSeason&&cl.table){const s=clubStr(c),teams=leagueTeams(c);let w=0,d=0,l=0;
  for(let i=0;i<3.4;i++){if(Math.random()>0.4+(i<3?0.6:0))continue;const opp=pick(teams);const pw=matchP(s,opp[1]);const r=Math.random();if(r<pw*0.78){w++;cl.table[cl.name]+=3}else if(r<pw*0.78+0.24){d++;cl.table[cl.name]+=1}else l++}
  teams.forEach(([n,st])=>{for(let i=0;i<3.4;i++){if(Math.random()>0.4+(i<3?0.6:0))continue;const pw=matchP(st,(s+teams.reduce((x,t)=>x+t[1],0)/teams.length)/2);const r=Math.random();cl.table[n]+=r<pw*0.78?3:r<pw*0.78+0.24?1:0}});
  cl.played+=w+d+l;cl.lastRes=`${w}V ${d}N ${l}D`;
  if(Math.random()<0.08){const p=pick(cl.squad);p.inj=RI(1,4);imp.push(`🤕 ${p.n} (${p.ovr}) est blessé pour ${p.inj} mois.`)}
  // Ligue des champions
  if(cl.cl){if(mo===11&&cl.clStage==='groupes'){if(Math.random()<matchP(s,80)+0.1){cl.clStage='8e';prize+=15e6;imp.push(`⭐ ${cl.name} se qualifie pour les 8es de finale de la Ligue des champions ! (+15 M€)`)}else{cl.cl=false;imp.push(`⭐ ${cl.name} est éliminé en phase de groupes de la Ligue des champions.`)}}
   if([1,2,3,4].includes(mo)&&cl.clStage&&cl.clStage!=='groupes'){const st={1:'8e',2:'quart',3:'demi',4:'finale'}[mo];if(cl.clStage===st)openModal(clMatchModal(c.id,st))}}}
 if(mo===5&&cl.table&&cl.season===curDate().getUTCFullYear()-1)seasonEnd(c,imp);
 const ca=c.ca*(1+cl.caBonus)*(cl.div===2?0.6:1)*(1+(activeSyns().find(x=>x.on==='sport')?0.15:0));
 return ca/12*0.7-clubWages(c)/12+prize}
function seasonEnd(c,imp){const cl=c.club,r=clubRank(c),n=Object.keys(cl.table).length;let t=`🏁 Fin de saison : ${cl.name} termine <b>${r}e</b> de ${cl.div===1?'Ligue 1':'Ligue 2'}.`;
 if(cl.div===1){if(r===1){cl.trophies.l1++;c.ca*=1.15;mod({rep:8,happy:12});stat('champion');t+=' 🏆 CHAMPIONS DE FRANCE !';pushNews(`${cl.name} est champion de France !`,'big')}
  if(r<=3){cl.cl=true;cl.clStage='groupes';c.ca*=1.05;t+=' ⭐ Qualifié pour la Ligue des champions !'}else cl.cl=false;
  if(r>=n-2){cl.div=2;cl.cl=false;mod({rep:-5,happy:-10});t+=' 😱 Relégué en Ligue 2…'}}
 else if(r<=3){cl.div=1;mod({rep:4,happy:8});t+=' 🎉 Promu en Ligue 1 !';stat('promu')}
 imp.push(t);cl.log.unshift(`${cl.season}-${cl.season+1} : ${r}e ${cl.div===1&&r>=n-2?'(relégué)':''}`);
 // vieillissement et formation
 cl.squad.forEach(p=>{p.age++;if(p.age<24)p.ovr=Math.min(p.pot,p.ovr+RI(1,5));else if(p.age<=29)p.ovr+=RI(-1,1);else p.ovr-=RI(0,3)});
 const ret=cl.squad.filter(p=>p.age>=36);if(ret.length)imp.push(`👋 Retraite de ${ret.map(p=>p.n).join(', ')}.`);cl.squad=cl.squad.filter(p=>p.age<36);
 if(cl.academy){const y=genPlayer(58,72,null,17);y.pot=RI(75,93);cl.squad.push(y);imp.push(`🎓 Le centre de formation sort un jeune talent : ${y.n} (${y.ovr}, potentiel ${y.pot}).`)}
 while(cl.squad.length<14)cl.squad.push(genPlayer(55,62));cl.table=null}
function clMatchModal(id,stage){const c=S.holding.cos.find(x=>x.id===id);if(!c)return null;const cl=c.club,opp=pick(CL_OPP),os=R(80,88)+({'8e':0,quart:1,demi:2,finale:3}[stage]||0),s=clubStr(c);const nm={'8e':'8e de finale','quart':'quart de finale','demi':'demi-finale','finale':'FINALE'}[stage];
 const play=(mod_,vr)=>{const p=clamp(matchP(s,os)+mod_+gauss()*vr,0.03,0.97);if(Math.random()<p){const nx={'8e':'quart','quart':'demi','demi':'finale','finale':null}[stage],pr={'8e':10e6,'quart':15e6,'demi':20e6,'finale':40e6}[stage];S.cash+=pr*c.own;
   if(!nx){cl.trophies.cl++;cl.cl=false;cl.clStage=null;c.ca*=1.25;mod({rep:15,happy:20});stat('cl');pushNews(`${cl.name} remporte la Ligue des champions !!!`,'big');return `🏆🏆🏆 ${cl.name} REMPORTE LA LIGUE DES CHAMPIONS face à ${opp} ! +${fmt(pr)} de prime. Le pays est en fête !`}
   cl.clStage=nx;return `✅ Victoire contre ${opp} ! ${cl.name} passe en ${nx==='finale'?'finale':nx==='demi'?'demi-finale':'quart de finale'}. Prime : ${fmt(pr*c.own)}.`}
  cl.cl=false;cl.clStage=null;mod({happy:-5});return `❌ ${cl.name} est éliminé par ${opp} en ${nm}.`};
 return {title:`⭐ Ligue des champions — ${nm}`,rt:'Résultat',text:`<p>${cl.name} (force ${Math.round(s)}) affronte <b>${opp}</b> (force ${Math.round(os)}).</p><p>Quelle consigne donnes-tu à l’entraîneur ?</p>`,choices:[
  {l:'⚔️ Tout pour l’attaque',sub:'Plus de risque, plus de chances de miracle',f:()=>play(0,0.2)},
  {l:'⚖️ Jeu équilibré',f:()=>play(0.03,0.05)},
  {l:'🧱 Bus devant le but',sub:'Solide mais prévisible',f:()=>play(0,0.02)}]}}
function clubEvent(c){const cl=c.club,star=cl.squad.slice().sort((a,b)=>b.ovr-a.ovr)[0],mo=curDate().getUTCMonth();
 const E=[[`💰 Offre pour ${star.n}`,`Un grand club étranger propose ${fmt(pVal(star)*1.5)} pour ta star ${star.n} (${star.ovr}).`,[['Vendre',`+${fmt(pVal(star)*1.5)}`,()=>{S.cash+=pVal(star)*1.5*c.own;cl.squad=cl.squad.filter(p=>p!==star);mod({happy:-3});return `${star.n} part. Les supporters sont furieux.`}],['Refuser','La star reste',()=>{return `${star.n} reste. Les supporters chantent ton nom.`}]]],
  [`😡 Supporters en colère`,`Après de mauvais résultats, les supporters de ${cl.name} manifestent devant le stade.`,[['Virer l’entraîneur','Le dirigeant actuel est renvoyé',()=>{c.ceo=null;return 'Entraîneur viré. Nomme vite un remplaçant !'}],['Promettre un recrutement de star','−3 réputation si tu ne recrutes pas',()=>{mod({rep:-1});return 'Les supporters attendent le mercato…'}]]],
  [`📺 Droits TV`,`La ligue renégocie les droits TV. Ton club peut voter pour une répartition plus favorable aux gros clubs.`,[['Voter pour',`+${fmt(c.ca*0.05)}`,()=>{S.cash+=c.ca*0.05*c.own;return 'Jackpot.'}],['Voter contre','+2 réputation',()=>{mod({rep:2});return 'Les petits clubs t’aiment.'}]]],
  [`🌍 Tournée en Asie`,`Ton club est invité pour une tournée de matchs amicaux en Asie.`,[['Partir',`+${fmt(c.ca*0.04)}, risque de blessure`,()=>{S.cash+=c.ca*0.04*c.own;if(Math.random()<0.3){star.inj=2;return `Belle recette… mais ${star.n} se blesse.`}return 'Belle recette et des milliers de nouveaux fans.'}],['Rester s’entraîner','+1 de force (préparation)',()=>{cl.squad.forEach(p=>{if(Math.random()<0.3)p.ovr++});return 'Préparation intensive.'}]]]];
 const [t,x,chs]=pick(E);return {title:t,rt:t,text:`<p>${x}</p>`,choices:chs.map(([l,sub,f])=>({l,sub,f}))}}
function isMercato(){return [0,6,7].includes(curDate().getUTCMonth())}
function clubModal(id){const c=S.holding.cos.find(x=>x.id===id);if(!c)return null;const cl=c.club;const sq=cl.squad.slice().sort((a,b)=>b.ovr-a.ovr);
 const tbl=cl.table?Object.entries(cl.table).sort((a,b)=>b[1]-a[1]):null;const r=cl.table?clubRank(c):null;
 return {title:`⚽ ${esc(cl.name)}`,rt:cl.name,text:`<div class="grid2"><div><span>Force de l’équipe</span><br><b>${Math.round(clubStr(c))}</b></div><div><span>Championnat</span><br><b>${clubRankTxt(c)}</b></div><div><span>Masse salariale</span><br><b>${fmt(clubWages(c))}/an</b></div><div><span>Trophées</span><br><b>🏆${cl.trophies.l1} ⭐${cl.trophies.cl}</b></div></div>
 ${cl.lastRes?`<p class="muted">Dernier mois : ${cl.lastRes}${cl.cl?` · ⭐ Ligue des champions (${cl.clStage==='groupes'?'phase de groupes':cl.clStage})`:''}</p>`:''}
 ${tbl?`<p class="muted" style="margin-top:6px">Classement</p>${tbl.slice(0,5).map(([n,p],i)=>`<div class="log">${i+1}. ${n===cl.name?`<b>${esc(n)}</b>`:esc(n)} — ${p} pts</div>`).join('')}${r>5?`<div class="log">… ${r}. <b>${esc(cl.name)}</b> — ${cl.table[cl.name]} pts</div>`:''}`:'<p class="muted">La saison commence en août.</p>'}
 <p class="muted" style="margin-top:6px">Effectif (${sq.length} joueurs)</p>${sq.slice(0,14).map(p=>`<div class="log">${p.pos} · <b>${esc(p.n)}</b> · ${p.ovr}${p.age<24?` (pot. ${p.pot})`:''} · ${p.age} ans${p.inj?` · 🤕 ${p.inj} mois`:''}</div>`).join('')}
 ${cl.log.length?`<p class="muted" style="margin-top:6px">Historique : ${cl.log.slice(0,4).join(' · ')}</p>`:''}`,choices:[
  {l:'🛒 Recruter un joueur',sub:isMercato()?'Mercato ouvert !':'Mercato fermé (ouvert en janvier, juillet et août)',dis:!isMercato(),f:()=>transferModal(c.id)},
  {l:'💸 Vendre un joueur',sub:isMercato()?'':'Mercato fermé',dis:!isMercato(),f:()=>sellPlayerModal(c.id)},
  {l:'✏️ Renommer le club',f:()=>({title:'✏️ Nom du club',text:`<div style="display:flex;gap:6px;align-items:center"><input type="text" id="clubname" style="flex:1" value="${esc(cl.name)}" maxlength="28">${diceBtn('clubname','club')}</div>`,choices:[{l:'Valider',f:()=>{const v=(($('#clubname')||{}).value||'').trim();if(v)cl.name=v.slice(0,28);return clubModal(c.id)}},{l:'Retour',f:()=>clubModal(c.id)}]})},
  {l:'↩️ Retour à la fiche',f:()=>companyModal(c.id)},{l:'Fermer'}]}}
function transferModal(id){const c=S.holding.cos.find(x=>x.id===id),cl=c.club;const t=[genPlayer(68,76,null,RI(21,30)),genPlayer(74,82,null,RI(22,31)),genPlayer(80,88,null,RI(23,31)),genPlayer(86,93,null,RI(24,30)),genPlayer(64,72,null,RI(18,20))];
 return {title:'🛒 Mercato',rt:'Transfert',text:`<p>Tu paies avec ton cash perso (${fmt(S.cash)}). Le salaire s’ajoute à la masse salariale du club.</p>`,choices:t.map(p=>{const pr=Math.round(pVal(p)*R(1,1.3)/1e5)*1e5;return {l:`${p.pos} ${p.n} — ${p.ovr}${p.age<21?` (pot. ${p.pot})`:''}, ${p.age} ans`,sub:`${fmt(pr)} · salaire ${fmt(pSal(p))}/an`,dis:S.cash<pr,f:()=>{if(Math.random()<0.2&&p.ovr>=85)return `${p.n} préfère signer au Paris Saint-Germain. Raté !`;S.cash-=pr;cl.squad.push(p);if(cl.squad.length>24){const w=cl.squad.slice().sort((a,b)=>a.ovr-b.ovr)[0];cl.squad=cl.squad.filter(x=>x!==w)}mod({happy:3,rep:p.ovr>=88?3:0});stat('transfers');if(p.ovr>=90)stat('galactique');return `✍️ ${p.n} (${p.ovr}) signe à ${cl.name} pour ${fmt(pr)} ! Force de l’équipe : ${Math.round(clubStr(c))}.`}}}).concat([{l:'Retour',f:()=>clubModal(c.id)}])}}
function sellPlayerModal(id){const c=S.holding.cos.find(x=>x.id===id),cl=c.club;
 return {title:'💸 Vendre un joueur',rt:'Transfert',text:'<p>Choisis le joueur à vendre :</p>',choices:cl.squad.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,12).map(p=>({l:`${p.pos} ${p.n} — ${p.ovr}, ${p.age} ans`,sub:`≈ ${fmt(pVal(p)*0.9)}`,dis:cl.squad.length<=12,f:()=>{const v=pVal(p)*R(0.75,1.1);S.cash+=v*c.own;cl.squad=cl.squad.filter(x=>x!==p);return `${p.n} est vendu ${fmt(v)}.`}})).concat([{l:'Retour',f:()=>clubModal(c.id)}])}}
