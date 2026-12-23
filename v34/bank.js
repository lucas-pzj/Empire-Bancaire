// ================= TA BANQUE : types, activités, économie simple =================
// Chaque activité (ligne) : des unités (agences, serveurs, gestionnaires…) qui accueillent des clients.
// Chaque client rapporte un revenu par semaine ; chaque unité coûte un entretien par semaine.
const PDG_W=2000;
const TYPES={
 detail:{cat:'Classiques',e:'🏦',n:'Banque de détail',d:'Comptes courants et crédits pour monsieur et madame Tout-le-monde. Équilibrée.',unit:'agence',units:'agences',cl:'clients',cap:2000,cost:150000,upk:1500,inf:40,rev:3,mkt:60e6,start:1500,
  goal:{v:1e6,n:'Banque du peuple',txt:'Atteins 1 million de clients en banque de détail'},
  ups:[['carte','💳 Carte Platinum',200000,{rev:0.15}],['appli','📱 Appli mobile',1e6,{cap:0.5,inf:0.2}],['av','🛡️ Assurance-vie',2e6,{rev:0.2}]]},
 neo:{cat:'Classiques',e:'📱',n:'Néobanque',d:'100 % en ligne : des millions de petits clients qui rapportent peu chacun. Croissance explosive.',unit:'grappe de serveurs',units:'grappes de serveurs',cl:'utilisateurs',cap:20000,cost:400000,upk:3000,inf:300,rev:0.6,mkt:60e6,start:3000,
  goal:{v:1e7,n:'Licorne',txt:'Atteins 10 millions d’utilisateurs en néobanque'},
  ups:[['neo_metal','💳 Carte en métal',600000,{rev:0.25}],['neo_parrain','🔗 Parrainage viral',1.5e6,{inf:0.5}],['neo_premium','⭐ Abonnement premium',4e6,{rev:0.4}]]},
 privee:{cat:'Classiques',e:'🎩',n:'Banque privée',d:'Peu de clients, mais des grandes fortunes très rentables. La réputation est tout.',unit:'gestionnaire de fortune',units:'gestionnaires de fortune',cl:'grandes fortunes',cap:40,cost:300000,upk:4000,inf:0.8,rev:400,mkt:60000,start:20,req:()=>S.rep>=55,rq:'Réputation 55',
  goal:{v:10000,n:'Banquier des milliardaires',txt:'Gère 10 000 grandes fortunes'},
  ups:[['pv_family','👨‍👩‍👧 Family office',800000,{rev:0.3}],['pv_gva','🇨🇭 Bureau à Genève',2e6,{inf:0.4}],['pv_art','🖼️ Conseil en art',1.5e6,{rev:0.2}]]},
 affaires:{cat:'Classiques',e:'💼',n:'Banque d’affaires',d:'Fusions, rachats, introductions en bourse pour les grandes entreprises. Énorme mais très irrégulier.',unit:'équipe de banquiers',units:'équipes de banquiers',cl:'grandes entreprises',cap:10,cost:500000,upk:8000,inf:0.25,rev:2500,mkt:5000,start:4,req:()=>S.skill>=35,rq:'Compétence 35',vol:1,
  goal:{v:2000,n:'Faiseur de rois',txt:'Conseille 2 000 grandes entreprises'},
  ups:[['ba_ma','🤝 Desk fusions-acquisitions',1.5e6,{rev:0.3}],['ba_ws','🗽 Réseau à Wall Street',4e6,{inf:0.5}],['ba_ipo','🔔 Pôle introductions en bourse',3e6,{rev:0.3}]]},
 mutualiste:{cat:'Spécialisées',e:'🌾',n:'Banque mutualiste agricole',d:'Des caisses locales pas chères, des sociétaires fidèles qui ne partent jamais, même en crise.',unit:'caisse locale',units:'caisses locales',cl:'sociétaires',cap:1500,cost:80000,upk:800,inf:30,rev:2.2,mkt:15e6,start:1200,loyal:1,
  goal:{v:5e6,n:'Le Crédit des campagnes',txt:'Atteins 5 millions de sociétaires'},
  ups:[['mu_assu','🚜 Assurance agricole',300000,{rev:0.25}],['mu_fete','🎉 Fête annuelle des sociétaires',600000,{inf:0.3}],['mu_mobile','🚐 Caisses mobiles',1e6,{cap:0.4}]]},
 verte:{cat:'Spécialisées',e:'🌱',n:'Banque éthique et verte',d:'Finance les énergies propres. Moins rentable, mais ta réputation grimpe et les clients affluent si elle est bonne.',unit:'agence verte',units:'agences vertes',cl:'clients engagés',cap:1500,cost:150000,upk:1500,inf:35,rev:3.2,mkt:8e6,start:800,green:1,
  goal:{v:1e6,n:'Sauveur de la planète',txt:'Atteins 1 million de clients en banque verte'},
  ups:[['ve_label','🏷️ Label écologique',400000,{inf:0.4,rep:5}],['ve_solaire','☀️ Fonds solaires',1.2e6,{rev:0.25}],['ve_papier','📄 Zéro papier',800000,{upk:-0.2}]]},
 pro:{cat:'Spécialisées',e:'🏭',n:'Banque des pros et PME',d:'Artisans, commerçants, PME. Très rentables… mais les crises font mal.',unit:'centre d’affaires',units:'centres d’affaires',cl:'entreprises',cap:400,cost:200000,upk:2000,inf:8,rev:30,mkt:3e6,start:150,cyc:1,
  goal:{v:500000,n:'Ami des entrepreneurs',txt:'Accompagne 500 000 entreprises'},
  ups:[['pr_aff','🧾 Affacturage',500000,{rev:0.3}],['pr_bail','🚚 Crédit-bail',800000,{rev:0.2}],['pr_club','🥂 Club des entrepreneurs',1e6,{inf:0.4}]]},
 immo:{cat:'Spécialisées',e:'🏠',n:'Banque immobilière',d:'Crédits immobiliers. Ça marche fort quand la BCE baisse ses taux, mal quand elle les monte.',unit:'agence de crédit immo',units:'agences de crédit immo',cl:'emprunteurs',cap:800,cost:150000,upk:1500,inf:15,rev:9,mkt:10e6,start:300,rates:1,
  goal:{v:2e6,n:'Roi de la pierre',txt:'Finance 2 millions d’emprunteurs'},
  ups:[['im_court','🤝 Courtiers partenaires',500000,{inf:0.5}],['im_assu','🛡️ Assurance emprunteur',900000,{rev:0.25}],['im_infine','📜 Crédit in fine pour investisseurs',1.5e6,{rev:0.2}]]},
 offshore:{cat:'Sulfureuses',e:'🏝️',n:'Banque offshore (îles Caïmans)',d:'Optimisation fiscale « agressive ». Très rentable, mais les soupçons montent tout seuls.',unit:'bureau offshore',units:'bureaux offshore',cl:'clients fortunés',cap:200,cost:300000,upk:3000,inf:3,rev:120,mkt:200000,start:40,heat:0.08,shady:1,
  goal:{v:50000,n:'Paradis fiscal',txt:'Abrite 50 000 clients offshore'},
  ups:[['of_ecran','🏢 Sociétés écrans clé en main',800000,{rev:0.4,heat:0.04}],['of_avocats','⚖️ Avocats au Panama',1.5e6,{heat:-0.05}],['of_jet','✈️ Jet pour les clients',2e6,{inf:0.4}]]},
 crypto:{cat:'Sulfureuses',e:'🪙',n:'Banque crypto',d:'Des millions d’utilisateurs qui spéculent. Tout dépend de l’humeur du marché crypto.',unit:'nœud de serveurs',units:'nœuds de serveurs',cl:'utilisateurs',cap:10000,cost:300000,upk:2500,inf:150,rev:1,mkt:30e6,start:2000,heat:0.03,cryp:1,
  goal:{v:2e7,n:'To the moon',txt:'Atteins 20 millions d’utilisateurs crypto'},
  ups:[['cr_stake','🔒 Staking',700000,{rev:0.3}],['cr_froid','🧊 Coffre-fort à froid',1e6,{safe:1}],['cr_esport','🎮 Sponsoring e-sport',1.5e6,{inf:0.5}]]},
 discrete:{cat:'Sulfureuses',e:'🕶️',n:'Banque « pour clients discrets »',d:'On ne pose pas de questions. Énormément d’argent… et la brigade financière qui rôde.',unit:'salon privé',units:'salons privés',cl:'clients discrets',cap:50,cost:200000,upk:2000,inf:0.6,rev:350,mkt:20000,start:10,heat:0.2,shady:1,
  goal:{v:8000,n:'Parrain de la finance',txt:'Accueille 8 000 clients discrets'},
  ups:[['di_valise','💼 Valises à double fond',600000,{rev:0.3,heat:0.05}],['di_compta','🧮 Comptables très discrets',1.2e6,{heat:-0.08}],['di_milieu','🤫 Recommandations du milieu',1.5e6,{inf:0.5}]]},
 influ:{cat:'Atypiques',e:'🤳',n:'Banque des influenceurs',d:'La banque qui fait le buzz. Les arrivées de clients sont complètement imprévisibles.',unit:'studio de contenu',units:'studios de contenu',cl:'influenceurs',cap:5000,cost:120000,upk:2000,inf:120,rev:1.2,mkt:5e6,start:1500,viral:1,
  goal:{v:4e6,n:'Roi des réseaux',txt:'Atteins 4 millions d’influenceurs clients'},
  ups:[['in_parte','🤝 Programme de partenariats',400000,{rev:0.3}],['in_tiktok','🎬 Studio TikTok géant',800000,{inf:0.5}],['in_holo','🌈 Carte holographique',600000,{rev:0.2}]]},
 foot:{cat:'Atypiques',e:'⚽',n:'Banque des footballeurs',d:'Les joueurs pros et leurs salaires de fous. Les clients arrivent surtout pendant le mercato (janvier, juillet, août).',unit:'agent sportif',units:'agents sportifs',cl:'footballeurs',cap:30,cost:250000,upk:2500,inf:0.5,rev:300,mkt:15000,start:5,mercato:1,req:()=>S.rep>=45,rq:'Réputation 45',
  goal:{v:5000,n:'Ballon d’Or de la finance',txt:'Gère la fortune de 5 000 footballeurs'},
  ups:[['fo_image','📸 Gestion des droits d’image',700000,{rev:0.3}],['fo_ligue','🏟️ Partenariat avec la Ligue',2e6,{inf:0.5}],['fo_reconv','🎓 Reconversion des joueurs',1e6,{rev:0.2}]]},
 luxe:{cat:'Atypiques',e:'💎',n:'Banque du luxe et des stars',d:'Acteurs, chanteurs, héritières. Prestige maximal, caprices garantis.',unit:'conciergerie',units:'conciergeries',cl:'stars',cap:60,cost:400000,upk:4000,inf:0.6,rev:350,mkt:30000,start:10,req:()=>S.rep>=60,rq:'Réputation 60',
  goal:{v:10000,n:'Banquier des étoiles',txt:'Gère la fortune de 10 000 stars'},
  ups:[['lu_concierge','🛎️ Conciergerie 24h/24',1e6,{rev:0.25}],['lu_cannes','🎬 Soirées au Festival de Cannes',2e6,{inf:0.5}],['lu_diamant','💍 Assurance pour diamants',1.5e6,{rev:0.2}]]}
};
const TCATS={Classiques:'🏛️ Classiques',Spécialisées:'🎯 Spécialisées',Sulfureuses:'🕶️ Sulfureuses',Atypiques:'🎉 Atypiques'};
const COMMON_UPS=[['ia','🤖 Gestion automatisée par IA',5e6,{upk:-0.3},'Toutes tes unités coûtent 30 % moins cher'],['siege','🏙️ Siège à La Défense',2.5e7,{inf:0.15,rep:10},'+15 % de nouveaux clients partout et +10 réputation']];
const UPGRADES={};Object.entries(TYPES).forEach(([t,T])=>T.ups.forEach(([id,l,c,e])=>UPGRADES[id]={t:l,cost:c,eff:e,type:t}));COMMON_UPS.forEach(([id,l,c,e,d])=>UPGRADES[id]={t:l,cost:c,eff:e,type:null,d});
function upDesc(u){const e=u.eff,p=[];if(e.rev)p.push(`+${Math.round(e.rev*100)} % de revenus par client`);if(e.inf)p.push(`+${Math.round(e.inf*100)} % de nouveaux clients`);if(e.cap)p.push(`+${Math.round(e.cap*100)} % de places par unité`);if(e.upk)p.push(`${Math.round(e.upk*100)} % de coûts`);if(e.rep)p.push(`+${e.rep} réputation`);if(e.heat>0)p.push('soupçons +');if(e.heat<0)p.push('soupçons −');if(e.safe)p.push('protège des krachs crypto');return u.d||p.join(', ')}
const ROLES={
 cco:{t:'Directeur commercial',e:'de nouveaux clients',base:120000},
 cfo:{t:'Directeur financier',e:'de revenus par client',base:140000},
 cro:{t:'Directeur des risques',e:'de pertes en moins pendant les crises',base:120000},
 compliance:{t:'Directeur de la conformité',e:'de soupçons en moins',base:110000},
 intl:{t:'Directeur international',e:'de bénéfices des filiales',base:150000},
 trader:{t:'Trader star',e:'de gains pour la salle des marchés',base:180000}
};
const CITIES={
 lux:{t:'🇱🇺 Luxembourg',cost:3e6,w:15000,d:'Stable et discret'},
 dxb:{t:'🇦🇪 Dubaï',cost:5e6,w:32000,d:'Rentable, régulation souple',shady:1},
 gva:{t:'🇨🇭 Genève',cost:6e6,w:36000,d:'Secret bancaire',shady:1},
 lon:{t:'🇬🇧 Londres',cost:1e7,w:65000,d:'La City'},
 sg:{t:'🇸🇬 Singapour',cost:1.5e7,w:95000,d:'Porte de l’Asie'},
 hk:{t:'🇭🇰 Hong Kong',cost:2e7,w:140000,d:'Gros gains, résultats très variables',vol:1},
 ny:{t:'🇺🇸 New York',cost:5e7,w:320000,d:'Le Graal, mais attention aux soupçons',strict:1}
};

