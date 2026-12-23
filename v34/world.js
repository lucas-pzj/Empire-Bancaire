// ================= UN MONDE VIVANT : ÉCONOMIE, POLITIQUE, PERSONNALITÉS, ÉPOQUES, CYGNES NOIRS, MÉDIAS =================
const SECS=['luxe','energie','tech','agro','transport','immo','sante','defense','banque','crypto','or','petrole','ble','oblig'];
const ERAS=[
 {k:'ia',n:'🤖 L’ère de l’IA',d:'La tech s’envole, les banques en ligne cartonnent.',sec:{tech:0.012,banque:0.002},types:{neo:1.3,crypto:1.1},g:0.003},
 {k:'crypto',n:'🪙 L’âge d’or des cryptos',d:'Tout le monde veut du Bitcoin.',sec:{crypto:0.04,tech:0.005},types:{crypto:1.8,neo:1.2,influ:1.3},g:0.001},
 {k:'vert',n:'🌱 La grande transition verte',d:'Le pétrole recule, la finance verte explose.',sec:{energie:-0.008,petrole:-0.01,tech:0.004},types:{verte:1.6,detail:1.05},g:0.002},
 {k:'stag',n:'🐌 La grande stagnation',d:'Croissance molle, épargnants frileux.',sec:{luxe:-0.004,tech:-0.004,immo:-0.003,or:0.008},types:{detail:0.9,neo:0.85,pro:0.85},g:-0.006},
 {k:'infl',n:'🔥 Le retour de l’inflation',d:'Les prix flambent, l’or et les matières premières aussi.',sec:{or:0.01,petrole:0.012,ble:0.01,oblig:-0.004,immo:-0.004},types:{immo:0.8,mutualiste:1.1},g:-0.002,infl:0.002},
 {k:'espace',n:'🚀 La ruée vers l’espace',d:'Satellites, fusées, tourisme spatial.',sec:{tech:0.008,defense:0.008,transport:0.006},types:{affaires:1.3},g:0.003},
 {k:'froide',n:'🧊 La nouvelle guerre froide',d:'Tensions mondiales, budgets militaires record.',sec:{defense:0.015,energie:0.006,luxe:-0.005},types:{offshore:1.3,discrete:1.4},g:-0.002},
 {k:'folles',n:'💎 Les nouvelles années folles',d:'Euphorie, luxe, fêtes et grosses fortunes.',sec:{luxe:0.012,immo:0.006,transport:0.006},types:{luxe:1.5,privee:1.3,foot:1.3},g:0.005},
 {k:'quant',n:'⚛️ La révolution quantique',d:'Les ordinateurs quantiques bouleversent la finance.',sec:{tech:0.015,banque:-0.004,crypto:-0.01},types:{neo:1.2,affaires:1.2},g:0.003},
 {k:'demo',n:'👵 Le choc démographique',d:'Une population qui vieillit : santé et épargne en tête.',sec:{sante:0.01,immo:-0.003},types:{mutualiste:1.25,privee:1.15,detail:0.92},g:-0.003}];
const TRENDS=[['📱 Les jeunes ne jurent que par les néobanques',{neo:1.4}],['🥇 Ruée sur l’or',{},{or:0.03}],['🌱 Boycott des banques polluantes',{verte:1.6},{energie:-0.02}],['⚽ Les footballeurs placent tout chez les banques spécialisées',{foot:1.6}],['🤳 TikTok veut des comptes bancaires',{influ:1.7,neo:1.1}],['😨 Méfiance envers les banques en ligne',{neo:0.65}],['🏠 Ruée sur l’immobilier',{immo:1.4},{immo:0.02}],['🎩 La vogue du luxe discret',{privee:1.3,luxe:1.3},{luxe:0.015}],['🚨 Peur des crypto-arnaques',{crypto:0.55},{crypto:-0.12}],['🐷 Les Français épargnent comme jamais',{detail:1.2,mutualiste:1.2}],['🏭 Boom des créations d’entreprises',{pro:1.35}],['🕶️ Mode de l’évasion fiscale',{offshore:1.4,discrete:1.3}],['🧠 Folie des IA boursières',{neo:1.15},{tech:0.03}],['🌾 Retour à la terre',{mutualiste:1.35},{ble:0.02}]];
const LAWS={
 taxbanque:{n:'Taxe exceptionnelle sur les banques',d:'Impôt des banques +40 %',m:{is:1.4}},
 baisseis:{n:'Baisse de l’impôt sur les sociétés',d:'Impôt des banques −20 %',m:{is:0.8}},
 isf:{n:'Retour de l’ISF',d:'Impôt sur la fortune ×1,8',m:{ifi:1.8}},
 ifibas:{n:'Suppression de l’impôt sur la fortune',d:'Impôt sur la fortune ÷3',m:{ifi:0.33}},
 flat:{n:'Flat tax allégée',d:'Impôt sur les plus-values −40 %',m:{pfu:0.6}},
 pfuhaut:{n:'Taxation du capital renforcée',d:'Impôt sur les plus-values +50 %',m:{pfu:1.5}},
 dereg:{n:'Dérégulation bancaire',d:'+10 % de nouveaux clients, soupçons qui baissent plus vite',m:{inflow:1.1,heat:0.6}},
 regstrict:{n:'Surveillance bancaire renforcée',d:'Soupçons qui montent, −5 % de nouveaux clients',m:{heat:1.5,inflow:0.95}},
 capbonus:{n:'Plafonnement des salaires des patrons',d:'Salaire de PDG limité à 450 k€',m:{salcap:450000}},
 livret:{n:'Livret A à 5 %',d:'Les épargnants boudent les banques (−10 % de clients)',m:{inflow:0.9}},
 relance:{n:'Grand plan de relance',d:'Croissance +0,4 point',m:{growth:0.004}},
 austerite:{n:'Plan d’austérité',d:'Croissance −0,4 point',m:{growth:-0.004}},
 cryptoban:{n:'Interdiction des cryptomonnaies',d:'Les banques crypto s’effondrent',m:{t_crypto:0.3}},
 cryptook:{n:'Le Bitcoin devient monnaie légale',d:'Les banques crypto explosent',m:{t_crypto:1.7}},
 climat:{n:'Loi climat pour la finance',d:'Banques vertes ×1,5, pétrole pénalisé',m:{t_verte:1.5}},
 secret:{n:'Fin du secret bancaire',d:'Banques offshore et discrètes pénalisées',m:{t_offshore:0.6,t_discrete:0.6}}};
