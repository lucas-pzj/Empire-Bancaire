// ================= MONDE BANCAIRE DYNAMIQUE & PDG D'UNE BANQUE EXISTANTE =================
const FR_POOL=['Revolut','BoursoBank','Qonto','N26','Hello bank!','Shine','Sumeria','Ma French Bank','Trade Republic','bunq','Fortuneo','Monabanq'];
const WR_POOL=[['Nubank','🇧🇷','br'],['Monzo','🇬🇧','gb'],['Chime','🇺🇸','us'],['Starling Bank','🇬🇧','gb'],['SoFi','🇺🇸','us'],['Ant Group','🇨🇳','cn'],['WeBank','🇨🇳','cn'],['Wise','🇬🇧','gb'],['Kaspi','🇷🇺','ru'],['Emirates NBD','🇦🇪','ae'],['DBS','🇸🇬','sg'],['Commonwealth Bank','🇦🇺','au'],['Bancolombia','🇲🇽','mx'],['Standard Bank','🇿🇦','za'],['Attijariwafa Bank','🇲🇦','ma']];
const NEO_N=['Nickel','Revolut','BoursoBank','N26','Hello bank!','Sumeria','Ma French Bank','Trade Republic','bunq','Fortuneo','Monabanq','Nubank','Monzo','Chime','Starling Bank','SoFi','WeBank'];
const HOLDER_T={
 dividende:{t:'💶 veut des dividendes',chk:b=>b.divRate>=0.3},
 croissance:{t:'🚀 veut de la croissance',chk:b=>(b.mhist||[]).length<13||b.clients>=b.mhist[b.mhist.length-13].c*1.03},
 prudence:{t:'🛡️ veut une banque solide',chk:b=>b.rating>=5&&S.heat<40},
 social:{t:'🤝 veut protéger l’emploi',chk:b=>!b.emp||b.emp.moral>=45},
 prestige:{t:'👑 veut du prestige',chk:b=>S.rep>=60}};
const CEO_N=()=>`${Math.random()<0.6?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`;

function ensureDyn(o){o.stakes??={};o.wnews??=[];o.dynV??=0;o.hunt??=0;
 const fix=r=>{r.ceo??=(r.home?ceoFor(r.home):CEO_N());r.h??=[];r.ev??='';r.born??=0};(o.rivals||[]).forEach(fix);(o.wr||[]).forEach(fix);
 const b=o.bank;if(b){b.holders??=[];b.blk??={};b.fails??=0;b.gw??=0;b.blocTry??={}}}
// ---- Utilitaires ----
function allBanks(){return S.rivals.map(r=>({r,dom:true,v:r.cap})).concat(S.wr.map(r=>({r,dom:false,v:r.v})))}
function findBank(id){const r=S.rivals.find(x=>x.id===id);if(r)return {r,dom:true,v:r.cap};const w=S.wr.find(x=>x.id===id);return w?{r:w,dom:false,v:w.v}:null}
function rVal(r){return r.cap??r.v}
function setRVal(r,v){if(r.cap!=null)r.cap=v;else r.v=v}
function rClients(r){return r.clients??Math.round((r.v||0)/3000)}
function stakeValue(){return Object.entries(S.stakes||{}).reduce((s,[id,st])=>{const B=findBank(id);return s+(B?B.v*st.pct:0)},0)}
function wnews(t){S.wnews.unshift({d:dateStr(),t});if(S.wnews.length>30)S.wnews.pop();pushNews(t,'big')}
function floatPct(){const b=S.bank;return Math.max(0,1-b.own-(b.holders||[]).reduce((s,h)=>s+h.pct,0))}
function normHolders(){const b=S.bank;if(!b||!b.holders)return;b.holders=b.holders.filter(h=>h.pct>0.0005);const tot=b.own+b.holders.reduce((s,h)=>s+h.pct,0);if(tot>1){const k=(1-b.own)/b.holders.reduce((s,h)=>s+h.pct,0);b.holders.forEach(h=>h.pct*=Math.max(0,k))}}
function palier(){const o=S.bank?S.bank.own:0;return o>=0.999?4:o>=0.5?3:o>=0.33?2:o>=0.1?1:0}
const PALIERS=[['Simple dirigeant','Le conseil peut te virer à tout moment'],['Siège au conseil (10 %)','Tu pèses dans les votes'],['Minorité de blocage (33 %)','Presque impossible de te virer'],['Contrôle (50 %)','Plus d’objectifs ni de veto du conseil'],['Seul maître (100 %)','La banque est entièrement à toi']];

// ---- Devenir PDG d'une banque existante ----
function makeHolders(name,big){const H=[];const fund=()=>pick(['BlackRock','Amundi','Vanguard','Norges Bank','Capital Group','State Street']);
 const used=new Set();const add=(n,pct,type)=>{if(used.has(n))return;used.add(n);H.push({n,pct,type})};
 if(/Postale/.test(name))add('Caisse des Dépôts (État)',0.55,'social');
 if(/Crédit Agricole|Arkéa|Crédit Mutuel/.test(name))add('Caisses régionales (sociétaires)',0.45,'prudence');
 if(/BNP/.test(name)){add('SFPI (État belge)',0.06,'prudence');add('AXA',0.04,'dividende')}
 if(big){add(fund(),R(0.04,0.08),'dividende');add(fund(),R(0.03,0.06),'croissance');add('Salariés actionnaires',R(0.03,0.07),'social')}
 else{add(`Famille fondatrice`,R(0.15,0.3),'prestige');add(fund(),R(0.05,0.1),'croissance');add('Fonds Partech',R(0.05,0.12),'croissance')}
 if(Math.random()<0.4)add('Qatar Investment Authority',R(0.02,0.06),'prestige');
 return H}
