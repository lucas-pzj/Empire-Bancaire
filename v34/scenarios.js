// ================= SCÉNARIOS, DÉFIS, MÉDAILLES, TITRES, CLASSEMENT =================
let startScen=null; // id choisi sur l'écran de départ
let startMode='libre';
const SCFG={krach29:{o:'pdg',d:'difficile'},kerviel:{o:'pdg',d:'difficile'},grece:{o:'pdg',d:'difficile'},dotcom:{o:'ecole',d:'normal'},covid:{o:'heritier',d:'normal'},ruine:{o:'heritier',d:'difficile'},taulard:{o:'debrouillard',d:'difficile'},faillite:{o:'pdg',d:'difficile'},mafia:{o:'heritier',d:'normal'},selfmade:{o:'debrouillard',d:'difficile'},milliard15:{o:'heritier',d:'normal'},bnp40:{o:'pdg',d:'normal'},propre:{o:'ecole',d:'difficile'},dynastie:{o:'heritier',d:'normal'},crime:{o:'debrouillard',d:'difficile'},turbo:{o:'debrouillard',d:'normal'},conquete:{o:'pdg',d:'difficile'},sauveur:{o:'pdg',d:'difficile'}};
const SYEAR={krach29:1929,kerviel:2008,grece:2010,dotcom:2000,covid:2020};
function pickScen(k){startScen=k;const c=SCFG[k];if(c){startOrigin=c.o;startDiff=c.d;startStudy=false}renderStart()}
function scenCfgLabel(k){const c=SCFG[k];if(!c)return '';return `${(ORIGINS[c.o]||{t:c.o}).t} · ${(DIFFS[c.d]||{t:c.d}).t}`}
function scenAll(){return {...SCEN,...SITU,...CHAL}}
function rewardLabel(k){const o=scenAll()[k];if(!o||!o.medal)return '';const m=o.medal,tm=TITLES[k];return `🥉 réussir · 🥈 ${o.speed?'en '+Math.round(m[1]/52)+' ans':fmt(m[1])} · 🥇 ${o.speed?'en '+Math.round(m[2]/52)+' ans':fmt(m[2])}${tm?` · 🏷️ ${tm}`:''}`}

function ensureScen(o){o.scen??=null}
// ---- Scénarios historiques (on démarre dedans) ----
const SCEN={
 krach29:{t:'🕰️ Le Krach de 1929',d:'Tu diriges une banque juste avant le plus grand krach de l’histoire. Survivras-tu à la Grande Dépression ?',e:'📉',
  setup:()=>{S.market.regime='krach';S.realty.phase='krach';S.macro.rate=0.06;S.cash=2e6;becomeCEOScenario('gaul');bigCrisis('krach29')},
  goal:{type:'survive',w:52*5,nw:5e6},medal:[5e6,15e6,40e6],txt:'Garde ta banque solvable et dépasse 5 M€ de patrimoine en 5 ans.'},
 kerviel:{t:'🎲 L’affaire du trader fou (2008)',d:'Un de tes traders a pris en cachette des positions colossales. La crise des subprimes éclate. Limite la casse.',e:'💣',
  setup:()=>{becomeCEOScenario('gaul');S.bank.rogue={loss:5e9};S.market.regime='krach';S.cash=1e6;openModal({title:'💣 5 milliards de pertes cachées !',text:'<p>Ton trader vedette a dissimulé des positions catastrophiques. La découverte menace de faire couler la banque.</p>',choices:[{l:'Déboucler les positions en urgence'}]})},
  goal:{type:'survive',w:52*3,nw:2e6},medal:[2e6,10e6,30e6],txt:'Sauve la banque de la faillite et reste au-dessus de 2 M€ pendant 3 ans.'},
 grece:{t:'🏛️ La crise grecque (2010)',d:'Ta banque est gorgée de dette souveraine qui ne vaut plus rien. L’Europe tremble.',e:'🇬🇷',
  setup:()=>{becomeCEOScenario('hex');S.market.regime='krach';S.cash=1.5e6;bigCrisis('grece')},
  goal:{type:'nw',target:15e6,w:52*6},medal:[52*6,30e6,80e6],txt:'Redresse la barre : atteins 15 M€ de patrimoine en 6 ans.'},
 dotcom:{t:'💻 La bulle internet (2000)',d:'Tout le monde s’enrichit sur les start-up… avant l’explosion. Sauras-tu sortir à temps ?',e:'🫧',
  setup:()=>{S.market.regime='bulle';S.cash=3e5;S.ventures=S.ventures||[];openModal({title:'🫧 Euphorie des dot-com',text:'<p>Les valeurs technologiques s’envolent. La fête sera belle… jusqu’au krach que personne ne voit venir.</p>',choices:[{l:'Investir prudemment'},{l:'Tout miser sur la tech'}]})},
  goal:{type:'nw',target:20e6,w:52*7},medal:[52*7,50e6,150e6],txt:'Fais fortune et survis à l’éclatement : 20 M€ en 7 ans.'},
 covid:{t:'🦠 Le choc de 2020',d:'Une pandémie fige l’économie mondiale. Taux à zéro, États qui dépensent sans compter.',e:'🏥',
  setup:()=>{S.market.regime='krach';S.macro.rate=0;S.cash=5e5;bigCrisis('covid')},
  goal:{type:'nw',target:30e6,w:52*5},medal:[52*5,80e6,200e6],txt:'Profite de l’argent gratuit : 30 M€ en 5 ans.'}};