const PROGS={'Parti du Progrès':['taxbanque','isf','capbonus','relance','pfuhaut'],'Union de la Droite Moderne':['baisseis','flat','dereg','ifibas','austerite'],'Les Écologistes Unis':['climat','regstrict','isf','secret'],'Rassemblement Populaire':['taxbanque','cryptoban','livret','capbonus','secret']};
const RICH0=[['Élena Voss','🇺🇸','tech',3.1e11,58],['Bernard Valcourt','🇫🇷','luxe',1.8e11,76],['Chen Wei','🇨🇳','tech',1.4e11,52],['Rafael Monteiro','🇧🇷','agro',6e10,64],['Sophie Arnaud','🇫🇷','luxe',9e10,48],['Viktor Orlov','🇷🇺','petrole',4e10,61],['Aiko Tanaka','🇯🇵','transport',3.5e10,70],['Omar Al-Fahd','🇸🇦','petrole',1.1e11,55],['Jack Harlow','🇺🇸','banque',8e10,67],['Lars Eriksen','🇩🇪','energie',3e10,59],['Priya Raman','🇮🇳','tech',7e10,45],['Henri de La Tour','🇫🇷','immo',2.5e10,81],['Mia Kowalski','🇺🇸','crypto',4.5e10,34],['Diego Navarro','🇪🇸','transport',2e10,63],['Grace Okafor','🇳🇬','banque',1.5e10,57],['Thomas Keller','🇨🇭','sante',3.2e10,69],['Isabella Conti','🇮🇹','luxe',2.8e10,50],['Kenji Mori','🇯🇵','tech',5.5e10,47],['Amira Haddad','🇦🇪','immo',2.2e10,44],['Paul Lefranc','🇫🇷','defense',1.8e10,72]];
const NPC_ROLES=[['eco','🏛️ Ministre de l’Économie'],['pres','🇫🇷 Président de la République'],['bdf','🏦 Gouverneur de la Banque de France'],['jour','🕵️ Journaliste d’investigation'],['jour','📰 Éditorialiste économique'],['infl','📱 Influenceur finance'],['synd','✊ Syndicaliste'],['proc','⚖️ Procureur financier'],['lobby','🤝 Lobbyiste'],['activ','🦈 Patron d’un fonds activiste'],['rich','💎 Milliardaire'],['rich','💎 Milliardaire']];
const SWANS=[
 {k:'pandemie',n:'🦠 Pandémie mondiale',x:'Un virus inconnu paralyse la planète. Confinements partout.',sec:{luxe:-0.25,transport:-0.35,tech:0.12,sante:0.3,immo:-0.1,banque:-0.2,petrole:-0.3},g:-0.04,u:0.03,bank:0.6},
 {k:'guerre',n:'⚔️ Conflit majeur en Europe de l’Est',x:'Les marchés plongent, l’énergie flambe, les budgets militaires explosent.',sec:{defense:0.35,energie:0.25,petrole:0.4,luxe:-0.2,transport:-0.15,ble:0.3,banque:-0.1},g:-0.015,u:0.01,bank:0.85},
 {k:'cyber',n:'💻 Cyberattaque mondiale',x:'Un virus informatique paralyse les banques du monde entier pendant trois jours.',sec:{banque:-0.2,crypto:-0.35,tech:-0.1},g:-0.005,bank:0.7},
 {k:'agi',n:'🧠 Une IA dépasse l’intelligence humaine',x:'Un laboratoire annonce une IA générale. Euphorie et panique sur l’emploi.',sec:{tech:0.6,banque:-0.05,transport:-0.05},g:0.01,u:0.02,era:'ia',bank:1},
 {k:'fusion',n:'⚡ Fusion nucléaire maîtrisée',x:'L’énergie illimitée devient réalité.',sec:{energie:-0.3,petrole:-0.45,tech:0.2,transport:0.1},g:0.015,era:'vert',bank:1.05},
 {k:'cryptokrach',n:'🪙 Effondrement des cryptos',x:'Une plateforme géante disparaît avec les fonds de ses clients.',sec:{crypto:-0.75,tech:-0.08},types:{crypto:0.4},bank:1},
 {k:'defaut',n:'💸 Un grand pays fait défaut sur sa dette',x:'Contagion : les obligations s’effondrent, les banques tremblent.',sec:{oblig:-0.15,banque:-0.3,or:0.2},g:-0.02,u:0.015,bank:0.7},
 {k:'solaire',n:'☀️ Tempête solaire géante',x:'Satellites et réseaux électriques en panne pendant des semaines.',sec:{tech:-0.3,transport:-0.15,energie:0.1},g:-0.01,bank:0.75},
 {k:'or',n:'⛏️ Gisement d’or géant découvert',x:'Une montagne d’or en Antarctique : le prix de l’or s’écroule.',sec:{or:-0.4},bank:1},
 {k:'scandale',n:'🏦 Scandale bancaire mondial',x:'Des fraudes massives découvertes dans les plus grandes banques.',sec:{banque:-0.3},law:'regstrict',bank:0.8},
 {k:'chine',n:'🏗️ Krach immobilier chinois',x:'Les promoteurs chinois s’effondrent en chaîne.',sec:{immo:-0.3,luxe:-0.15,petrole:-0.1},g:-0.01,bank:0.9},
 {k:'paix',n:'🕊️ Accord de paix historique',x:'Les grandes puissances signent un traité de paix mondial.',sec:{luxe:0.1,transport:0.12,tech:0.08,defense:-0.25,banque:0.08},g:0.01,bank:1.1},
 {k:'bulleia',n:'🫧 La bulle de l’IA éclate',x:'Les géants de la tech perdent la moitié de leur valeur.',sec:{tech:-0.5,banque:-0.08},g:-0.01,era:'stag',bank:0.9},
 {k:'meteo',n:'🌪️ Catastrophes climatiques en série',x:'Ouragans, inondations, sécheresses : les assureurs paient des fortunes.',sec:{ble:0.35,immo:-0.1,energie:0.05},g:-0.008,bank:0.9},
 {k:'eldorado',n:'🚀 Premier hôtel sur la Lune',x:'Le tourisme spatial devient réalité.',sec:{transport:0.25,tech:0.15,defense:0.1},era:'espace',bank:1.05}];