function becomeCEO(id,own,how){const B=findBank(id);if(!B)return 'Cette banque n’existe plus.';if(S.bank)return 'Tu diriges déjà une banque.';const prev=S.stakes[id]?S.stakes[id].pct:0;own=Math.max(own||0,prev);
 const r=B.r,neo=NEO_N.includes(r.n),t=/Qonto|Shine/.test(r.n)?'pro':neo?'neo':'detail',T=TYPES[t];
 const cl=Math.max(T.start,rClients(r)*(B.dom?1:0.15)),units=Math.max(1,Math.ceil(cl/(T.cap*0.95)));
 const big=B.v>5e9;const b={name:r.n,type:t,cash:B.v*0.04,own:0,lines:[{t,units,clients:cl}],listed:true,last:null};
 S.bank=b;ensureBank(b);ensureDyn(S);b.appointed=true;b.own=own||0.001;b.nshares=1e9;b.pdgSal=big?2.5e6:B.v>5e8?800000:250000;b.divRate=big?0.4:0.2;b.sat=60;b.rating=big?7:B.v>5e8?6:5;b.brand.notor=big?80:40;
 if(!B.dom){const k=r.home;b.world[k]={units:Math.ceil(rClients(r)*0.85/2500),clients:rClients(r)*0.85,since:S.week,lastP:0}}
 const geo=FRC.reduce((s,c)=>s+c[2],0);b.geo={};FRC.forEach(c=>b.geo[c[0]]=Math.floor(units*c[2]/geo));b.geo.paris+=units-Object.values(b.geo).reduce((s,x)=>s+x,0);
 b.holders=(r.holders&&r.holders.length?r.holders.map(h=>({n:h.n,pct:h.pct,type:h.type,mood:h.mood})):makeHolders(r.n,big));normHolders();b.fixed=1;
 b.gw=0;b.gw=Math.max(0,B.v-bankValue());b.ceoSince=S.week;b.obj=null;
 if(B.dom)S.rivals=S.rivals.filter(x=>x!==r);else S.wr=S.wr.filter(x=>x!==r);
 if(S.stakes[id])delete S.stakes[id];
 if(S.job){addLog(`Tu quittes ton poste de ${JOBS[S.job].t}.`);S.job=null;S.loansBook=[]}
 setObjectives();mod({rep:8});stat('ceoExisting');if(big)stat('ceoBig');addLog(`👔 Nommé PDG de ${r.n} (${how}).`);wnews(`${S.name} ${S.family.sur} nommé PDG de ${r.n}`);
 return `👔 Tu es le nouveau PDG de <b>${esc(r.n)}</b> ! Tu détiens ${pc(b.own,1)} du capital. Le conseil t’a fixé des objectifs (Banque → Vue d’ensemble → Conseil d’administration).`}
function ceoOfferModal(id,why){const B=findBank(id);if(!B)return null;const r=B.r;
 return {title:`👔 ${esc(r.n)} te veut comme PDG`,rt:'Proposition',text:`<p>${why}</p><p>${esc(r.n)} : valeur ≈ <b>${fmt(B.v)}</b> · ${nb(rClients(r))} clients · PDG actuel : ${esc(r.ceo)} (sur le départ).</p><p class="muted">Tu dirigeras la banque sans la posséder : le conseil te fixera des objectifs et pourra te virer. À toi de racheter des actions petit à petit…</p>`,choices:[
  {l:'✅ Accepter le poste',f:()=>becomeCEO(id,R(0.001,0.004),why.includes('chasseur')?'chasseur de têtes':'promotion')},
  {l:'❌ Refuser poliment'}]}}
function huntMonth(){if(S.bank||S.prison>0||S.week-S.hunt<26)return;const sc=S.rep+S.skill/2;if(sc<80)return;if(Math.random()>0.03+(sc-80)/2000)return;
 const pool=allBanks().filter(x=>x.v<(sc>200?1e13:sc>150?1e11:sc>120?2e10:3e9)&&x.v>1e7);if(!pool.length)return;S.hunt=S.week;const B=pick(pool);
 openModal(ceoOfferModal(B.r.id,`Un chasseur de têtes t’appelle : le conseil d’administration de ${B.r.n} cherche un nouveau patron et ton nom revient partout.`))}
function careerCEO(lines){if(S.job!=='dg'||S.bank||S.perf<60)return;const pool=S.rivals.filter(r=>r.cap>1e9);if(!pool.length)return;const r=pick(pool);
 lines.push(`👔 Le conseil de ${r.n} te propose la présidence !`);openModal(ceoOfferModal(r.id,`Après des années comme directeur général, le conseil d’administration de ${r.n} te propose de prendre la tête du groupe.`))}

