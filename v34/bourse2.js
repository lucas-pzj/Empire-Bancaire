// ================= BOURSE AVANCÉE : options, délit d'initié, OPA cotées =================
function ensureBourse2(o){o.options??=[];o.corp??={};o.insider??=null;o.ameHeat??=0}
function capOf(tk){const s=stockBy(tk);return s.p*(MK[tk].sh||1e7)}
// ---- OPTIONS (call / put) ----
const OPT_H=[['Court terme','3 mois',3],['Moyen terme','6 mois',6],['Long terme','1 an',12]];
function optionModal(tk){const s=stockBy(tk),d=MK[tk];return {title:`🎲 Option sur ${d.n}`,rt:'Option',text:`<p>Cours actuel : <b>${fmt(s.p)}</b>. Parie sur le sens, avec effet de levier. Tu ne peux perdre que ta mise.</p>`,choices:[
  {l:'📈 Call (tu paries à la hausse)',f:()=>optBet(tk,'call')},
  {l:'📉 Put (tu paries à la baisse)',f:()=>optBet(tk,'put')},
  {l:'Annuler'}]}}
function optBet(tk,dir){const s=stockBy(tk);return {title:`${dir==='call'?'📈 Call':'📉 Put'} — ${MK[tk].n}`,rt:'Option',text:`<p>Mise ? (prime non remboursable)</p><p class="muted">Si tu as raison, le gain est démultiplié ; sinon tu perds la prime.</p>`,choices:OPT_H.map(([t,sub,w])=>({l:`${t}`,sub,f:()=>pickOptAmt(tk,dir,w)})).concat([{l:'Retour'}])}}
function pickOptAmt(tk,dir,w){const s=stockBy(tk);return {title:'Mise',rt:'Option',text:`<p>Combien mises-tu ?</p>`,choices:[['Petite',10000],['Moyenne',100000],['Grosse',1000000]].map(([l,amt])=>({l:`${l} · ${fmt(amt)}`,dis:S.cash<amt,f:()=>{S.cash-=amt;S.options.push({tk,dir,amt,strike:s.p,exp:S.week+w});stat('option');return `${dir==='call'?'📈 Call':'📉 Put'} ouvert sur ${MK[tk].n} pour ${fmt(amt)}. Rendez-vous à l’échéance.`}})).concat([{l:'Retour'}])}}
function resolveOptions(imp){S.options=(S.options||[]).filter(o=>{if(S.week<o.exp)return true;const s=stockBy(o.tk);const move=(s.p-o.strike)/o.strike;const good=o.dir==='call'?move:-move;
  let payout=0;if(good>0)payout=Math.min(o.amt*10,o.amt*(1+good*8));
  if(payout>0){S.cash+=payout;S.inc+=payout*0.3;imp.push(`🎲 Ton ${o.dir==='call'?'call':'put'} sur ${MK[o.tk].n} rapporte ${fmt(payout)} (mise ${fmt(o.amt)}).`)}
  else imp.push(`🎲 Ton ${o.dir==='call'?'call':'put'} sur ${MK[o.tk].n} expire sans valeur : −${fmt(o.amt)}.`);
  return false});}
// ---- DÉLIT D'INITIÉ ----
function insiderAct(){if(!spend('fin'))return 'Pas le temps ce mois-ci.';const cost=200000;if(S.cash<cost)return 'Il faut 200 000 € pour « remercier » ton informateur.';S.cash-=cost;
 const s=pick(S.market.stocks.filter(x=>MK[x.tk].cat==='action'||MK[x.tk].cat==='crypto'));const dir=Math.random()<0.5?'up':'down';
 S.insider={tk:s.tk,dir,exp:S.week+RI(2,4),mag:R(0.2,0.45)};stat('insiderInfo');mod({heat:4});if(typeof addEvid==='function')addEvid(6,0.2);
 return `🤫 Un initié te glisse que <b>${MK[s.tk].n}</b> va ${dir==='up'?'bondir':'plonger'} bientôt. Trader là-dessus est un délit — l’AMF veille.`}