// ---- Situations de départ (variantes d'origine) ----
const SITU={
 ruine:{t:'💸 Héritier ruiné',d:'La fortune familiale est partie en fumée. Il te reste des dettes et un grand nom.',e:'📉',setup:()=>{S.cash=-200000;S.rep=45;S.origin='heritier'}},
 taulard:{t:'🔒 Le banquier déchu',d:'Tu sors de prison avec un casier et presque rien. Rebâtis tout.',e:'⛓️',setup:()=>{S.cash=15000;S.rep=18;ensureCrime(S);S.crime.record=1;S.crime.rehab=0;setJob?.(null)}},
 faillite:{t:'🆘 PDG d’une banque en faillite',d:'On te confie une banque au bord du gouffre. Sauve-la ou coule avec elle.',e:'🏦',setup:()=>{becomeCEOScenario('zap');if(S.bank){S.bank.cash=-5e7;S.bank.lines.forEach(l=>l.clients*=0.5)}S.cash=5e4}},
 mafia:{t:'🕴️ Fils de parrain',d:'Ta famille t’offre un réseau… et des obligations. L’argent sale coule à flots, la justice guette.',e:'💼',setup:()=>{S.cash=5e5;ensureCrime(S);S.crime.mafia={n:'la famille Santoro',fee:2e5,rel:70,boss:personName('it')};S.heat=15;ensureCrime2(S)}},
 selfmade:{t:'🧢 Parti de rien',d:'Pas un centime, pas de réseau, pas de diplôme. Juste toi et ta rage de réussir.',e:'🔥',setup:()=>{S.cash=500;S.rep=20;S.skill=5;S.origin='debrouillard'}}};
// ---- Défis chronométrés (sur une partie normale) ----
const CHAL={
 milliard15:{t:'🎯 Milliardaire en 15 ans',d:'Atteins 1 milliard € de patrimoine avant 15 ans de jeu.',e:'💎',speed:1,goal:{type:'nw',target:1e9,w:52*15},medal:[52*15,52*11,52*8]},
 bnp40:{t:'🏦 Avaler un géant',d:'Possède à 100 % une des 5 plus grosses banques mondiales.',e:'🐋',speed:1,goal:{type:'owngiant',w:52*20},medal:[52*20,52*14,52*10]},
 propre:{t:'😇 L’empire propre',d:'Atteins 100 M€ sans jamais aller en prison ni dépasser 20 de soupçons.',e:'🕊️',goal:{type:'clean',target:1e8,w:52*25},medal:[1e8,3e8,1e9]},
 dynastie:{t:'👑 La dynastie',d:'Atteins la 3ᵉ génération avec plus de 500 M€.',e:'🏰',goal:{type:'dynasty',target:5e8,w:52*60},medal:[5e8,2e9,1e10]},
 crime:{t:'🕶️ Le parrain de la finance',d:'Atteins 200 M€ en étant le banquier d’un cartel, sans te faire condamner.',e:'💀',goal:{type:'crimeboss',target:2e8,w:52*20},medal:[2e8,5e8,2e9]}};