// ---- Gouvernance ----
function setObjectives(){const b=S.bank;if(!b||!b.appointed)return;const L=b.lm||b.last||{profit:0};const base=Math.max(Math.abs(b.lyProfit||0),Math.abs(L.profit||0)*12,1e5);
 b.obj={y:curDate().getUTCFullYear(),profit:Math.round(base*R(1,1.08)),clients:Math.round(b.clients*R(1,1.03)),rating:Math.max(4,Math.min(b.rating,6)),c0:b.clients}}
function objStatus(){const b=S.bank,o=b.obj;if(!o)return [];return [['Bénéfice annuel ≥ '+fmt(o.profit),b.yProfit>=o.profit],[`Clients ≥ ${nb(o.clients)}`,b.clients>=o.clients],[`Note ≥ ${RATINGS[o.rating]}`,b.rating>=o.rating]]}
function govYear(lines){const b=S.bank;if(!b||!b.appointed||b.own>=0.5){if(b)b.obj=null;return}const st=objStatus();if(st.length){const ok=st.filter(x=>x[1]).length;
 if(ok>=2){b.sat=clamp(b.sat+15);b.fails=0;const g=0.002+0.004*ok/3;b.own=Math.min(1,b.own+g);normHolders();stat('objOk');lines.push(`🎯 Objectifs du conseil atteints (${ok}/3) ! Bonus en actions : +${pc(g,1)} du capital.`)}
 else{b.sat=clamp(b.sat-25);b.fails++;lines.push(`❌ Objectifs du conseil ratés (${ok}/3). Les actionnaires s’impatientent${b.fails>=2?' : ta tête est en jeu !':'.'}`);if(b.fails>=2&&b.own<0.33)openModal(revokeModal('objectifs ratés deux ans de suite'))}}
 setObjectives()}
function holdersMonth(){const b=S.bank;if(!b||!b.holders)return;b.holders.forEach(h=>{const ok=HOLDER_T[h.type]?HOLDER_T[h.type].chk(b):true;h.mood=clamp((h.mood??60)+(ok?3:-4))});
 if(b.own<0.5&&b.holders.length){const w=b.holders.reduce((s,h)=>s+h.pct,0)||1;const avg=b.holders.reduce((s,h)=>s+h.pct*h.mood,0)/w;b.sat=clamp(b.sat+(avg-b.sat)*0.1)}
 // goodwill (prime de marque) : suit le marché et la santé de la banque
 if(b.gw>0){const L=b.lm||{};b.gw*=Math.exp(S.market.lastIdx*3+(L.profit<0?-0.02:0.002)+gauss()*0.01)}
 if(b.appointed&&b.own<0.33&&b.sat<12&&Math.random()<0.3)openModal(revokeModal('actionnaires furieux'))}
function revokeModal(why){const b=S.bank;const para=S.heat<50?b.pdgSal*2:0;
 return {title:'💥 Le conseil d’administration te révoque',rt:'Révocation',text:`<p>Motif : ${why}. ${b.own>=0.1?'Malgré ton siège au conseil, ':''}les grands actionnaires ont voté ton départ de ${esc(b.name)}.</p><p>${para?`Parachute doré : <b>${fmt(para)}</b>.`:'Pas de parachute doré : tes soupçons sont trop élevés.'} Tes actions (${pc(b.own,1)}) sont revendues.</p>`,choices:[{l:'Partir la tête haute',f:()=>{fireCEO(para);return 'Tu quittes ton bureau. Le monde de la finance est petit : on se reverra.'}}]}}
function fireCEO(para){const b=S.bank;if(!b)return;const cash=bankShare()*0.95+para;S.cash+=cash;S.inc+=para;addLog(`Révoqué de ${b.name}.`);stat('revoked');
 S.rivals.push({id:uid(),n:b.name,cap:Math.max(1e7,bankValue()),clients:b.clients,rate:0.015,branches:0,ceo:CEO_N(),h:[],ev:'Nouveau PDG',born:S.week});
 S.bank=null;mod({rep:-8,happy:-15})}
function boardOK(){const b=S.bank;if(!b||!b.listed||b.own>=0.5)return true;return Math.random()<clamp(b.sat/100*0.8+b.own+(b.own>=0.33?0.25:0),0.08,0.95)}
const BOARD_ACTS=['diversify','lever','pdgsal','buyback','cession','ibOpen','divrate','sub','dividende'];
function wrapBoardActs(){BOARD_ACTS.forEach(id=>{const f=ACT[id];if(!f||f._w)return;const g=function(arg){const b=S.bank;if(!b||!b.appointed||b.own>=0.5)return f(arg);const mk=S.week-S.week%4;if(b.blk[id]===mk)return '🚫 Le conseil a déjà refusé cette décision ce mois-ci.';if(b.blk['ok_'+id]===mk||boardOK()){b.blk['ok_'+id]=mk;return f(arg)}b.blk[id]=mk;b.sat=clamp(b.sat-2);return '🚫 Le conseil d’administration bloque ta décision. Il te faut plus d’actions ou des actionnaires plus contents.'};g._w=1;ACT[id]=g});
 const v=ACT.vendre;if(v&&!v._w){const g=function(a){const b=S.bank;if(b&&b.appointed&&b.own<0.5)return '🚫 Tu n’as pas la majorité : seul le conseil peut vendre la banque. Tu peux vendre tes propres actions (Rémunération & actions).';return v(a)};g._w=1;ACT.vendre=g}}