function ensureWorld(o){o.eco??={growth:0.012,unemp:0.074,conf:55,gov:{party:pick(Object.keys(PROGS)),since:o.week||0},laws:{},nextElec:2027,shock:0,shockW:0};
 o.era??={k:'ia',until:(o.week||0)+52*RI(5,8),since:o.week||0};o.trend??=null;o.opinion??=0;o.paper??=null;o.mhead??=[];o.chron??=[];
 o.rich??=RICH0.map(([n,f,src,w,age])=>({id:uid(),n,f,src,w:w*R(0.85,1.15),age}));
 o.npcs??=NPC_ROLES.map(([r,t])=>({id:uid(),n:`${Math.random()<0.5?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`,r,t,att:RI(-15,25),pow:RI(30,90),mem:[]}));
 (o.rivals||[]).forEach(r=>{r.strat??=pick(['agressive','prudente','innovante','lowcost'])})}
// ---- Modificateurs ----
function lawMod(k){const L=S.eco?S.eco.laws:{};let v=k==='growth'?0:1;Object.keys(L).forEach(id=>{const m=LAWS[id]&&LAWS[id].m[k];if(m==null)return;if(k==='growth')v+=m;else if(k==='salcap')v=Math.min(v===1?1e12:v,m);else v*=m});return k==='salcap'&&v===1?1e12:v}
function eraNow(){return ERAS.find(e=>e.k===(S.era&&S.era.k))||ERAS[0]}
function typeMult(t){let m=(eraNow().types||{})[t]||1;if(S.trend&&S.trend.w>S.week){const T=TRENDS[S.trend.i];m*=(T[1]||{})[t]||1}m*=lawMod('t_'+t);return m}
function ecoMult(){const e=S.eco;if(!e)return 1;return clamp(1+e.growth*4-(e.unemp-0.07)*3+(S.opinion||0)/600,0.55,1.35)}
function chron(t){S.chron.unshift({y:curDate().getUTCFullYear(),d:dateStr(),t});if(S.chron.length>200)S.chron.pop()}
function head(t,w){S.mhead.push({t,w:w||1})}
// ---- Mois ----
function worldMonth(imp){const e=S.eco,D=DIF(),d=curDate(),y=d.getUTCFullYear(),mo=d.getUTCMonth(),chaos=1.4*D.crisis;
 // économie
 const era=eraNow();const tgt=0.012+(era.g||0)+lawMod('growth');e.shock*=0.9;e.growth=clamp(e.growth+(tgt-e.growth)*0.06+gauss()*0.0025+e.shock*0.1+(S.market.regime==='krach'?-0.002:S.market.regime==='bulle'?0.001:0),-0.08,0.08);
 e.unemp=clamp(e.unemp+(0.075-e.unemp)*0.03-(e.growth-0.012)*0.04+gauss()*0.0012+(e.unempShock||0)*0.1,0.035,0.22);e.unempShock=(e.unempShock||0)*0.9;e.conf=clamp(50+e.growth*1500-(e.unemp-0.07)*400+gauss()*3);
 if(era.infl)S.macro.infl=clamp(S.macro.infl+era.infl*0.3,0,0.12);
 // époque
 if(S.week>=S.era.until){const nx=(typeof nextEra==='function'?nextEra(S.era.k):pick(ERAS.filter(x=>x.k!==S.era.k)));S.era={k:nx.k,since:S.week,until:S.week+52*RI(4,9)};if(typeof onEraChange==='function')onEraChange(nx.k,imp);const t=`Le monde entre dans une nouvelle époque : ${nx.n}`;pushNews(t,'big');chron(t);head(t,5);imp.push(`🌍 <b>${nx.n}</b> — ${nx.d}`)}
 // tendance
 if((!S.trend||S.trend.w<=S.week)&&Math.random()<0.25){const i=RI(0,TRENDS.length-1);S.trend={i,w:S.week+RI(13,39)};const t=`Tendance : ${TRENDS[i][0].replace(/^\S+ /,'')}`;pushNews(t);head(t,2);imp.push(`📈 Nouvelle tendance : ${TRENDS[i][0]}`)}
 // dérives de marché (époque + tendance)
 const sd={};SECS.forEach(s=>sd[s]=(era.sec||{})[s]||0);if(S.trend&&S.trend.w>S.week){Object.entries(TRENDS[S.trend.i][2]||{}).forEach(([k,v])=>sd[k]+=v/3)}
 S.market.stocks.forEach(s=>{const m=MK[s.tk];if(!m)return;const x=sd[m.sec]||0;if(x){s.p*=1+x+gauss()*Math.abs(x)*0.3;s.hist[s.hist.length-1]=s.p}});
 // fortunes
 S.rich.forEach(r=>{const st=S.market.stocks.find(s=>MK[s.tk]&&MK[s.tk].sec===r.src);r.w*=Math.exp((st&&st.m0?Math.log(st.p/st.m0):0)*0.7+gauss()*0.03+(sd[r.src]||0))});
 if(mo===0){S.rich.forEach(r=>r.age++);const old=S.rich.filter(r=>r.age>80&&Math.random()<0.15);old.forEach(r=>{const h=`${pick(MALE.concat(FEMALE))} ${r.n.split(' ').slice(1).join(' ')}`;const t=`Décès du milliardaire ${r.n} à ${r.age} ans : ${h} hérite de sa fortune`;r.n=h;r.age=RI(30,55);r.w*=0.85;pushNews(t);chron(t)})}
 if(Math.random()<0.03*chaos){const src=pick(['tech','crypto','sante','energie','luxe']);const fl=pick(['🇺🇸','🇫🇷','🇨🇳','🇮🇳','🇬🇧','🇧🇷','🇩🇪','🇯🇵']),n=personName(FLAG2PPL[fl]||'fr');S.rich.push({id:uid(),n,f:fl,src,w:R(1.5e10,6e10),age:RI(26,45)});S.rich.sort((a,c)=>c.w-a.w);if(S.rich.length>25)S.rich.pop();const t=`${n} entre dans le classement des plus grandes fortunes (${src})`;pushNews(t);head(t,1)}
 const rk=richRank();if(rk&&rk<=25)stat('rich25');if(rk===1)stat('rich1');
 // élections nationales
 if(y>=e.nextElec&&mo===4&&!S.pol.mandat?.startsWith?.('pres'))nationalElection(imp);else if(y>=e.nextElec&&mo===4)e.nextElec=y+5;
 // lois surprises
 if(Math.random()<0.035*chaos){const prog=PROGS[e.gov.party]||[];const cand=Object.keys(LAWS).filter(k=>!e.laws[k]);const id=Math.random()<0.7&&prog.find(k=>!e.laws[k])||pick(cand);if(id){passLaw(id,imp)}}
 if(Math.random()<0.02*chaos){const act=Object.keys(e.laws);if(act.length){const id=pick(act);delete e.laws[id];const t=`Le Parlement abroge : « ${LAWS[id].n} »`;pushNews(t);head(t,2);imp.push('🏛️ '+t)}}
 // effets des lois
 if(S.bank){const cap=lawMod('salcap');if(S.bank.pdgSal>cap)S.bank.pdgSal=cap}const hm=lawMod('heat');if(hm!==1)S.heat=clamp(S.heat+(hm-1)*0.6);
 // opinion publique
 S.opinion=clamp((S.opinion||0)*0.95+(S.rep-50)*0.05-(S.heat>50?(S.heat-50)*0.06:0)+(S.phil&&S.phil.given>0?1:0)+gauss()*2,-100,100);
 // cygnes noirs
 if(Math.random()<0.045*chaos&&S.week-(S.lastSwan||-999)>26)blackSwan(imp);
 // personnalités & concurrents
 npcMonth(imp);rivalAI(imp);autoNews(imp);
 // journal du mois
 makePaper()}
