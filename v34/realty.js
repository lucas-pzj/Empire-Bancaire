// ================= IMMOBILIER : promotion, foncière, projets géants, cycles =================
function ensureRealty(o){o.realty??={idx:100,trend:0.02,phase:'stable',devs:[],giants:[],firm:null,peakW:0}}
// ---- Cycle immobilier ----
const RPHASE={stable:'🟢 Marché stable',hausse:'📈 Marché en hausse',bulle:'🔥 Bulle immobilière',krach:'💥 Krach immobilier',reprise:'🌱 Reprise'};
function realtyIdx(){return S.realty?S.realty.idx:100}
function realtyMonth(imp){const R=S.realty,mr=S.macro.rate,old=R.idx;
 // dérive de l'indice selon la phase + taux d'intérêt
 const drift={stable:0.015,hausse:0.05,bulle:0.11,krach:-0.14,reprise:0.04}[R.phase]-(mr-0.02)*1.2;
 R.idx=Math.max(35,R.idx*(1+drift/12+gauss()*0.008));
 if(R.idx>R.peakW)R.peakW=R.idx;S.props.forEach(p=>p.v*=R.idx/old);
 // transitions de phase
 const r=Math.random();
 if(R.phase==='stable'&&r<0.03)setPhase('hausse',imp,'📈 L’immobilier repart à la hausse : les prix grimpent.');
 else if(R.phase==='hausse'){if(R.idx>145&&r<0.12)setPhase('bulle',imp,'🔥 Bulle immobilière : tout le monde achète, les prix s’envolent.');else if(r<0.04)setPhase('stable',imp,'🟢 Le marché immobilier se calme.');}
 else if(R.phase==='bulle'){if(r<0.14||R.idx>230)setPhase('krach',imp,'💥 La bulle immobilière éclate ! Les prix s’effondrent.');}
 else if(R.phase==='krach'){if(R.idx<R.peakW*0.6&&r<0.18)setPhase('reprise',imp,'🌱 Le marché immobilier touche le fond et se stabilise.');}
 else if(R.phase==='reprise'&&r<0.06)setPhase('stable',imp,'🟢 Marché immobilier revenu à la normale.');
 // événements de cycle
 if(Math.random()<0.02)realtyEvent(imp);
 // chantiers de promotion
 R.devs.forEach(d=>devWeekBatch(d,imp));
 R.devs=R.devs.filter(d=>!d.done);
 // projets géants (revenus + prestige)
 R.giants.forEach(g=>{const net=g.rent*(R.idx/100)*4.33;S.cash+=net;S.inc+=net*0.4;g.v=g.base*(R.idx/100)});
 // foncière
 if(R.firm)firmMonth(R.firm,imp);}
function setPhase(p,imp,msg){S.realty.phase=p;if(msg){imp.push(msg);pushNews(msg.replace(/^\S+ /,''),p==='krach'||p==='bulle'?'big':'')}if(p==='krach')stat('seenReKrach')}
function realtyEvent(imp){const R=S.realty,E=[
 ['🏛️ Nouvelle loi : encadrement des loyers',()=>{R.rentCap=S.week+156;imp.push('🏛️ Encadrement des loyers voté : tes hausses de loyer sont gelées 3 ans.')}],
 ['🌿 Nouvelles normes écologiques (DPE)',()=>{let n=0;S.props.forEach(p=>{if(p.cond<60){p.rent=Math.round(p.rent*0.9);n++}});imp.push(`🌿 Nouvelles normes énergétiques : ${n||'tes'} passoires thermiques perdent de la valeur locative.`)}],
 ['🏦 La BCE relève brutalement les taux',()=>{imp.push('🏦 Hausse des taux : le crédit immobilier se grippe, les prix ralentissent.');R.trend-=0.02}],
 ['🏗️ Boom de la construction',()=>{imp.push('🏗️ Boom du BTP : construire coûte 15 % plus cher ce trimestre.');R.buildUp=S.week+13}],
 ['🏙️ Grand projet urbain annoncé',()=>{imp.push('🏙️ Un grand projet urbain dope certains quartiers : +5 % sur tes biens.');S.props.forEach(p=>p.v*=1.05)}]];
 const [t,fx]=pick(E);fx()}