function blocModal(i){const b=S.bank,h=b.holders[i];if(!h)return null;const v=bankValue()*b.sent,price=v*h.pct*1.2,ch=clamp((h.type==='social'||/État|Dépôts/.test(h.n)?0.15:/Famille|sociétaires/.test(h.n)?0.35:0.7)+(h.mood-50)/200,0.05,0.9);const cool=b.blocTry[h.n]&&S.week-b.blocTry[h.n]<26;
 const D=DIF(),rate=S.macro.rate+0.035;
 return {title:`🤝 Racheter le bloc de ${esc(h.n)}`,rt:'Rachat de bloc',text:`<p>${esc(h.n)} détient <b>${pc(h.pct,1)}</b> de ${esc(b.name)} (${HOLDER_T[h.type].t}). Prix demandé : <b>${fmt(price)}</b> (prime de 20 %).</p><p>Chances qu’il accepte de vendre : ≈ ${Math.round(ch*100)} %${cool?' · ⏳ il a refusé récemment, réessaie dans quelques mois':''}</p><p class="muted">LBO : tu empruntes jusqu’à 80 % du prix auprès d’un pool de banques sur 15 ans (taux ${pc(rate,1)}). Les dividendes de la banque t’aideront à rembourser.</p>`,choices:[
  {l:'💰 Payer comptant',sub:fmt(price),dis:cool||buyPurse()<price,f:()=>blocDeal(i,price,0,ch)},
  {l:'🏦 Rachat par emprunt (LBO)',sub:`Apport ${fmt(price*0.2)} · emprunt ${fmt(price*0.8)}`,dis:cool||buyPurse()<price*0.2,f:()=>blocDeal(i,price,0.8,ch,rate)},
  {l:'Retour',f:()=>govModal()}]}}
function blocDeal(i,price,lev,ch,rate){const b=S.bank,h=b.holders[i];b.blocTry[h.n]=S.week;if(Math.random()>ch){h.mood=clamp(h.mood-5);return `❌ ${h.n} refuse de vendre. « Pas à ce prix-là, pas à vous. »`}
 if(lev){const a=price*lev;S.debts.push({id:uid(),lender:'Pool bancaire (LBO)',amt:a,rem:a,rate,pay:annuity(a,rate,180),left:180,missed:0});stat('lbo');buySpend(price-a)}else buySpend(price);
 b.own=Math.min(1,b.own+h.pct);b.holders.splice(i,1);normHolders();const p=palier();stat('blocs');if(p>=2)stat('blocking');if(p>=3)stat('ceoControl');
 return `✅ Tu rachètes le bloc de ${h.n} ! Ta part passe à <b>${pc(b.own,1)}</b> (${PALIERS[p][0]}).${lev?' Remboursement du LBO : '+fmt(annuity(price*lev,rate,180))+'/mois.':''}`}
function govModal(){const b=S.bank,p=palier();
 return {title:'🏛️ Gouvernance',rt:'Gouvernance',text:`<p>Ta part : <b>${pc(b.own,2)}</b> · palier : <b>${PALIERS[p][0]}</b> — ${PALIERS[p][1]}</p>${govBar()}<p>Flottant en bourse : ${pc(floatPct(),1)} (achetable via « Acheter des actions »)</p>`,choices:b.holders.map((h,i)=>({l:`🤝 Racheter le bloc de ${h.n} (${pc(h.pct,1)})`,sub:`${HOLDER_T[h.type].t} · humeur ${Math.round(h.mood??60)}`,f:()=>blocModal(i)})).concat(b.appointed?[{l:'🚪 Démissionner',sub:`Parachute ${fmt(b.pdgSal)} + tes actions revendues`,f:()=>{fireCEO(b.pdgSal);return 'Tu démissionnes. Ton successeur est nommé dans la foulée.'}}]:[]).concat([{l:'Fermer'}])}}