const OPPO={isf:'ifibas',ifibas:'isf',baisseis:'taxbanque',taxbanque:'baisseis',flat:'pfuhaut',pfuhaut:'flat',cryptoban:'cryptook',cryptook:'cryptoban',regstrict:'dereg',dereg:'regstrict',relance:'austerite',austerite:'relance'};
function passLaw(id,imp){const L0=S.eco.laws;if(OPPO[id])delete L0[OPPO[id]];const ks=Object.keys(L0).sort((a,c)=>L0[a]-L0[c]);while(ks.length>=6)delete L0[ks.shift()];S.eco.laws[id]=S.week;const L=LAWS[id],t=`Nouvelle loi votée : « ${L.n} » (${L.d})`;pushNews(t,'big');head(t,4);chron(t);imp&&imp.push('🏛️ '+t);stat('lawsSeen')}
function nationalElection(imp){const e=S.eco,ps=Object.keys(PROGS),inc=e.gov.party;const w=ps.map(p=>p===inc?Math.max(0.1,(e.conf-30)/50):1+(e.unemp>0.09&&p==='Rassemblement Populaire'?1:0)+(S.pol.party===p?S.pol.inf/80:0));const tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,win=ps[0];for(let i=0;i<ps.length;i++){r-=w[i];if(r<=0){win=ps[i];break}}
 e.gov={party:win,since:S.week};e.nextElec=curDate().getUTCFullYear()+5;Object.keys(e.laws).forEach(id=>{if(!PROGS[win].includes(id)&&Math.random()<0.6)delete e.laws[id]});const nl=PROGS[win].filter(k=>!e.laws[k]);const nn=Math.min(nl.length,RI(1,3));for(let i=0;i<nn;i++)passLaw(nl.splice(RI(0,nl.length-1),1)[0]);
 const pres=S.npcs.find(n=>n.r==='pres'),eco=S.npcs.find(n=>n.r==='eco');[pres,eco].forEach(n=>{if(n){n.n=`${Math.random()<0.5?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`;n.att=RI(-20,20)+(S.pol.party===win?25:0);n.mem=[]}});
 const t=`Élection présidentielle : victoire de « ${win} »${win===inc?' (réélu)':''} ! ${pres?pres.n+' entre à l’Élysée.':''}`;pushNews(t,'big');head(t,6);chron(t);imp.push('🗳️ '+t);
 openModal({title:'🗳️ Élection présidentielle',text:`<p><b>${esc(win)}</b> remporte l’élection${win===inc?' et reste au pouvoir':''}.</p><p>Son programme : ${PROGS[win].map(k=>LAWS[k].n).join(' · ')}.</p><p class="muted">Les lois en vigueur sont dans l’onglet Marchés (Économie & politique).</p>`,choices:[{l:'Compris'}]})}