CHAL.turbo={t:'⚡ Ascension éclair',d:'Parti de rien, atteins 100 M€ en 10 ans.',e:'⚡',goal:{type:'nw',target:1e8,w:52*10},medal:[1e8,3e8,1e9]};
CHAL.conquete={t:'🌍 Conquête mondiale',d:'Dirige un groupe classé dans le top 5 mondial.',e:'🌍',speed:1,goal:{type:'top5',w:52*25},medal:[52*25,52*18,52*12]};
CHAL.sauveur={t:'🚑 Le sauveur',d:'Reprends une banque en faillite et porte-la à 500 M€.',e:'🚑',goal:{type:'nw',target:5e8,w:52*15},medal:[5e8,2e9,8e9]};
// ---- Défi du mois (déterministe selon le mois réel) ----
const MONTHLY=Object.keys(CHAL).concat(Object.keys(SCEN));
function monthlyDefi(){const d=new Date(),k=MONTHLY[(d.getUTCFullYear()*12+d.getUTCMonth())%MONTHLY.length];return k}
function defiLabel(){const k=monthlyDefi(),o=CHAL[k]||SCEN[k];return o?`${o.e} ${o.t}`:''}
// ---- Appliqué au démarrage ----
function becomeCEOScenario(bankId){if(typeof becomeCEO==='function'){const r=S.rivals.find(x=>x.id===bankId)||S.rivals[0];if(r)becomeCEO(r.id,0.02,'nomination')}}
function bigCrisis(tag){/* laisse le moteur de crise exister ; marque le contexte */S._scenCrisis=tag}
function applyScen(){if(!startScen)return;const all={...SCEN,...SITU,...CHAL};const o=all[startScen];if(!o)return;if(SYEAR[startScen]){S.y0=SYEAR[startScen];if(S.eco){S.eco.nextElec=S.y0+RI(1,3);S.eco.gov.since=S.week}const ER={krach29:'stag',kerviel:'stag',grece:'infl',dotcom:'ia_bust',covid:'reconstruction'};if(ER[startScen]&&typeof ERAS!=='undefined'&&ERAS.some(e=>e.k===ER[startScen])){S.era={k:ER[startScen],since:S.week,until:S.week+52*RI(5,8)};S.eraLog=[{k:ER[startScen],y:S.y0}]}}
 S.scen={id:startScen,kind:SCEN[startScen]?'hist':SITU[startScen]?'situ':'chal',goal:o.goal||null,medal:o.medal||null,startW:0,best:0};
 if(o.setup)try{o.setup()}catch(e){console.log('scen setup',e)}
 S.qCash0=S.cash}
// ---- Suivi mensuel : objectif atteint / délai dépassé ----
function scenGoalMet(g){if(!g)return false;const nw=netWorth();
 if(g.type==='nw')return nw>=g.target;
 if(g.type==='survive')return S.week>=g.w&&S.bank&&nw>=g.nw;
if(g.type==='top5')return inGroup&&typeof worldRank==='function'&&worldRank()>0&&worldRank()<=5;
 if(g.type==='owngiant')return S.bank&&(groupAll?groupAll():[S.bank]).some(b=>b.giantOwned)||S.wrOwned;
 if(g.type==='clean')return nw>=g.target&&!S.prisonTotal&&S.maxHeat<=20;
 if(g.type==='dynasty')return S.gen>=3&&nw>=g.target;
 if(g.type==='crimeboss')return nw>=g.target&&S.crime&&S.crime.mafia&&!S.crime.record;
 return false}
function scenMonth(imp){const Sc=S.scen;if(!Sc||Sc.done)return;const nw=netWorth();if(nw>Sc.best)Sc.best=nw;
 // objectif de type "atteindre X" peut tomber avant la deadline
 if(Sc.goal&&Sc.goal.type!=='survive'&&scenGoalMet(Sc.goal)){awardScen('win',imp);return}
 if(Sc.goal&&Sc.goal.w&&S.week>=Sc.goal.w){if(scenGoalMet(Sc.goal))awardScen('win',imp);else awardScen('fail',imp)}}