// ---- Promotion immobilière ----
const DEVS={
 lotiss:{n:'Lotissement pavillonnaire',e:'🏘️',land:1.2e6,build:3e6,w:14,units:18,sell:380000,risk:0.08},
 residence:{n:'Résidence de standing',e:'🏢',land:3e6,build:9e6,w:22,units:40,sell:420000,risk:0.12},
 bureaux:{n:'Immeuble de bureaux',e:'🏬',land:6e6,build:22e6,w:30,units:1,sell:42e6,risk:0.15,rent:260000},
 centre:{n:'Centre commercial',e:'🛒',land:12e6,build:55e6,w:42,units:1,sell:110e6,risk:0.2,rent:620000},
 resort:{n:'Resort balnéaire',e:'🏖️',land:18e6,build:80e6,w:52,units:1,sell:170e6,risk:0.22,rent:900000}};
function devCostNow(d){return Math.round(d.build*(S.realty.buildUp>S.week?1.15:1))}
function startDevModal(){const R=S.realty;return {title:'🏗️ Lancer un programme immobilier',rt:'Promotion',text:`<p>Achète un terrain, construis (permis, chantier, aléas) puis revends les lots ou garde l’actif en location.</p><p class="muted">Marché : <b>${RPHASE[R.phase]}</b> · indice des prix ${Math.round(R.idx)} (base 100). Construire quand l’indice est bas et revendre haut, c’est là qu’est la marge.</p>`,
 choices:Object.entries(DEVS).map(([k,d])=>{const tot=d.land+devCostNow(d);return {l:`${d.e} ${d.n}`,sub:`Terrain ${fmt(d.land)} + chantier ${fmt(devCostNow(d))} · ${d.w} mois · ${d.units>1?d.units+' lots à ~'+fmt(d.sell):'revente ~'+fmt(d.sell)}`,dis:S.cash<d.land,f:()=>{
  if(!spend('fin'))return 'Pas le temps ce mois-ci.';S.cash-=d.land;const dev={id:uid(),k,spent:d.land,build:0,w:0,wtot:d.w,permit:0,halt:0,idx0:R.idx};R.devs.push(dev);stat('devStart');return `${d.e} Terrain acheté pour ton programme « ${d.n} ». Le permis de construire est en cours d’instruction.`}}}).concat([{l:'Annuler'}])}}
function devWeekBatch(dev,imp){const d=DEVS[dev.k],R=S.realty;
 // permis de construire
 if(dev.permit<1){dev.permit+=1;if(Math.random()<0.12){dev.permitFail=(dev.permitFail||0)+1;dev.permit=0;if(dev.permitFail<=2)imp.push(`📋 Recours des riverains contre ton programme « ${d.n} » : le permis est retardé.`)}return}
 // chantier (on avance ~1 mois par tour mensuel)
 const cost=devCostNow(d)/d.w;if(S.cash<cost){if(!dev.stuck){dev.stuck=1;imp.push(`🚧 Chantier « ${d.n} » à l’arrêt : trésorerie insuffisante pour payer les entreprises.`)}return}dev.stuck=0;
 S.cash-=cost;dev.spent+=cost;dev.build+=cost;dev.w++;
 // aléas de chantier
 if(Math.random()<d.risk*0.4){const ev=pick([['🌧️ Intempéries, chantier retardé',()=>{dev.wtot++}],['💶 Surcoût des matériaux',()=>{const c=cost*RI(1,3);S.cash-=c;dev.spent+=c;imp.push(`💶 Surcoût sur « ${d.n} » : ${fmt(c)}.`)}],['🏗️ Malfaçon à reprendre',()=>{dev.wtot++;const c=cost*0.5;S.cash-=c;dev.spent+=c}]]);ev[1]()}
 if(dev.w>=dev.wtot){deliverDev(dev,imp)}}