function govBar(){const b=S.bank;const m=[0.1,0.33,0.5,1];return `<div class="bar" style="position:relative;margin:8px 0"><i style="width:${Math.min(100,b.own*100)}%;background:var(--or)"></i>${m.map(x=>`<span style="position:absolute;left:${x*100}%;top:-2px;bottom:-2px;width:2px;background:#edf3ee;opacity:.6"></span>`).join('')}</div><p class="muted" style="font-size:12px">Paliers : 10 % · 33 % · 50 % · 100 %</p>`}
function govSection(){const b=S.bank;if(!b.listed&&!b.appointed)return '';const p=palier();
 return sec('b_gov',`🏛️ Gouvernance · ${pc(b.own,1)} · ${PALIERS[p][0]}`,()=>{let h=`<p>${PALIERS[p][1]}.</p>${govBar()}`;
  if(b.appointed&&b.own<0.5&&b.obj){h+=`<p style="margin-top:8px"><b>🎯 Objectifs ${b.obj.y} fixés par le conseil</b></p>`+objStatus().map(([t,ok])=>`<div class="log">${ok?'✅':'⏳'} ${t}</div>`).join('')+`<p class="muted">Bilan au 1er janvier. Deux années ratées de suite = révocation (sauf avec 33 % du capital).${b.fails?` Échecs consécutifs : ${b.fails}.`:''}</p>`}
  h+=`<p style="margin-top:8px"><b>👥 Grands actionnaires</b></p>`+(b.holders||[]).map(x=>`<div class="stock"><div class="nm"><b>${esc(x.n)}</b><small>${HOLDER_T[x.type].t} · ${HOLDER_T[x.type].chk(b)?'satisfait ✓':'mécontent ✗'}</small></div><div class="px">${pc(x.pct,1)}<br><small class="muted">humeur ${Math.round(x.mood??60)}</small></div></div>`).join('')+`<div class="stock"><div class="nm"><b>Toi</b></div><div class="px up">${pc(b.own,2)}</div></div><div class="stock"><div class="nm"><b>Flottant en bourse</b><small>Petits porteurs</small></div><div class="px">${pc(floatPct(),1)}</div></div>`;
  if(b.appointed&&!b.fixed)h+=fbtn('stakeFix','🛠️ J’avais déjà des actions avant ma nomination','Correction d’un bug : récupère la part que tu détenais avant de devenir PDG');
  if(b.appointed&&b.own<0.5)h+=`<p class="muted">Sans majorité, le conseil peut bloquer : diversification, levée de fonds, salaire, dividendes, rachats d’actions, cessions… et la vente de la banque.</p>`;
  return h+fbtn('gov','🤝 Racheter des blocs / LBO','Négocier avec les grands actionnaires, emprunter pour racheter')})}