function blackSwan(imp){const W=pick(SWANS);S.lastSwan=S.week;const e=S.eco;
 S.market.stocks.forEach(s=>{const m=MK[s.tk];const x=m&&W.sec[m.sec];if(x){s.p*=Math.max(0.05,1+x*R(0.8,1.2));s.hist[s.hist.length-1]=s.p}});
 if(W.g)e.shock+=W.g;if(W.u)e.unempShock=(e.unempShock||0)+W.u;if(W.era&&Math.random()<0.6){S.era={k:W.era,since:S.week,until:S.week+52*RI(4,8)};if(typeof onEraChange==='function')onEraChange(W.era,imp)}if(W.law)passLaw(W.law,imp);if(W.types)S.trend={i:TRENDS.findIndex(t=>t[0].includes('crypto-arnaques')),w:S.week+39};
 if(W.sec.banque&&W.sec.banque<0)S.rivals.concat(S.wr).forEach(r=>setRVal(r,rVal(r)*(1+W.sec.banque*R(0.5,1.2))));
 S.rich.forEach(r=>{const x=W.sec[r.src];if(x)r.w*=Math.max(0.1,1+x)});
 const t=`${W.n} — ${W.x}`;pushNews(t,'big');head(W.n,10);chron(W.n);stat('swans');
 const b=S.bank,hit=b&&W.bank<1?1-W.bank:0,cost=b?Math.max(1e5,bankValue()*0.01):0;
 openModal({title:`⚠️ ${W.n}`,rt:W.n,text:`<p>${W.x}</p><p class="muted">Les marchés réagissent violemment. ${b?(hit?`Ta banque risque de perdre ${Math.round(hit*25)} % de ses clients.`:'Ta banque pourrait en profiter.'):''}</p>`,choices:[
  ...(b&&hit?[{l:'🛡️ Protéger ta banque',sub:`${fmt(cost)} · pertes divisées par 3`,dis:b.cash<cost,f:()=>{b.cash-=cost;b.lines.forEach(l=>l.clients*=1-hit*0.25/3);return 'Tes équipes ont tout anticipé : tu limites la casse.'}},{l:'🤞 Laisser passer',f:()=>{b.lines.forEach(l=>l.clients*=1-hit*0.25);addMod(W.n,{inflow:-hit},26);return 'La tempête frappe ta banque de plein fouet.'}}]:[]),
  ...(b&&!hit&&W.bank>1?[{l:'🚀 En profiter',f:()=>{addMod(W.n,{inflow:W.bank-1+0.1},26);return 'Ta banque surfe sur la vague.'}}]:[]),
  {l:'🎲 Parier sur la panique (10 % de ton cash)',sub:'Pile tu doubles, face tu perds tout',dis:S.cash<10000,f:()=>{const m=S.cash*0.1;if(Math.random()<0.5){S.cash+=m;stat('swanWin');return `Coup de génie : +${fmt(m)} !`}S.cash-=m;return `Raté : −${fmt(m)}.`}},
  ...(!b||!hit?[{l:'👀 Observer'}]:[])]})}
