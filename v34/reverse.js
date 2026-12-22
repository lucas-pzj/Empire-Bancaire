// ================= L'AUTRE SENS : client, investisseur, salarié, État, chute, cessions =================
const LENDERS=[['Société Générale',0.02],['La Banque Postale',0.022],['Crédit Mutuel Arkéa',0.025],['Nickel',0.03]];
function ensureReverse(o){o.debts??=[];o.angel??=[];o.boards??=[];o.boardOffers??=null;o.bankrupt??=0}
function debtTotal(){return (S.debts||[]).reduce((s,d)=>s+d.rem,0)}
function angelValue(){return (S.angel||[]).reduce((s,a)=>s+a.val*a.pct,0)}
function incomeAnnual(){let i=0;const j=job();if(j)i+=j.sal;if(S.bank)i+=S.bank.pdgSal;if(S.holding)i+=Math.max(0,S.holding.last||0)*12;i+=S.props.reduce((s,p)=>s+(p.occ?p.rent*12:0),0);(S.ventures||[]).forEach(v=>i+=v.sal*12);i+=(S.boards||[]).reduce((s,b)=>s+b.fee,0);return i}
function annuity(a,r,months){const m=r/12;return m>0?a*m/(1-Math.pow(1+m,-months)):a/months}

// ---- Être le client : emprunter ----
function loanRequestModal(){const inc=incomeAnnual(),nw=netWorth(),cap=Math.max(20000,inc*5+Math.max(0,nw)*0.5-debtTotal());const ch=[];
 const risk=Math.max(0,S.heat/20)/100+(inc<30000?0.02:0)+(S.bankrupt?0.02:0);
 if(S.bank)ch.push({l:`🏦 Ta propre banque (${esc(S.bank.name)})`,sub:`Taux ${pc(S.macro.rate+0.01,1)} · conflit d’intérêts : soupçons +5`,f:()=>loanAmountModal(S.bank.name,S.macro.rate+0.01,cap*1.5,true)});
 LENDERS.forEach(([n,sp])=>ch.push({l:`🏛️ ${n}`,sub:`Taux ≈ ${pc(S.macro.rate+sp+risk,1)}`,f:()=>loanAmountModal(n,S.macro.rate+sp+risk,cap,false)}));
 const pv=spotValue();if(pv>=50000)ch.push({l:'💎 Crédit lombard (adossé à ton portefeuille)',sub:`Jusqu’à ${fmt(pv*0.5)} à ${pc(S.macro.rate+0.005,1)} · tu ne rembourses que les intérêts · attention si la bourse chute`,f:()=>lombardModal()});
 return {title:'💳 Demander un prêt',text:`<p>Ton profil : revenus ≈ <b>${fmt(inc)}/an</b> · patrimoine ${fmt(nw)} · dettes ${fmt(debtTotal())}</p><p class="muted">Capacité d’emprunt estimée : ${fmt(cap)}. Un dossier solide (revenus, réputation, pas de soupçons) a plus de chances d’être accepté.</p>`,choices:ch.concat([{l:'Annuler'}])}}
function loanAmountModal(lender,rate,cap,own){const amts=[50000,250000,1e6,1e7,1e8,1e9].filter(a=>a<=cap*1.3);
 return {title:`💳 Prêt — ${esc(lender)}`,rt:'Réponse de la banque',text:`<p>Taux : <b>${pc(rate,2)}</b>. Choisis le montant et la durée.</p>`,choices:amts.flatMap(a=>[60,120,240].map(mo=>({l:`${fmt(a)} sur ${mo/12} ans`,sub:`Mensualité ${fmt(annuity(a,rate,mo))}`,f:()=>{if(!spend('loan'))return 'Pas assez de temps ce mois-ci.';const ch=own?0.95:clamp(0.35+S.rep/250+(a<=cap*0.5?0.3:a<=cap?0.1:-0.2)-S.heat/150,0.05,0.95);
  if(Math.random()>ch){mod({happy:-2});return `❌ ${esc(lender)} refuse ton dossier : « Votre profil ne correspond pas à notre politique de risque. »`}
  S.debts.push({id:uid(),lender,amt:a,rem:a,rate,pay:annuity(a,rate,mo),left:mo,missed:0});S.cash+=a;stat('loansTaken');if(a>=1e6)stat('bigLoan');if(own)mod({heat:5});
  return `✅ Prêt accordé par ${esc(lender)} : +${fmt(a)} sur ton compte. Mensualité : ${fmt(annuity(a,rate,mo))} pendant ${mo/12} ans.`}}))).concat([{l:'Retour',f:()=>loanRequestModal()}])}}
