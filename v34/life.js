// ================= VIE PERSONNELLE =================
function meetPartnerOld(fancy){S.partner={n:pick(PARTNERS),rel:45,looks:clamp(RI(30,85)+(fancy?15:0))};stat('partners')}
function giveTip(strong){const s=pick(S.market.stocks.filter(x=>MK[x.tk]&&MK[x.tk].cat==='action'));const up=Math.random()<0.75;S.tip={tk:s.tk,mag:(up?1:-1)*R(strong?0.15:0.1,strong?0.35:0.25),used:false,fake:Math.random()<(strong?0.2:0.35)};addLog(`Tuyau : ${MK[s.tk].n} va ${up?'exploser':'s’effondrer'}.`)}
function allPeople(){const f=S.family;return [...f.parents,...f.sibs,...S.kids,...S.friends]}
function personById(id){return allPeople().find(p=>p.id===id)}
function personKind(p){if(S.kids.includes(p))return 'kid';if(S.family.parents.includes(p))return 'parent';if(S.family.sibs.includes(p))return 'sib';return 'friend'}

// ---- Interactions ----
function personModal(id){const p=personById(id);if(!p)return null;const k=personKind(p);const age=p.bornW!=null?ageOf(p.bornW):null;
 const head=`<p>${k==='kid'?`Ton enfant · ${age} an${age>1?'s':''}`:k==='parent'?`${p.role} · ${age} ans`:k==='sib'?`${p.role} · ${age} ans`:`${p.type} · ${p.d}`}</p><p>Relation : <b>${Math.round(p.rel)}/100</b>${k==='kid'?` · intelligence ${p.smart} · apparence ${Math.round(p.looks)}${p.money?` · épargne ${fmt(p.money)}`:''}`:''}${k==='parent'&&p.wealth?` · patrimoine ≈ ${fmt(p.wealth)}`:''}</p>`;
 const ch=[{l:'⏳ Passer du temps ensemble',sub:`⏱️ 4 h · ${usesLeft('person')}/3 ce mois-ci`,dis:!p.alive&&p.alive!==undefined,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';p.rel=clamp(p.rel+R(6,12));mod({happy:2,stress:-2});return pick([`Après-midi agréable avec ${p.n}.`,`Vous refaites le monde autour d’un café, ${p.n} et toi.`,`Balade et longue discussion avec ${p.n}.`])}},
  {l:'🎁 Offrir un cadeau',sub:'500 €',dis:S.cash<500,f:()=>{S.cash-=500;p.rel=clamp(p.rel+8);return `${p.n} est touché(e) par ton cadeau.`}}];
 if(k==='kid'){ch.push({l:'📚 Payer une école privée / des cours',sub:'20 000 €',dis:S.cash<20000||age>=23,f:()=>{S.cash-=20000;p.smart=clamp(p.smart+RI(4,10));return `${p.n} progresse à vue d’œil.`}});
  ch.push({l:'💶 Lui donner de l’argent',sub:'10 % de ton cash',dis:S.cash<1000,f:()=>{const a=Math.round(S.cash*0.1);S.cash-=a;p.money+=a;p.rel=clamp(p.rel+5);return `Tu verses ${fmt(a)} sur le compte de ${p.n}. Ça lui servira (et ça reste dans la famille).`}});
  if(S.bank&&age>=18)ch.push({l:'🏦 L’embaucher comme directeur commercial',sub:'Népotisme assumé',f:()=>{S.bank.keys.cco={id:uid(),n:`${p.n} ${S.family.sur}`,comp:clamp(Math.round(p.smart*0.9)),loy:95,sal:90000,trait:'Loyal'};p.rel=clamp(p.rel+10);mod({rep:-2});return `${p.n} devient directeur commercial de ta banque. Les syndicats grincent des dents.`}})}
 if(k==='parent'&&p.alive){ch.push({l:'💸 Demander de l’argent',sub:'Si la relation est bonne',dis:!p.wealth,f:()=>{if(p.rel>=55&&Math.random()<0.7){const a=Math.round(p.wealth*R(0.03,0.08));p.wealth-=a;S.cash+=a;p.rel-=8;return `${p.n} soupire et te fait un virement de ${fmt(a)}.`}p.rel-=12;return `${p.n} refuse : « À ton âge, tu devrais te débrouiller ! »`}})}
 if(k==='sib'){ch.push({l:'🤝 Lui prêter de l’argent',sub:'5 000 €',dis:S.cash<5000,f:()=>{S.cash-=5000;p.rel=clamp(p.rel+12);if(Math.random()<0.5){S.pend.push({w:S.week+RI(10,30),f:'repay',d:{n:p.n,a:5000}})}return `${p.n} te promet de te rembourser.`}})}
 if(k==='friend'){ch.push({l:'🍻 Sortir faire la fête',sub:'⏱️ 4 h · 300 €',f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';S.cash-=300;p.rel=clamp(p.rel+10);S.addict.alcool+=2;mod({happy:4,health:-1});if(p.type==='Héritier'&&Math.random()<0.2){giveTip();return `Soirée folle avec ${p.n}, qui te glisse un tuyau boursier entre deux verres.`}return `Soirée mémorable avec ${p.n}.`}});
  ch.push({l:'💔 Se brouiller',f:()=>{S.friends=S.friends.filter(x=>x!==p);mod({happy:-3});return `Tu coupes les ponts avec ${p.n}.`}})}
 ch.push({l:'Fermer'});return {title:`${esc(p.n)}`,face:faceP(p,50,k!=='friend'),rt:p.n,text:head,choices:ch}}
function openPerson(id){if(!queue.length){CUR='person';openModal(personModal(id))}}
function newFriend(){if(S.friends.length>=6)return null;const [type,d]=pick(FRIEND_TYPES);const f={id:uid(),n:`${Math.random()<0.5?pick(MALE):pick(FEMALE)}`,type,d,rel:45,bornW:S.week-RI(22,45)*52};S.friends.push(f);return f}

// ---- Santé ----
function healthWeek(imp){const A=S.addict;
 // apparition des maladies
 const has=k=>S.conditions.find(c=>c.k===k);const add=(k,dx)=>{if(!has(k)){S.conditions.push({k,dx:!!dx,since:S.week});if(dx)imp.push(`🩺 Diagnostic : ${CONDS[k].n}.`)}};
 if(Math.random()<0.004)add('grippe',true);
 if(S.stress>70&&Math.random()<0.003)add('hyper');
 if(S.stress>75&&Math.random()<0.002)add('ulcere',true);
 if(S.age>30&&S.week-S.lastSport>26&&Math.random()<0.0015)add('dos',true);
 if(S.happy<25){S.lowHappyW++;if(S.lowHappyW>8&&Math.random()<0.02)add('depr',true)}else S.lowHappyW=0;
 if(A.alcool>70&&Math.random()<0.004)add('foie');
 if(S.age>45&&Math.random()<0.0003*(S.age-40)/10)add('cancer');
 if(S.health<45&&S.age>40&&Math.random()<0.002)add('diab');
 S.conditions=S.conditions.filter(c=>{const d=CONDS[c.k];S.health=clamp(S.health+d.hp);if(d.hap)S.happy=clamp(S.happy+d.hap);
  if(!c.dx&&S.health<50&&Math.random()<0.1){c.dx=true;imp.push(`🩺 Tes symptômes s’aggravent : on te diagnostique ${d.n}.`)}
  if(d.auto&&Math.random()<d.auto)return false;if(c.k==='hyper'&&S.stress<40&&Math.random()<0.02)return false;if(c.k==='depr'&&S.happy>60&&Math.random()<0.03)return false;return true});
 // addictions
 for(const k in A)A[k]=clamp(A[k]-0.4);
 if(A.alcool>60){S.health=clamp(S.health-0.2);if(Math.random()<0.02){mod({rep:-4,perf:-5});imp.push('🍷 Tu arrives ivre à une réunion importante. Tout le monde l’a remarqué.')}}
 if(A.fete>60){const c=Math.round(R(1000,6000)*(1+Math.min(10,Math.max(0,netWorth())/1e6)));S.cash-=c;S.health=clamp(S.health-0.15);if(Math.random()<0.15)imp.push(`🎉 Tes nuits blanches t’ont encore coûté ${fmt(c)} cette semaine.`)}
 if(A.jeu>60&&Math.random()<0.06&&S.cash>1000){const c=Math.round(S.cash*R(0.05,0.2));S.cash-=c;stat('casinoNet',-c);imp.push(`🎰 Plus fort que toi : tu as encore joué en ligne et perdu ${fmt(c)}.`)}}
function treatModal(){const dx=S.conditions.filter(c=>c.dx);return {title:'🩺 Soigner une maladie',text:dx.length?'<p>Choisis le traitement :</p>':'<p>Aucune maladie diagnostiquée.</p>',choices:dx.map(c=>{const d=CONDS[c.k];return {l:`${d.n} — ${d.treat}`,sub:`${d.cost?fmt(d.cost):'Pris en charge par la Sécu'} · ⏱️ 3 h`,dis:S.cash<d.cost,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';S.cash-=d.cost;let ch=d.ch;if(c.k==='hyper'&&S.stress<50)ch+=0.35;if(c.k==='foie'&&S.addict.alcool<30)ch+=0.2;
  if(Math.random()<ch){S.conditions=S.conditions.filter(x=>x!==c);mod({happy:5});stat('cured');if(c.k==='cancer')stat('cancerCured');return `✅ Guéri de : ${d.n} !`}mod({stress:2});return `Le traitement continue. ${d.n} n’est pas encore vaincu(e).`}}}).concat([{l:'Fermer'}])}}

// ---- Immobilier locatif ----
function mortgageRate(){return S.macro.rate+0.015}
function buyPropModal(k){const d=propDef(k);const ap=d.p*0.2,r=mortgageRate();const pay=d.p*0.8*(r/12)/(1-Math.pow(1+r/12,-240));
 return {title:`🏘️ ${d.l}`,rt:'Achat immobilier',text:`<p>Prix : <b>${fmt(d.p)}</b> · loyer attendu : <b>${fmt(d.rent)}/mois</b> (rendement brut ${pc(d.rent*12/d.p)})</p><p class="muted">Crédit sur 20 ans à ${pc(r,2)} : apport ${fmt(ap)}, mensualité ≈ ${fmt(pay)}.</p>`,choices:[
  {l:'Payer comptant',dis:S.cash<d.p,f:()=>{S.cash-=d.p;S.props.push(newProp(d,null));stat('props');return `Tu achètes : ${d.l}. Un locataire emménage bientôt.`}},
  {l:'Acheter à crédit (20 % d’apport)',dis:S.cash<ap,f:()=>{S.cash-=ap;S.props.push(newProp(d,{rem:d.p*0.8,rate:r,pay}));stat('props');return `Achat à crédit : ${d.l}. Mensualité ${fmt(pay)}.`}},
  {l:'Retour'}]}}
function newProp(d,loan){return {id:uid(),k:d.k,v:d.p,rent:d.rent,occ:Math.random()<0.6,cond:80,loan,tenant:`${pick(PRENOMS)} ${pick(NOMS)}`,unpaid:0}}
function propsWeek(imp){const reg=S.market.regime,mr=S.macro.rate;let net=0;
 S.props.forEach(p=>{const d=propDef(p.k);
  p.v*=Math.pow(1+0.03-(mr-0.02)*1.5+(reg==='krach'?-0.06:reg==='bulle'?0.04:0),1/52);
  if(S.macro.events.find(e=>e.n==='Crise immobilière'))p.v*=0.999;
  if(p.occ){if(p.unpaid>0){p.unpaid--}else{net+=p.rent*12/52}}
  net-=p.v*0.008/52;p.cond=clamp(p.cond-0.06);
  if(p.loan){const i=p.loan.rem*p.loan.rate/52,payW=p.loan.pay*12/52;net-=payW;p.loan.rem=Math.max(0,p.loan.rem-(payW-i));if(p.loan.rem<1){p.loan=null;imp.push(`🏠 Crédit remboursé : ${d.l} t’appartient entièrement.`)}}
  if(p.occ&&Math.random()<0.003){p.occ=false;imp.push(`🏠 Ton locataire quitte : ${d.l}. Il faut retrouver quelqu’un.`)}
  else if(!p.occ&&Math.random()<(p.cond>50?0.18:0.07)){p.occ=true;p.tenant=`${pick(PRENOMS)} ${pick(NOMS)}`}
  if(p.occ&&!p.unpaid&&Math.random()<0.003)openModal(tenantEvent(p.id))});
 S.cash+=net;if(net>0)S.inc+=net*0.5;return net}
function tenantEvent(id){const p=S.props.find(x=>x.id===id);if(!p)return null;const d=propDef(p.k);const e=RI(0,2);
 if(e===0)return {title:'🏠 Loyers impayés',text:`<p>${p.tenant} (${d.l}) ne paie plus son loyer depuis deux mois.</p>`,choices:[
  {l:'Lancer une procédure d’expulsion',sub:'3 000 € · logement vide plusieurs semaines',f:()=>{S.cash-=3000;p.occ=false;p.unpaid=0;return 'Procédure lancée. Le logement sera remis en location.'}},
  {l:'Patienter et négocier',f:()=>{p.unpaid=RI(4,12);if(Math.random()<0.5)return 'Ton locataire reprend les paiements après quelques semaines.';return 'Ça traîne… tu ne touches rien pendant un moment.'}}]};
 if(e===1)return {title:'💧 Dégât des eaux',text:`<p>Fuite massive chez ${p.tenant} (${d.l}).</p>`,choices:[{l:'Payer les travaux',f:()=>{const c=Math.round(p.v*0.01+2000);S.cash-=c;p.cond=clamp(p.cond+5);return `Travaux payés : ${fmt(c)}.`}},{l:'Laisser l’assurance traîner',f:()=>{p.cond=clamp(p.cond-20);p.occ=Math.random()<0.5;return 'Le logement se dégrade et le locataire râle.'}}]};
 return {title:'🌟 Locataire célèbre',text:`<p>Une star de la télé-réalité veut louer ${d.l} et propose de payer 30 % plus cher.</p>`,choices:[{l:'Accepter',f:()=>{p.rent=Math.round(p.rent*1.3);p.tenant='Une star de la télé-réalité';if(Math.random()<0.3){p.cond=clamp(p.cond-30);return 'Loyer augmenté… mais ses soirées ont saccagé l’appartement.'}return 'Loyer augmenté et voisins ravis des selfies.'}},{l:'Refuser',f:()=>'Tu gardes ton locataire actuel.'}]}}
function propModal(id){const p=S.props.find(x=>x.id===id);if(!p)return null;const d=propDef(p.k);
 return {title:`🏠 ${d.l}`,rt:d.l,text:`<div class="grid2"><div><span>Valeur</span><br><b>${fmt(p.v)}</b></div><div><span>Loyer</span><br><b>${fmt(p.rent)}/mois</b></div><div><span>Statut</span><br><b>${p.occ?(p.unpaid?'Impayés':'Loué à '+esc(p.tenant)):'Vacant'}</b></div><div><span>État</span><br><b>${Math.round(p.cond)}/100</b></div>${p.loan?`<div><span>Crédit restant</span><br><b>${fmt(p.loan.rem)}</b></div><div><span>Mensualité</span><br><b>${fmt(p.loan.pay)}</b></div>`:''}</div>`,choices:[
  {l:'🔨 Rénover',sub:`${fmt(p.v*0.08)} · +5 % de valeur, +8 % de loyer`,dis:S.cash<p.v*0.08,f:()=>{S.cash-=p.v*0.08;p.cond=100;p.v*=1.05;p.rent=Math.round(p.rent*1.08);return 'Rénovation terminée. Comme neuf !'}},
  {l:'📈 Augmenter le loyer de 10 %',sub:'Risque de départ du locataire',f:()=>{p.rent=Math.round(p.rent*1.1);if(p.occ&&Math.random()<0.3){p.occ=false;return 'Le locataire refuse et s’en va.'}return 'Le locataire grimace mais signe.'}},
  ...(p.loan?[{l:'💶 Rembourser le crédit',sub:fmt(p.loan.rem),dis:S.cash<p.loan.rem,f:()=>{S.cash-=p.loan.rem;p.loan=null;return 'Crédit soldé.'}}]:[]),
  {l:'🏷️ Vendre',sub:`≈ ${fmt(p.v*0.95-(p.loan?p.loan.rem:0))} net`,f:()=>{const n=p.v*0.95-(p.loan?p.loan.rem:0);S.cash+=n;S.props=S.props.filter(x=>x!==p);return `Vendu ! ${fmt(n)} net pour toi.`}},
  {l:'Fermer'}]}}

// ---- Loisirs : casino, art, chevaux ----
function casinoBetModal(){const opts=[100,1000,10000,100000,1e6].filter(a=>a<=S.cash);
 return {title:'🎰 Casino de Monte-Carlo',text:'<p>Choisis ta mise.</p>',choices:opts.map(a=>({l:fmt(a),f:()=>casinoGame(a)})).concat([{l:'Partir'}])}}
function casinoGame(bet,msg){const games=[['🔴 Rouge (×2)',18/37,2],['🎯 Numéro plein (×36)',1/37,36],['🃏 Blackjack (×2)',0.46,2],['🎰 Machine à sous (×10)',0.08,10]];
 return {title:'🎰 Casino',text:`${msg?`<p>${msg}</p>`:''}<p>Mise : <b>${fmt(bet)}</b> · Cash : ${fmt(S.cash)} · Bilan casino : ${fmt(S.stats.casinoNet||0)}</p>`,choices:games.map(([l,p,x])=>({l,dis:S.cash<bet,f:()=>{S.cash-=bet;S.addict.jeu=clamp(S.addict.jeu+1.5);mod({stress:-0.5});let t;if(Math.random()<p){const w=bet*x;S.cash+=w;stat('casinoNet',w-bet);if(w-bet>=1e6)stat('jackpot');mod({happy:2});t=`✅ Gagné ! +${fmt(w-bet)}`}else{stat('casinoNet',-bet);t=`❌ Perdu… −${fmt(bet)}`}return casinoGame(bet,t)}})).concat([{l:'Changer de mise',f:()=>casinoBetModal()},{l:'Quitter le casino'}])}}
function refreshGallery(){S.gallery={w:S.week,items:Array.from({length:4},()=>{const [a,tr]=pick(ARTISTS);return {id:uid(),artist:a,tr,t:pick(ART_TITLES),v:Math.round(Math.exp(R(Math.log(5000),Math.log(5e6)))/100)*100}})}}
function artWeek(){S.art.forEach(a=>{a.v*=Math.exp(gauss()*0.25/Math.sqrt(52)+(a.tr-0.02)/52+(S.market.regime==='krach'?-0.004:0))})}
function galleryModal(){if(!S.gallery||S.week-S.gallery.w>=8)refreshGallery();
 return {title:'🖼️ Galerie d’art',rt:'Galerie',text:'<p>Œuvres disponibles cette période (renouvelées tous les 2 mois) :</p>',choices:S.gallery.items.map(it=>({l:`« ${it.t} » — ${it.artist}`,sub:`${fmt(it.v)} · cote ${it.tr>0.08?'🔥 montante':'stable'}`,dis:S.cash<it.v,f:()=>{S.cash-=it.v;S.art.push({...it});S.gallery.items=S.gallery.items.filter(x=>x!==it);mod({happy:3,rep:it.v>1e6?3:1});stat('art');return `Tu acquiers « ${it.t} » de ${it.artist}. Il trône dans ton salon.`}})).concat([{l:'Fermer'}])}}
function sellArtModal(){return {title:'🔨 Hôtel des ventes',rt:'Vente aux enchères',text:'<p>Quelle œuvre mettre aux enchères ?</p>',choices:S.art.map(a=>({l:`« ${a.t} » — ${a.artist}`,sub:`Estimation ${fmt(a.v)}`,f:()=>{const p=a.v*R(0.75,1.4);S.cash+=p;S.art=S.art.filter(x=>x!==a);S.inc+=Math.max(0,p-a.v)*0.3;return `Adjugé ${fmt(p)} ! ${p>a.v*1.15?'La salle applaudit.':p<a.v*0.9?'Enchères décevantes…':''}`}})).concat([{l:'Fermer'}])}}
function horseMarket(){if(!S.horseMkt||S.week-S.horseMkt.w>=13)S.horseMkt={w:S.week,items:Array.from({length:3},()=>{const sk=RI(30,92);return {id:uid(),n:pick(HORSE_NAMES),skill:sk,bornW:S.week-RI(2,4)*52,v:Math.round(Math.pow(sk/30,4)*20000/1000)*1000,wins:0}})};return S.horseMkt.items}
function horseModal(){const items=horseMarket();return {title:'🐎 Vente de yearlings à Deauville',rt:'Écurie',text:'<p>Entretien : 6 500 €/mois par cheval.</p>',choices:items.map(h=>({l:`${h.n} — ${ageOf(h.bornW)} ans`,sub:`Talent ${h.skill} · ${fmt(h.v)}`,dis:S.cash<h.v,f:()=>{S.cash-=h.v;S.horses.push({...h});S.horseMkt.items=S.horseMkt.items.filter(x=>x!==h);mod({rep:2,happy:4});return `${h.n} rejoint ton écurie !`}})).concat([{l:'Fermer'}])}}
function isArcWeek(){const d=curDate();return d.getUTCMonth()===9&&S.arcY!==d.getUTCFullYear()}
function raceModal(){return {title:'🏇 Courses hippiques',rt:'Résultat de la course',text:`<p>Choisis ton cheval et la course.${isArcWeek()?' <b>C’est le mois du Prix de l’Arc de Triomphe !</b>':''}</p>`,choices:S.horses.flatMap(h=>{const a=ageOf(h.bornW),eff=h.skill+(a>=4&&a<=5?5:a>6?-(a-6)*6:0);const races=[['Course de province',45,15000],['Grand Prix de Deauville',62,150000]];if(isArcWeek())races.push(['Prix de l’Arc de Triomphe',80,2800000]);
  return races.map(([rn,lvl,prize])=>({l:`${h.n} → ${rn}`,sub:`Gain : ${fmt(prize)} · talent ${Math.round(eff)}`,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(eff+R(-15,15)>lvl+R(-10,10)){S.cash+=prize;S.inc+=prize;h.wins++;h.v*=1.15;mod({happy:8,rep:rn.includes('Arc')?10:2});if(rn.includes('Arc'))stat('arc');if(rn.includes('Arc'))S.arcY=curDate().getUTCFullYear();return `🏆 ${h.n} remporte ${rn} ! +${fmt(prize)}`}mod({happy:-2});return `${h.n} termine ${RI(4,14)}e. La prochaine fois !`}}))}).concat([{l:'Fermer'}])}}
function horsesWeek(){S.horses.forEach(h=>{S.cash-=1500;const a=ageOf(h.bornW);if(a>6)h.v*=0.995});S.horses=S.horses.filter(h=>ageOf(h.bornW)<12)}

// ---- Luxe ----
function buyAsset(k){const a=assetDef(k);if(S.cash<a.p){toast('Pas assez d’argent.');return}S.cash-=a.p;S.assets.push({k,v:a.p});mod({happy:a.h/2,rep:a.r/2});stat('lux');addLog(`Achat : ${a.l} (${fmt(a.p)}).`);toast(`${a.l} acheté !`);checkAch();save();render()}
function sellAsset(i){const x=S.assets[i];if(!x)return;const a=assetDef(x.k),p=x.v*0.95;S.cash+=p;S.assets.splice(i,1);addLog(`Vente : ${a.l} (${fmt(p)}).`);toast(`${a.l} vendu ${fmt(p)}`);save();render()}

// ---- Panneau Vie ----
function pRow(p,extra){const a=p.bornW!=null?ageOf(p.bornW):null;return `<div class="stock" onclick="openPerson('${p.id}')">${faceP(p,44,personKind(p)!=='friend')}<div class="nm"><b>${esc(p.n)}${p.alive===false?' †':''}</b><small>${extra}${a!=null?` · ${a} ans`:''}</small></div><div class="px">❤️ ${Math.round(p.rel)}</div></div>`}
function viePanel(){let h='';const A=S.addict;if(typeof FAM8!=='undefined')h+=sec('v_fam','👪 La famille',()=>FAM8.html(),true);
 h+=sec('v_act','🏃 Activités',()=>abtn('sport','🏃 Sport','+santé, −stress')+abtn('soiree','🍾 Soirée','+bonheur, rencontres… attention à l’alcool')+abtn('jetset','🥂 Soirée jet-set à Monaco','20 000 € · réseau, rencontres de rêve')+abtn('vacances','🏝️ Vacances','Gros −stress')+abtn('psy','🛋️ Psy','−stress · 300 €'),true);
 h+=sec('v_sante',`🩺 Santé · espérance de vie ≈ ${lifeExp()} ans`,()=>{let t=`<div class="grid2"><div><span>Santé</span><br><b>${Math.round(S.health)}/100</b></div><div><span>Apparence</span><br><b>${Math.round(S.looks)}/100</b></div></div>`;
  const dx=S.conditions.filter(c=>c.dx),hid=S.conditions.some(c=>!c.dx);t+=dx.length?`<p style="margin-top:6px">Maladies : ${dx.map(c=>`<b>${CONDS[c.k].n}</b>`).join(', ')}</p>`:'<p class="muted" style="margin-top:6px">Aucune maladie diagnostiquée.</p>';if(hid)t+='<p class="warn">Tu ne te sens pas très bien ces temps-ci…</p>';
  const ad=Object.entries(A).filter(([k,v])=>v>=30);if(ad.length)t+=`<p class="warn">Dépendances : ${ad.map(([k,v])=>`${{alcool:'🍷 alcool',jeu:'🎰 jeu',fete:'🎉 fête'}[k]} ${Math.round(v)}/100`).join(' · ')}</p>`;
  t+=abtn('medecin','👨‍⚕️ Médecin généraliste','25 € · diagnostic');if(dx.length)t+=fbtn('soigner','💊 Soigner une maladie','Voir les traitements');t+=abtn('checkup','🏥 Check-up en clinique suisse','15 000 € · diagnostic complet, +santé')+abtn('coach','💪 Coach sportif et nutritionniste','2 000 € · +santé, +apparence')+fbtn('chirurgie','💉 Chirurgie esthétique','+apparence… si tout se passe bien');if(ad.some(([k,v])=>v>=50))t+=abtn('detox','🏨 Cure de désintoxication','30 000 € · 6 semaines');return t});
 h+=sec('v_love','❤️ Amour',()=>{let t=`<p class="muted">${S.partner?`${S.married?'Marié(e) à':'En couple avec'} ${esc(S.partner.n)} · relation ${Math.round(S.partner.rel)}/100${S.pregnant?' · 🤰 bébé en route':''}`:'Célibataire'}</p>`;
  t+=fbtn('orient',`⚙️ Orientation : ${ORIENTS[S.orient]||ORIENTS.hetero}`,'Change les personnes que tu rencontres');
  if(!S.partner)t+=abtn('dating','📱 Appli de rencontre',`Chances selon ton apparence (${Math.round(S.looks)})`);
  else{t+=abtn('couple','🌹 Soirée en amoureux','+relation')+fbtn('bijou','💎 Offrir un bijou','5 000 € · +relation',S.cash<5000);if(!S.married)t+=abtn('propose','💍 Demander en mariage','Bague 3 000 €');if(!S.pregnant)t+=abtn('bebe','👶 Essayer d’avoir un enfant','Grossesse de 9 mois');t+=fbtn('rupture',S.married?'⚖️ Divorcer':'💔 Rompre',S.married?'Ça va coûter cher':'')}return t});
 h+=sec('v_fam',`👨‍👩‍👧 Famille ${S.family.sur?esc(S.family.sur):''}`,()=>{const f=S.family;return f.parents.map(p=>pRow(p,p.role+(p.alive?'':' (décédé)'))).join('')+f.sibs.map(p=>pRow(p,p.role)).join('')+(S.kids.length?S.kids.map(k=>pRow(k,'Enfant')).join(''):'<p class="muted">Pas d’enfant pour l’instant.</p>')});
 h+=sec('v_amis','🤝 Amis & personnages',()=>{const C=S.chars;let t=S.friends.map(f=>pRow(f,f.type)).join('')||'<p class="muted">Pas encore d’amis proches. Sors, fais du networking !</p>';
  t+=`<p class="muted" style="margin-top:10px">Personnages de ta vie</p><div class="stock"><div class="nm"><b>🧓 ${C.mentor.n}</b><small>${C.mentor.alive?(C.mentor.met?`Ton mentor · relation ${Math.round(C.mentor.rel)}`:'Pas encore rencontré'):'Décédé'}</small></div>${C.mentor.met&&C.mentor.alive?`<button class="mini" ${!canDo('mentor')?'disabled':''} onclick="doAct('mentor')">Déjeuner</button>`:''}</div>`;
  t+=`<div class="stock"><div class="nm"><b>😏 ${C.rival.n}</b><small>Ton éternel rival · ${C.rival.pos||'Conseiller clientèle'}</small></div></div>`;
  t+=`<div class="stock"><div class="nm"><b>📰 ${C.journo.n}</b><small>${C.journo.met?`Journaliste au Canard Financier · intérêt pour toi : ${Math.round(C.journo.interest)}`:'Inconnue… pour l’instant'}</small></div></div>`;
  t+=`<div class="stock"><div class="nm"><b>🕵️ ${C.cop.n}</b><small>${C.cop.met?`Brigade financière · dossier sur toi : ${Math.round(S.heat)}/100`:'Inconnu… pour l’instant'}</small></div></div>`;return t});
 h+=sec('v_immo',`🏘️ Immobilier locatif${S.props.length?` · ${S.props.length} bien(s)`:''}`,()=>{const rentM=S.props.reduce((s,p)=>s+(p.occ&&!p.unpaid?p.rent:0),0);let t=S.props.length?`<p class="muted">Loyers encaissés : ${fmt(rentM)}/mois · valeur nette ${fmt(propsEquity())}</p>`+S.props.map(p=>{const d=propDef(p.k);return `<div class="stock" onclick="if(!queue.length)openModal(propModal('${p.id}'))"><div class="nm"><b>${d.l}</b><small>${p.occ?(p.unpaid?'⚠️ impayés':'Loué'):'🔑 Vacant'} · ${fmt(p.rent)}/mois${p.loan?` · crédit ${fmt(p.loan.rem)}`:''}</small></div><div class="px">${fmt(p.v)}</div></div>`}).join(''):'<p class="muted">Aucun bien en location.</p>';
  t+=`<p class="muted" style="margin-top:10px">À vendre (crédit à ${pc(mortgageRate(),2)})</p>`+PROPS.map(d=>`<div class="stock"><div class="nm"><b>${d.l}</b><small>${fmt(d.p)} · loyer ${fmt(d.rent)}/mois</small></div><button class="mini" ${S.cash<d.p*0.2?'disabled':''} onclick="if(!queue.length)openModal(buyPropModal('${d.k}'))">Voir</button></div>`).join('');return t});
 h+=sec('v_loisirs','🎰 Loisirs & passions',()=>{let t=abtn('casino','🎰 Aller au casino','Roulette, blackjack, machines à sous');
  t+=`<p class="muted" style="margin-top:8px">🎮 Mini-jeux</p>`+abtn('poker','🃏 Poker chez les milliardaires','Bluff, relance, tapis')+abtn('encheres','🔨 Vente aux enchères','Remporte une œuvre face à un rival')+abtn('tradegame','⚡ Trading éclair','8 tours pour faire fructifier ta mise');
  t+=`<p class="muted" style="margin-top:8px">🖼️ Collection d’art${S.art.length?` · ${S.art.length} œuvre(s), valeur ${fmt(artValue())}`:''}</p>`+fbtn('galerie','🖼️ Visiter la galerie','Acheter des œuvres')+(S.art.length?fbtn('vendreart','🔨 Vendre aux enchères',''):'');
  t+=`<p class="muted" style="margin-top:8px">🐎 Écurie${S.horses.length?` · ${S.horses.map(h=>`${h.n} (${h.skill}, ${h.wins} victoire${h.wins>1?'s':''})`).join(', ')}`:''}</p>`+fbtn('chevaux','🐎 Acheter un cheval de course','Entretien 6 500 €/mois')+(S.horses.length?abtn('course','🏇 Engager un cheval en course',isArcWeek()?'🏆 Mois du Prix de l’Arc !':'Prix de l’Arc : en octobre'):'');return t});
 h+=sec('v_luxe','💎 Biens de luxe',()=>`${S.assets.length?S.assets.map((a,i)=>`<div class="stock"><div class="nm"><b>${assetDef(a.k).l}</b><small>Valeur ${fmt(a.v)} · entretien ${fmt(assetDef(a.k).up/3)}/mois</small></div><button class="mini" onclick="sellAsset(${i})">Vendre</button></div>`).join(''):'<p class="muted">Rien pour l’instant.</p>'}<p class="muted" style="margin-top:8px">Boutique</p>${ASSETS.map(a=>`<div class="stock"><div class="nm"><b>${a.l}</b><small>${fmt(a.p)} · +${a.h} bonheur</small></div><button class="mini" ${S.cash<a.p?'disabled':''} onclick="buyAsset('${a.k}')">Acheter</button></div>`).join('')}`);
 if(S.age>=60)h+=fbtn('retraite','🏖️ Prendre ma retraite','Termine la partie (ou passe le flambeau)');
 return h}
