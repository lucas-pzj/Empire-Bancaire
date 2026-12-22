// ========= PÈGRE : gérer chaque client, dossiers, guerres/alliances, quitter le milieu =========
function ensureCrime3(o){const C=o.crime;if(!C)return;C.ally??=false;C.retired??=false;C.hunted??=0}
function allClients(){const C=S.crime,l=[];if(C.mafia)l.push(C.mafia);(C.cartels||[]).forEach(c=>{if(c!==C.mafia)l.push(c)});return l}
// ---- Revenus + vie des cartels secondaires + événements réguliers ----
function crime3Month(imp){const C=S.crime;if(!C)return;
 // revenus de TOUS les clients (le principal est déjà payé dans crimeMonth)
 (C.cartels||[]).forEach(ct=>{if(ct===C.mafia)return;S.cash+=ct.fee;S.inc+=ct.fee*0.1;splitDirty(ct.fee,0.4);ct.rel=clamp(ct.rel-1.5);addEvid(0.8);mod({heat:0.8});
  if(Math.random()<0.05)openModal(mafiaDemand(ct))});
 // représailles si on a quitté dans de mauvaises conditions
 if(C.hunted>0){C.hunted--;if(Math.random()<0.33)reprisal(imp)}
 // événements réguliers du milieu
 if(!C.retired&&allClients().length&&Math.random()<0.05)crimeRandom(imp)}
function reprisal(imp){const C=S.crime;const onEmpire=S.bank&&Math.random()<0.5;
 if(onEmpire){const b=S.bank;const loss=Math.max(1e6,Math.abs(b.cash)*0.05+netWorth()*0.01);b.cash-=loss;mod({rep:-6});imp.push(`🔥 Représailles : un "incident" frappe ${esc(b.name)} (sabotage, fuite dans la presse). Perte ${fmt(loss)}.`);pushNews(`Scandale autour de ${b.name}`)}
 else{mod({health:-9,stress:15,happy:-8});imp.push(pick(['🔫 On t’attend devant chez toi. Tu t’en sors, mais sérieusement secoué.','💀 Un colis "cadeau" te rappelle qu’on ne quitte pas la famille impunément.','🚗 Une voiture te fonce dessus sur le parking. Tu évites de justesse.']))}
 if(C.hunted<=0)imp.push('😮‍💨 Les menaces s’espacent enfin. On commence à t’oublier.')}
function crimeRandom(imp){const C=S.crime,E=[
  ()=>{addEvid(10,0.4);mod({heat:6});C.stage=Math.max(C.stage,1);imp.push('🚔 Descente surprise de la brigade financière dans tes bureaux (+preuves).')},
  ()=>{if(C.moles&&C.moles.length){const m=C.moles.shift();addEvid(14,0.5);mod({heat:8});imp.push(`🐀 Ta taupe chez ${m.r} a été retournée par le FBI : elle te charge (+preuves).`)}else imp.push('🕵️ Une de tes opérations manque de fuiter. Fausse alerte, cette fois.')},
  ()=>{const ct=pick(allClients());if(ct){ct.rel=clamp(ct.rel+10);const g=ct.fee*2;S.cash+=g;splitDirty(g,0.6);addEvid(6,0.3);imp.push(`💼 ${esc(ct.n)} te confie un gros coup express : +${fmt(g)} (mais +preuves).`)}},
  ()=>{if(S.rivals.length){const r=pick(S.rivals);imp.push(`🤝 ${r.n} te propose un partenariat trouble. Va voir la Zone grise.`);C.pendOffer={r:r.n,w:S.week}}},
  ()=>{if(C.fixer){C.fixer.loy=clamp(C.fixer.loy-15);imp.push(`😟 ${esc(C.fixer.n)}, ton bras droit, montre des signes de nervosité. Surveille sa loyauté.`)}else imp.push('📞 Un indic te prévient qu’on pose des questions sur toi.')}];
 pick(E)()}