function lombardModal(){const pv=spotValue(),r=S.macro.rate+0.005;
 return {title:'💎 Crédit lombard',rt:'Crédit lombard',text:`<p>Ton portefeuille (${fmt(pv)}) sert de garantie. Tu paies seulement les intérêts chaque mois. Si ton portefeuille tombe sous 1,5 fois la dette, la banque vend tes titres.</p>`,choices:[0.1,0.25,0.5].map(f=>({l:`Emprunter ${fmt(pv*f)}`,sub:`Intérêts ≈ ${fmt(pv*f*r/12)}/mois`,f:()=>{if(!spend('loan'))return 'Pas assez de temps ce mois-ci.';S.debts.push({id:uid(),lender:'Crédit lombard',amt:pv*f,rem:pv*f,rate:r,pay:pv*f*r/12,left:9999,missed:0,lombard:1});S.cash+=pv*f;stat('lombard');return `💎 Tu empruntes ${fmt(pv*f)} sans vendre tes actions. La technique des milliardaires.`}})).concat([{l:'Retour',f:()=>loanRequestModal()}])}}
function debtModal(id){const d=S.debts.find(x=>x.id===id);if(!d)return null;
 return {title:`💳 ${esc(d.lender)}`,rt:'Prêt',text:`<p>Reste dû : <b>${fmt(d.rem)}</b> · taux ${pc(d.rate,2)} · mensualité ${fmt(d.pay)}${d.lombard?' (intérêts seuls)':` · encore ${Math.ceil(d.left/12)} an(s)`}${d.missed?` · <span class="warn">${d.missed} mensualité(s) impayée(s)</span>`:''}</p>`,choices:[
  {l:'💶 Rembourser tout',sub:fmt(d.rem),dis:S.cash<d.rem,f:()=>{S.cash-=d.rem;S.debts=S.debts.filter(x=>x!==d);return 'Prêt remboursé. Tu es libre !'}},
  {l:'💶 Rembourser la moitié',sub:fmt(d.rem/2),dis:S.cash<d.rem/2,f:()=>{S.cash-=d.rem/2;d.rem/=2;d.pay/=2;return 'Remboursement anticipé effectué.'}},
  {l:'Fermer'}]}}
function debtsMonth(imp){if(!S.debts.length)return;const pv=spotValue();
 S.debts.slice().forEach(d=>{
  if(d.lombard){const due=d.rem*d.rate/12;if(S.cash>=due){S.cash-=due}else d.missed++;
   if(pv<d.rem*1.5){const need=d.rem-pv/1.5;const got=sellSpot(need);d.rem-=got;imp.push(`💎 Appel de marge du crédit lombard : la banque vend ${fmt(got)} de tes titres.`);if(d.rem<1)S.debts=S.debts.filter(x=>x!==d)}return}
  const i=d.rem*d.rate/12;if(S.cash>=d.pay){S.cash-=d.pay;d.rem=Math.max(0,d.rem-(d.pay-i));d.left--;d.missed=0;if(d.rem<1||d.left<=0){S.debts=S.debts.filter(x=>x!==d);imp.push(`🎉 Prêt de ${esc(d.lender)} entièrement remboursé !`)}}
  else{d.missed++;mod({rep:-2,stress:4});imp.push(`⚠️ Mensualité impayée auprès de ${esc(d.lender)} (${d.missed}/3).`);
   if(d.missed>=3){const got=seize(d.rem*1.1);d.rem=Math.max(0,d.rem-got);d.missed=0;imp.push(`🚨 Les huissiers saisissent tes biens pour ${fmt(got)} !`);stat('saisie');if(d.rem<1)S.debts=S.debts.filter(x=>x!==d)}}})}