// ---- Outils ----
function bon(r){const k=S.bank&&S.bank.keys[r];if(k)return Math.round(k.comp/2.5)/100;const h=typeof headBank==='function'&&headBank();if(h&&h!==S.bank&&h.keys&&h.keys[r])return Math.round(h.keys[r].comp/5)/100;return 0}
function lineUp(l,f){const b=S.bank;return Object.keys(b.up).reduce((s,k)=>{const u=UPGRADES[k];return s+(u&&(u.type===null||u.type===l.t)?(u.eff[f]||0):0)},0)}
function modSum(f){return S.bank.mods.reduce((s,m)=>s+(m[f]||0),0)}
function addMod(t,o,w){S.bank.mods.push({t,...o,w})}
function has(t){return !!(S.bank&&S.bank.lines.some(l=>l.t===t))}
function mainT(){return TYPES[S.bank.type]}
function lineCap(l){return l.units*TYPES[l.t].cap*(1+lineUp(l,'cap'))}
function lineRev(l){return TYPES[l.t].rev*(1+lineUp(l,'rev'))*(1+bon('cfo'))*(1+modSum('rev'))}
function totClients(){return S.bank?S.bank.lines.reduce((s,l)=>s+l.clients,0):0}
function bankCap(){const b=S.bank;return b.lines.reduce((s,l)=>s+lineCap(l),0)}
function subWeekly(x){return CITIES[x.k].w*x.g*(1+bon('intl'))}
function staffW(){return Object.values(S.bank.keys).reduce((s,k)=>s+(k?k.sal/52:0),0)}
function bankValue(){const b=S.bank;if(!b)return 0;return Math.max(0,b.cash)+Math.max(0,b.avgP)*52*8*(1+modSum('val'))+b.subs.reduce((s,x)=>s+CITIES[x.k].cost,0)+b.lines.reduce((s,l)=>s+l.units*TYPES[l.t].cost*0.5,0)+(typeof worldValue==='function'?worldValue():0)+(b.gw||0)+(typeof subsBankValue==='function'?subsBankValue():0)+(typeof headExtra==='function'?headExtra(b):0)}
function lineSat(l){return 1}
function goalOf(l){return TYPES[l.t].goal.v*Math.pow(10,l.tier||0)}
function checkTiers(imp){const b=S.bank;if(!b)return;b.lines.forEach(l=>{l.tier??=0;while(l.clients>=goalOf(l)){const T=TYPES[l.t],g=goalOf(l);l.tier++;const bonus=Math.round(Math.max(1e5,(b.lm?b.lm.revenue:0)*3));b.cash+=bonus;mod({rep:3+l.tier});stat('tiers');if(l.tier>(S.stats.maxTier||0))S.stats.maxTier=l.tier;imp&&imp.push(`🎯 Palier ${l.tier} atteint en ${T.n} : ${nb(g)} ${T.cl} ! Prime de ${fmt(bonus)} pour la banque. Prochain palier : ${nb(goalOf(l))}.`)}})}
function nb(n){return Math.round(n).toLocaleString('fr-FR')}
function ensureBank(b){
 if(!b.lines){const ag=b.agencies||Math.max(1,b.branches||1,Math.ceil((b.clients||300)/2000));
  if(b.cash==null)b.cash=(b.capital||0)+(b.subs||[]).reduce((s,x)=>s+(x.val||0),0)*0.5;
  b.type=b.type||'detail';b.lines=[{t:b.type,units:ag,clients:Math.min(b.clients||1500,ag*2000*1.5)}];
  const up={};const old=Object.assign({},b.up||{},b.products||{});['carte','appli','av','ia','siege'].forEach(k=>{if(old[k])up[k]=1});if(old.crypto)b.cash+=500000;if(old.privee)b.cash+=1e7;b.up=up;
  const ok=b.keys||{};b.keys={};['cco','cfo','cro','compliance','intl','trader'].forEach(r=>{if(ok[r])b.keys[r]={...ok[r],sal:Math.min(ok[r].sal,300000)}});
  b.subs=(b.subs||[]).filter(x=>CITIES[x.k]).map(x=>({k:x.k,g:x.g||1,since:x.since||0}));
  ['capital','deposits','loans','autoBook','staff','products','fees','satisf','privAum','priceWar','bigDep','strat','rate','warn','deskPnl','pdgSal','branches','adsQ','agencies','clients'].forEach(k=>delete b[k])}
 b.type??=b.lines[0].t;b.lines.forEach(l=>{if(l.tier==null){l.tier=0;while(l.clients>=TYPES[l.t].goal.v*Math.pow(10,l.tier))l.tier++}});b.pdgSal??=100000;b.divRate??=0;b.nshares??=1e6;b.sent??=1;b.ph??=[];b.sat??=60;b.yProfit??=0;b.lyProfit??=0;b.divTot??=0;b.up??={};b.keys??={};b.subs??=[];b.mods??=[];b.neg??=0;b.avgP??=0;b.qProfit??=0;b.own??=1;b.listed??=false;b.holders??=[];b.blk??={};b.gw??=0;b.blocTry??={};ensureBank2(b);
 Object.defineProperty(b,'clients',{get(){return this.lines.reduce((s,l)=>s+l.clients,0)},set(v){const t=this.lines.reduce((s,l)=>s+l.clients,0)||1;this.lines.forEach(l=>l.clients=Math.max(0,l.clients*v/t))},enumerable:false,configurable:true})}

// ---- Création ----
function foundModal(){const okSolo=S.cash>=1e6,okInv=S.cash>=250000&&S.rep>=60;
 const ch=[];Object.entries(TCATS).forEach(([c,lbl])=>Object.entries(TYPES).filter(([t,T])=>T.cat===c).forEach(([t,T])=>{const ok=!T.req||T.req();ch.push({l:`${T.e} ${T.n}`,sub:`${lbl.split(' ')[0]} ${T.d}${ok?'':` · requis : ${T.rq}`}`,dis:!ok||(!okSolo&&!okInv),f:()=>foundModal2(t)})}));
 return {title:'🏦 Quel type de banque ?',text:`<p>Choisis ta spécialité. Tu pourras ajouter d’autres activités plus tard en grandissant.</p>${okSolo||okInv?'':'<p class="warn">Il te faut 1 M€ (ou 250 k€ et 60 de réputation) pour fonder une banque.</p>'}`,choices:ch.concat([{l:'Pas maintenant'}])}}
function foundModal2(t){const T=TYPES[t],okSolo=S.cash>=1e6,okInv=S.cash>=250000&&S.rep>=60;
 return {title:`${T.e} ${T.n}`,text:`<p>${T.d}</p><p class="muted">Tu démarres avec 1 ${T.unit} et ${nb(T.start)} ${T.cl}. Une ${T.unit} coûte ${fmt(T.cost)} et accueille ${nb(T.cap)} ${T.cl}.</p><div style="display:flex;gap:6px;align-items:center"><input type="text" id="bname" style="flex:1" value="${esc(genName('bank_'+t))}" maxlength="30">${diceBtn('bname','bank_'+t)}</div><p class="muted">Tu quitteras ton poste actuel.</p>`,choices:[
  {l:'Fonder seul (tout ton cash sauf 50 k€)',sub:okSolo?'Tu gardes 100 % des parts':'Il faut 1 M€ de cash',dis:!okSolo,f:()=>startBank(S.cash-50000,1,t)},
  {l:'Fonder avec des investisseurs',sub:okInv?'Ils apportent 150 % de ta mise · tu gardes 40 %':'Il faut 250 k€ et 60 de réputation',dis:!okInv,f:()=>startBank(S.cash-50000,0.4,t)},
  {l:'← Autre type',f:()=>foundModal()}]}}