function medalFor(Sc){if(!Sc.medal)return 'bronze';const m=Sc.medal,nw=netWorth(),o=scenAll()[Sc.id]||{};
 if(!o.speed){if(nw>=m[2])return 'or';if(nw>=m[1])return 'argent';return 'bronze'}
 if(S.week<=m[2])return 'or';if(S.week<=m[1])return 'argent';return 'bronze'}
function awardScen(res,imp){const Sc=S.scen;Sc.done=res;const o={...SCEN,...SITU,...CHAL}[Sc.id];
 if(res==='win'){const med=medalFor(Sc);const prev=META.medals[Sc.id];const rank={bronze:1,argent:2,or:3};if(!prev||rank[med]>rank[prev]){META.medals[Sc.id]=med}
  const ic={or:'🥇',argent:'🥈',bronze:'🥉'}[med];unlockTitle(Sc.id);saveMeta();pushScore();
  openModal({title:`${ic} Défi réussi !`,text:`<p><b>${o.t}</b></p><p>${esc(o.d)}</p><p>Médaille obtenue : <b>${ic} ${med}</b> · patrimoine ${fmt(netWorth())}.</p>${titleFor(Sc.id)?`<p>🏷️ Titre débloqué : <b>${titleFor(Sc.id)}</b></p>`:''}`,choices:[{l:'Superbe 🎉'}]});stat('scenWin')}
 else{imp.push(`⌛ Défi « ${o.t} » échoué : le délai est écoulé. Tu peux continuer à jouer librement.`)}}
// ---- Titres ----
const TITLES={turbo:'La Fusée',conquete:'Le Conquérant',sauveur:'L’Urgentiste en chef',milliard15:'Le Milliardaire',bnp40:'Le Prédateur',propre:'Le Vertueux',dynastie:'Le Patriarche',crime:'Le Parrain de la finance',krach29:'Le Survivant de 29',kerviel:'Le Dompteur de traders',grece:'Le Sauveur d’Athènes',dotcom:'Le Visionnaire du Net',covid:'Le Roi du confinement',ruine:'Le Phénix',taulard:'Le Réhabilité',faillite:'L’Urgentiste',mafia:'Le Fils prodigue',selfmade:'Le Self-made'};
function titleFor(id){return TITLES[id]}
function unlockTitle(id){if(!TITLES[id])return;if(!META.titles.includes(id))META.titles.push(id)}
// ---- Classement en ligne (db) ----
let LB=null,lbState='…';
async function initLeaderboard(){try{if(!window.claude||!window.claude.use)throw 0;const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db){lbState='off';return}LB={db,uid:user?await user.id():null};lbState='on'}catch(e){lbState='off'}}
// ---- Bots du classement (joueurs fictifs) ----
const BOT_O=['fr','fr','fr','fr','us','us','gb','de','es','it','ch','ae','sa','cn','jp','in','br','ru','sg','ca','za','ng','mx','lu','hk','au'];
const BOT_TITLES=['Le Milliardaire','Le Prédateur','Le Conquérant','La Fusée','Le Patriarche','Le Parrain de la finance','Le Vertueux','Le Survivant','Le Magnat','Le Banquier d’acier','La Légende','Le Loup','L’Empereur','Le Stratège','La Baronne','Le Requin','Le Visionnaire','Le Titan'];
function genBot(){const o=pick(BOT_O),nw=Math.round(R(1,9)*Math.pow(10,6+Math.floor(Math.random()*5))),medals=RI(0,13),gold=RI(0,medals);return {name:(typeof personName==='function'?personName(o):'Joueur'),flag:(CTRY[o]?CTRY[o].f:(o==='fr'?'🇫🇷':'🌍')),nw,medals,gold,title:Math.random()<0.6?pick(BOT_TITLES):'',score:Math.round(nw+medals*5e6),bot:1}}
function ensureBots(){if(!META.bots||!META.bots.length){META.bots=[];for(let i=0;i<50;i++)META.bots.push(genBot());saveMeta()}}
function evolveBots(){ensureBots();META.bots.forEach(b=>{b.nw=Math.round(b.nw*(1+R(-0.01,0.05)));if(Math.random()<0.03){b.medals++;if(Math.random()<0.4)b.gold++}b.score=Math.round(b.nw+b.medals*5e6)});
 if(Math.random()<0.5){META.bots.sort((a,c)=>a.score-c.score);META.bots.shift();META.bots.push(genBot())}saveMeta()}