function sellSpot(amt){let got=0;S.market.stocks.forEach(s=>{if(got>=amt||!S.port[s.tk])return;const v=S.port[s.tk]*s.p,take=Math.min(v,amt-got);S.port[s.tk]-=take/s.p;if(S.port[s.tk]<1e-9){delete S.port[s.tk];delete S.cost[s.tk]}got+=take});return got}

// ---- Descendre l'échelle : liquidation, saisie, faillite perso ----
function sellables(){const L=[];
 S.assets.forEach((a,i)=>L.push({n:assetDef(a.k).l,v:a.v,f:()=>{S.assets.splice(S.assets.indexOf(a),1)}}));
 S.art.forEach(a=>L.push({n:`🖼️ « ${a.t} »`,v:a.v,f:()=>{S.art=S.art.filter(x=>x!==a)}}));
 S.horses.forEach(h=>L.push({n:`🐎 ${h.n}`,v:h.v,f:()=>{S.horses=S.horses.filter(x=>x!==h)}}));
 S.market.stocks.forEach(s=>{if(S.port[s.tk])L.push({n:`📈 ${MK[s.tk].n}`,v:S.port[s.tk]*s.p,f:()=>{delete S.port[s.tk];delete S.cost[s.tk]}})});
 S.props.forEach(p=>L.push({n:`🏘️ ${propDef(p.k).l}`,v:p.v-(p.loan?p.loan.rem:0),f:()=>{S.props=S.props.filter(x=>x!==p)}}));
 if(S.holding)S.holding.cos.forEach(c=>L.push({n:HD[c.k].n,v:coVal(c)*c.own,f:()=>{S.holding.cos=S.holding.cos.filter(x=>x!==c)}}));
 (S.ventures||[]).forEach(v=>{if(v.phase>0)L.push({n:`🚀 ${v.name}`,v:vVal(v)*v.own,f:()=>{S.ventures=S.ventures.filter(x=>x!==v)}})});
 (S.angel||[]).forEach(a=>L.push({n:`😇 Parts dans ${a.n}`,v:a.val*a.pct,f:()=>{S.angel=S.angel.filter(x=>x!==a)}}));
 if(S.bank)L.push({n:`🏦 Tes parts de ${S.bank.name}`,v:bankShare(),f:()=>{S.bank=null}});
 return L.filter(x=>x.v>0).sort((a,b)=>a.v-b.v)}
function seize(amt){let got=0;for(const it of sellables()){if(got>=amt)break;if(it.n.startsWith('🏦'))continue;got+=it.v*0.7;it.f()}S.cash+=got;return got}
function liquidationModal(){const L=sellables();
 return {title:'🔥 Vente en urgence',rt:'Vente en urgence',text:`<p>Besoin de cash rapidement ? Vends n’importe quel bien tout de suite, mais avec une décote de 20 %.</p><p class="muted">Cash : ${fmt(S.cash)} · dettes : ${fmt(debtTotal())}</p>`,choices:L.slice(0,14).map(it=>({l:it.n,sub:`Vente immédiate : ${fmt(it.v*0.8)}`,f:()=>{S.cash+=it.v*0.8;it.f();stat('firesale');return liquidationModal()}})).concat([{l:'💥 Tout liquider',sub:`≈ ${fmt(L.reduce((s,x)=>s+x.v*0.8,0))}`,dis:!L.length,f:()=>({title:'💥 Tout liquider ?',text:'<p>Tu vas tout vendre en urgence, y compris ta banque et tes entreprises.</p>',choices:[{l:'Oui, tout vendre',f:()=>{let g=0;sellables().forEach(it=>{g+=it.v*0.8;it.f()});S.cash+=g;stat('firesale');return `Tout est vendu : +${fmt(g)}.`}},{l:'Non',f:()=>liquidationModal()}]})},{l:'Fermer'}])}}