// ---- Prises de participation dans les autres banques ----
function rHolders(r){if(!r.holders){r.holders=makeHolders(r.n,rVal(r)>1e9).map(h=>({...h,mood:60}));const st=S.stakes[r.id],own=st?st.pct:0,tot=r.holders.reduce((s,h)=>s+h.pct,0);if(own+tot>1){const k=(1-own)/tot;r.holders.forEach(h=>h.pct*=k)}}r.holders=r.holders.filter(h=>h.pct>0.0005);return r.holders}
function rFloat(r){const st=S.stakes[r.id];return Math.max(0,1-(st?st.pct:0)-rHolders(r).reduce((s,h)=>s+h.pct,0))}
function rShares(r){if(!r.ns)r.ns=Math.max(1e5,Math.round(rVal(r)/R(20,80)));return r.ns}
function stakeBar(p){const m=[0.1,0.33,0.5,1];return `<div class="bar" style="position:relative;margin:8px 0"><i style="width:${Math.min(100,p*100)}%;background:var(--or)"></i>${m.map(x=>`<span style="position:absolute;left:${x*100}%;top:-2px;bottom:-2px;width:2px;background:#edf3ee;opacity:.6"></span>`).join('')}</div><p class="muted" style="font-size:12px">Paliers : 10 % (siège au conseil) · 33 % (minorité de blocage) · 50 % (contrôle) · 100 %</p>`}
function addStake(id,f,cost){const B=findBank(id);const s=S.stakes[id]||(S.stakes[id]={pct:0,cost:0});s.pct=Math.min(1,s.pct+f);s.cost+=cost;stat('stakes');const p=s.pct;if(p>=0.5)stat('stake50');if(p>=0.999)stat('stake100');return s}
let BF_GRP=false;
function buyPurse(){return S.cash+(BF_GRP&&typeof groupTreasury==='function'?Math.max(0,groupTreasury()):0)}
function buySpend(x){if(BF_GRP&&typeof groupTreasury==='function'){const g=Math.min(x,Math.max(0,groupTreasury()));if(typeof addGroupCash==='function')addGroupCash(-g);x-=g}S.cash-=x}
function bankFile(id){const B=findBank(id);if(!B)return null;const r=B.r,st=S.stakes[id],v=B.v,own=st?st.pct:0,fl=rFloat(r),H=rHolders(r),ns=rShares(r),sp=v/ns;
 const ch=[];[0.01,0.05,0.1].forEach(f=>ch.push({l:`📈 Acheter ${f*100} % en bourse`,sub:`${fmt(v*f*1.02)}${fl<f?' · plus assez d’actions en bourse':''}`,dis:buyPurse()<v*f*1.02||fl<f-1e-9,f:()=>{buySpend(v*f*1.02);addStake(id,f,v*f*1.02);setRVal(r,rVal(r)*(1+f*0.15));if(own+f>=0.05&&own<0.05)wnews(`${S.name} ${S.family.sur} monte au capital de ${r.n}`);return bankFile(id)}}));
 if(fl>0.0005&&fl<0.5)ch.push({l:`📈 Racheter tout le flottant (${pc(fl,1)})`,sub:fmt(v*fl*1.05),dis:buyPurse()<v*fl*1.05,f:()=>{buySpend(v*fl*1.05);addStake(id,fl,v*fl*1.05);setRVal(r,rVal(r)*(1+fl*0.15));return bankFile(id)}});
 H.forEach((h,i)=>ch.push({l:`🤝 Racheter le bloc de ${h.n} (${pc(h.pct,1)})`,sub:`≈ ${fmt(v*h.pct*1.2)} · comptant ou LBO`,f:()=>rBlocModal(id,i)}));
 if(st)ch.push({l:`📉 Revendre ta participation`,sub:`+${fmt(v*own*0.98)}`,f:()=>{const g=v*own*0.98;S.cash+=g;if(g>st.cost)S.cash-=(g-st.cost)*0.3*DIF().tax;delete S.stakes[id];return `Participation revendue : ${fmt(g)}.`}});
 if(st&&own>=0.2&&!S.bank)ch.push({l:'👔 Exiger le poste de PDG',sub:own>=0.5?'Tu as la majorité : le poste est à toi':`Tu détiens ${pc(own,0)} : le conseil peut encore résister`,f:()=>{if(own>=0.5||Math.random()<0.4+own){delete S.stakes[id];return becomeCEO(id,own,'prise de contrôle')}mod({rep:-3});return 'Le conseil fait bloc contre toi. Monte encore au capital et réessaie.'}});
 if(st&&own>=0.5)ch.push({l:'🏛️ L’intégrer à ta maison mère',sub:`Une banque complète que tu gères comme la tienne${own<0.999?` (les autres actionnaires gardent ${pc(1-own,0)})`:''}`,f:()=>stakeToSub(id)});
 if(st&&own>=0.999&&S.bank)ch.push({l:'🔗 Fusionner avec ta banque',sub:`${nb(rClients(r))} clients rejoignent ${S.bank.name}`,f:()=>mergeIntoBank(id)});
 if(S.bank&&B.dom&&S.bank.own>=0.5&&own<0.999)ch.push({l:'⚔️ Lancer une OPA (racheter toute la banque)',f:()=>opaModal(id)});
 if(S.bank&&!B.dom&&own<0.999)ch.push({l:'🦈 Racheter ce géant',f:()=>buyGiantModal(id)});
 ch.push({l:'Fermer'});
 const rows=H.map(h=>`<div class="stock"><div class="nm"><b>${esc(h.n)}</b><small>${HOLDER_T[h.type]?HOLDER_T[h.type].t:''}</small></div><div class="px">${pc(h.pct,1)}</div></div>`).join('')+`<div class="stock"><div class="nm"><b>Toi</b></div><div class="px up">${pc(own,2)}</div></div><div class="stock"><div class="nm"><b>Flottant en bourse</b><small>Achetable directement</small></div><div class="px">${pc(fl,1)}</div></div>`;
 return {title:`${r.f||'🇫🇷'} ${esc(r.n)}`,rt:r.n,text:`<div class="grid2"><div><span>Valeur</span><br><b>${fmt(v)}</b></div><div><span>Clients</span><br><b>${nb(rClients(r))}</b></div><div><span>PDG</span><br><b>${esc(r.ceo)}</b></div><div><span>Ta participation</span><br><b>${st?pc(own,1):'—'}</b></div><div><span>Prix d’une action</span><br><b>${fmt(sp)}</b></div><div><span>Prix de 1 %</span><br><b>${fmt(v*0.0102)}</b></div><div><span>Achetable en bourse</span><br><b>${pc(fl,1)}</b></div><div><span>Nombre d’actions</span><br><b>${nb(ns)}</b></div></div>${stakeBar(own)}<p style="margin-top:6px"><b>Répartition du capital</b></p>${rows}${r.h.length>1?chartSVG(r.h,300,70,1):''}${r.ev?`<p class="muted">Dernière actu : ${esc(r.ev)}</p>`:''}${typeof caisseLine==='function'?caisseLine(r):''}<p class="muted">Quand la bourse est vide, il faut racheter les blocs des grands actionnaires. Avec 20 % tu peux exiger d’en devenir PDG, avec 100 % la fusionner avec ta banque.</p>`,choices:ch}}
function rBlocModal(id,i){const B=findBank(id);if(!B)return null;const r=B.r,h=rHolders(r)[i];if(!h)return bankFile(id);const v=B.v,price=v*h.pct*1.2,ch=clamp((h.type==='social'||/État|Dépôts/.test(h.n)?0.15:/Famille|sociétaires|régionales/.test(h.n)?0.35:0.7)+((h.mood??60)-50)/200,0.05,0.9),rate=S.macro.rate+0.035;r.blocTry??={};const cool=r.blocTry[h.n]&&S.week-r.blocTry[h.n]<26;
 return {title:`🤝 Bloc de ${esc(h.n)} dans ${esc(r.n)}`,rt:'Rachat de bloc',text:`<p>${esc(h.n)} détient <b>${pc(h.pct,1)}</b> de ${esc(r.n)}. Prix demandé : <b>${fmt(price)}</b> (prime de 20 %).</p><p>Chances qu’il accepte : ≈ ${Math.round(ch*100)} %${cool?' · ⏳ refus récent, réessaie dans quelques mois':''}</p><p class="muted">LBO : emprunt de 80 % du prix sur 15 ans à ${pc(rate,1)}.</p>`,choices:[
  {l:'💰 Payer comptant',sub:fmt(price),dis:cool||S.cash<price,f:()=>rBlocDeal(id,i,price,0,ch,rate)},
  {l:'🏦 Rachat par emprunt (LBO)',sub:`Apport ${fmt(price*0.2)} · emprunt ${fmt(price*0.8)}`,dis:cool||S.cash<price*0.2,f:()=>rBlocDeal(id,i,price,0.8,ch,rate)},
  {l:'← Retour',f:()=>bankFile(id)}]}}