// ---- Personnalités ----
function npcMemo(n,t){n.mem.unshift(`${dateStr()} : ${t}`);if(n.mem.length>8)n.mem.pop()}
function npcMonth(imp){S.npcs.forEach(n=>n.att=clamp(n.att*0.98,-100,100));if(Math.random()>0.45)return;const n=pick(S.npcs),b=S.bank;
 const A={
  jour:()=>{if(S.heat>35&&n.att<25){openModal({title:`${n.t} : ${esc(n.n)} enquête sur toi`,rt:'Enquête',text:`<p>${esc(n.n)} prépare un article sur tes affaires. Ça risque de faire mal.</p>`,choices:[{l:'💰 Lui proposer une « exclusivité »',sub:'50 000 € · 50 % de chances',f:()=>{S.cash-=50000;if(Math.random()<0.5){n.att+=20;npcMemo(n,'a accepté ton exclusivité');return 'L’article devient un portrait flatteur.'}mod({heat:12,rep:-8});npcMemo(n,'a refusé ta tentative de corruption');return '« Tentative de corruption d’un journaliste » : c’est encore pire.'}},{l:'⚖️ Menacer d’un procès',f:()=>{n.att-=25;npcMemo(n,'menacé de procès par toi');if(Math.random()<0.5)return 'Le journal recule. L’article ne sort pas.';mod({rep:-6,heat:6});return 'L’article sort quand même, avec le récit de tes menaces.'}},{l:'🤷 Laisser publier',f:()=>{mod({rep:-5,heat:5});return 'L’article fait le tour des réseaux.'}}]});head(`${n.n} enquête sur ${S.name} ${S.family.sur}`,3)}else if(n.att>30){mod({rep:3});npcMemo(n,'portrait élogieux de toi');head(`Portrait : ${S.name} ${S.family.sur}, l’étoile montante de la finance`,2);imp.push(`📰 ${n.n} te consacre un portrait élogieux (+3 réputation).`)}else{const r=pick(S.rivals);if(r){setRVal(r,rVal(r)*0.95);const t=`${n.n} révèle des pratiques douteuses chez ${r.n}`;pushNews(t);head(t,2)}}},
  eco:()=>{if(n.att>35&&b){const s=Math.max(1e5,bankValue()*0.005);b.cash+=s;npcMemo(n,'t’a accordé une subvention');imp.push(`🏛️ ${n.n} (${n.t}) accorde une aide de ${fmt(s)} à ta banque.`)}else if(n.att<-30){npcMemo(n,'a lancé un contrôle fiscal contre toi');openModal({title:'🧾 Contrôle fiscal ciblé',text:`<p>${esc(n.n)} ne t’aime pas : le fisc débarque.</p>`,choices:[{l:'Payer le redressement',sub:fmt(Math.max(2e4,S.cash*0.04)),f:()=>{S.cash-=Math.max(2e4,S.cash*0.04);return 'Le fisc repart satisfait.'}}]})}else{const id=pick(Object.keys(LAWS).filter(k=>!S.eco.laws[k]));if(id&&Math.random()<0.3)passLaw(id,imp)}},
  pres:()=>{if(n.att>40){mod({rep:4});npcMemo(n,'t’a décoré de la Légion d’honneur');stat('legion');imp.push(`🎖️ ${n.n} te remet la Légion d’honneur !`)}else{const t=`${n.n} s’exprime sur l’économie : « ${pick(['Les banques doivent payer leur part','Nous allons libérer les énergies','Il faut moraliser la finance','La France est de retour'])} »`;pushNews(t);head(t,2)}},
  bdf:()=>{if(b&&S.heat>50){mod({heat:4});imp.push(`🏦 ${n.n} (Banque de France) demande un audit de ta banque.`)}else{const t=`${n.n} met en garde contre ${pick(['une bulle immobilière','l’excès de crédit','les cryptos','la dette publique'])}`;pushNews(t)}},
  infl:()=>{if(b){const up=n.att>=0;b.brand.notor=clamp(b.brand.notor+(up?8:-8));npcMemo(n,up?'a fait la pub de ta banque':'s’est moqué de ta banque');imp.push(up?`📱 ${n.n} vante ${b.name} à ses 3 millions d’abonnés (+notoriété).`:`📱 ${n.n} se moque de ${b.name} dans une vidéo virale (−notoriété).`)}else{const t=`${n.n} pousse ses abonnés vers ${pick(['les cryptos','l’or','les actions tech','les livrets'])}`;pushNews(t)}},
  synd:()=>{if(b&&b.emp&&b.emp.moral<45){b.emp.moral-=8;imp.push(`✊ ${n.n} appelle les salariés de ${b.name} à la mobilisation.`)}},
  proc:()=>{if(S.heat>65){mod({heat:5});const t=`Le procureur ${n.n} ouvre une enquête préliminaire visant ${S.name} ${S.family.sur}`;pushNews(t,'big');head(t,5);imp.push('⚖️ '+t)}},
  lobby:()=>{const id=pick(Object.keys(LAWS));const on=!!S.eco.laws[id];openModal({title:`🤝 ${esc(n.n)}, lobbyiste`,rt:'Lobbying',text:`<p>« Pour 500 000 €, je peux ${on?'faire abroger':'faire voter'} la loi <b>${LAWS[id].n}</b> (${LAWS[id].d}). »</p>`,choices:[{l:'💼 Payer',sub:'500 000 € · 45 % de réussite · soupçons +6',dis:S.cash<5e5,f:()=>{S.cash-=5e5;mod({heat:6});n.att+=10;if(Math.random()<0.45){if(on){delete S.eco.laws[id];pushNews(`Abrogation : ${LAWS[id].n}`)}else passLaw(id);stat('lobbyWin');return on?'La loi est abrogée !':'La loi est votée !'}return 'Le Parlement résiste. L’argent est perdu.'}},{l:'Refuser'}]})},
  activ:()=>{if(b&&b.listed&&b.own<0.5&&b.sat<55){b.sat-=10;imp.push(`🦈 ${n.n} attaque ta gestion dans la presse et exige plus de dividendes (satisfaction −10).`)}else{const r=pick(S.rivals.concat(S.wr));if(r){r.ev=`le fonds de ${n.n} entre au capital`;pushNews(`Le fonds de ${n.n} attaque ${r.n}`)}}},
  rich:()=>{const r=pick(S.rich);if(b&&b.listed&&Math.random()<0.3&&n.att>0){b.sent*=1.05;imp.push(`💎 ${n.n} achète des actions de ta banque : le cours grimpe.`)}else if(Math.random()<0.5){const t=`${r.n} s’offre ${pick(['un club de foot anglais','un vignoble à Bordeaux','une île privée','un journal','une écurie de F1','un tableau à 400 M$'])}`;pushNews(t);head(t,1)}else if(b&&n.att<-20){addEnemy(n.n,'un milliardaire qui te déteste',50,70);imp.push(`💎 ${n.n} te déclare la guerre en affaires.`)}}};
 (A[n.r]||(()=>{}))()}
function npcModal(id){const n=S.npcs.find(x=>x.id===id);if(!n)return null;
 return {title:`${n.t}`,rt:n.n,text:`<p><b>${esc(n.n)}</b> · influence ${n.pow}/100</p><p>Relation avec toi : <b class="${n.att>20?'up':n.att<-20?'down':''}">${Math.round(n.att)}</b> ${n.att>40?'🤝 allié':n.att>10?'🙂 bienveillant':n.att<-40?'😡 hostile':n.att<-10?'😒 méfiant':'😐 neutre'}</p>${n.mem.length?`<p><b>Ce qu’il/elle retient de toi :</b></p>${n.mem.map(m=>`<div class="log">${esc(m)}</div>`).join('')}`:'<p class="muted">Vous ne vous connaissez pas encore.</p>'}`,choices:[
  {l:'🍽️ L’inviter à dîner',sub:'⏱️ 12 h · 5 000 € · +relation',dis:S.cash<5000||!canDo('diner'),f:()=>{if(!spend('diner'))return null;S.cash-=5000;n.att=clamp(n.att+RI(8,15),-100,100);npcMemo(n,'dîner avec toi');return `Dîner réussi avec ${n.n}.`}},
  {l:'🎁 Lui faire un cadeau',sub:`50 000 €${['eco','pres','bdf','proc'].includes(n.r)?' · soupçons +8 (c’est un officiel !)':''}`,dis:S.cash<50000,f:()=>{S.cash-=50000;n.att=clamp(n.att+20,-100,100);if(['eco','pres','bdf','proc'].includes(n.r))mod({heat:8});npcMemo(n,'a reçu un cadeau de toi');return `${n.n} apprécie ton geste.`}},
  {l:'⚔️ L’attaquer publiquement',sub:'Sa relation et son influence baissent',f:()=>{n.att=clamp(n.att-30,-100,100);n.pow=Math.max(5,n.pow-10);npcMemo(n,'attaqué publiquement par toi');mod({rep:Math.random()<0.5?2:-3});return `Tu tires à boulets rouges sur ${n.n}.`}},
  {l:'Fermer'}]}}