function deliverDev(dev,imp){const d=DEVS[dev.k],R=S.realty,mult=R.idx/100;dev.done=1;stat('devDone');
 if(d.rent){// actif à exploiter
  R.giants.push({id:uid(),k:dev.k,n:d.n,e:d.e,base:d.sell,v:d.sell*mult,rent:Math.round(d.rent)});
  openModal({title:`${d.e} Livraison : ${d.n}`,text:`<p>Ton programme est livré ! Valeur actuelle ≈ <b>${fmt(d.sell*mult)}</b> (indice ${Math.round(R.idx)}), loyers ≈ <b>${fmt(d.rent)}/mois</b>.</p><p class="muted">Investi : ${fmt(dev.spent)}. L’actif rejoint ton patrimoine immobilier.</p>`,choices:[{l:'Excellent'}]});return}
 const gross=d.units*d.sell*mult,net=gross*0.97;dev.saleV=net;
 openModal({title:`${d.e} ${d.n} — commercialisation`,rt:'Livraison',text:`<p>Le programme est terminé (investi : <b>${fmt(dev.spent)}</b>). Au prix du marché actuel (indice ${Math.round(R.idx)}), les ${d.units} lots valent <b>${fmt(gross)}</b>.</p>`,choices:[
  {l:'🏷️ Tout revendre maintenant',sub:`${fmt(net)} · marge ${fmt(net-dev.spent)}`,f:()=>{S.cash+=net;S.inc+=Math.max(0,net-dev.spent);const m=net-dev.spent;if(m>0)stat('devWin');pushNews(`Programme « ${d.n} » commercialisé`);return `Vendu ! ${fmt(net)} encaissés, marge de ${fmt(net-dev.spent)}.`}},
  {l:'⏳ Attendre un meilleur marché',sub:'Garder les lots invendus et vendre plus tard',f:()=>{R.giants.push({id:uid(),k:dev.k,n:d.n+' (lots)',e:d.e,base:d.units*d.sell,v:gross,rent:Math.round(d.units*d.sell*0.0025),stock:1});return 'Tu gardes les lots au chaud. Ils t’apportent un petit loyer en attendant.'}},
  {l:'🏠 Mettre en location',f:()=>{R.giants.push({id:uid(),k:dev.k,n:d.n,e:d.e,base:d.units*d.sell,v:gross,rent:Math.round(d.units*d.sell*0.0035)});return 'Programme conservé en location : revenus réguliers.'}}]})}
// ---- Projets géants ----
const GIANTS={
 gratte:{n:'Gratte-ciel',e:'🏙️',cost:400e6,w:60,rent:2.2e6,rep:20},
 quartier:{n:'Quartier d’affaires',e:'🌆',cost:1.2e9,w:84,rent:7e6,rep:35},
 station:{n:'Station de ski',e:'⛷️',cost:300e6,w:48,rent:1.6e6,rep:18},
 ile:{n:'Île privée aménagée',e:'🏝️',cost:600e6,w:40,rent:1.2e6,rep:40},
 spatial:{n:'Port spatial touristique',e:'🚀',cost:2.5e9,w:120,rent:16e6,rep:60}};
function giantModal(){const R=S.realty;return {title:'🏙️ Projets géants',rt:'Mégaprojet',text:'<p>Des chantiers pharaoniques : des années de travaux, des fortunes englouties… et un prestige immense. Finançables via ta trésorerie ou celle de ta banque.</p>',choices:Object.entries(GIANTS).map(([k,g])=>({l:`${g.e} ${g.n}`,sub:`${fmt(g.cost)} · ${Math.round(g.w/12)} ans · loyers ${fmt(g.rent)}/mois · +${g.rep} prestige`,dis:payerCashRealty()<g.cost,f:()=>{payRealty(g.cost);R.devs.push({id:uid(),k,giant:1,spent:g.cost,build:g.cost,w:0,wtot:g.w,permit:1,idx0:R.idx});stat('giantStart');return `${g.e} Lancement du chantier : ${g.n}. Rendez-vous dans ${Math.round(g.w/12)} ans.`}})).concat([{l:'Annuler'}])}}
function payerCashRealty(){return S.cash+(S.bank?Math.max(0,S.bank.cash):0)}
function payRealty(x){if(S.bank&&S.cash<x){const fromBank=Math.min(x-Math.max(0,S.cash),Math.max(0,S.bank.cash));S.bank.cash-=fromBank;x-=fromBank}S.cash-=x}
// chantier géant : intégré dans devWeekBatch via flag giant
const _devWeekBatch=devWeekBatch;
devWeekBatch=function(dev,imp){if(!dev.giant)return _devWeekBatch(dev,imp);const g=GIANTS[dev.k];dev.w++;
 if(Math.random()<0.05){dev.wtot++;if(Math.random()<0.5)imp.push(`🏗️ Retard sur le chantier « ${g.n} ».`)}
 if(dev.w>=dev.wtot){dev.done=1;stat('giantDone');const mult=S.realty.idx/100;S.realty.giants.push({id:uid(),k:dev.k,n:g.n,e:g.e,base:g.cost*1.4,v:g.cost*1.4*mult,rent:g.rent,giant:1});mod({rep:g.rep});chron(`${S.name} ${S.family.sur} inaugure : ${g.n}`);pushNews(`Inauguration : ${g.n}`,'big');openModal({title:`${g.e} ${g.n} inauguré !`,text:`<p>Après des années de travaux, ton ${g.n.toLowerCase()} ouvre ses portes. Prestige +${g.rep}, loyers ${fmt(g.rent)}/mois.</p>`,choices:[{l:'🎉 Magnifique'}]})}}