function startBank(contrib,own,t){t=t||'detail';const T=TYPES[t];const name=(($('#bname')||{}).value||`Banque ${S.name}`).trim().slice(0,30)||'Ma Banque';
 S.cash-=contrib;const cash=own===1?contrib:contrib/own;
 S.bank={name,type:t,cash,own,lines:[{t,units:1,clients:T.start}],listed:false,last:null};ensureBank(S.bank);
 if(T.shady)S.offshore=true;
 S.job=null;S.loansBook=[];S.chomage=0;S.tab='work';mod({rep:5,happy:10,stress:10});stat('banks');stat('type_'+t);addLog(`Fondation de ${name} (${T.n}).`);
 const full=T.cap*T.rev*52/12,cost=T.upk*52/12;
 return `${T.e} <b>${esc(name)}</b> ouvre ses portes avec ${fmt(cash)} en caisse, 1 ${T.unit} et ${nb(T.start)} ${T.cl}.<br><br>💡 Le secret : ouvre vite d’autres ${T.units}. Une ${T.unit} pleine rapporte environ ${fmt(full)} par mois et coûte ${fmt(cost)}.${T.heat?'<br><br>⚠️ Ce type de banque fait monter tes soupçons tout seul. Pense au directeur de la conformité.':''}`}
function diversifyModal(){const b=S.bank,owned=b.lines.map(l=>l.t);
 return {title:'🧩 Ajouter une activité',rt:'Nouvelle activité',text:`<p>Lance une nouvelle branche dans ta banque. Elle démarre avec 1 unité et ses propres clients, et profite de tes directeurs.</p><p class="muted">Trésorerie : ${fmt(b.cash)}</p>`,choices:Object.entries(TYPES).filter(([t])=>!owned.includes(t)).map(([t,T])=>{const c=divCost(t),ok=!T.req||T.req();return {l:`${T.e} ${T.n} — ${fmt(c)}`,sub:ok?T.d:`Requis : ${T.rq}`,dis:!ok||b.cash<c,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';b.cash-=c;b.lines.push({t,units:1,clients:T.start,tier:0});if(T.shady)S.offshore=true;stat('type_'+t);if(b.lines.length>=5)stat('conglo');return `${T.e} Nouvelle activité lancée : ${T.n} !`}}}).concat([{l:'Annuler'}])}}
function divCost(t){return Math.round(2e6+TYPES[t].cost*3)}

// ---- Semaine ----
function bankWeek(imp,newQ){const b=S.bank,m=S.market,krach=m.regime==='krach',mo=curDate().getUTCMonth();
 const cry=['BTB','CAMB','DOGQ'].map(stockBy),cryMove=cry.reduce((s,x)=>s+Math.abs(x.p/x.prev-1),0)/3,cryTrend=cry.reduce((s,x)=>s+(x.p/(x.hist[Math.max(0,x.hist.length-5)])-1),0)/3;
 let newT=0,lostT=0,revenue=0,upkT=0;
 b.lines.forEach(l=>{const T=TYPES[l.t],cap=lineCap(l);
  let mult=(0.5+S.rep/100)*(1+bon('cco'))*(1+lineUp(l,'inf'))*(1+modSum('inflow'))*(1+holdingBankBonus())*(krach?0.7:m.regime==='bulle'?1.2:1)*bankInflowMult(l);
  if(T.green&&S.rep>=60)mult*=1.3;if(T.rates)mult*=clamp(1+(0.025-S.macro.rate)*25,0.4,1.6);if(T.mercato)mult*=[0,6,7].includes(mo)?3:0.6;if(T.viral)mult*=R(0.3,2.5);if(T.cryp)mult*=cryTrend>0?1.5:0.6;
  if(['privee','luxe','foot','discrete'].includes(l.t))mult*=0.4+S.rep/80;
  let nc=(T.inf*Math.pow(l.units,0.85)+l.clients*0.002)*mult*lineSat(l)*R(0.85,1.15);nc=Math.max(0,Math.min(nc,cap-l.clients));
  let churn=0.002*(T.loyal?0.4:1)+(S.rep<30?0.004:0);if(T.cryp&&cryTrend<-0.1)churn+=0.01;
  const lost=l.clients*churn+Math.max(0,l.clients-cap)*0.05;
  l.clients=Math.max(0,l.clients+nc-lost);newT+=nc;lostT+=lost;
  let rv=l.clients*lineRev(l)*bankRevMult();
  if(krach){if(T.cyc)rv*=0.7+bon('cro')*0.3;else if(T.vol)rv*=0.5+bon('cro')*0.4;else if(T.cryp)rv*=lineUp(l,'safe')?0.9:0.4;else if(!T.loyal)rv*=0.85+bon('cro')*0.4}
  if(T.vol)rv*=R(0.3,1.7);if(T.cryp)rv*=1+cryMove*8;
  revenue+=rv;upkT+=l.units*T.upk*(1+lineUp(l,'upk')+bankUpkMod());
  if(T.heat||lineUp(l,'heat'))mod({heat:Math.max(0,(T.heat||0)+lineUp(l,'heat'))*Math.pow(l.units,0.3)*(1-bon('compliance'))});
  if(T.green)mod({rep:0.03})});
 let subs=0;b.subs.forEach(x=>{x.g=x.g*1.003;let w=subWeekly(x);if(CITIES[x.k].vol)w*=R(0.4,1.6);if(krach)w*=0.8+bon('cro')*0.5;subs+=w});
 let desk=0;if(b.keys.trader){const t=b.keys.trader,risk=t.trait==='Requin'?1.8:t.trait==='Prudent'?0.6:1;desk=revenue*(0.1*t.comp/60+gauss()*0.12*risk-(krach?0.15*risk:0));if(desk<0)desk*=1-bon('cro')}
 const X=bankExtrasWeek(krach),W=intlWeek(krach),pdg=b.pdgSal/52,staff=staffW(),struct=structCost(revenue,b.clients);const pre=revenue+subs+desk+X.total+W.net-upkT-staff-pdg-struct,dom=Math.max(0,pre-Math.max(0,W.net)),tax=dom*isRate();if(b.opt)b.taxSaved+=dom*0.25*DIF().tax*havenCut();const profit=pre-tax;
 b.cash+=profit;b.qProfit+=profit;b.yProfit+=profit;b.avgP=b.avgP*0.9+profit*0.1;
 if(free()){S.cash+=pdg;S.inc+=pdg}
 b.last={newC:newT,lost:lostT,revenue,subs,desk,agCost:upkT,staff,profit,pdg,vip:X.vip,deskX:X.desk,funds:X.funds,ins:X.ins,intl:W.net,intlRev:W.rev,intlCost:W.cost,intlTax:W.tax,tax,struct};
 b.sent=clamp(b.sent*Math.exp(gauss()*0.025+m.lastIdx*1.2)+(1-b.sent)*0.03+(profit<0?-0.004:0.001),0.3,3);b.ph.push(sharePrice());if(b.ph.length>104)b.ph.shift();
 b.mods.forEach(x=>x.w--);b.mods=b.mods.filter(x=>x.w>0);
 Object.values(b.keys).forEach(k=>{if(k)k.loy=clamp(k.loy+(55-k.loy)*0.01+(k.trait==='Loyal'?0.1:0))});
 if(b.cash<0){b.neg++;if(b.neg===1||b.neg%3===0)imp.push(`⚠️ La trésorerie de ${esc(b.name)} est négative (${fmt(b.cash)}) ! Il te reste environ ${Math.max(1,Math.ceil((8-b.neg)/4.33))} mois avant la faillite. Renfloue-la ou réduis les coûts.`);
  if(b.neg>=8){imp.push(`💥 <b>${esc(b.name)} fait faillite.</b>`);addLog(`Faillite de ${b.name}.`);stat('bankrupt');S.bank=null;mod({rep:-25,happy:-25,stress:20});return}}else b.neg=0;
 if(!newQ)return;
 if(b.divRate>0&&b.qProfit>0&&(b.noDivUntil||0)>S.week)imp.push('🚫 Dividendes interdits par la BCE (stress test raté).');else if(b.divRate>0&&b.qProfit>0){const dv=b.qProfit*b.divRate;b.cash-=dv;const tg=typeof routeDiv==='function'?routeDiv(b,dv*b.own):(S.cash+=dv*b.own,'toi');b.divTot+=dv*b.own;stat('divs',dv*b.own);imp.push(`💶 ${esc(b.name)} verse ${fmt(dv)} de dividendes (dont <b>${fmt(dv*b.own)}</b> pour ${tg})`)}
 imp.push(`🏦 ${esc(b.name)} — bénéfice du trimestre : ${b.qProfit>=0?'<span class="up">+':'<span class="down">'}${fmt(b.qProfit)}</span> · ${b.lines.map(l=>`${nb(l.clients)} ${TYPES[l.t].cl}`).join(' · ')}`);b.qProfit=0;
 if(b.subs.some(x=>CITIES[x.k].strict)&&S.heat>50&&Math.random()<0.4){const f=RI(1e6,6e6);b.cash-=f;mod({rep:-6});imp.push(`🇺🇸 Le régulateur américain inflige ${fmt(f)} d’amende à ta filiale de New York (soupçons trop élevés).`)}}
function rivalsWeek(imp){const reg=S.market.regime;S.rivals.forEach(r=>{r.cap*=1+0.0006+gauss()*0.003+(reg==='krach'?-0.002:0);r.clients*=1+0.0004+gauss()*0.0015;r.rate=r.rate||0.015});
 if(S.rivals.length&&Math.random()<0.002){const r=pick(S.rivals);r.cap*=0.85;r.clients*=0.93;const t=`Scandale chez ${r.n} : des milliers de clients claquent la porte.`;pushNews(t,'big');imp.push('📰 '+t)}
 if(false){const n=pick(NEW_RIVALS.filter(x=>!S.rivals.find(r=>r.n===x)))||'Nouvelle Banque';S.rivals.push({id:uid(),n,cap:R(10e6,80e6),clients:RI(50000,300000),rate:0.02,branches:0});pushNews(`Une nouvelle banque débarque : ${n}.`)}}
function rivalPick(){return S.rivals.length?pick(S.rivals):{n:pick(NEW_RIVALS),cap:5e8,clients:1e6,id:'x'}}
function opaPrice(r){return Math.round(r.clients*600)}
function rank(){if(!S.bank)return 0;const v=bankValue();return 1+S.rivals.filter(r=>r.cap>v).length}

// ---- Conseil ----
function bankAdvice(){const b=S.bank,L=b.lm||b.last;
 if(b.cash<0)return '🚨 Ta trésorerie est négative : renfloue la banque (section Finances) ou réduis les dépenses, sinon faillite.';
 if(L&&L.profit<0&&L.staff>L.revenue*0.3)return '⚠️ Tes directeurs coûtent trop cher pour la taille de ta banque. Grandis d’abord ou licencie-en un.';
 const full=b.lines.find(l=>l.clients/lineCap(l)>0.85&&b.cash>=TYPES[l.t].cost);if(full){const T=TYPES[full.t];return `💡 Tes ${T.units} (${T.n}) sont pleines à ${Math.round(full.clients/lineCap(full)*100)} % : ouvres-en d’autres pour continuer à grandir.`}
 const lw=b.lines.find(l=>b.cash>=TYPES[l.t].cost&&l.units<=3);if(L&&L.profit<0&&lw)return `💡 Tu perds de l’argent parce que tu n’as pas assez de ${TYPES[lw.t].cl}. Ouvre des ${TYPES[lw.t].units} : plus tu en as, plus tu attires de monde.`;
 if(!b.keys.compliance&&S.heat>30&&b.lines.some(l=>TYPES[l.t].heat))return '⚠️ Tes soupçons montent : recrute un directeur de la conformité.';
 if(b.cash>2e7&&b.lines.length<3)return '💡 Tu as de la trésorerie qui dort : pourquoi ne pas lancer une nouvelle activité (section Activités) ?';
 const big=b.lines.find(l=>b.cash>TYPES[l.t].cost*20&&l.clients/lineCap(l)>0.4);if(big)return `💡 Tu as ${fmt(b.cash)} qui dorment : ouvre des ${TYPES[big.t].units} par 10 pour accélérer, ou une filiale à l’étranger.`;
 const nu=Object.entries(UPGRADES).find(([k,u])=>!b.up[k]&&(u.type===null||has(u.type))&&b.cash>=u.cost*1.2);if(nu)return `💡 Tu peux t’offrir ${nu[1].t} (${upDesc(nu[1])}).`;
 return '👍 Tout roule. Continue d’ouvrir des unités au fur et à mesure qu’elles se remplissent.'}

// ---- Équipe ----
function genCandidate(role){const tr=pick(Object.keys(TRAITS)),T=TRAITS[tr];const comp=clamp(RI(30,88)+(T.comp||0),10,100);const loy=clamp(RI(35,80)+(T.loy||0));
 const sal=Math.round(ROLES[role].base*(0.6+comp/100)*T.sal/1000)*1000;return {id:uid(),n:`${Math.random()<0.5?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`,comp,loy,sal,trait:tr}}
function recruitModal(role){const c3=[genCandidate(role),genCandidate(role),genCandidate(role)];
 return {title:`🧑‍💼 Recruter : ${ROLES[role].t}`,rt:'Recrutement',text:`<p>Chaque directeur apporte un bonus de <b>+(compétence ÷ 2,5) %</b> ${ROLES[role].e}, sur toutes tes activités.</p>`,choices:c3.map(c=>({l:`${c.n} — ${fmt(c.sal)}/an`,sub:`Bonus +${Math.round(c.comp/2.5)} % ${ROLES[role].e} · ${c.trait} (${TRAITS[c.trait].d})`,f:()=>{S.bank.keys[role]=c;stat('hires');return `${c.n} rejoint ta banque : +${Math.round(c.comp/2.5)} % ${ROLES[role].e}.`}})).concat([{l:'Aucun ne me plaît'}])}}
function keyModal(role){const b=S.bank,k=b.keys[role];if(!k)return null;
 return {title:esc(k.n),rt:ROLES[role].t,text:`<p>${ROLES[role].t} · <b>+${Math.round(k.comp/2.5)} % ${ROLES[role].e}</b></p><p>Salaire ${fmt(k.sal)}/an · loyauté ${Math.round(k.loy)}/100 · ${k.trait} (${TRAITS[k.trait].d})</p>`,choices:[
  {l:'Augmenter de 10 %',sub:'+15 loyauté',f:()=>{k.sal=Math.round(k.sal*1.1);k.loy=clamp(k.loy+15);return `${k.n} te remercie chaleureusement.`}},
  {l:'Licencier',sub:`Indemnités : ${fmt(k.sal/4)}`,f:()=>{b.cash-=k.sal/4;b.keys[role]=null;addEnemy(k.n,`ton ancien ${ROLES[role].t.toLowerCase()}, viré sans ménagement`,k.trait==='Véreux'||k.trait==='Requin'?65:40,30);return `${k.n} quitte la banque avec son carton.`}},
  {l:'Fermer'}]}}

// ---- Concurrence & international ----
function opaModal(id){const r=S.rivals.find(x=>x.id===id),b=S.bank,price=opaPrice(r);
 return {title:`⚔️ Racheter ${r.n}`,rt:'Rachat',text:`<p>Prix : <b>${fmt(price)}</b> (600 € par client).</p><p>Ses <b>${nb(r.clients)} clients</b> et <b>${Math.ceil(r.clients/2000)} agences</b> rejoignent ton activité de banque de détail (créée si besoin).</p><p class="muted">Trésorerie : ${fmt(b.cash)}. 20 % de risque que leur conseil refuse (tu perds alors 3 % du prix en frais).</p>`,choices:[
  {l:'Lancer l’OPA',dis:b.cash<price,f:()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(Math.random()<0.2){b.cash-=price*0.03;return `Le conseil de ${r.n} refuse ton offre. Frais d’avocats : ${fmt(price*0.03)}.`}
   b.cash-=price;let l=b.lines.find(x=>x.t==='detail');if(!l){l={t:'detail',units:0,clients:0};b.lines.push(l)}l.clients+=r.clients;l.units+=Math.ceil(r.clients/2000);S.rivals=S.rivals.filter(x=>x!==r);mod({rep:8});stat('opa');addLog(`Rachat de ${r.n}.`);pushNews(`${b.name} rachète ${r.n} !`,'big');return `🎉 ${r.n} est à toi ! +${nb(r.clients)} clients.`}},
  {l:'Renoncer'}]}}
function openSub(k){const b=S.bank,c=CITIES[k];if(b.subs.find(x=>x.k===k))return 'Déjà implanté.';if(b.subs.length>=2&&!b.keys.intl)return 'Recrute d’abord un directeur international (obligatoire à partir de la 3e filiale).';if(b.cash<c.cost)return `Il faut ${fmt(c.cost)} dans la trésorerie de la banque.`;if(!spend('fin'))return;
 b.cash-=c.cost;b.subs.push({k,g:1,since:S.week});mod({rep:3});stat('subs');return `🌍 Filiale ouverte : ${c.t} ! Elle rapporte environ ${fmt(c.w*52/12)} par mois (et ça grandit).`}

// ---- Décisions du mois ----
function bankDecision(){const b=S.bank,L=b.last,Rw=Math.max(5000,L?L.revenue:5000),T=mainT();const ML=b.lines[0];const Fix=RI(50000,450000);
 const D=[
  {c:true,t:'📣 Partenariat avec un influenceur',x:'Un youtubeur finance (2 millions d’abonnés) propose de promouvoir ta banque.',ch:[
   {l:`Signer (${fmt(Rw*2)})`,sub:'+60 % de nouveaux clients pendant 2 mois',f:()=>{b.cash-=Rw*2;addMod('Pub influenceur',{inflow:0.6},8);return 'Les vidéos cartonnent, les inscriptions explosent !'}},
   {l:'Refuser',sub:'Rien ne change',f:()=>'Tu préfères une image sérieuse.'}]},
  {c:true,t:'🏭 Un gros pari risqué',x:'Un très gros client te propose une opération juteuse… mais risquée.',ch:[
   {l:'Accepter',sub:`70 % : +${fmt(Rw*3)} · 30 % : −${fmt(Rw*5)}`,f:()=>{if(Math.random()<0.7+bon('cro')*0.3){b.cash+=Rw*3;mod({rep:2});return `Jackpot : +${fmt(Rw*3)}.`}b.cash-=Rw*5*(1-bon('cro'));return `Ça tourne mal. Perte : ${fmt(Rw*5*(1-bon('cro')))}.`}},
   {l:'Refuser',sub:'Pas de risque',f:()=>'Prudence.'}]},
  {c:true,t:'🏪 Une affaire immobilière',x:()=>`On te propose des locaux à prix cassé pour ouvrir une ${T.unit}.`,ch:[
   {l:`Ouvrir (${fmt(T.cost*0.4)})`,sub:`+1 ${T.unit} à −60 %`,dis:b.cash<T.cost*0.4,f:()=>{b.cash-=T.cost*0.4;ML.units++;return `Nouvelle ${T.unit} ouverte. Bonne affaire !`}},
   {l:'Décliner',sub:'Rien ne change',f:()=>'Tant pis.'}]},
  {c:true,t:'💻 Panne informatique géante',x:'Plus rien ne marche depuis ce matin. Les clients s’impatientent.',ch:[
   {l:`Payer des experts en urgence (${fmt(Fix)})`,sub:'Tout est réparé, aucun client perdu',f:()=>{b.cash-=Fix;return 'Réparé en 3 heures. Ouf.'}},
   {l:'Laisser l’équipe interne gérer',sub:'Gratuit · risque de perdre 5 % des clients',f:()=>{if(Math.random()<0.5){b.clients*=0.95;mod({rep:-3});return 'Trois jours de panne. 5 % des clients partent.'}return 'Ton équipe s’en sort. Bravo à elle.'}}]},
  {c:()=>b.own>0.3,t:'💼 Un fonds veut entrer au capital',x:'Un fonds d’investissement veut acheter 10 % de ta banque.',ch:[
   {l:`Vendre 10 % (+${fmt(bankValue()*0.1)} pour la banque)`,sub:`Ta part passe de ${Math.round(b.own*100)} % à ${Math.round(b.own*90)} %`,f:()=>{b.cash+=bankValue()*0.1;b.own*=0.9;return 'L’argent arrive dans la trésorerie. De quoi accélérer !'}},
   {l:'Garder le contrôle',sub:'Rien ne change',f:()=>'Tu restes maître chez toi.'}]},
  {c:true,t:'⚽ Sponsoring du club de foot',x:'Le club de football de la ville cherche un sponsor maillot.',ch:[
   {l:`Sponsoriser (${fmt(Rw*3)})`,sub:'+6 réputation et +30 % de nouveaux clients pendant 3 mois',f:()=>{b.cash-=Rw*3;mod({rep:6});addMod('Sponsoring foot',{inflow:0.3},13);return 'Ton logo sur le maillot !'}},
   {l:'Non merci',sub:'Rien ne change',f:()=>'Le club trouve un sponsor de kebab.'}]},
  {c:true,t:'🚀 Une fintech propose sa techno',x:'Une startup a créé un algorithme qui vend mieux tes produits.',ch:[
   {l:`Investir (${fmt(Rw*4)})`,sub:'50 % : +10 % de revenus par client pour toujours · 50 % : rien',f:()=>{b.cash-=Rw*4;if(Math.random()<0.5){addMod('Algorithme fintech',{rev:0.1},99999);return 'Ça marche ! +10 % de revenus par client, définitivement.'}return 'L’algorithme recommande des crédits à des chats. Échec.'}},
   {l:'Refuser',sub:'Rien ne change',f:()=>'Tu restes à l’ancienne.'}]},
  {c:true,t:'📺 Passage au JT de 20h',x:'TF1 veut faire un reportage sur ta banque « qui monte ».',ch:[
   {l:'Accepter',sub:'70 % : +5 réputation et +40 % de nouveaux clients (2 mois) · 30 % : −4 réputation',f:()=>{if(Math.random()<0.7){mod({rep:5});addMod('Effet JT',{inflow:0.4},8);return 'Tu crèves l’écran.'}mod({rep:-4});return 'Tu bafouilles en direct. Le montage est cruel.'}},
   {l:'Décliner',sub:'Rien ne change',f:()=>'Pour vivre heureux, vivons cachés.'}]},
  {c:()=>Object.values(b.keys).some(k=>k),t:'💰 Demande d’augmentation',x:()=>`${Object.values(b.keys).find(k=>k).n} réclame +20 % de salaire, sinon il/elle écoute les offres des concurrents.`,ch:[
   {l:'Accepter',sub:'+20 % de salaire, loyauté au max',f:()=>{const k=Object.values(b.keys).find(k=>k);k.sal=Math.round(k.sal*1.2);k.loy=95;return `${k.n} reste et se donne à fond.`}},
   {l:'Refuser',sub:'50 % de risque qu’il/elle parte',f:()=>{const e=Object.entries(b.keys).find(([r,k])=>k);if(Math.random()<0.5+(e[1].trait==='Loyal'?-0.4:0)){b.keys[e[0]]=null;return `${e[1].n} claque la porte.`}e[1].loy-=10;return `${e[1].n} reste… en boudant.`}}]},
  {c:()=>Object.values(b.keys).some(k=>k&&k.trait==='Véreux'),t:'🕵️ Trahison',x:()=>`L’audit découvre que ${Object.values(b.keys).find(k=>k&&k.trait==='Véreux').n} détourne de l’argent.`,ch:[
   {l:'Porter plainte et le virer',sub:`−${fmt(Fix)} · +2 réputation`,f:()=>{const [r,k]=Object.entries(b.keys).find(([r,k])=>k&&k.trait==='Véreux');b.keys[r]=null;b.cash-=Fix;mod({rep:2});return `${k.n} est arrêté(e).`}},
   {l:'Étouffer l’affaire et le faire chanter',sub:'Il devient Loyal · soupçons +8',f:()=>{const k=Object.values(b.keys).find(k=>k&&k.trait==='Véreux');k.trait='Loyal';k.loy=100;mod({heat:8});return `${k.n} te sera désormais totalement dévoué(e).`}}]},
  {c:()=>S.market.regime==='krach',t:'😱 Les clients paniquent',x:'Avec le krach, les clients veulent tout retirer.',ch:[
   {l:`Campagne pour rassurer (${fmt(Rw*2)})`,sub:'Aucun client perdu',f:()=>{b.cash-=Rw*2;return 'Le calme revient.'}},
   {l:'Ne rien faire',sub:'Tu perds 8 % des clients',f:()=>{b.clients*=0.92;mod({rep:-2});return 'Des clients partent.'}}]},
  {c:true,t:'🔓 Fuite de données',x:'Un hacker publie les adresses e-mail de tes clients.',ch:[
   {l:'Prévenir tout le monde',sub:`−${fmt(Fix)} · −2 réputation`,f:()=>{b.cash-=Fix;mod({rep:-2});return 'Transparence saluée par la CNIL.'}},
   {l:'Ne rien dire',sub:'Gratuit · 40 % : −8 réputation, soupçons +8',f:()=>{if(Math.random()<0.4){mod({rep:-8,heat:8});return 'Ça finit par se savoir. Scandale.'}return 'Personne ne remarque rien.'}}]},
  {c:true,t:'🎁 Offre de bienvenue',x:'Ton équipe marketing propose une prime de bienvenue pour les nouveaux clients pendant 2 mois.',ch:[
   {l:`Lancer l’offre (${fmt(Rw*2)})`,sub:'+100 % de nouveaux clients pendant 2 mois',f:()=>{b.cash-=Rw*2;addMod('Offre de bienvenue',{inflow:1},8);return 'Les nouveaux clients affluent !'}},
   {l:'Non',sub:'Rien ne change',f:()=>'Pas de cadeaux.'}]},
  {c:()=>b.listed&&b.own<0.5,t:'⚔️ Rumeur d’OPA hostile',x:'Un concurrent ramasse discrètement tes actions en bourse.',ch:[{l:'Se préparer',f:()=>{S.pend.push({w:S.week+RI(2,6),f:'opaOnYou'});return 'Tes avocats sont sur le pont.'}}]},
  // --- spécifiques aux types ---
  {c:()=>has('detail'),w:2,t:'✊ Grève dans les agences',x:'Les conseillers réclament une prime.',ch:[{l:`Verser la prime (${fmt(Fix)})`,sub:'Tout rentre dans l’ordre',f:()=>{b.cash-=Fix;return 'Prime versée, sourires retrouvés.'}},{l:'Tenir bon',sub:'−1 semaine de revenus, −2 réputation',f:()=>{b.cash-=Rw;mod({rep:-2});return 'Une semaine de grève. Les clients râlent.'}}]},
  {c:()=>has('detail'),w:2,t:'🏢 Un réseau d’agences à vendre',x:'Un concurrent ferme 10 agences en province et te les propose toutes équipées.',ch:[{l:`Les racheter (${fmt(1.05e6)})`,sub:'+10 agences à −30 %',dis:b.cash<1.05e6,f:()=>{b.cash-=1.05e6;b.lines.find(l=>l.t==='detail').units+=10;return '10 agences de plus !'}},{l:'Non merci',sub:'Rien ne change',f:()=>'Elles deviendront des agences immobilières.'}]},
  {c:()=>has('neo'),w:2,t:'📲 Bug dans l’appli',x:'Une mise à jour affiche à certains utilisateurs le solde… d’un autre utilisateur.',ch:[{l:`Tout corriger en urgence (${fmt(Fix)})`,sub:'Aucune perte',f:()=>{b.cash-=Fix;return 'Corrigé dans la nuit. Personne n’a eu le temps de s’en plaindre.'}},{l:'Faire une blague sur Twitter',sub:'50 % : buzz positif (+50 % d’inscriptions 2 mois) · 50 % : −8 % d’utilisateurs',f:()=>{if(Math.random()<0.5){addMod('Buzz de la blague',{inflow:0.5},8);return 'Les gens adorent ton humour. Inscriptions en hausse !'}b.lines.find(l=>l.t==='neo').clients*=0.92;return 'Ça passe très mal. Des utilisateurs ferment leur compte.'}}]},
  {c:()=>has('neo'),w:2,t:'🦄 Levée de fonds de folie',x:'Des fonds américains veulent investir massivement dans ta néobanque.',ch:[{l:'Accepter (tu cèdes 15 %)',sub:`+${fmt(Math.max(5e6,bankValue()*0.3))} dans la trésorerie`,f:()=>{b.cash+=Math.max(5e6,bankValue()*0.3);b.own*=0.85;return 'Pluie de dollars ! De quoi ouvrir des serveurs à la pelle.'}},{l:'Refuser',sub:'Tu gardes tes parts',f:()=>'Tu restes indépendant.'}]},
  {c:()=>has('privee'),w:2,t:'🛥️ Le caprice d’un milliardaire',x:'Ton plus gros client exige que tu l’accompagnes personnellement en croisière une semaine.',ch:[{l:'Y aller',sub:'+5 réputation, +10 grandes fortunes recommandées',f:()=>{mod({rep:5,stress:-5});b.lines.find(l=>l.t==='privee').clients+=10;return 'Champagne et cigares. Il te recommande à tous ses amis.'}},{l:'Envoyer un collaborateur',sub:'Il risque de partir',f:()=>{if(Math.random()<0.5){b.lines.find(l=>l.t==='privee').clients-=1;return 'Vexé, il part chez un concurrent.'}return 'Il accepte ton bras droit. Ouf.'}}]},
  {c:()=>has('privee'),w:2,t:'🖼️ Un héritier veut tout vendre',x:'Un jeune héritier veut liquider la collection de tableaux de sa famille.',ch:[{l:'Organiser la vente',sub:`+${fmt(Rw*3)} de commissions`,f:()=>{b.cash+=Rw*3;return 'Vente record à l’hôtel des ventes.'}},{l:'Le convaincre de garder',sub:'+3 réputation',f:()=>{mod({rep:3});return 'Sa famille te remercie.'}}]},
  {c:()=>has('affaires'),w:2,t:'🤝 Méga-fusion',x:'Deux géants du CAC 40 veulent fusionner et cherchent une banque conseil.',ch:[{l:'Mobiliser toutes tes équipes',sub:`60 % : +${fmt(Rw*6)} · 40 % : −${fmt(Rw)}`,f:()=>{if(Math.random()<0.6+bon('cco')*0.3){b.cash+=Rw*6;mod({rep:4});return 'Deal du siècle bouclé. Ton nom est partout.'}b.cash-=Rw;return 'Le deal capote. Les frais restent pour toi.'}},{l:'Passer ton tour',sub:'Rien ne change',f:()=>'Un concurrent rafle le mandat.'}]},
  {c:()=>has('affaires'),w:2,t:'🔔 Une introduction en bourse ratée',x:'Une société que tu as introduite en bourse s’effondre le premier jour.',ch:[{l:'Racheter des actions pour soutenir le cours',sub:`−${fmt(Rw*2)} · réputation préservée`,f:()=>{b.cash-=Rw*2;return 'Le cours se stabilise. Ton image est sauve.'}},{l:'Laisser couler',sub:'−6 réputation',f:()=>{mod({rep:-6});return 'Les investisseurs t’en veulent.'}}]},
  {c:()=>has('mutualiste'),w:2,t:'🌧️ Mauvaise récolte',x:'Une sécheresse frappe les agriculteurs sociétaires. Ils demandent un report de leurs crédits.',ch:[{l:'Accepter le report',sub:`−${fmt(Rw*2)} · +5 réputation, sociétaires encore plus fidèles`,f:()=>{b.cash-=Rw*2;mod({rep:5});addMod('Solidarité rurale',{inflow:0.3},13);return 'Les campagnes te sont reconnaissantes.'}},{l:'Refuser',sub:'−6 réputation, −5 % de sociétaires',f:()=>{mod({rep:-6});b.lines.find(l=>l.t==='mutualiste').clients*=0.95;return 'La colère gronde dans les campagnes.'}}]},
  {c:()=>has('mutualiste'),w:2,t:'🗳️ Assemblée générale des sociétaires',x:'Les sociétaires votent la répartition des bénéfices.',ch:[{l:'Leur reverser une ristourne',sub:`−${fmt(Rw*1.5)} · +40 % de nouveaux sociétaires (3 mois)`,f:()=>{b.cash-=Rw*1.5;addMod('Ristourne aux sociétaires',{inflow:0.4},13);return 'Standing ovation.'}},{l:'Tout garder pour investir',sub:'−3 réputation',f:()=>{mod({rep:-3});return 'Quelques grincements de dents.'}}]},
  {c:()=>has('verte'),w:2,t:'☀️ Un parc solaire géant',x:'Un projet de parc solaire cherche un financeur.',ch:[{l:'Financer le projet',sub:`−${fmt(Rw*3)} · +8 réputation et +30 % de clients (3 mois)`,f:()=>{b.cash-=Rw*3;mod({rep:8});addMod('Parc solaire',{inflow:0.3},13);return 'Inauguration en grande pompe. Ta banque devient une référence.'}},{l:'Trop cher',sub:'Rien ne change',f:()=>'Le projet attendra.'}]},
  {c:()=>has('verte'),w:2,t:'🛢️ Tentation pétrolière',x:'Une compagnie pétrolière te propose un contrat très juteux… en toute discrétion.',ch:[{l:'Accepter en secret',sub:`+${fmt(Rw*5)} · 40 % de risque de scandale (−20 réputation)`,f:()=>{b.cash+=Rw*5;if(Math.random()<0.4){mod({rep:-20});return 'Greenpeace découvre tout. Scandale « greenwashing » !'}return 'Personne n’en saura rien… pour l’instant.'}},{l:'Refuser',sub:'+3 réputation',f:()=>{mod({rep:3});return 'Tes valeurs avant tout.'}}]},
  {c:()=>has('pro'),w:2,t:'🥖 Le boulanger en difficulté',x:'Une PME historique de la ville risque de fermer sans un prêt de sauvetage.',ch:[{l:'La sauver',sub:`−${fmt(Rw)} · +4 réputation, +30 % d’entreprises clientes (2 mois)`,f:()=>{b.cash-=Rw;mod({rep:4});addMod('Héros des PME',{inflow:0.3},8);return 'La presse locale t’adore.'}},{l:'Refuser',sub:'Rien ne change',f:()=>'Elle ferme. Triste.'}]},
  {c:()=>has('pro'),w:2,t:'📉 Vague de faillites',x:'Plusieurs entreprises clientes font faillite en même temps.',ch:[{l:'Provisionner les pertes',sub:`−${fmt(Rw*2)}`,f:()=>{b.cash-=Rw*2;return 'Ça pique mais c’est géré.'}},{l:'Les faire traîner en justice',sub:'50 % : −0 € · 50 % : −' +fmt(Rw*4),f:()=>{if(Math.random()<0.5)return 'Tes avocats récupèrent tout.';b.cash-=Rw*4;return 'Procédures interminables et coûteuses.'}}]},
  {c:()=>has('immo'),w:2,t:'🏗️ Promoteur ambitieux',x:'Un promoteur veut financer 500 logements neufs avec toi.',ch:[{l:'Financer',sub:`65 % : +${fmt(Rw*4)} · 35 % : −${fmt(Rw*3)}`,f:()=>{if(Math.random()<0.65+bon('cro')*0.2){b.cash+=Rw*4;return 'Les appartements se vendent comme des petits pains.'}b.cash-=Rw*3;return 'Le chantier s’arrête. Perte sèche.'}},{l:'Refuser',sub:'Rien ne change',f:()=>'Prudence.'}]},
  {c:()=>has('immo'),w:2,t:'🔑 Primo-accédants',x:'Le gouvernement lance un prêt aidé pour les jeunes acheteurs.',ch:[{l:'Le distribuer',sub:'+50 % d’emprunteurs pendant 3 mois',f:()=>{addMod('Prêt aidé',{inflow:0.5},13);return 'Les jeunes couples affluent.'}},{l:'Ignorer',sub:'Rien ne change',f:()=>'Tu laisses ça aux autres.'}]},
  {c:()=>has('offshore'),w:2,t:'📄 Fuite de documents',x:'Un consortium de journalistes prépare les « Caïman Papers ».',ch:[{l:`Payer des avocats pour bloquer (${fmt(Rw*3)})`,sub:'Soupçons −10',f:()=>{b.cash-=Rw*3;mod({heat:-10});return 'La publication est repoussée sine die.'}},{l:'Laisser sortir',sub:'Soupçons +20, −10 réputation',f:()=>{mod({heat:20,rep:-10});pushNews('Les « Caïman Papers » éclaboussent une banque offshore.','big');return 'Ton nom est partout dans la presse.'}}]},
  {c:()=>has('offshore'),w:2,t:'🌴 Un oligarque frappe à la porte',x:'Un oligarque sous sanctions veut cacher sa fortune chez toi.',ch:[{l:'Accepter',sub:`+${fmt(Rw*6)} · soupçons +18`,f:()=>{b.cash+=Rw*6;mod({heat:18*(1-bon('compliance'))});stat('laundry');return 'Ses yachts changent de pavillon. Toi, tu changes de standing.'}},{l:'Refuser',sub:'Rien ne change',f:()=>'Même toi, tu as des limites.'}]},
  {c:()=>has('crypto'),w:2,t:'🐋 Une baleine crypto',x:'Un investisseur géant veut faire passer 500 M€ de Bitcoin par ta plateforme.',ch:[{l:'Accepter',sub:`+${fmt(Rw*4)} de commissions · soupçons +6`,f:()=>{b.cash+=Rw*4;mod({heat:6});return 'Les frais de transaction pleuvent.'}},{l:'Demander d’où vient l’argent',sub:'+2 réputation',f:()=>{mod({rep:2});return 'Il disparaît sans répondre.'}}]},
  {c:()=>has('crypto'),w:2,t:'🔐 Piratage de portefeuilles',x:'Des hackers ont vidé des portefeuilles clients.',ch:[{l:`Rembourser tout le monde (${fmt(Rw*4)})`,sub:'Aucun client perdu, +3 réputation',f:()=>{b.cash-=Rw*4;mod({rep:3});return 'Tes clients te font confiance.'}},{l:'« Ce n’est pas notre faute »',sub:'−15 % d’utilisateurs',f:()=>{b.lines.find(l=>l.t==='crypto').clients*=0.85;mod({rep:-5});return 'Exode massif vers la concurrence.'}}]},
  {c:()=>has('discrete'),w:2,t:'🚔 Descente de police',x:()=>`Le ${S.chars.cop.n} perquisitionne un de tes salons privés.`,ch:[{l:'Faire disparaître les dossiers',sub:'60 % : rien trouvé · 40 % : soupçons +25',f:()=>{if(Math.random()<0.6){return 'Ils repartent bredouilles.'}mod({heat:25});return 'Ils trouvent un carton oublié. Aïe.'}},{l:'Fermer le salon',sub:`−1 salon, soupçons −10`,f:()=>{const l=b.lines.find(l=>l.t==='discrete');l.units=Math.max(1,l.units-1);mod({heat:-10});return 'Tu sacrifies un salon pour calmer le jeu.'}}]},
  {c:()=>has('discrete'),w:2,t:'💼 Un client très très spécial',x:'Un client arrive avec dix valises et deux gardes du corps.',ch:[{l:'Accepter',sub:`+${fmt(Rw*5)} · soupçons +15`,f:()=>{b.cash+=Rw*5;mod({heat:15*(1-bon('compliance'))});stat('laundry');return 'Ça fait beaucoup de billets à compter.'}},{l:'Refuser poliment',sub:'Risque de représailles',f:()=>{if(Math.random()<0.3){mod({health:-10});return 'Le lendemain, ta voiture a « pris feu ».'}return 'Il repart sans un mot.'}}]},
  {c:()=>has('influ'),w:2,t:'🔥 Bad buzz',x:'Une influenceuse cliente accuse ta banque de bloquer son compte… en live devant 3 millions de personnes.',ch:[{l:'Lui offrir un an de frais',sub:`−${fmt(Rw)} · elle fait une story positive`,f:()=>{b.cash-=Rw;addMod('Story positive',{inflow:0.4},4);return 'Elle te remercie en live. Retournement de situation !'}},{l:'Contre-attaquer',sub:'50/50 : buzz géant ou −10 % de clients',f:()=>{if(Math.random()<0.5){addMod('Clash viral',{inflow:1},8);return 'Le clash devient un mème. Inscriptions record !'}b.lines.find(l=>l.t==='influ').clients*=0.9;return 'Ses fans désertent en masse.'}}]},
  {c:()=>has('influ'),w:2,t:'🏆 Gala des influenceurs',x:'Tu peux sponsoriser la grande cérémonie des influenceurs.',ch:[{l:`Sponsoriser (${fmt(Rw*2)})`,sub:'+70 % de nouveaux clients pendant 2 mois',f:()=>{b.cash-=Rw*2;addMod('Gala des influenceurs',{inflow:0.7},8);return 'Ton logo partout sur Instagram.'}},{l:'Non',sub:'Rien ne change',f:()=>'Tu préfères rester discret.'}]},
  {c:()=>has('foot'),w:2,t:'🌟 La nouvelle star du foot',x:'Un prodige de 19 ans vient de signer un contrat à 20 M€ par an. Tous les banquiers le courtisent.',ch:[{l:`Lui offrir une Lamborghini (${fmt(350000)})`,sub:'80 % : il signe et ramène ses coéquipiers (+8 footballeurs)',f:()=>{b.cash-=350000;if(Math.random()<0.8){b.lines.find(l=>l.t==='foot').clients+=8;return 'Il signe ! Et ses potes suivent.'}return 'Il prend la voiture… et signe chez le concurrent.'}},{l:'Rester classe',sub:'Rien ne change',f:()=>'Tu ne joues pas ce jeu-là.'}]},
  {c:()=>has('foot'),w:2,t:'📰 Un client dans le scandale',x:'Un de tes footballeurs est pris dans une affaire de paris truqués.',ch:[{l:'Le défendre',sub:'−5 réputation',f:()=>{mod({rep:-5});return 'Les autres joueurs apprécient ta loyauté.'}},{l:'Le lâcher',sub:'−1 client, +2 réputation',f:()=>{b.lines.find(l=>l.t==='foot').clients-=1;mod({rep:2});return 'Tu préserves ton image.'}}]},
  {c:()=>has('luxe'),w:2,t:'💍 Le caprice d’une star',x:'Une chanteuse cliente exige un coffre-fort en forme de cœur pour ses bijoux.',ch:[{l:`Le faire fabriquer (${fmt(Rw)})`,sub:'+4 réputation, elle te recommande',f:()=>{b.cash-=Rw;mod({rep:4});addMod('Recommandation de star',{inflow:0.4},8);return 'Elle poste une photo avec son coffre. Toutes les stars veulent le même.'}},{l:'Refuser',sub:'Elle risque de partir',f:()=>{if(Math.random()<0.5){b.lines.find(l=>l.t==='luxe').clients-=1;return 'Elle claque la porte (et le tweete).'}return 'Elle boude mais reste.'}}]},
  {c:()=>has('luxe'),w:2,t:'🎬 Festival de Cannes',x:'Tu peux organiser la soirée la plus sélecte du Festival.',ch:[{l:`Organiser (${fmt(Rw*3)})`,sub:'+6 réputation, +60 % de stars (2 mois)',f:()=>{b.cash-=Rw*3;mod({rep:6});addMod('Soirée à Cannes',{inflow:0.6},8);return 'Toute la Croisette en parle.'}},{l:'Non',sub:'Rien ne change',f:()=>'Tu regardes ça à la télé.'}]}
 ];
 const el=D.filter(d=>typeof d.c==='function'?d.c():d.c);let tot=el.reduce((s,d)=>s+(d.w||1),0),r=Math.random()*tot,d=el[0];for(const x of el){r-=(x.w||1);if(r<=0){d=x;break}}
 return {title:d.t,rt:d.t,text:`<p>${typeof d.x==='function'?d.x():d.x}</p>`,choices:d.ch}}

// ---- Panneau ----
function bankPanel(){const b=S.bank,L=b.lm,T=mainT();let h=typeof groupCard==='function'?groupCard():'';
 const multi=b.lines.length>1;const cl=multi?'clients':T.cl;
 h+=`<div class="card"><h3>${T.e} ${esc(b.name)}${b.listed?' <span class="pill">Cotée</span>':''} <span class="pill">${rank()}e banque du pays</span></h3><p class="muted">${b.lines.map(l=>TYPES[l.t].n).join(' + ')}</p>
 <div class="grid2" style="margin-top:6px"><div><span>💰 Trésorerie</span><br><b class="big2 ${b.cash<0?'down':''}">${fmt(b.cash)}</b></div><div><span>📈 Bénéfice / mois</span><br><b class="big2 ${L&&L.profit<0?'down':'up'}">${L?(L.profit>=0?'+':'')+fmt(L.profit):'—'}</b></div>
 <div><span>👥 ${cl[0].toUpperCase()+cl.slice(1)}</span><br><b>${nb(b.clients)}</b>${L?` <small class="up">+${nb(L.newC-L.lost)}/mois</small>`:''}</div><div><span>🏢 Unités</span><br><b>${b.lines.reduce((s,l)=>s+l.units,0)}</b></div></div>
 ${L?`<p class="muted" style="margin-top:8px">Ce mois-ci : clients ${fmt(L.revenue)}${L.subs?` + filiales ${fmt(L.subs)}`:''}${b.keys.trader?` ${L.desk>=0?'+':'−'} marchés ${fmt(Math.abs(L.desk))}`:''} − unités ${fmt(L.agCost)}${L.staff?` − directeurs ${fmt(L.staff)}`:''}${(L.vip||0)+(L.deskX||0)+(L.funds||0)+(L.ins||0)?` ${((L.vip||0)+(L.deskX||0)+(L.funds||0)+(L.ins||0))>=0?'+':'−'} autres métiers ${fmt(Math.abs((L.vip||0)+(L.deskX||0)+(L.funds||0)+(L.ins||0)))}`:''} − ton salaire ${fmt(L.pdg||0)}${L.intl?` ${L.intl>=0?'+':'−'} international ${fmt(Math.abs(L.intl))}`:''}${L.struct?` − frais de structure ${fmt(L.struct)}`:''}${L.tax?` − impôt sur les bénéfices ${fmt(L.tax)}`:''}</p>`:''}
 <p style="margin-top:8px">${bankAdvice()}</p>
 ${b.mods.length?`<p class="muted">Effets en cours : ${b.mods.map(m=>`${m.t}${m.w<9999?` (${Math.ceil(m.w/4.33)} mois)`:''}`).join(' · ')}</p>`:''}
 <p class="muted">Valeur de la banque ≈ ${fmt(bankValue())} (ta part : ${Math.round(b.own*100)} %)</p></div>`;
 h+=sec('b_grow','🚀 Développement',()=>b.lines.map((l,i)=>{const LT=TYPES[l.t],cap=lineCap(l),fill=l.clients/cap,goal=LT.goal;const btn=n=>`<button class="mini" ${b.cash<LT.cost*n?'disabled':''} onclick="doAct('unit','${i}|${n}')">+${n}</button>`;
  return `<div class="card" style="background:var(--card2)"><b>${LT.e} ${LT.n}</b><div class="stock"><div class="nm"><b>${l.units} ${l.units>1?LT.units:LT.unit}</b><small>${nb(l.clients)} ${LT.cl} · pleines à ${Math.round(fill*100)} % · ${fmt(lineRev(l)*52/12)}/mois par ${LT.cl.split(' ')[0].replace(/s$/,'')}</small></div><div class="btns">${btn(1)}${b.cash>=LT.cost*10?btn(10):''}${b.cash>=LT.cost*100?btn(100):''}</div></div>
  <div class="bar"><i style="width:${Math.min(100,fill*100)}%;background:${fill>0.9?'#f0a22e':'var(--green)'}"></i></div><p class="muted" style="margin-top:4px">1 ${LT.unit} = ${fmt(LT.cost)} · ${nb(LT.cap*(1+lineUp(l,'cap')))} places · entretien ${fmt(LT.upk*(1+lineUp(l,'upk'))*52/12)}/mois</p>
  <p class="muted">🎯 ${l.tier?`Palier ${l.tier+1}`:`Objectif « ${goal.n} »`} : ${nb(Math.min(l.clients,goalOf(l)))} / ${nb(goalOf(l))} ${LT.cl}${l.tier?` · ${l.tier} palier${l.tier>1?'s':''} franchi${l.tier>1?'s':''} 🏅`:''}</p><div class="bar"><i style="width:${Math.min(100,l.clients/goalOf(l)*100)}%;background:var(--or)"></i></div>
  ${LT.ups.map(([id,lb,c])=>{const u=UPGRADES[id],on=b.up[id];return `<div class="stock"><div class="nm"><b>${lb}</b><small>${upDesc(u)}${on?'':` · ${fmt(c)}`}</small></div>${on?'<span class="pill">✓</span>':`<button class="mini" ${b.cash<c?'disabled':''} onclick="doAct('launch','${id}')">Acheter</button>`}</div>`}).join('')}</div>`}).join('')+
  abtn('pub','📺 Campagne de pub',`${fmt(Math.max(50000,(b.last?b.last.revenue:5000)*3))} · +100 % de nouveaux clients pendant 2 mois`)+
  `<p class="muted" style="margin-top:8px">Améliorations générales</p>`+COMMON_UPS.map(([id,lb,c,e,d])=>{const on=b.up[id];return `<div class="stock"><div class="nm"><b>${lb}</b><small>${d}${on?'':` · ${fmt(c)}`}</small></div>${on?'<span class="pill">✓</span>':`<button class="mini" ${b.cash<c?'disabled':''} onclick="doAct('launch','${id}')">Acheter</button>`}</div>`}).join(''),true);
 h+=sec('b_div',`🧩 Activités (${b.lines.length}/${Object.keys(TYPES).length})`,()=>`<p class="muted">Diversifie ta banque : chaque nouvelle activité a ses propres clients, ses unités, ses améliorations, ses événements et son objectif.</p>`+abtn('diversify','🧩 Lancer une nouvelle activité',`À partir de ${fmt(Math.min(...Object.keys(TYPES).filter(t=>!has(t)).map(divCost).concat([Infinity])))}`));
 h+=sec('b_team',`👥 Directeurs (${Object.values(b.keys).filter(Boolean).length}/6)`,()=>Object.entries(ROLES).map(([r,d])=>{const k=b.keys[r];return k?`<div class="stock" onclick="if(!queue.length)openModal(keyModal('${r}'))"><div class="nm"><b>${d.t}</b><small>${esc(k.n)} · ${k.trait} · ${fmt(k.sal)}/an</small></div><div class="px up">+${Math.round(k.comp/2.5)} %<br><small class="muted">${d.e.split(' ').slice(-2).join(' ')}</small></div></div>`:`<div class="stock"><div class="nm"><b>${d.t}</b><small>Vacant · bonus en % ${d.e}</small></div><button class="mini" onclick="doAct('recruit','${r}')">Recruter</button></div>`}).join('')+`<p class="muted">Salaires des directeurs : ${fmt(staffW()*52/12)}/mois</p>`);
 h+=sec('b_world','🇫🇷 Concurrents en France',()=>{const rows=[...S.rivals.map(r=>({n:r.n,v:r.cap,c:r.clients,id:r.id})),{n:b.name,v:bankValue(),me:1}].sort((a,c)=>c.v-a.v);
  return `<p class="muted">Classement par valeur · racheter un concurrent coûte 600 € par client</p>`+trimNote(rows)+trimRows(rows).map(([r,i])=>`<div class="stock"><div class="nm"><b>${i+1}. ${esc(r.n)}${r.me?' (toi)':''}</b><small>Valeur ${fmt(r.v)}${r.me?'':` · ${nb(r.c)} clients · rachat ${fmt(opaPrice(S.rivals.find(x=>x.id===r.id)))}`}</small></div>${r.me?'':`<button class="mini" onclick="if(!queue.length)openModal(opaModal('${r.id}'))">Racheter</button>`}</div>`).join('')});
 if(typeof caisseSection==='function')h+=caisseSection(b);h+=subsSection();h+=bank2Sections();h+=intlSection();h+=govSection();
 h+=sec('b_fin',`💶 Rémunération & actions${b.listed?` · ${fmt(sharePrice())}/action`:''}`,()=>{const ph=b.ph;const y=ph.length>13?sharePrice()/ph[Math.max(0,ph.length-13)]-1:0;
  let t=`<div class="grid2"><div><span>Ta part</span><br><b>${pc(b.own)}</b></div><div><span>Valeur de ta part</span><br><b>${fmt(bankShare())}</b></div><div><span>Ton salaire</span><br><b>${fmt(b.pdgSal)}/an</b></div><div><span>Dividendes</span><br><b>${Math.round(b.divRate*100)} % du bénéfice</b></div><div><span>Dividendes touchés</span><br><b>${fmt(b.divTot)}</b></div><div><span>Actionnaires</span><br><b class="${b.sat<35?'down':b.sat>65?'up':''}">${Math.round(b.sat)}/100 ${b.sat<35?'😡':b.sat>65?'😊':'😐'}</b></div></div>`;
  if(b.listed)t+=`<p class="muted" style="margin-top:8px">Cours de l’action (${pct(y)} sur 3 mois)</p>${chartSVG(ph.length>1?ph:[sharePrice(),sharePrice()],300,90)}`;
  t+=`<p class="muted" style="margin-top:6px">${b.own>=0.5?'Tu détiens la majorité : l’assemblée générale ne peut pas te renvoyer.':'⚠️ Tu n’as plus la majorité : si les actionnaires sont mécontents, l’AG de juin peut te révoquer !'}</p>`;
  t+=fbtn('pdgsal','🤑 Fixer ton salaire de PDG','Payé chaque mois par la banque')+fbtn('divrate','💶 Politique de dividendes','Un % du bénéfice reversé chaque trimestre');
  if(b.listed)t+=fbtn('buyown','📈 Acheter des actions de ta banque','Avec ton argent perso : ta part augmente')+fbtn('sellown','📉 Vendre des actions de ta banque','Encaisser une partie de ta fortune')+fbtn('buyback','🔁 Rachat d’actions par la banque','La banque rachète ses actions : ta part et le cours montent');
  t+=fbtn('cession','✂️ Vendre des morceaux','Céder une activité, une filiale ou une partie du réseau')+fbtn('dividende','💸 Dividende exceptionnel','Vider une partie de la trésorerie')+fbtn('renflouer','🛟 Renflouer la banque','Transfère ton argent perso vers la banque')+abtn('lever','💼 Lever des fonds','Des investisseurs apportent de l’argent contre des parts')+abtn('ipo','🔔 Introduction en bourse','Dès 50 M€ de valeur · ta banque obtient un cours de bourse',b.listed)+abtn('vendre','🤝 Vendre ta banque',`≈ ${fmt(bankShare())} pour toi`);
  return t+`<p class="muted">🎁 Stock-options : si le bénéfice annuel progresse d’au moins 20 %, tu reçois des actions gratuites au 1er janvier.</p>`});
 return h}

// ---- Actions, actionnaires, AG ----
function sharePrice(){const b=S.bank;return Math.max(0.01,bankValue()*b.sent/b.nshares)}
function agModal(){const b=S.bank;const vote=b.own>=0.5?1:b.own>=0.33?Math.max(0.93,clamp(0.3+b.sat/140+b.own*0.8,0.05,0.97)):clamp(0.3+b.sat/140+b.own*0.8+(b.own>=0.1?0.1:0),0.05,0.97);
 return {title:'🏛️ Assemblée générale des actionnaires',rt:'Vote de l’AG',text:`<p>Comme chaque année en juin, les actionnaires de ${esc(b.name)} se réunissent.</p><p>Satisfaction : <b>${Math.round(b.sat)}/100</b> · ta part : ${pc(b.own)}${b.own>=0.5?' (majorité)':''}</p><p class="muted">${b.own>=0.5?'Tu contrôles le vote, mais des actionnaires mécontents font mauvaise presse.':`Probabilité d’être reconduit ≈ ${Math.round(vote*100)} %`}</p>`,choices:[
  {l:'Défendre ton bilan',f:()=>agVote(0)},
  {l:'Promettre plus de dividendes (+25 % du bénéfice)',sub:'+20 de satisfaction',dis:b.divRate>=0.75,f:()=>{b.divRate=Math.min(0.75,b.divRate+0.25);b.sat=clamp(b.sat+20);return agVote(0)}},
  {l:'Baisser ton salaire de moitié',sub:'+12 de satisfaction',f:()=>{b.pdgSal=Math.round(b.pdgSal/2);b.sat=clamp(b.sat+12);return agVote(0)}}]}}
function agVote(){const b=S.bank;if(b.own>=0.5){if(b.sat<35)mod({rep:-3});return b.sat<35?'L’AG vote pour toi (tu as la majorité), mais les petits actionnaires te huent. La presse s’en régale.':'L’AG approuve ta gestion à une large majorité. 👏'}
 let p=clamp(0.3+b.sat/140+b.own*0.8,0.05,0.97);if(b.appointed&&!b.fails&&b.sat>=35)p=Math.max(p,0.93);if(b.own>=0.33)p=Math.max(p,0.93);else if(b.own>=0.1)p=Math.min(0.97,p+0.1);if(Math.random()<p){mod({rep:2});return 'Tu es reconduit dans tes fonctions de PDG. Ouf !'}
 if(b.appointed){const para=S.heat<50?b.pdgSal*2:0;fireCEO(para);return `💥 Les actionnaires te <b>révoquent</b> ! ${para?`Parachute doré : ${fmt(para)}.`:'Pas de parachute doré.'} Tes actions sont revendues.`}
 const cash=bankShare()*0.9;S.cash+=cash;addLog(`Révoqué par l’AG de ${b.name}.`);stat('revoked');addEnemy('Le fonds activiste KKR','l’actionnaire qui t’a fait virer de ta banque',50,60);S.bank=null;mod({rep:-10,happy:-20});
 return `💥 Les actionnaires te <b>révoquent</b> ! Tu perds la direction de ta banque. Tes actions sont revendues : +${fmt(cash)}.`}
function bankMonth(){const b=S.bank;if(!b)return;const ph=b.ph,y=ph.length>13?sharePrice()/ph[Math.max(0,ph.length-13)]-1:0;
 const tgt=clamp(50+Math.tanh(y*4)*30+b.divRate*30-(b.pdgSal>1e6?20:b.pdgSal>300000?8:0)-(b.cash<0?25:0)-(S.heat>50?10:0)+(b.lm&&b.lm.profit>0?5:-10));b.sat=clamp(b.sat+(tgt-b.sat)*0.2)}
function stockOptions(lines){const b=S.bank;if(!b)return;if(b.yProfit>0&&b.yProfit>=Math.max(1,b.lyProfit)*1.2){const g=RI(1,3)/100;b.own=Math.min(1,(b.own+g*(1-b.own)));normHolders();stat('options');lines.push(`🎁 Stock-options : le bénéfice a progressé de ${b.lyProfit>0?pct(b.yProfit/b.lyProfit-1):'beaucoup'} ! Tu reçois des actions gratuites : ta part passe à ${pc(b.own)}.`)}b.lyProfit=b.yProfit;b.yProfit=0}
function registerBankActs(){Object.assign(ACT,{
 pdgsal(){const b=S.bank;openModal({title:'🤑 Ton salaire de PDG',text:'<p>Payé par la banque chaque mois. Un gros salaire fâche les actionnaires.</p>',choices:[[0,'Symbolique (0 €)',3],[100000,'Raisonnable (100 k€/an)',0],[300000,'Confortable (300 k€/an)',-1],[1e6,'Généreux (1 M€/an)',-3],[5e6,'Indécent (5 M€/an)',-8]].map(([v,l,r])=>({l,f:()=>{b.pdgSal=v;mod({rep:r});return `Salaire fixé à ${fmt(v)}/an.${r<0?' Les actionnaires grincent des dents.':r>0?' Les actionnaires apprécient.':''}`}}))})},
 divrate(){const b=S.bank;openModal({title:'💶 Politique de dividendes',text:'<p>Chaque trimestre, la banque reverse ce % de son bénéfice à tous les actionnaires. Tu touches ta part. Moins de trésorerie pour grandir, mais des actionnaires contents.</p>',choices:[0,0.25,0.5,0.75].map(r=>({l:`${r*100} % du bénéfice`,sub:r===0?'Tout est réinvesti':r>=0.5?'Actionnaires ravis':'Équilibré',f:()=>{b.divRate=r;return `Dividendes fixés à ${r*100} % du bénéfice trimestriel.`}}))})},
 buyown(){const b=S.bank;const v=bankValue()*b.sent;openModal({title:'📈 Acheter des actions',rt:'Achat d’actions',text:`<p>Cours : ${fmt(sharePrice())} · ta part : ${pc(b.own)} · 1 % de la banque coûte ≈ ${fmt(v*0.0101)}</p>`,choices:[0.01,0.05,0.1].map(f=>({l:`+${f*100} % de la banque`,sub:fmt(v*f*1.01)+(b.holders&&b.holders.length&&floatPct()<f?' · plus assez d’actions en bourse : rachète des blocs':''),dis:S.cash<v*f*1.01||b.own>=1||(b.holders&&b.holders.length&&floatPct()<f),f:()=>{const ff=Math.min(f,1-b.own);S.cash-=v*ff*1.01;b.own+=ff;b.sent*=1+f*0.5;return `Tu rachètes ${f*100} % : ta part passe à ${pc(b.own)}.`}})).concat([{l:'Annuler'}])})},
 sellown(){const b=S.bank;const v=bankValue()*b.sent;openModal({title:'📉 Vendre des actions',rt:'Vente d’actions',text:`<p>Ta part : ${pc(b.own)}. Vendre beaucoup fait baisser le cours.</p>`,choices:[0.01,0.05,0.1].map(f=>({l:`Vendre ${f*100} % de la banque`,sub:`+${fmt(v*f*0.99)}${b.own-f<0.5&&b.own>=0.5?' · ⚠️ tu perds la majorité':''}`,dis:b.own<f+0.01,f:()=>{S.cash+=v*f*0.99;S.inc+=v*f*0.2;b.own-=f;b.sent*=1-f*0.8;return `Tu vends ${f*100} % de la banque pour ${fmt(v*f*0.99)}. Ta part : ${pc(b.own)}.`}})).concat([{l:'Annuler'}])})},
 buyback(){const b=S.bank;const v=bankValue()*b.sent;openModal({title:'🔁 Rachat d’actions',rt:'Rachat d’actions',text:`<p>La banque utilise sa trésorerie (${fmt(b.cash)}) pour racheter et détruire ses propres actions. Ta part grimpe, le cours aussi.</p>`,choices:[0.02,0.05,0.1].map(f=>({l:`Racheter ${f*100} % des actions`,sub:fmt(v*f),dis:b.cash<v*f||b.own>=1,f:()=>{b.cash-=v*f;b.own=Math.min(1,b.own/(1-f));b.nshares*=1-f;b.sent*=1.03;b.sat=clamp(b.sat+5);stat('buyback');return `Rachat effectué. Ta part passe à ${pc(b.own)}, les actionnaires applaudissent.`}})).concat([{l:'Annuler'}])})}
});}