// ---- IA des concurrents ----
function rivalAI(imp){const b=S.bank;if(!b||Math.random()>0.09*DIF().crisis)return;const r=pick(S.rivals);if(!r)return;const st=r.strat||'agressive';
 const opts={agressive:['prix','debauche','denigre'],lowcost:['prix','prix','debauche'],innovante:['innov','debauche'],prudente:['denigre','innov']}[st];const a=pick(opts);
 if(a==='prix'){openModal({title:`⚔️ ${esc(r.n)} lance une guerre des prix`,rt:'Guerre des prix',text:`<p>${esc(r.n)} (stratégie ${st}) casse ses tarifs pour te voler des clients.</p>`,choices:[{l:'💸 Baisser tes prix aussi',sub:'−12 % de revenus pendant 3 mois',f:()=>{addMod(`Guerre des prix (${r.n})`,{rev:-0.12},13);return 'Tu tiens tes clients, mais tes marges souffrent.'}},{l:'🤷 Ne pas répondre',sub:'−30 % de nouveaux clients pendant 3 mois',f:()=>{addMod(`Guerre des prix (${r.n})`,{inflow:-0.3},13);return 'Les clients filent chez le concurrent.'}}]})}
 else if(a==='debauche'){const ks=Object.entries(b.keys).filter(([,k])=>k);if(!ks.length)return;const [role,k]=pick(ks);openModal({title:`🧲 ${esc(r.n)} veut débaucher ${esc(k.n)}`,rt:'Débauchage',text:`<p>Ton ${ROLES[role].t.toLowerCase()} a reçu une offre en or de ${esc(r.n)}.</p>`,choices:[{l:'💰 Augmenter son salaire de 50 %',sub:`+${fmt(k.sal*0.5)}/an`,f:()=>{k.sal=Math.round(k.sal*1.5);k.loy=clamp((k.loy||50)+20);return `${k.n} reste. Fidèle… et mieux payé.`}},{l:'👋 Le laisser partir',f:()=>{delete b.keys[role];return `${k.n} rejoint ${r.n}.`}}]})}
 else if(a==='denigre'){openModal({title:`📢 ${esc(r.n)} te dénigre`,rt:'Dénigrement',text:`<p>Une campagne de pub agressive de ${esc(r.n)} vise directement ta banque.</p>`,choices:[{l:'📺 Contre-attaquer',sub:fmt(Math.max(1e5,((b.lm&&b.lm.revenue)||1e6)*0.5)),f:()=>{b.cash-=Math.max(1e5,((b.lm&&b.lm.revenue)||1e6)*0.5);b.brand.notor=clamp(b.brand.notor+5);return 'Ta riposte fait mouche !'}},{l:'Ignorer',sub:'−12 notoriété',f:()=>{b.brand.notor=Math.max(5,b.brand.notor-12);return 'Ta notoriété en prend un coup.'}}]})}
 else if(a==='innov'){openModal({title:`💡 ${esc(r.n)} lance une appli révolutionnaire`,rt:'Innovation',text:`<p>Tout le monde en parle. Tes clients risquent de partir.</p>`,choices:[{l:'🧑‍💻 Copier l’idée',sub:fmt(Math.max(2e5,bankValue()*0.005)),f:()=>{b.cash-=Math.max(2e5,bankValue()*0.005);addMod('Nouvelle appli',{inflow:0.1},26);return 'Ta version est même meilleure !'}},{l:'Attendre',sub:'−20 % de nouveaux clients pendant 6 mois',f:()=>{addMod(`Innovation de ${r.n}`,{inflow:-0.2},26);return 'Tu prends du retard.'}}]})}
 imp.push(`🤖 ${r.n} passe à l’offensive contre toi.`)}
function autoNews(imp){const n=RI(1,3);for(let i=0;i<n;i++){const all=allBanks();const B=all.length?pick(all):null;const r=pick(S.rich),np=pick(S.npcs);
 const T=[()=>`${r.n} devient ${pick(['la personne la plus riche d’Europe','actionnaire d’un club de foot','mécène d’un musée'])}`,()=>B?`${B.r.n} annonce ${pick(['10 000 suppressions de postes','un bénéfice record','une alliance avec un géant chinois','l’ouverture de 200 agences','son départ de Russie'])}`:'',()=>`Chômage à ${pc(S.eco.unemp,1)} : ${S.eco.unemp>0.085?'le gouvernement sous pression':'une embellie'}`,()=>`Croissance de ${pc(S.eco.growth,1)} sur un an selon l’Insee`,()=>`${np.n} (${np.t.replace(/^\S+ /,'')}) fait polémique sur les réseaux`,()=>`Sondage : ${Math.round(40+S.eco.conf/3)} % des Français ont confiance dans l’avenir`];
 const t=pick(T)();if(t){pushNews(t);head(t,0.5)}}}
function makePaper(){const H=S.mhead.sort((a,c)=>c.w-a.w);const une=H[0]?H[0].t:`Économie : croissance de ${pc(S.eco.growth,1)}, chômage à ${pc(S.eco.unemp,1)}`;
 const tw=[];const me=`${S.name} ${S.family.sur}`;const np=()=>pick(S.npcs);
 if(S.rep>70)tw.push(['@financeWatcher',`${me} est clairement le banquier le plus doué de sa génération 🔥`]);if(S.heat>50)tw.push(['@lanceurdalerte',`On en parle des affaires louches de ${me} ? 👀`]);if(S.bank)tw.push([`@${(S.bank.name.replace(/\W/g,'').slice(0,12)||'banque')}_fan`,pick([`Meilleure appli bancaire du monde, merci ${S.bank.name} 🙏`,`3h d’attente au téléphone chez ${S.bank.name} 😤`,`Mon conseiller ${S.bank.name} m’a sauvé la vie ❤️`])]);
 const n1=np();tw.push([`@${n1.n.split(' ')[0].toLowerCase()}_${n1.r}`,pick([`Le marché est en train de devenir fou.`,`Qui achète encore des obligations en ${curDate().getUTCFullYear()} ? 😂`,`${eraNow().n} : on n’a encore rien vu.`,`Les banques ont encore gagné. Comme toujours.`])]);
 const br=H.slice(1,5).map(x=>x.t);for(const n of S.news){if(br.length>=4)break;if(n.t!==une&&!br.includes(n.t))br.push(n.t)}S.paper={d:dateStr(),une,briefs:br,tw:tw.slice(0,3)};S.mhead=[]}