// ---- Foncière ----
function firmMonth(F,imp){const idx=S.realty.idx/100;F.units.forEach(u=>{u.v=u.base*idx});const occ=clamp(0.95-(S.realty.phase==='krach'?0.15:0)-gauss()*0.03,0.6,1);
 const gross=F.units.reduce((s,u)=>s+u.rent,0)*occ,charges=gross*0.22,debtI=F.debt*0.045/12,net=gross-charges-debtI;F.cash+=net;F.last=net;S.inc+=Math.max(0,net)*0.3;
 if(F.debt>0){const amort=Math.min(F.cash*0.3,F.debt*0.01);if(amort>0){F.debt-=amort;F.cash-=amort}}}
function createFirmModal(){return {title:'🏢 Créer ta foncière',rt:'Foncière',text:'<p>Une société foncière détient et gère des centaines de logements et de locaux. Elle encaisse les loyers, peut s’endetter pour grossir, et sa valeur suit le marché.</p>',choices:[{l:'🏢 Fonder la société (500 k€ de capital)',dis:S.cash<5e5,f:()=>{S.cash-=5e5;S.realty.firm={name:genName('company'),cash:5e5,debt:0,units:[],last:0};stat('firmCreate');return `Foncière « ${S.realty.firm.name} » créée. Achète tes premiers parcs immobiliers.`}},{l:'Annuler'}]}}
const PARCS={
 resid:{n:'Parc résidentiel (50 logements)',e:'🏘️',price:12e6,rent:55000},
 bureau:{n:'Parc de bureaux',e:'🏬',price:30e6,rent:150000},
 commerce:{n:'Galerie commerciale',e:'🛍️',price:45e6,rent:240000},
 logistique:{n:'Entrepôts logistiques',e:'📦',price:60e6,rent:330000},
 prestige:{n:'Immeubles haussmanniens',e:'🏛️',price:90e6,rent:400000}};