// ---- Gérer chaque client ----
function clientsModal(){const cl=allClients();if(!cl.length)return {title:'🕴️ Tes clients',text:'<p>Tu n’as aucun client mafieux pour l’instant.</p>',choices:[{l:'Fermer'}]};
 return {title:'🕴️ Gérer tes clients',rt:'Clients',text:`<p>${cl.length} organisation(s) te versent des commissions. Chacune veut de l’attention… et ne tolère pas la négligence.</p>`,choices:cl.map(ct=>({l:`${ct.f||'🕴️'} ${ct.n}`,sub:`${fmt(ct.fee)}/mois · confiance ${Math.round(ct.rel)}/100${ct===S.crime.mafia?' · principal':''}`,f:()=>clientModal(ct)})).concat([{l:'Fermer'}])}}
function clientModal(ct){const C=S.crime;return {title:`${ct.f||'🕴️'} ${ct.n}`,rt:ct.n,text:`<p>Commission : <b>${fmt(ct.fee)}/mois</b> · confiance <b>${Math.round(ct.rel)}/100</b>${ct.boss?` · parrain : ${esc(ct.boss)}`:''}.</p>`,choices:[
  {l:'💼 Rendre un gros service',sub:`+confiance, +${fmt(ct.fee*2)}, mais +preuves`,f:()=>{if(!spend('mafiaFavor'))return 'Pas le temps ce mois-ci.';const g=ct.fee*2;S.cash+=g;splitDirty(g,0.5);ct.rel=clamp(ct.rel+15);addEvid(7,0.35);mod({heat:5});return `Tu rends un fier service à ${ct.n}. La confiance grimpe.`}},
  {l:'🎁 Soigner la relation',sub:`${fmt(ct.fee)} de cadeaux · +confiance`,dis:S.cash<ct.fee,f:()=>{S.cash-=ct.fee;ct.rel=clamp(ct.rel+12);return `${ct.n} apprécie les égards.`}},
  {l:'📈 Renégocier ta commission',sub:'Confiance ≥ 60 requis',dis:ct.rel<60,f:()=>{ct.fee=Math.round(ct.fee*1.3);ct.rel=clamp(ct.rel-10);return `Tu obtiens une meilleure part : ${fmt(ct.fee)}/mois.`}},
  {l:'🚪 Quitter ce client',sub:'Négocier ou partir en force',f:()=>quitClientModal(ct)},
  {l:'Retour',f:()=>clientsModal()}]}}
function quitClientModal(ct){const C=S.crime,buy=ct.fee*12;return {title:`🚪 Quitter ${ct.n}`,text:`<p>On ne quitte pas une famille sans conséquences.</p>`,choices:[
  {l:'💰 Racheter ta liberté',sub:fmt(buy),dis:S.cash<buy,f:()=>{S.cash-=buy;dropClient(ct);return `${ct.n} te laisse partir. Rien de personnel, juste des affaires.`}},
  {l:'🤝 Céder le contrat à un confrère',sub:'Avec 50 de réputation criminelle',dis:C.standing<50,f:()=>{dropClient(ct);stand(-5);return `Tu refiles proprement ${ct.n} à un autre banquier. Sortie en douceur.`}},
  {l:'🏃 Partir en force',sub:'Gratuit… mais ils ne pardonnent pas',f:()=>{dropClient(ct);addEnemy(ct.n,'une organisation que tu as trahie',85,85);C.hunted=Math.max(C.hunted,10);mod({stress:15});return `Tu claques la porte. Désormais, tu regardes dans ton rétroviseur.`}},
  {l:'Annuler',f:()=>clientModal(ct)}]}}