function faillitePersoModal(){return {title:'⚖️ Faillite personnelle',rt:'Faillite personnelle',text:`<p>Tes dettes (${fmt(debtTotal()+Math.max(0,-S.cash))}) dépassent ce que tu possèdes. Tu peux demander une procédure de rétablissement personnel.</p><p class="warn">Tous tes biens seront saisis, tes dettes effacées. Tu repars de zéro avec ta réputation en miettes.</p>`,choices:[
 {l:'Déclarer la faillite et repartir de zéro',f:()=>{sellables().forEach(it=>it.f());S.debts=[];S.cash=500;S.bankrupt++;S.phoenixW=S.week;S.negQ=0;mod({rep:-25,happy:-20,stress:15});stat('faillitePerso');addLog('Faillite personnelle : retour à zéro.');return '⚖️ Le juge prononce ta faillite personnelle. Il te reste 500 € et ta dignité. Tout est à reconstruire… ça va être une sacrée remontada.'}},
 {l:'Continuer à me battre'}]}}

// ---- Investir chez les autres : business angel & jury télé ----
const PITCH=['des chaussettes connectées qui préviennent quand elles sont trouées','une appli qui traduit les miaulements','des croissants livrés par drone','un réseau social pour les plantes vertes','une IA qui écrit des excuses à ta place','des lunettes de soleil pour chiens','un abonnement de raclette à domicile','une batterie qui se recharge en dansant','une fintech pour gérer l’argent de poche des ados','un marketplace de vêtements d’occasion de luxe','un logiciel de compta pour artisans','des panneaux solaires pliables pour campeurs','une salle de sport sous l’eau','un vaccin contre la gueule de bois','une crypto adossée au camembert'];
function genPitch(big){const sec=pick(Object.keys(VSEC).filter(k=>k!=='libre')),q=Math.random(),sk=Math.min(150,S.skill);const est=clamp(q+gauss()*0.35*(1-sk/160),0,1);
 const ask=Math.round((big?R(100000,2e6):R(20000,500000))/1000)*1000,pct=RI(5,30)/100;
 return {id:uid(),n:pick(['Clic','Neo','Zen','Hop','Max','Pixi','Bio','Fly','Kiwi','Lumo'])+pick(['ly','Box','Go','Lab','Up','io','Mate','Hub']),sec,founder:`${Math.random()<0.5?pick(MALE):pick(FEMALE)}, ${RI(19,45)} ans`,desc:pick(PITCH),ask,pct,q,stars:est>0.66?'⭐⭐⭐':est>0.33?'⭐⭐':'⭐'}}
function pitchModal(p,ctx){ctx=ctx||{};const next=()=>ctx.list&&ctx.i<ctx.list.length-1?pitchModal(ctx.list[ctx.i+1],{...ctx,i:ctx.i+1}):(ctx.tv?{title:'📺 Fin de l’émission',text:`<p>Belle émission ! ${ctx.tv?'Tes abonnés adorent ton personnage de juré.':''}</p>`,choices:[{l:'Fermer'}]}:null);
 const invest=(amt,pct,msg)=>{S.cash-=amt;S.angel.push({id:p.id,n:p.n,sec:p.sec,val:amt/pct,pct,inv:amt,q:p.q,stage:0,since:S.week});stat('angelInv');const r=`✅ ${msg} Tu détiens ${pc(pct,0)} de ${p.n}.`;const nx=next();return nx?{title:'🤝 Marché conclu',text:`<p>${r}</p>`,choices:[{l:'Candidat suivant',f:()=>nx}]}:r};
 return {title:`${ctx.tv?'📺':'😇'} ${p.n}`,rt:p.n,text:`<p><b>${p.founder}</b> présente ${p.n} : <i>${p.desc}</i>.</p><p>${VSEC[p.sec].t} · Demande : <b>${fmt(p.ask)}</b> contre <b>${pc(p.pct,0)}</b> (valorisation ${fmt(p.ask/p.pct)})</p><p>Ton flair : ${p.stars} <span class="muted">(plus fiable avec ta compétence)</span></p>`,choices:[
  {l:'💰 Investir au prix demandé',sub:fmt(p.ask),dis:S.cash<p.ask,f:()=>invest(p.ask,p.pct,'Le fondateur saute de joie.')},
  {l:'🤝 Contre-offre : même montant, double de parts',sub:'Il peut refuser',dis:S.cash<p.ask,f:()=>{if(Math.random()<0.45+S.rep/400)return invest(p.ask,Math.min(0.6,p.pct*2),'Après hésitation, il accepte ta contre-offre !');const nx=next();const r=`« Non merci, je crois en ma boîte. » ${p.founder.split(',')[0]} refuse.`;return nx?{title:'❌ Refus',text:`<p>${r}</p>`,choices:[{l:'Candidat suivant',f:()=>nx}]}:r}},
  {l:ctx.tv?'🙅 « Pour toutes ces raisons… je suis sorti(e) »':'🙅 Passer',f:()=>{const nx=next();return nx||'Tu passes ton tour.'}}]}}