function buyParcModal(){const F=S.realty.firm,idx=S.realty.idx/100;return {title:'🏢 Agrandir la foncière',text:`<p>Trésorerie de la foncière : <b>${fmt(F.cash)}</b> · dette ${fmt(F.debt)}. Apport personnel de 30 %, le reste à crédit (4,5 %).</p>`,choices:Object.entries(PARCS).map(([k,P])=>{const px=Math.round(P.price*idx);return {l:`${P.e} ${P.n}`,sub:`${fmt(px)} · loyers ${fmt(P.rent)}/mois`,f:()=>{const down=px*0.3;if(S.cash<down)return `Il te faut ${fmt(down)} d’apport personnel.`;S.cash-=down;F.debt+=px*0.7;F.units.push({id:uid(),k,base:P.price,v:px,rent:P.rent});stat('parc');return `${P.e} ${P.n} acquis (apport ${fmt(down)}, crédit ${fmt(px*0.7)}).`}}}).concat([{l:'Fermer'}])}}
function firmValue(){const F=S.realty.firm;if(!F)return 0;return F.cash+F.units.reduce((s,u)=>s+u.v,0)-F.debt}
function realtyValue(){const R=S.realty;if(!R)return 0;return R.giants.reduce((s,g)=>s+g.v,0)+firmValue()+R.devs.reduce((s,d)=>s+d.spent*0.7,0)}
// ---- Actions + injection valeur patrimoine ----
function registerRealtyActs(){Object.assign(ACT,{promo(){openModal(startDevModal())},giant(){openModal(giantModal())},foncier(){openModal(S.realty.firm?buyParcModal():createFirmModal())},fcash(){const F=S.realty.firm;if(!F)return;if(F.cash<=0)return 'La foncière n’a pas de liquidités à remonter.';const x=Math.round(F.cash*0.8);F.cash-=x;S.cash+=x;return `Tu remontes ${fmt(x)} de dividendes de ta foncière.`}});['promo','giant','foncier','fcash'].forEach(x=>FREE_ACTS.add(x))}
// ---- Section UI ----
function realtySection(){const R=S.realty;return sec('v_realty',`🏗️ Immobilier & promotion`,()=>{
 let h=`<div class="card"><h3>${RPHASE[R.phase]}</h3><p>Indice des prix : <b>${Math.round(R.idx)}</b> (base 100)${R.rentCap>S.week?' · 🔒 loyers encadrés':''}</p><div class="bar"><i style="width:${clamp(R.idx/3)}%;background:${R.phase==='krach'?'var(--red)':R.phase==='bulle'?'#f0b429':'#6fcf79'}"></i></div><p class="muted">Patrimoine immobilier : ${fmt(realtyValue()+propsEquity())}</p></div>`;
 h+=abtn('promo','🏗️ Lancer un programme immobilier','Acheter un terrain et construire pour revendre avec marge');
 h+=fbtn('giant','🏙️ Projets géants','Gratte-ciel, quartier d’affaires, île privée… prestige maximal');
 h+=fbtn('foncier',R.firm?'🏢 Gérer ma foncière':'🏢 Créer une foncière','Détenir et gérer des parcs immobiliers à grande échelle');
 if(R.firm){const F=R.firm;h+=`<div class="card"><b>🏢 ${esc(F.name)}</b><div class="grid2" style="margin-top:6px"><div><span>Valeur</span><br><b>${fmt(firmValue())}</b></div><div><span>Résultat</span><br><b class="${F.last>=0?'up':'down'}">${fmt(F.last)}/mois</b></div><div><span>Patrimoine</span><br><b>${F.units.length} parc(s)</b></div><div><span>Dette</span><br><b>${fmt(F.debt)}</b></div></div></div>`+(F.cash>0?fbtn('fcash','💶 Remonter les dividendes',`${fmt(Math.round(F.cash*0.8))} disponibles`):'');}
 const inProg=R.devs.filter(d=>!d.done);if(inProg.length){h+=`<p style="margin-top:8px"><b>🚧 Chantiers en cours</b></p>`+inProg.map(d=>{const def=d.giant?GIANTS[d.k]:DEVS[d.k];const pct=d.permit<1&&!d.giant?0:Math.round(d.w/d.wtot*100);return `<div class="stock"><div class="nm"><b>${def.e} ${def.n}</b><small>${d.permit<1&&!d.giant?'📋 Permis en cours':d.stuck?'🚧 À l’arrêt (trésorerie)':`Avancement ${pct}%`}</small></div><div class="px">${fmt(d.spent)}</div></div><div class="bar"><i style="width:${pct}%"></i></div>`}).join('')}
 if(R.giants.length){h+=`<p style="margin-top:8px"><b>🏆 Tes actifs immobiliers</b></p>`+R.giants.map(g=>`<div class="stock" onclick="if(!queue.length)openModal(giantAssetModal('${g.id}'))"><div class="nm"><b>${g.e} ${esc(g.n)}</b><small>${g.rent?`loyers ${fmt(g.rent)}/mois`:''}${g.stock?' · lots à vendre':''}</small></div><div class="px">${fmt(g.v)}</div></div>`).join('')}
 return h})}
function giantAssetModal(id){const g=S.realty.giants.find(x=>x.id===id);if(!g)return null;return {title:`${g.e} ${g.n}`,text:`<p>Valeur actuelle : <b>${fmt(g.v)}</b>${g.rent?` · loyers ${fmt(g.rent)}/mois`:''}</p><p class="muted">Indice du marché : ${Math.round(S.realty.idx)} (base 100).</p>`,choices:[
 {l:'🏷️ Vendre',sub:`${fmt(Math.round(g.v*0.96))} net`,f:()=>{S.cash+=g.v*0.96;S.realty.giants=S.realty.giants.filter(x=>x!==g);return `Vendu pour ${fmt(Math.round(g.v*0.96))}.`}},
 {l:'Fermer'}]}}

const _vp0=window.viePanel;window.viePanel=function(){return _vp0()+realtySection()};