function insiderMonth(imp){const I=S.insider;if(!I)return;const s=stockBy(I.tk);
 if(S.week>=I.exp){const m=I.dir==='up'?I.mag:-I.mag;s.p*=1+m;s.hist[s.hist.length-1]=s.p;I.done=1;
  // détection AMF selon ce que tu as misé dessus
  if(I.traded){const risk=0.25+S.ameHeat*0.02;if(Math.random()<risk){mod({heat:14});if(typeof addEvid==='function')addEvid(18,0.5);if(typeof C_stage!=='undefined'){}if(S.crime)S.crime.stage=Math.max(S.crime.stage||0,2);stat('amfCaught');imp.push(`🚨 L’AMF ouvre une enquête pour <b>délit d’initié</b> sur ${MK[I.tk].n} ! Ton dossier judiciaire s’alourdit.`);S.ameHeat++}else{imp.push(`💰 Ton pari d’initié sur ${MK[I.tk].n} paie — et personne n’a (encore) rien vu.`)}}
  S.insider=null}}
// ---- OPA HOSTILE SUR SOCIÉTÉ COTÉE ----
function opaCorpModal(tk){const s=stockBy(tk),d=MK[tk],cap=capOf(tk),cur=S.corp[tk];return {title:`🎯 OPA sur ${d.n}`,rt:'OPA',text:`<p>Valorisation ≈ <b>${fmt(cap)}</b>. ${cur?`Tu détiens déjà <b>${pc(cur.pct,0)}</b>.`:'Rachète ses actions sur le marché pour en prendre le contrôle.'}</p><p class="muted">Plus tu achètes, plus le cours monte (OPA hostile). À 50 %+, tu contrôles la société.</p>`,choices:[0.1,0.25,0.5].map(f=>{const price=Math.round(cap*f*1.08);return {l:`Acquérir ${f*100} %`,sub:`${fmt(price)}`,dis:S.cash<price,f:()=>{
   let cost=price;if(Math.random()<0.3){cost=Math.round(cost*1.3);s.p*=1.1;s.hist[s.hist.length-1]=s.p;}
   if(S.cash<cost)return 'La cible se défend (pilule empoisonnée) : il te faut plus de liquidités.';
   S.cash-=cost;S.corp[tk]=S.corp[tk]||{pct:0,cost:0};S.corp[tk].pct=Math.min(1,S.corp[tk].pct+f);S.corp[tk].cost+=cost;s.p*=1+f*0.25;s.hist[s.hist.length-1]=s.p;stat('opaCorp');
   if(S.corp[tk].pct>=0.5)return `🎯 Tu prends le contrôle de ${d.n} ! Elle te verse des dividendes et tu peux la revendre avec prime.`;
   return `Tu montes à ${pc(S.corp[tk].pct,0)} de ${d.n}.`}}}).concat([{l:'Annuler'}])}}
function corpMonth(imp){Object.entries(S.corp||{}).forEach(([tk,c])=>{if(c.pct<=0)return;const dv=capOf(tk)*c.pct*0.004;S.cash+=dv;S.inc+=dv*0.3;});}
function corpSellModal(tk){const c=S.corp[tk],cap=capOf(tk),val=Math.round(cap*c.pct);return {title:`${MK[tk].n} — ta participation`,rt:MK[tk].n,text:`<p>Tu détiens <b>${pc(c.pct,0)}</b> ≈ <b>${fmt(val)}</b> (payé ${fmt(c.cost)}). Dividendes : ${fmt(cap*c.pct*0.004)}/mois.</p>`,choices:[
  {l:'🏷️ Revendre avec prime',sub:`≈ ${fmt(Math.round(val*(c.pct>=0.5?1.15:0.97)))}`,f:()=>{const g=Math.round(val*(c.pct>=0.5?1.15:0.97));S.cash+=g;delete S.corp[tk];return `Participation dans ${MK[tk].n} revendue pour ${fmt(g)}.`}},
  {l:'Garder',f:()=>null}]}}