function rBlocDeal(id,i,price,lev,ch,rate){const B=findBank(id);const r=B.r,h=r.holders[i];r.blocTry[h.n]=S.week;if(Math.random()>ch){h.mood=clamp((h.mood??60)-5);return `❌ ${h.n} refuse de vendre sa part de ${r.n}.`}
 if(lev){const a=price*lev;S.debts.push({id:uid(),lender:'Pool bancaire (LBO)',amt:a,rem:a,rate,pay:annuity(a,rate,180),left:180,missed:0});stat('lbo');S.cash-=price-a}else S.cash-=price;
 r.holders.splice(i,1);const s=addStake(id,h.pct,price);stat('blocs');wnews(`${S.name} ${S.family.sur} rachète la part de ${h.n} dans ${r.n}`);
 return `✅ Bloc racheté ! Tu détiens maintenant <b>${pc(s.pct,1)}</b> de ${esc(r.n)}.${s.pct>=0.999?' 🎉 La banque est entièrement à toi !':''}`}
function mergeIntoBank(id){const B=findBank(id);if(!B||!S.bank)return null;const r=B.r,b=S.bank,c=rClients(r);
 if(B.dom){const l=b.lines[0];l.clients+=c;const u=Math.ceil(c/(TYPES[l.t].cap*0.95));l.units+=u;geoAdd(u)}else{const k=r.home,w=b.world[k]||(b.world[k]={units:0,clients:0,since:S.week,lastP:0});w.clients+=c*0.85;w.units+=Math.ceil(c*0.85/2500)}
 b.gw=(b.gw||0)+B.v*0.5;b.cash+=B.v*0.03;if(B.dom)S.rivals=S.rivals.filter(x=>x!==r);else S.wr=S.wr.filter(x=>x!==r);delete S.stakes[id];mod({rep:10});stat('mergeOwn');wnews(`${b.name} absorbe ${r.n}`);
 return `🔗 ${esc(r.n)} fusionne avec ${esc(b.name)} : +${nb(B.dom?c:c*0.85)} clients et sa trésorerie rejoint ta banque !`}
// ---- Vie du monde bancaire (chaque mois) ----
function dynMonth(imp){const krach=S.market.regime==='krach',D=DIF();
 allBanks().forEach(({r})=>{r.ceo??=(r.home?ceoFor(r.home):CEO_N());r.ev??='';r.h??=[];r.h.push(rVal(r));if(r.h.length>60)r.h.shift()});
 // dividendes des participations
 Object.entries(S.stakes).forEach(([id,st])=>{const B=findBank(id);if(!B){delete S.stakes[id];return}const dv=B.v*st.pct*0.004;S.cash+=dv;S.inc+=dv*0.3});
 // vie des rivaux
 const b0=pick(allBanks());if(b0&&Math.random()<0.3){const r=b0.r,E=[['📈 résultats record',1.08],['📉 résultats décevants',0.92],['🕵️ amende pour blanchiment',0.9],['💻 cyberattaque géante',0.93],['🤝 gros contrat signé',1.05],['🧑‍⚖️ PDG mis en examen',0.85]];const [t,m]=pick(E);setRVal(r,rVal(r)*m);r.ev=t.replace(/^\S+ /,'');if(t.includes('PDG')){r.ceo=r.home?ceoFor(r.home):CEO_N();r.ev+=' · nouveau PDG : '+r.ceo}wnews(`${r.n} : ${r.ev}`)}
 if(Math.random()<0.015){const B=pick(allBanks());if(B){B.r.ceo=B.r.home?ceoFor(B.r.home):CEO_N();B.r.ev=`nouveau PDG : ${B.r.ceo}`}}
 // créations
 bankBirth(imp);smallBanksMonth(imp);
 // croissance des jeunes banques
 S.rivals.forEach(r=>{if(r.born&&S.week-r.born<520){r.cap*=1+R(0,0.025);r.clients*=1+R(0,0.02)}});
 // faillites (surtout en crise)
 const pf=(krach?0.04:0.004)*D.crisis*(S.crisis?2:1);if(Math.random()<pf){const pool=allBanks().filter(x=>x.v<(krach?1e11:5e9)&&x.r.t!=='pub');if(pool.length){const B=pick(pool),r=B.r;
  if(B.dom)S.rivals=S.rivals.filter(x=>x!==r);else S.wr=S.wr.filter(x=>x!==r);const st=S.stakes[r.id];if(st){delete S.stakes[r.id];imp.push(`💀 Tu perds ta participation dans ${r.n}.`)}stat('seenFail');markDead(r.n);
  wnews(`FAILLITE : ${r.n} s’effondre`);imp.push(`💀 <b>${r.n} fait faillite !</b>`);
  addFailing(r,B.dom);if(S.bank||S.cash>rVal(r)*0.1)openModal(failModal(r.id))}}
 // fusions
 if(Math.random()<0.015){const dom=Math.random()<0.6,L=dom?S.rivals:S.wr;if(L.length>=3){const s=L.slice().sort((a,c)=>rVal(a)-rVal(c));const small=pick(s.slice(0,Math.ceil(s.length/2))),big=pick(s.filter(x=>x!==small&&rVal(x)>rVal(small)));if(big){
  setRVal(big,rVal(big)+rVal(small)*0.9);if(dom)big.clients+=small.clients;const st=S.stakes[small.id];if(st){const ns=st.pct*rVal(small)*0.9/rVal(big);S.stakes[big.id]=S.stakes[big.id]||{pct:0,cost:0};S.stakes[big.id].pct+=ns;S.stakes[big.id].cost+=st.cost;delete S.stakes[small.id];imp.push(`🔄 Ta participation dans ${small.n} devient ${pc(ns,2)} de ${big.n}.`)}
  if(dom)S.rivals=S.rivals.filter(x=>x!==small);else S.wr=S.wr.filter(x=>x!==small);big.ev=`a racheté ${small.n}`;markDead(small.n);wnews(`FUSION : ${big.n} avale ${small.n}`);imp.push(`🔄 Fusion : ${big.n} rachète ${small.n}.`)}}}
 huntMonth()}