function angelMonth(imp){(S.angel||[]).slice().forEach(a=>{if(Math.random()>0.05)return;const r=Math.random();
 if(r<(1-a.q)*0.45){S.angel=S.angel.filter(x=>x!==a);stat('angelFail');imp.push(`💀 ${esc(a.n)}, où tu avais investi ${fmt(a.inv)}, met la clé sous la porte.`)}
 else if(a.stage>=2&&r<0.75||r>0.93){const m=R(2,12)*(0.5+a.q),pay=a.val*m*a.pct;S.cash+=pay;S.inc+=pay*0.3;S.angel=S.angel.filter(x=>x!==a);stat('angelExit');if(pay>=a.inv*10)stat('angelX10');imp.push(`🎉 ${esc(a.n)} est rachetée par un géant ! Tes parts te rapportent ${fmt(pay)} (mise : ${fmt(a.inv)}).`)}
 else{a.val*=R(1.5,4)*(0.6+a.q);a.pct*=0.8;a.stage++;imp.push(`📈 ${esc(a.n)} lève des fonds : valorisation ${fmt(a.val)}. Ta part vaut ${fmt(a.val*a.pct)}.`)}})}

// ---- Travailler pour les autres : mandats d'administrateur & missions ----
function genBoardOffers(){const pool=HOLDS.filter(D=>!(S.holding&&S.holding.cos.find(c=>c.k===D.k))&&!S.boards.find(b=>b.k===D.k));S.boardOffers={y:curDate().getUTCFullYear(),list:pool.sort(()=>Math.random()-0.5).slice(0,3).map(D=>({k:D.k,fee:Math.round(Math.min(400000,Math.max(30000,D.ca*0.0002))/1000)*1000}))}}
function boardModal(){if(!S.boardOffers||S.boardOffers.y!==curDate().getUTCFullYear())genBoardOffers();
 return {title:'🪑 Mandats d’administrateur',rt:'Mandat',text:`<p>Siège au conseil d’administration d’entreprises qui ne t’appartiennent pas : des jetons de présence, des infos privilégiées… et parfois des ennuis. 3 mandats maximum.</p>${S.rep<50?'<p class="warn">Il faut 50 de réputation pour être sollicité.</p>':''}`,choices:S.boardOffers.list.map(o=>({l:HD[o.k].n,sub:`${fmt(o.fee)}/an de jetons de présence`,dis:S.rep<50||S.boards.length>=3,f:()=>{S.boards.push({...o,since:S.week});S.boardOffers.list=S.boardOffers.list.filter(x=>x!==o);stat('boards');if(S.boards.length>=3)stat('board3');return `🪑 Tu rejoins le conseil d’administration de ${HD[o.k].n}.`}})).concat(S.boards.map(b=>({l:`🚪 Quitter ${HD[b.k].n}`,f:()=>{S.boards=S.boards.filter(x=>x!==b);return 'Tu démissionnes du conseil.'}}))).concat([{l:'Fermer'}])}}
