// ================= RACHATS : MAISON MÈRE, BANQUES ÉTRANGÈRES =================
function homeOf(b){return (b&&b.home&&b.home!=='fr'&&CTRY[b.home])?b.home:null}
// La maison mère paie quand elle existe (2 banques ou plus), sinon la banque que tu gères
function payerOpts(){const o=[];if(inGroup()&&!headBank())o.push('group');if(headBank())o.push('head');if(S.bank&&S.bank!==headBank())o.push('cur');o.push('perso');return o}
function payerKey(){const o=payerOpts();if(!o.includes(S.acqPayer))S.acqPayer=o[0];return S.acqPayer}
function payerName(){const k=payerKey();return k==='group'?`la maison mère (${esc((S.group||{}).name||'groupe')})`:k==='head'?`la banque mère ${esc(headBank().name)}`:k==='cur'?esc(S.bank.name):'ton argent perso'}
function payerCash(){const k=payerKey();return k==='group'?(S.group.cash||0):k==='head'?headBank().cash:k==='cur'?S.bank.cash:S.cash}
function payAcq(x){const k=payerKey();if(k==='group')S.group.cash-=x;else if(k==='head')headBank().cash-=x;else if(k==='cur')S.bank.cash-=x;else S.cash-=x}
function payerChoice(back){const o=payerOpts();return o.length>1?[{l:`💳 Payé par : ${payerName()} (${fmt(payerCash())})`,sub:'Toucher pour changer qui paie',f:()=>{const i=o.indexOf(payerKey());S.acqPayer=o[(i+1)%o.length];return back()}}]:[]}
function acqChoices(price,ok,doSep,doMerge){const c=payerCash();return [
 {l:'🏛️ Racheter et la garder séparée',sub:`${fmt(price)} payé par ${payerName()} · elle garde son nom et rejoint ta maison mère`,dis:c<price,f:()=>{const r=ok();if(r)return r;payAcq(price);return doSep()}},
 {l:`🔗 Racheter et la fusionner dans ${esc(S.bank.name)}`,sub:`${fmt(price)} payé par ${payerName()} · ses clients rejoignent ta banque`,dis:c<price,f:()=>{const r=ok();if(r)return r;payAcq(price);return doMerge()}}]}
function opaModal(id){const r=S.rivals.find(x=>x.id===id),b=S.bank;if(!r||!b)return null;const price=opaPrice(r);
 const ok=()=>{if(!spend('fin'))return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(Math.random()<0.2){payAcq(price*0.03);return `Le conseil de ${r.n} refuse ton offre. Frais d’avocats : ${fmt(price*0.03)}.`}return null};
 const fin=()=>{S.rivals=S.rivals.filter(x=>x!==r);mod({rep:8});stat('opa');addLog(`Rachat de ${r.n}.`);pushNews(`${b.name} rachète ${r.n} !`,'big')};
 return {title:`⚔️ Racheter ${esc(r.n)}`,rt:'Rachat',text:`<p>Prix : <b>${fmt(price)}</b> (600 € par client). ${nb(r.clients)} clients.</p><p class="muted">Payé par ${payerName()} (disponible : ${fmt(payerCash())}). 20 % de risque que leur conseil refuse.</p>`,choices:payerChoice(()=>opaModal(id)).concat(acqChoices(price,ok,
  ()=>{const nb2=rivalToBank(r,true,1);fin();addToGroup(nb2);return `🏛️ ${esc(r.n)} est à toi et rejoint ta maison mère ! Touche-la dans l’onglet Ma banque pour la gérer.`},
  ()=>{let l=b.lines.find(x=>x.t==='detail');if(!l){l={t:'detail',units:0,clients:0,tier:0};b.lines.push(l)}l.clients+=r.clients;const u=Math.ceil(r.clients/2000);l.units+=u;geoAdd(u);fin();return `🔗 ${esc(r.n)} est fusionnée dans ${esc(b.name)} : +${nb(r.clients)} clients.`})).concat([{l:'Renoncer'}])}}