function dropClient(ct){const C=S.crime;C.cartels=(C.cartels||[]).filter(x=>x!==ct);if(C.mafia===ct){C.mafia=C.cartels[0]||null}}
// ---- Utiliser un dossier compromettant ----
function dossierUseModal(){const C=S.crime;if(!C.dossiers.length)return {title:'📁 Dossiers',text:'<p>Tu n’as aucun dossier compromettant. Monte-en d’abord via l’espionnage.</p>',choices:[{l:'Fermer'}]};
 return {title:`📁 Faire chanter (${C.dossiers.length} dossier(s))`,rt:'Chantage',text:'<p>Un dossier bien placé ouvre des portes… et crée des ennemis tenaces. Chaque usage consomme un dossier.</p>',choices:[
  {l:'🏦 Faire chanter une banque rivale',sub:'Extorque une grosse somme',dis:!S.rivals.length,f:()=>{C.dossiers.pop();const r=pick(S.rivals);const g=Math.max(2e6,rVal(r)*0.01);S.cash+=g;splitDirty(g,0.5);setRVal(r,rVal(r)*0.97);addEnemy(r.n,'une banque que tu fais chanter',60,50);mod({heat:4});return `💰 ${r.n} paie pour ton silence : +${fmt(g)}.`}},
  {l:'⚖️ Neutraliser le juge sur ta trace',dis:!C.cop,f:()=>{C.dossiers.pop();C.cop.zeal=clamp(C.cop.zeal-45);return `${C.cop.n} reçoit une enveloppe de photos. L’enquête ralentit nettement.`}},
  {l:'🏛️ Faire pression sur un politique',sub:'+influence politique',dis:!S.pol,f:()=>{C.dossiers.pop();S.pol.inf=clamp(S.pol.inf+15);return `Un ministre t’est désormais redevable : +15 d’influence politique.`}},
  {l:'🏢 Couler un concurrent',sub:'Fais chuter sa valeur',dis:!S.rivals.length,f:()=>{C.dossiers.pop();const r=pick(S.rivals);setRVal(r,rVal(r)*0.8);r.ev='scandale orchestré';addEnemy(r.n,'un rival que tu as sali',70,55);pushNews(`Scandale chez ${r.n}`);return `📉 Tes révélations font plonger ${r.n}.`}},
  {l:'Fermer'}]}}
// ---- Guerres & alliances ----
function allianceModal(){const C=S.crime,cl=allClients();return {title:'⚔️ Guerres & alliances',text:`<p>Réputation criminelle : <b>${Math.round(C.standing)}/100</b> — ${standRank()}.</p>`,choices:[
  {l:C.ally?'✅ Pacte en vigueur entre tes clients':'🤝 Sceller un pacte entre tes clients',sub:C.ally?'Fin des guerres internes, +10 % de commissions':'Nécessite 2 clients et 40 de réputation',dis:C.ally||cl.length<2||C.standing<40,f:()=>{C.ally=true;cl.forEach(ct=>ct.fee=Math.round(ct.fee*1.1));stand(5);return 'Tu réunis les parrains autour d’une même table. Plus de guerres entre eux, et des commissions revues à la hausse.'}},
  {l:'🩸 Prendre le contrôle d’un cartel',sub:'Absorbe un rival criminel · réputation ≥ 65',dis:C.standing<65,f:()=>takeoverCartelModal()},
  {l:'Fermer'}]}}
function takeoverCartelModal(){const C=S.crime;const av=CARTELS.filter(c=>!allClients().some(x=>x.n===c[0]));if(!av.length)return {title:'🩸 Prise de contrôle',text:'<p>Il ne reste aucun cartel indépendant à absorber.</p>',choices:[{l:'Fermer'}]};
 return {title:'🩸 Prendre le contrôle d’un cartel',text:'<p>Un coup de force risqué : soit tu absorbes leur réseau, soit tu déclenches une guerre ouverte.</p>',choices:av.slice(0,3).map(c=>({l:`${c[1]} ${c[0]}`,f:()=>{if(Math.random()<0.5+C.standing/300){const fee=Math.max(3e5,netWorth()*0.006);C.cartels.push({n:c[0],f:c[1],fee,rel:65,boss:personName('it')});if(!C.mafia)C.mafia=C.cartels[C.cartels.length-1];stand(15);mod({heat:12});pushNews(`Recomposition dans le crime organisé`);return `🩸 Tu absorbes le réseau de ${c[0]}. Ta réputation est au sommet.`}addEnemy(c[0],'un cartel que tu as voulu absorber',95,90);C.hunted=Math.max(C.hunted,12);mod({health:-15,stress:20});return `💥 La prise de contrôle échoue : ${c[0]} te déclare la guerre.`}})).concat([{l:'Annuler'}])}}