function worldBankSection(){return sec('e_wbank',`🏦 Le monde bancaire (${S.rivals.length+S.wr.length} banques)`,()=>{const rows=allBanks().map(x=>({...x,me:false})).concat(S.bank?[{r:{n:S.bank.name,id:'me'},v:bankValue(),me:true,dom:true}]:[]).sort((a,c)=>c.v-a.v);
 let h=`<p class="muted">Les banques vivent leur vie : créations, faillites, fusions, scandales. Touche une banque pour voir sa fiche, acheter des actions ou exiger d’en devenir PDG.</p>`;
 const st=Object.entries(S.stakes);if(st.length)h+=`<p><b>📊 Tes participations</b> (${fmt(stakeValue())})</p>`+st.map(([id,s])=>{const B=findBank(id);return B?`<div class="stock" onclick="if(!queue.length)openModal(bankFile('${id}'))"><div class="nm"><b>${esc(B.r.n)}</b><small>${pc(s.pct,1)} · payé ${fmt(s.cost)}</small></div><div class="px ${B.v*s.pct>=s.cost?'up':'down'}">${fmt(B.v*s.pct)}</div></div>`:''}).join('');
 if(S.wnews.length)h+=`<p style="margin-top:8px"><b>📰 Actualité bancaire</b></p>`+S.wnews.slice(0,6).map(n=>`<div class="log"><span>${n.d}</span>${esc(n.t)}</div>`).join('');
 h+=failSection();h+=`<p style="margin-top:8px"><b>🏆 Classement</b></p>`+rows.map((x,i)=>`<div class="stock" ${x.me?'':`onclick="if(!queue.length)openModal(bankFile('${x.r.id}'))"`}><div class="nm"><b>${i+1}. ${x.dom?'🇫🇷':x.r.f} ${esc(x.r.n)}${x.me?' (toi)':''}</b><small>${x.me?'Ta banque':`PDG : ${esc(x.r.ceo||'?')}${S.stakes[x.r.id]?` · tu as ${pc(S.stakes[x.r.id].pct,0)}`:''}`}</small></div><div class="px">${fmt(x.v)}${x.r.h&&x.r.h.length>2?'<br>'+spark(x.r.h):''}</div></div>`).join('');
 return h})}
function pickStartBank(){return {title:'👔 Quelle banque vas-tu diriger ?',text:'<p>Le conseil d’administration t’a choisi. Plus la banque est grosse, plus les attentes sont élevées… et plus il sera long d’en devenir propriétaire.</p>',choices:S.rivals.slice().sort((a,c)=>a.cap-c.cap).map(r=>({l:`${r.n}`,sub:`Valeur ${fmt(r.cap)} · ${nb(r.clients)} clients`,f:()=>becomeCEO(r.id,0.003,'nomination')}))}}
function registerDynActs(){Object.assign(ACT,{gov(){openModal(govModal())},stakeFix(){const b=S.bank;if(!b||b.fixed)return;openModal({title:'🛠️ Récupérer tes actions',text:`<p>Un bug te faisait perdre les actions que tu possédais déjà dans ${esc(b.name)} au moment de ta nomination. Quelle part détenais-tu avant (en %) ?</p><input type="number" id="fixpct" min="0" max="99" step="0.1" value="0">`,choices:[{l:'Valider',f:()=>{const v=clamp(+((document.getElementById('fixpct')||{}).value||0),0,99)/100;b.fixed=1;if(v>b.own){b.own=v;normHolders();if(palier()>=2)stat('blocking');if(palier()>=3)stat('ceoControl')}return `C’est corrigé : tu détiens ${pc(b.own,1)} de ${esc(b.name)} (${PALIERS[palier()][0]}).`}},{l:'Annuler'}]})}});FREE_ACTS.add('gov');FREE_ACTS.add('stakeFix');wrapBoardActs()}