function buyGiantModal(id){const b=S.bank,r=S.wr.find(x=>x.id===id);if(!r||!b)return null;const p=r.v*1.35,bv=bankValue(),rate=S.macro.rate+0.035;
 const ok=()=>{if(Math.random()>clamp(0.4+S.rep/300+(bv>r.v?0.2:0),0.1,0.9)){payAcq(Math.min(payerCash(),p*0.01));return '❌ Les actionnaires du géant refusent ton offre. Frais d’avocats perdus.'}return null};
 const fin=()=>{S.wr=S.wr.filter(x=>x!==r);stat('buyGiant');mod({rep:15});pushNews(`${b.name} rachète le géant ${r.n} !`,'big');chron(`Rachat du géant ${r.n}`)};
 const sep=()=>{const nb2=rivalToBank(r,false,1);fin();addToGroup(nb2);return `🏛️ ${esc(r.n)} est à toi et rejoint ta maison mère, avec ses agences dans son pays (${CTRY[r.home].f} ${CTRY[r.home].n}) !`};
 const c=payerCash();
 return {title:`🦈 Racheter ${r.f} ${esc(r.n)}`,rt:'Rachat',text:`<p>Prix : <b>${fmt(p)}</b> (valeur + 35 % de prime).</p><p class="muted">Payé par ${payerName()} (disponible : ${fmt(c)}).</p>`,choices:[...payerChoice(()=>buyGiantModal(id)),
  {l:'🏛️ Comptant, et la garder séparée',sub:fmt(p),dis:c<p,f:()=>{const x=ok();if(x)return x;payAcq(p);return sep()}},
  {l:'🏦 LBO (30 % + emprunt), et la garder séparée',sub:`Apport ${fmt(p*0.3)} · emprunt ${fmt(p*0.7)} sur 15 ans à ${pc(rate,1)}`,dis:c<p*0.3,f:()=>{const x=ok();if(x)return x;payAcq(p*0.3);S.debts.push({id:uid(),lender:'Pool bancaire (acquisition)',amt:p*0.7,rem:p*0.7,rate,pay:annuity(p*0.7,rate,180),left:180,missed:0});stat('lbo');return sep()}},
  {l:`🔗 Fusionner dans ${esc(b.name)} (30 % cash + actions)`,sub:`${fmt(p*0.3)} · ta part de ${esc(b.name)} passe à ${Math.round(b.own*bv/(bv+p*0.7)*100)} %`,dis:c<p*0.3,f:()=>{const x=ok();if(x)return x;payAcq(p*0.3);b.own*=bv/(bv+p*0.7);b.nshares*=(bv+p*0.7)/bv;const k=r.home,u=Math.round(r.v/unitCostW(k)*0.25);const w=b.world[k]||(b.world[k]={units:0,clients:0,since:S.week,lastP:0});w.units+=u;w.clients+=u*2500;fin();return `🔗 ${esc(r.n)} est fusionnée dans ${esc(b.name)}.`}},
  {l:'Retour'}]}}
// Reprise de faillite : trois choix
function takeoverMode(id,cost,aid){const b=S.bank;if(!b)return doTakeover(id,cost,aid,'main');
 return {title:'🏦 Que faire de la banque reprise ?',text:'<p>Tu peux la garder séparée dans ta maison mère, la fusionner dans ta banque, ou en faire ta seule banque.</p>',choices:[
  {l:'🏛️ La garder séparée (maison mère)',sub:'Elle garde son nom, ses clients et son réseau',f:()=>doTakeover(id,cost,aid,'group')},
  {l:`🔗 La fusionner dans ${esc(b.name)}`,sub:'Ses clients rejoignent ta banque',f:()=>doTakeover(id,cost,aid,'sub')},
  {l:'🔄 En faire ma seule banque',sub:`Tu revends ${esc(b.name)} (≈ ${fmt(b.own*bankValue()*(b.sent||1))} pour toi)`,f:()=>doTakeover(id,cost,aid,'main')},{l:'Annuler'}]}}
function doTakeover(id,cost,aid,mode){if(mode!=='group')return doTakeoverBase(id,cost,aid,mode);const F=S.failing.find(x=>x.id===id);if(!F)return 'Trop tard : la banque a été dépecée.';
 payFrom(cost);const r={id:F.id,n:F.n,cap:F.v0,clients:F.cl*0.85,home:F.home,v:F.v0};const nb2=rivalToBank(r,F.dom,1);nb2.rating=2;nb2.gw=F.v0*0.2;nb2.cash=Math.max(TYPES[nb2.type].cost*2,F.v0*0.01);if(aid){nb2.noDivUntil=S.week+156;nb2.stateAid=S.week+156;stat('stateAid')}addToGroup(nb2);
 S.failing=S.failing.filter(x=>x!==F);stat('rescueFull');stat('rescue');mod({rep:6});wnews(`${S.name} ${S.family.sur} reprend ${F.n} après sa faillite`);addLog(`Reprise de ${F.n}.`);
 return `🛟 Tu reprends <b>${esc(F.n)}</b> : elle rejoint ta maison mère. À toi de la redresser !`}