// ---- QUITTER LE MONDE CRIMINEL ----
function rangerModal(){const C=S.crime,cl=allClients();const cleanCost=cl.reduce((s,ct)=>s+ct.fee*10,0)+C.dirty;
 return {title:'🕊️ Se ranger',rt:'Quitter le milieu',text:`<p>Tu veux raccrocher. ${cl.length} client(s), ${C.circuits.length} circuit(s), ${fmt(C.dirty)} d’argent sale.</p><p class="muted">Selon la méthode, tu t’en sors proprement… ou le milieu te poursuivra longtemps.</p>`,choices:[
  {l:'🧨 Tout plaquer d’un coup',sub:'Immédiat · fort risque de représailles (toi + empire)',f:()=>{wipeCrime();C.hunted=14;mod({stress:20});stat('quitCrime');return '🧨 Tu coupes tout du jour au lendemain. Les familles n’apprécient pas. Attends-toi à des représailles.'}},
  {l:'🤝 Se retirer proprement',sub:`${fmt(cleanCost)} · négocier chaque sortie, fermer les circuits`,dis:S.cash<cleanCost,f:()=>{S.cash-=cleanCost;wipeCrime();C.hunted=3;mod({rep:-4});stat('quitCrime');return '🤝 Tu rembourses tout le monde et fermes boutique dans les règles de l’art. Quelques rancœurs, mais une sortie quasi propre.'}},
  {l:'🎙️ Devenir témoin / indic',sub:'Immunité : casier et soupçons effacés · mais tout le monde te cherchera',f:()=>indicModal()},
  {l:'🏛️ Te ranger par la politique',sub:'Influence ≥ 50 : efface le passé et redevient respectable',dis:!S.pol||S.pol.inf<50,f:()=>{S.pol.inf-=50;wipeCrime();C.evid=0;C.record=0;mod({heat:-30,rep:8});stat('quitCrime');return '🏛️ Tes appuis politiques enterrent les dossiers. Officiellement, tu n’as jamais rien fait. Te voilà respectable.'}},
  {l:'Rester dans le milieu'}]}}
function indicModal(){return {title:'🎙️ Devenir témoin repenti',text:'<p>Tu balances tout à la justice en échange de l’immunité. Les enquêtes s’arrêtent, mais chaque organisation que tu as trahie mettra ta tête à prix.</p>',choices:[
  {l:'🎙️ Tout balancer',f:()=>{const C=S.crime;const n=allClients().length;allClients().forEach(ct=>addEnemy(ct.n,'une organisation que tu as balancée',100,95));wipeCrime();C.evid=0;C.record=0;C.stage=0;mod({heat:-40,rep:-8});C.hunted=20;C.witnessProg=1;stat('indic');pushNews(`Un banquier devient le témoin-clé d’un méga-procès`,'big');return `🎙️ Tu deviens le témoin numéro un. Immunité accordée. Mais ${n} organisation(s) veulent ta peau — pense à te mettre à l’abri (fuite à l’étranger).`}},
  {l:'Renoncer'}]}}
function wipeCrime(){const C=S.crime;C.mafia=null;C.cartels=[];C.crew=null;C.circuits=[];C.retired=true;C.dossiers=[]}
// ---- boutons ajoutés à la section Empire criminel ----
function crime3Buttons(){const C=S.crime;let h='';
 if(allClients().length>1)h+=fbtn('clients','🗂️ Gérer mes clients',`${allClients().length} organisation(s)`);
 if(C.dossiers.length)h+=fbtn('dossierUse',`📁 Faire chanter (${C.dossiers.length} dossier)`,'Utilise un dossier compromettant');
 if(allClients().length)h+=fbtn('alliance','⚔️ Guerres & alliances',C.ally?'Pacte en vigueur':'Pactes, trahisons, prises de contrôle');
 if(allClients().length||C.circuits.length||C.crew||C.dirty>0)h+=fbtn('ranger','🕊️ Quitter le monde criminel','Raccrocher : proprement, en force, en indic ou par la politique');
 if(C.retired)h+=`<p class="muted">🕊️ Tu t’es rangé.${C.hunted>0?' Mais le milieu ne t’a pas oublié…':' Le calme est revenu.'}</p>`;
 return h}
function registerCrime3Acts(){Object.assign(ACT,{clients(){openModal(clientsModal())},dossierUse(){openModal(dossierUseModal())},alliance(){openModal(allianceModal())},ranger(){openModal(rangerModal())}});['clients','dossierUse','alliance','ranger'].forEach(x=>FREE_ACTS.add(x))}
// injecter les boutons à la fin de la section Empire criminel
const _c2s=window.crime2Section;window.crime2Section=function(){const html=_c2s();return html.replace('</details>',crime3Buttons()+'</details>')};