function myRow(){const best=Math.max((META.best[0]||{}).nw||0,S?netWorth():0),meds=Object.values(META.medals||{});return {name:(S?S.name+' '+(S.family.sur||''):'Toi'),flag:'🏠',nw:Math.round(best),medals:meds.length,gold:meds.filter(m=>m==='or').length,title:bestTitle(),score:Math.round(best+meds.length*5e6),you:1}}
function mergedBoard(dbRows){ensureBots();const rows=(dbRows||[]).concat(META.bots.map(b=>({...b}))).concat([myRow()]);
 // dédoublonner : enlever une entrée db qui serait moi
 return rows.sort((a,c)=>c.score-a.score)}
function pushScore(){if(!LB||!LB.uid)return;try{const best=(META.best[0]||{}).nw||netWorth(),meds=Object.values(META.medals),score=best+meds.length*5e6+((typeof philScore==='function'&&S.phil)?philScore()*2e5:0);LB.db.doc('scores/'+LB.uid).set({name:S.name+' '+(S.family.sur||''),score:Math.round(score),nw:Math.round(best),gold:meds.filter(m=>m==='or').length,medals:meds.length,title:bestTitle(),at:Date.now()})}catch(e){};try{evolveBots()}catch(e){}}
function bestTitle(){return META.titles.length?TITLES[META.titles[META.titles.length-1]]:''}
let lbRows=null,lbLoading=false;
async function loadLeaderboard(){if(lbLoading)return;lbLoading=true;let db=[];try{if(!LB)await initLeaderboard();if(LB&&lbState==='on'){const snap=await LB.db.collection('scores').orderBy('score','desc').limit(50).get();db=snap.docs.map(d=>d.data())}}catch(e){}try{evolveBots()}catch(e){}lbRows=mergedBoard(db).slice(0,80);lbLoading=false;render()}
// ---- UI : écran de départ (cartes scénario) ----
function scenCards(){const cur=startScen;const block=(title,obj)=>`<div class="card"><h3>${title}</h3>${Object.entries(obj).map(([k,o])=>`<button class="origin ${cur===k?'on':''}" onclick="pickScen('${k}')"><b>${o.e} ${o.t}${META.medals[k]?` ${ {or:'🥇',argent:'🥈',bronze:'🥉'}[META.medals[k]] }`:''}</b><small>${o.d}<br>⚙️ ${scenCfgLabel(k)} · 🎯 ${esc(o.txt||'objectif à accomplir')}</small></button>${cur===k?`<div class="card" style="margin:6px 0 2px;border-color:var(--gold)"><small>🎁 ${rewardLabel(k)}</small></div>`:''}`).join('')}</div>`;
 const dk=monthlyDefi(),dobj=scenAll()[dk];
 return `<div class="card" style="border-color:var(--gold)"><h3>🗓️ Défi du mois</h3><button class="origin ${cur===dk?'on':''}" onclick="pickScen('${dk}')"><b>${dobj.e} ${dobj.t}</b><small>${dobj.d} · le même pour tous ce mois-ci${META.medals[dk]?` · ${ {or:'🥇',argent:'🥈',bronze:'🥉'}[META.medals[dk]] }`:''}<br>⚙️ ${scenCfgLabel(dk)}</small></button></div>`
 +block('🕰️ Scénarios historiques',SCEN)+block('🎭 Situations de départ',SITU)+block('🎯 Défis chronométrés',CHAL);}