function boardsMonth(imp){(S.boards||[]).forEach(b=>{S.cash+=b.fee/12;S.inc+=b.fee/12;if(Math.random()<0.02){const r=Math.random();if(r<0.5){giveTip(true);imp.push(`🪑 Au conseil de ${HD[b.k].n}, tu entends parler d’un rachat secret… (tuyau dans Marchés)`)}else if(r<0.8){mod({rep:-4});imp.push(`🪑 Scandale chez ${HD[b.k].n} : en tant qu’administrateur, ton nom est cité.`)}else{mod({heat:5});imp.push(`🪑 Conflit d’intérêts : on te reproche ton mandat chez ${HD[b.k].n}.`)}}})}

// ---- Cessions (vendre des morceaux) ----
function lineValue(l){const T=TYPES[l.t];return l.units*T.cost*0.6+l.clients*lineRev(l)*52*3}
function cessionModal(){const b=S.bank;const ch=[];
 if(b.lines.length>1)b.lines.forEach((l,i)=>{if(i===0)return;const T=TYPES[l.t];ch.push({l:`${T.e} Céder l’activité « ${T.n} »`,sub:`+${fmt(lineValue(l))} pour la banque`,f:()=>{b.cash+=lineValue(l);b.lines=b.lines.filter(x=>x!==l);stat('cession');return `Activité ${T.n} cédée à un concurrent.`}})});
 b.subs.forEach(x=>{const c=CITIES[x.k],v=c.cost*x.g*1.2;ch.push({l:`🌍 Céder la filiale ${c.t}`,sub:`+${fmt(v)} pour la banque`,f:()=>{b.cash+=v;b.subs=b.subs.filter(y=>y!==x);stat('cession');return `Filiale ${c.t} cédée.`}})});
 const l0=b.lines[0];if(l0.units>=10){const n=Math.floor(l0.units*0.2),T=TYPES[l0.t];ch.push({l:`🏢 Céder 20 % du réseau (${n} ${T.units})`,sub:`+${fmt(n*T.cost*0.8+l0.clients*0.2*lineRev(l0)*52*2)}`,f:()=>{const g=n*T.cost*0.8+l0.clients*0.2*lineRev(l0)*52*2;b.cash+=g;l0.units-=n;l0.clients*=0.8;stat('cession');return `Tu cèdes ${n} ${T.units}.`}})}
 return {title:'✂️ Vendre des morceaux',rt:'Cession',text:'<p>Cède une partie de ta banque à un concurrent. L’argent va dans la trésorerie.</p>',choices:ch.concat([{l:'Fermer'}])}}

// ---- Être racheté : offres et fusions sur ta banque ----
function bankOfferModal(){const b=S.bank;if(!b)return null;const r=rivalPick(),v=bankValue()*b.sent,p=v*R(1.3,1.8)*b.own;
 return {title:'📨 Offre de rachat sur ta banque',rt:'Offre de rachat',text:`<p>${esc(r.n)} veut racheter <b>${esc(b.name)}</b> et te propose <b>${fmt(p)}</b> pour tes ${pc(b.own,0)}.</p>`,choices:[
  {l:'💰 Accepter',sub:`+${fmt(p)} · tu perds ta banque`,f:()=>{S.cash+=p;S.inc+=p*0.2;addLog(`${b.name} vendue à ${r.n}.`);stat('soldBank');stat('boughtOut');S.bank=null;mod({happy:10});return `🤝 Tu cèdes ta banque à ${esc(r.n)} pour ${fmt(p)}. Une page se tourne.`}},
  ...(S.rivals.includes(r)?[{l:'🔗 Proposer une fusion d’égal à égal',sub:`Tu récupères leurs ${nb(r.clients)} clients, ta part est divisée par 2`,f:()=>{let l=b.lines.find(x=>x.t==='detail');if(!l){l={t:'detail',units:0,clients:0,tier:0};b.lines.push(l)}l.clients+=r.clients;l.units+=Math.ceil(r.clients/2000);b.own*=0.5;b.cash+=r.cap*0.2;S.rivals=S.rivals.filter(x=>x!==r);stat('fusion');pushNews(`Fusion géante : ${b.name} et ${r.n} ne font plus qu’un.`,'big');return `🔗 Fusion réussie ! ${esc(b.name)} devient un géant, mais tu ne détiens plus que ${pc(b.own,0)}.`}}]:[]),
  {l:'🙅 Refuser',f:()=>{mod({rep:1});return '« Ma banque n’est pas à vendre. »'}}]}}