function richRank(){const nw=netWorth(),k=1+S.rich.filter(r=>r.w>nw).length;return k>S.rich.length?999:k}
// ---- Interface ----
function paperSection(){const P=S.paper;return sec('m_paper',`📰 Le Journal du mois${P?' · '+P.d:''}`,()=>{if(!P)return '<p class="muted">Le premier numéro sort à la fin du mois.</p>';
 return `<div class="card" style="background:#f3efe2;color:#1a1a1a;border-radius:8px"><p style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-style:italic;font-size:13px;letter-spacing:2px;border-bottom:2px solid #1a1a1a;margin:0 0 6px">LE MONDE DE LA FINANCE · ${P.d}</p><p style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-style:italic;font-size:21px;line-height:1.2;margin:4px 0 8px">${esc(P.une)}</p>${P.briefs.map(b=>`<p style="font-size:13px;border-top:1px solid #bbb;padding-top:4px;margin:4px 0">• ${esc(b)}</p>`).join('')}</div>`+
 `<p style="margin-top:8px"><b>🐦 Sur les réseaux</b></p>`+P.tw.map(([u,t])=>`<div class="log"><span>${esc(u)}</span>${esc(t)}</div>`).join('')+`<p class="muted" style="margin-top:6px">Ton image dans l’opinion : <b class="${S.opinion>=0?'up':'down'}">${Math.round(S.opinion)}</b> (de −100 à +100)</p>`},true)}
function ecoSection(){const e=S.eco,era=eraNow(),tr=S.trend&&S.trend.w>S.week?TRENDS[S.trend.i]:null;
 return sec('m_eco',`🌍 Économie, politique & époque`,()=>`<div class="grid2"><div><span>Croissance</span><br><b class="${e.growth>=0?'up':'down'}">${pc(e.growth,1)}</b></div><div><span>Chômage</span><br><b>${pc(e.unemp,1)}</b></div><div><span>Moral des ménages</span><br><b>${Math.round(e.conf)}/100</b></div><div><span>Effet sur tes clients</span><br><b>${ecoMult()>=1?'+':''}${Math.round((ecoMult()-1)*100)} %</b></div></div>
 <p style="margin-top:8px"><b>${era.n}</b><br><small class="muted">${era.d} (depuis ${new Date(T0()+S.era.since*7*864e5).getUTCFullYear()})</small></p>${tr?`<p>📈 Tendance du moment : <b>${tr[0]}</b></p>`:''}
 <p style="margin-top:8px"><b>🏛️ Gouvernement :</b> ${esc(e.gov.party)} · prochaine présidentielle en mai ${e.nextElec}</p>
 <p><b>📜 Lois en vigueur</b></p>${Object.keys(e.laws).length?Object.keys(e.laws).map(k=>`<div class="log">${LAWS[k].n}<br><small class="muted">${LAWS[k].d}</small></div>`).join(''):'<p class="muted">Aucune loi particulière.</p>'}
 <p class="muted">Les époques, tendances, lois et cygnes noirs changent les règles : surveille-les pour adapter ta stratégie.</p>`)}
function peopleSection(){return sec('e_people',`🎭 Personnalités`,()=>`<p class="muted">Ils agissent tout seuls chaque mois et se souviennent de ce que tu leur fais.</p>`+S.npcs.map(n=>`<div class="stock" onclick="if(!queue.length)openModal(npcModal('${n.id}'))">${faceP(n,44)}<div class="nm"><b>${esc(n.n)}</b><small>${n.t}</small></div><div class="px ${n.att>20?'up':n.att<-20?'down':''}">${n.att>40?'🤝':n.att>10?'🙂':n.att<-40?'😡':n.att<-10?'😒':'😐'} ${Math.round(n.att)}</div></div>`).join(''))}
function richSection(){const nw=netWorth(),rk=richRank();const L=S.rich.slice().sort((a,c)=>c.w-a.w);const rows=[];let me=false;L.forEach((r,i)=>{if(!me&&nw>r.w){rows.push({me:1});me=true}rows.push(r)});if(!me)rows.push({me:1});
 return sec('e_rich',`💎 Les plus grandes fortunes · tu es ${rk<=25?rk+'e':'hors classement'}`,()=>rows.slice(0,26).map((r,i)=>r.me?`<div class="stock" style="outline:1px solid var(--gold);border-radius:8px;padding-left:6px"><div class="nm"><b>${i+1}. ${esc(S.name)} ${esc(S.family.sur)} (toi)</b><small>${S.age} ans</small></div><div class="px up">${fmt(nw)}</div></div>`:`<div class="stock"><div class="nm"><b>${i+1}. ${r.f} ${esc(r.n)}</b><small>${r.age} ans · ${r.src}</small></div><div class="px">${fmt(r.w)}</div></div>`).join('')+(rk>25?`<p class="muted">Il te faut ${fmt(L[L.length-1].w)} pour entrer dans le classement.</p>`:''))}
function chronSection(){return sec('p_chron',`📜 Chronique du monde`,()=>{if(!S.chron.length)return '<p class="muted">L’histoire reste à écrire…</p>';const by={};S.chron.forEach(c=>(by[c.y]=by[c.y]||[]).push(c));return Object.keys(by).sort((a,c)=>c-a).map(y=>`<p style="margin-top:8px"><b>${y}</b></p>`+by[y].map(c=>`<div class="log"><span>${c.d}</span>${esc(c.t)}</div>`).join('')).join('')})}
function registerWorldActs(){HOURS.diner=12}