function trophySection(){const med=Object.entries(META.medals||{}),g=med.filter(([k,v])=>v==='or').length,a=med.filter(([k,v])=>v==='argent').length,b=med.filter(([k,v])=>v==='bronze').length;
 let h=sec('p_trophy',`🏅 Médailles & titres (${med.length})`,()=>{let t=`<div class="card"><div class="grid2"><div><span>🥇 Or</span><br><b>${g}</b></div><div><span>🥈 Argent</span><br><b>${a}</b></div><div><span>🥉 Bronze</span><br><b>${b}</b></div><div><span>🏷️ Titres</span><br><b>${(META.titles||[]).length}</b></div></div></div>`;
  const all={...SCEN,...SITU,...CHAL};t+=Object.entries(all).map(([k,o])=>{const m=META.medals[k];return `<div class="stock"><div class="nm"><b>${m?{or:'🥇',argent:'🥈',bronze:'🥉'}[m]:'🔒'} ${o.e} ${o.t}</b><small>${TITLES[k]?'🏷️ '+TITLES[k]:''}</small></div></div>`}).join('');
  return t});
 return h}
function leaderboardSection(){return sec('p_lb',`🌍 Classement en ligne`,()=>{if(lbRows===null){if(!lbLoading)loadLeaderboard();return '<p class="muted">Chargement du classement mondial…</p>'}
 const myRank=lbRows.findIndex(r=>r.you)+1;
 return `<p class="muted">Classement mondial. Score = patrimoine record + 5 M€ par médaille.${myRank?` Tu es <b>${myRank}ᵉ</b> sur ${lbRows.length}.`:''}</p>`+lbRows.slice(0,40).map((r,i)=>`<div class="stock" style="${r.you?'outline:1px solid var(--gold);border-radius:8px':''}"><div class="nm"><b>${i+1}. ${r.flag||'🌍'} ${esc(r.name||'Anonyme')}${r.you?' (toi)':''}${r.title?` · ${esc(r.title)}`:''}</b><small>${r.gold?'🥇×'+r.gold+' · ':''}${r.medals||0} médaille(s)</small></div><div class="px">${fmt(r.nw||r.score)}</div></div>`).join('')+(myRank>40?`<div class="stock" style="outline:1px solid var(--gold);border-radius:8px"><div class="nm"><b>${myRank}. 🏠 ${esc(myRow().name)} (toi)</b><small>${myRow().medals} médaille(s)</small></div><div class="px">${fmt(myRow().nw)}</div></div>`:'')+`<button class="btn" onclick="lbRows=null;loadLeaderboard()">🔄 Rafraîchir</button>`})}
// bandeau d'objectif pendant la partie
function scenBanner(){const Sc=S.scen;if(!Sc||Sc.done)return '';const o=scenAll()[Sc.id];if(!o||!Sc.goal)return '';
 const g=Sc.goal,nw=netWorth();const isNw=['nw','clean','dynasty','crimeboss'].includes(g.type);
 let pct=0,prog='';if(isNw){pct=clamp(nw/g.target*100);prog=`${fmt(nw)} / ${fmt(g.target)}`}else if(g.type==='survive'){pct=clamp(S.week/g.w*100);prog=`tenir & ${fmt(g.nw)}`}else{pct=g.w?clamp(S.week/g.w*100):0;prog='objectif en cours'}
 const left=g.w?Math.max(0,Math.round((g.w-S.week)/52*10)/10):null;
 const moneyMed=!o.speed;let med='';if(o.medal&&moneyMed){med=nw>=o.medal[2]?'🥇 or':nw>=o.medal[1]?'🥈 argent':'🥉 bronze';}else if(o.medal){med=left==null?'':S.week<=o.medal[2]?'🥇 or':S.week<=o.medal[1]?'🥈 argent':'🥉 bronze'}
 return `<div class="card" style="border-color:var(--gold)"><div style="display:flex;justify-content:space-between"><b>${o.e} ${o.t}</b>${med?`<span class="pill">${med}</span>`:''}</div><small>🎯 ${esc(o.txt||o.d)}</small><div class="bar" style="margin-top:6px"><i style="width:${pct}%;background:var(--gold)"></i></div><small class="muted">${prog}${left!=null?` · ⏳ ${left} an(s) restants`:''}</small></div>`}

function registerScenActs(){if(typeof window!=='undefined')initLeaderboard()}