// Banques étrangères : leurs agences sont dans leur pays d'origine
function rivalToBank(r,dom,own){const neo=NEO_N.includes(r.n),t=/Qonto|Shine/.test(r.n)?'pro':neo?'neo':'detail',T=TYPES[t],v=rVal(r);
 const cl=Math.max(T.start,rClients(r)),b={name:r.n,type:t,cash:v*0.04,own,lines:[{t,units:Math.max(1,Math.ceil(cl/(T.cap*0.95))),clients:cl}],listed:own<0.999,last:null,pdgSal:0,home:dom?'fr':(r.home||'fr')};ensureBank(b);
 if(b.home==='fr'){const g=FRC.reduce((s,c)=>s+c[2],0);b.geo={};FRC.forEach(c=>b.geo[c[0]]=Math.floor(b.lines[0].units*c[2]/g));b.geo.paris+=b.lines[0].units-Object.values(b.geo).reduce((s,x)=>s+x,0)}else b.geo={};
 const big=v>5e9;b.rating=big?7:5;b.brand.notor=big?80:40;b.divRate=big?0.4:0.2;b.sat=60;b.nshares=1e9;
 if(own<0.999){b.holders=(r.holders&&r.holders.length?r.holders.map(h=>({...h})):makeHolders(r.n,big));const tot=b.holders.reduce((a,h)=>a+h.pct,0);if(tot>1-own)b.holders.forEach(h=>h.pct*=(1-own)/Math.max(tot,1e-9))}
 b.caisses=r.caisses?r.caisses.map(c=>({...c})):undefined;b.ceoName=r.ceo;b.gw=0;const prev=S.bank;S.bank=b;b.gw=Math.max(0,v-bankValue());S.bank=prev;return b}
// ---- Trésorerie de la maison mère ----
function grpTransferModal(){const acc=[{n:`🏛️ Maison mère`,get:()=>S.group.cash||0,add:x=>{S.group.cash=(S.group.cash||0)+x},grp:1},{n:'👤 Ton argent perso',get:()=>S.cash,add:x=>{S.cash+=x},me:1}].concat(groupAll().map(b=>({n:`🏦 ${b.name}`,get:()=>b.cash,add:x=>{b.cash+=x;if(x<0&&b.own<0.999)b.sat=clamp(b.sat+x/Math.max(1,b.cash-x)*20)},b})));
 const pickAcc=(title,ex,next)=>({title,text:'<p>Choisis :</p>',choices:acc.filter(a=>a!==ex).map(a=>({l:a.n,sub:`Disponible : ${fmt(a.get())}`,f:()=>next(a)})).concat([{l:'Annuler'}])});
 return pickAcc('💸 Prendre l’argent dans…',null,from=>pickAcc(`💸 De ${from.n} vers…`,from,to=>({title:`💸 ${from.n} → ${to.n}`,text:`<p>Disponible : <b>${fmt(from.get())}</b>.${to.me?' Te verser de l’argent de la maison mère ou d’une banque compte comme un revenu (impôt).':''}</p>`,choices:[0.1,0.25,0.5,1].map(f=>({l:`${f*100} % (${fmt(Math.max(0,from.get())*f)})`,dis:from.get()<=0,f:()=>{const x=Math.max(0,from.get())*f;from.add(-x);to.add(x);if(to.me&&!from.me)S.inc+=x*0.3;stat('transfers');return `💸 ${fmt(x)} transférés : ${from.n} → ${to.n}.`}})).concat([{l:'Annuler'}])})))}
function ensureAcq(o){if(o.bank||(o.banks&&o.banks.length)){o.group??={name:`Groupe ${(o.family&&o.family.sur)||''}`.trim(),logo:'🏛️'};o.group.cash??=0}
 const all=(o.bank?[o.bank]:[]).concat(o.banks||[]);all.forEach(b=>{if(b.home)return;let best=null,bc=0;Object.entries(b.world||{}).forEach(([k,w])=>{if(w.clients>bc){bc=w.clients;best=k}});const l=b.lines[0];
  if(best&&bc>l.clients*3&&(b.ceoName||WR0.some(x=>x[0]===b.name)||WR_POOL.some(x=>x[0]===b.name))){const w=b.world[best],T=TYPES[l.t];l.clients+=w.clients;l.units=Math.max(l.units,Math.ceil(l.clients/(T.cap*0.95)));delete b.world[best];b.home=best;b.geo={}}else b.home='fr'});
 // Revolut absorbée par erreur : on la recrée à part
 if(!o.revFix){o.revFix=1;const absorbed=(o.log||[]).some(x=>/Rachat de Revolut\./.test(x.m));const exists=all.some(b=>b.name==='Revolut')||(o.rivals||[]).some(r=>r.n==='Revolut');
  if(absorbed&&!exists&&all.length){const prev=S;S=o;try{const host=all.slice().sort((a,c)=>c.lines[0].clients-a.lines[0].clients)[0],l=host.lines[0];const cl=Math.min(600000,l.clients*0.3);l.clients-=cl;l.units=Math.max(1,l.units-Math.ceil(cl/2000));
   const nb2=rivalToBank({id:uid(),n:'Revolut',cap:cl*600,clients:cl,ceo:CEO_N()},true,1);o.banks=o.banks||[];o.banks.push(nb2);nb2.id=uid();o.group.cash??=0}finally{S=prev}}}}