// ---- Mois ----
function reverseMonth(imp){debtsMonth(imp);angelMonth(imp);boardsMonth(imp);
 if(S.bank&&Math.random()<0.015)openModal(bankOfferModal());
 if(S.phoenixW!=null&&netWorth()>=1e7)stat('phenix');
 if(netWorth()<0&&(debtTotal()>0||S.cash<-50000)&&!S.fpAsked){S.fpAsked=S.week;openModal(faillitePersoModal())}else if(netWorth()>=0)S.fpAsked=0}

// ---- Actions ----
Object.assign(ACT,{
 emprunt(){openModal(loanRequestModal())},
 dette(id){openModal(debtModal(id))},
 liquider(){openModal(liquidationModal())},
 faillitePerso(){openModal(faillitePersoModal())},
 pitchs(){if(!spend())return;openModal(pitchModal(genPitch(),{list:null}))},
 jury(){if(S.rep<70||netWorth()<5e6)return 'Il faut 70 de réputation et 5 M€ de patrimoine pour être juré.';if(!spend())return;const list=[genPitch(true),genPitch(true),genPitch(true)];S.soc.f+=RI(5000,50000);mod({rep:2});stat('jury');openModal(pitchModal(list[0],{list,i:0,tv:1}))},
 mandats(){openModal(boardModal())},
 conseil(){if(S.skill<30)return 'Il faut 30 de compétence pour vendre tes conseils.';if(!spend())return;const fee=Math.round(Math.pow(Math.min(200,S.skill),2)*120*R(0.5,1.5)*(1+S.rep/100));S.cash+=fee;S.inc+=fee;mod({rep:0.5,stress:3,skill:0.3});return `🧠 Mission de conseil pour ${pick(HOLDS).n} : ${fmt(fee)} d’honoraires.`},
 cession(){if(!S.bank)return;openModal(cessionModal())},
 mission(){if(!S.job||JOBS[S.job].path!=='conseil')return;if(!spend())return;openModal({title:'🧠 Mission de conseil',rt:'Mission',text:`<p>Un grand groupe (${pick(HOLDS).n}) te demande de le réorganiser.</p>`,choices:[
  {l:'Recommandations prudentes',sub:'75 % de réussite',f:()=>{if(Math.random()<0.75){mod({perf:3,skill:0.4});return 'Client satisfait. Mission renouvelée.'}mod({perf:-1});return 'Le client trouve ça trop timide.'}},
  {l:'Plan de transformation radical',sub:`${Math.round((0.35+S.skill/300)*100)} % de réussite`,f:()=>{if(Math.random()<0.35+S.skill/300){mod({perf:8,rep:2});return 'Ton plan sauve l’entreprise. Les Échos te consacrent un portrait.'}mod({perf:-5,rep:-1});return 'Ton plan provoque une grève générale chez le client.'}},
  {l:'Recommander 3 000 licenciements',sub:'Efficace mais impopulaire',f:()=>{mod({perf:6,rep:-4});addEnemy('Les syndicats du client','les salariés licenciés sur tes recommandations',45,30);return 'Le cours de bourse du client grimpe. Les salariés te détestent.'}}]})},
 enquete(){if(!S.job||JOBS[S.job].path!=='etat')return;if(!spend())return;const targets=[];S.enemies.forEach(e=>targets.push({n:e.n,e}));targets.push({n:rivalPick().n,r:1});targets.push({n:pick(HOLDS).n.replace(/^\S+ /,''),c:1});
  openModal({title:'🔎 Ouvrir une enquête',rt:'Enquête',text:'<p>Sur qui enquêtes-tu ?</p>',choices:targets.slice(0,4).map(t=>({l:`${t.e?'😠 ':''}${esc(t.n)}`,sub:t.e?'Ton ennemi… vengeance ou justice ?':'',f:()=>({title:`🔎 Enquête sur ${esc(t.n)}`,rt:'Enquête',text:'<p>Tu trouves des irrégularités. Que fais-tu ?</p>',choices:[
   {l:'⚖️ Poursuivre sévèrement',f:()=>{mod({perf:6,rep:2});if(t.e){t.e.power-=30;if(t.e.power<=0){S.enemies=S.enemies.filter(x=>x!==t.e);stat('crushed');return `⚖️ ${esc(t.n)} est condamné. Ton ennemi est hors d’état de nuire.`}return `⚖️ ${esc(t.n)} est mis en examen. Son pouvoir s’effondre.`}if(t.r){const r=S.rivals.find(x=>x.n===t.n);if(r){r.cap*=0.9;r.clients*=0.95}}pushNews(`${t.n} mis en examen pour fraude.`,'big');return `⚖️ ${esc(t.n)} est poursuivi. La presse salue ton intégrité.`}},
   {l:'💼 Accepter un « arrangement »',f:()=>{const a=Math.round(R(50000,300000)*JOBS[S.job].lvl/2);S.cash+=a;mod({heat:14});stat('bribes');return `Tu classes le dossier contre ${fmt(a)}. Personne ne doit savoir.`}},
   {l:'🗄️ Classer sans suite',f:()=>{mod({perf:-1});return 'Dossier classé.'}}]})})).concat([{l:'Annuler'}])})}
});