// ---- Monthly + hooks ----
function bourse2Month(imp){try{resolveOptions(imp);insiderMonth(imp);corpMonth(imp)}catch(e){}}
// marquer les trades d'initié : si une info est active et qu'on trade la valeur, c'est un délit
const _buyRaw=typeof buyRaw==='function'?buyRaw:null;
if(_buyRaw){buyRaw=function(tk,amt){if(S.insider&&S.insider.tk===tk&&!S.insider.done)S.insider.traded=1;return _buyRaw(tk,amt)}}
function registerBourse2Acts(){Object.assign(ACT,{insider(){const r=insiderAct();if(typeof r==='string')return r;}});FREE_ACTS.add('opt');FREE_ACTS.add('opaCorp');
 Object.assign(ACT,{opt(tk){openModal(optionModal(tk))},opaCorp(tk){openModal(opaCorpModal(tk))}});HOURS.insider=10;}
// ---- Section UI : branchée dans la fiche d'une action + une section dédiée ----
function bourse2Section(){const hasOpt=(S.options||[]).length,corp=Object.keys(S.corp||{}).filter(k=>S.corp[k].pct>0);
 return sec('b_adv','🎓 Bourse avancée',()=>{let t=`<p class="muted">Outils de pro : options, ventes à découvert, OPA et infos d’initié. Touche une action pour en acheter des options ou lancer une OPA.</p>`;
  t+=abtn('insider','🤫 Obtenir une info d’initié','200 k€ · coup quasi sûr… mais c’est illégal (l’AMF surveille)');
  if(S.insider&&!S.insider.done)t+=`<div class="card" style="border-color:var(--gold)"><b>🤫 Tuyau en cours</b><br><small>${MK[S.insider.tk].n} va ${S.insider.dir==='up'?'monter 📈':'baisser 📉'} — mise avant l’échéance (achat classique, CFD ou option).</small></div>`;
  if(hasOpt){t+=`<p style="margin-top:6px"><b>🎲 Tes options (${hasOpt})</b></p>`+S.options.map(o=>`<div class="stock"><div class="nm"><b>${o.dir==='call'?'📈 Call':'📉 Put'} ${esc(MK[o.tk].n)}</b><small>mise ${fmt(o.amt)} · échéance dans ${Math.max(0,o.exp-S.week)} mois</small></div></div>`).join('')}
  if(corp.length){t+=`<p style="margin-top:6px"><b>🎯 Tes OPA (${corp.length})</b></p>`+corp.map(tk=>`<div class="stock" onclick="if(!queue.length)openModal(corpSellModal('${tk}'))"><div class="nm"><b>${esc(MK[tk].n)}</b><small>${pc(S.corp[tk].pct,0)}${S.corp[tk].pct>=0.5?' · contrôlée':''}</small></div><div class="px">${fmt(Math.round(capOf(tk)*S.corp[tk].pct))}</div></div>`).join('')}
  return t},true)}
// injecter dans boursePanel
if(typeof boursePanel==='function'){const _bp=boursePanel;boursePanel=function(){return bourse2Section()+_bp()}}
// injecter les boutons Option/OPA dans la fiche d'une action (assetModal)
if(typeof assetModal==='function'){const _am=assetModal;assetModal=function(tk){const m=_am(tk);if(!m||!m.choices)return m;if(MK[tk]&&['action','crypto','matiere'].includes(MK[tk].cat)){m.choices.splice(Math.max(0,m.choices.length-1),0,{l:'🎲 Acheter une option',f:()=>optionModal(tk)});if(MK[tk].cat==='action')m.choices.splice(Math.max(0,m.choices.length-1),0,{l:S.corp&&S.corp[tk]?'🎯 Gérer / renforcer l’OPA':'🎯 Lancer une OPA',f:()=>S.corp&&S.corp[tk]&&S.corp[tk].pct>=0.5?corpSellModal(tk):opaCorpModal(tk)});}return m}}