// ---- Panneau ----
function reverseSections(){let h='';
 h+=sec('e_debt',`💳 Prêts & dettes${S.debts.length?` · ${fmt(debtTotal())}`:''}`,()=>(S.debts.length?S.debts.map(d=>`<div class="stock" onclick="doAct('dette','${d.id}')"><div class="nm"><b>${esc(d.lender)}${d.missed?' ⚠️':''}</b><small>Reste ${fmt(d.rem)} · ${pc(d.rate,1)} · ${fmt(d.pay)}/mois${d.lombard?' · lombard':''}</small></div><div class="px">›</div></div>`).join(''):'<p class="muted">Aucune dette. Emprunter permet de financer tes projets plus vite… si tu peux rembourser.</p>')+abtn('emprunt','💳 Demander un prêt','À ta banque, aux concurrents, ou un crédit lombard'));
 h+=sec('e_angel',`😇 Investisseur${S.angel.length?` · ${S.angel.length} startup(s) · ${fmt(angelValue())}`:''}`,()=>(S.angel.length?S.angel.map(a=>`<div class="stock"><div class="nm"><b>${esc(a.n)}</b><small>${VSEC[a.sec].t} · ${pc(a.pct,0)} · mise ${fmt(a.inv)}</small></div><div class="px">${fmt(a.val*a.pct)}</div></div>`).join(''):'<p class="muted">Investis dans les startups des autres : la plupart échouent, quelques-unes rapportent ×10 ou ×100.</p>')+abtn('pitchs','😇 Écouter des pitchs de startups','Business angel')+abtn('jury','📺 Être juré de « Qui veut être mon associé ? »','3 candidats · +abonnés · réputation 70 et 5 M€ requis'));
 h+=sec('e_work',`🪑 Travailler pour les autres${S.boards.length?` · ${S.boards.length} mandat(s)`:''}`,()=>(S.boards.length?S.boards.map(b=>`<div class="log">🪑 ${HD[b.k].n} · ${fmt(b.fee)}/an</div>`).join(''):'')+fbtn('mandats','🪑 Mandats d’administrateur','Jetons de présence et infos privilégiées')+abtn('conseil','🧠 Mission de conseil en freelance','Honoraires selon ta compétence et ta réputation'));
 h+=sec('e_down',`🔥 Liquidation & faillite`,()=>fbtn('liquider','🔥 Vendre en urgence','N’importe quel bien, tout de suite, avec 20 % de décote')+(netWorth()<0?fbtn('faillitePerso','⚖️ Déclarer la faillite personnelle','Dettes effacées, tout est saisi, retour à zéro'):'<p class="muted">La faillite personnelle n’est possible que si tes dettes dépassent ce que tu possèdes.</p>'));
 return h}
