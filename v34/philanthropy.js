// ================= PHILANTHROPIE & INFLUENCE =================
function ensurePhil(o){o.phil??={found:false,given:0,legacy:0};const P=o.phil;P.causes??=[];P.projects??=[];P.awards??=[];P.sincere??=50;P.foundName??=null;P.favors??=0;P.gaveHot??=0;P.gaveCold??=0}
// ---- Causes de dons ----
const CAUSES=[['🏥','Hôpitaux & santé','happy'],['🔬','Recherche médicale','rep'],['🏫','Éducation & écoles','happy'],['🖼️','Arts & culture','rep'],['🌍','Climat & océans','rep'],['🍲','Lutte contre la pauvreté','happy'],['🏛️','Patrimoine & monuments','rep'],['🐾','Protection animale','happy']];
// ---- Grands projets (bâtiments à ton nom) ----
const PROJ={
 biblio:{n:'Bibliothèque',e:'📚',cost:2e7,leg:30,rep:6},
 ecole:{n:'École / lycée',e:'🏫',cost:1.5e7,leg:25,rep:5},
 hopital:{n:'Hôpital',e:'🏥',cost:3e7,leg:45,rep:9,perk:'sante'},
 stade:{n:'Stade / salle de concert',e:'🏟️',cost:8e7,leg:70,rep:14},
 musee:{n:'Aile de musée à ton nom',e:'🖼️',cost:5e7,leg:60,rep:12},
 univ:{n:'Université',e:'🎓',cost:1.5e8,leg:120,rep:20,perk:'savoir'},
 statue:{n:'Statue à ton effigie',e:'🗿',cost:5e6,leg:12,rep:2,ego:1}};
// ---- Distinctions ----
const AWARDS={
 merite:['🎖️ Ordre national du Mérite',{leg:60,rep:60}],
 legion:['🏅 Légion d’honneur',{leg:120,rep:72}],
 person:['⭐ Personnalité de l’année',{rep:85}],
 honoris:['🎓 Docteur honoris causa',{proj:'univ'}],
 mecene:['🏛️ Grand prix du mécénat',{given:1e8}],
 citoyen:['🕊️ Citoyen d’honneur',{leg:40}],
 nobel:['🌍 Prix de la paix',{leg:320,sincere:65}]};
function philTitle(){const g=S.phil.given;return g>=1e9?'Philanthrope légendaire':g>=1e8?'Grand mécène':g>=1e7?'Bienfaiteur':g>=1e6?'Généreux donateur':g>0?'Donateur':'—'}
function philScore(){const P=S.phil;return Math.round(P.legacy+(P.sincere-50)*0.3+P.awards.length*15)}
// ---- Boucle mensuelle ----
function philMonth(imp){const P=S.phil;if(!P)return;
 // fondation active : petit legs continu
 if(P.found&&Math.random()<0.1){P.legacy+=0.3;mod({happy:0.3})}
 // dérive de la sincérité : donner surtout quand les soupçons sont hauts = calculateur
 const tot=P.gaveHot+P.gaveCold;if(tot>0)P.sincere=clamp(P.sincere+(P.gaveCold>P.gaveHot?0.3:-0.4));
 // faveurs politiques qui s’épuisent
 if(P.favors>0&&Math.random()<0.15)P.favors=Math.max(0,P.favors-1);
 // distinctions automatiques
 Object.entries(AWARDS).forEach(([k,a])=>{if(P.awards.includes(k))return;const c=a[1];let ok=true;
  if(c.leg&&P.legacy<c.leg)ok=false;if(c.rep&&S.rep<c.rep)ok=false;if(c.given&&P.given<c.given)ok=false;if(c.sincere&&P.sincere<c.sincere)ok=false;if(c.proj&&!P.projects.some(p=>p.k===c.proj))ok=false;
  if(ok&&(c.proj||c.given||Math.random()<0.5)){grantAward(k,imp)}});
 // blanchiment de réputation démasqué
 if(P.found&&P.sincere<28&&S.heat>45&&Math.random()<0.04){P.sincere=clamp(P.sincere+12);P.legacy=Math.max(0,P.legacy-15);mod({rep:-12});const rev=P.awards.find(k=>k!=='person');if(rev)P.awards=P.awards.filter(x=>x!==rev);stat('philScandal');pushNews(`La générosité de ${S.name} ${S.family.sur} accusée de n’être qu’un écran de fumée`,'big');imp.push('📰 La presse dénonce ta philanthropie comme du « blanchiment de réputation ». Ton image en prend un coup.')}}
function grantAward(k,imp){const P=S.phil;if(P.awards.includes(k))return;P.awards.push(k);P.legacy+=10;mod({rep:4,happy:6});stat('award');const a=AWARDS[k];chron(`${S.name} ${S.family.sur} reçoit : ${a[0]}`);pushNews(`${S.name} ${S.family.sur} distingué(e) : ${a[0]}`);if(imp)imp.push(`${a[0]} — tu es distingué(e) ! Un honneur pour la postérité.`);if(typeof toast==='function')toast(`${a[0]} 🎉`)}
// ---- Dilemme : sincère vs médiatisé ----
function giveWays(amt,causeRep){const P=S.phil,ded=P.found?0.66:0;const net=amt*(1-ded*0.3);
 return [
  {l:'🤫 En toute discrétion',sub:'Don anonyme : legs maximal, image inchangée',f:()=>{S.cash-=net;P.given+=amt;P.legacy+=amt/2e6+2;P.sincere=clamp(P.sincere+6);P.gaveCold+=amt;mod({happy:5});return `Don anonyme de ${fmt(amt)}. Tu n’en tires aucune gloire — et c’est précisément ce qui en fait la valeur.`}},
  {l:'📸 Avec les médias',sub:S.heat>40?'Redore ton image (−soupçons) mais on peut flairer le calcul':'Pour l’image : +réputation',f:()=>{S.cash-=net;P.given+=amt;P.legacy+=amt/4e6+1;P.sincere=clamp(P.sincere-5);P.gaveHot+=amt;const rg=causeRep+amt/8e6;mod({rep:rg,heat:-Math.min(10,amt/4e6)});if(S.heat>50&&Math.random()<0.3){mod({rep:-rg*0.6});return `Don médiatisé de ${fmt(amt)}… mais tombant en plein scandale, beaucoup y voient une opération de com’.`}return `Don médiatisé de ${fmt(amt)}. Les caméras adorent, ta réputation grimpe.`}}]}
// ---- Actions ----
function registerPhilActs(){Object.assign(ACT,{
 philFound(){const P=S.phil;if(P.found)return 'Ta fondation existe déjà.';if(S.cash<1e6)return 'Il faut 1 M€.';if(!spend())return;S.cash-=1e6;P.found=true;P.foundName=`Fondation ${S.family.sur}`;P.given+=1e6;P.legacy+=10;mod({rep:5,happy:5});stat('fondation');return `🏛️ La ${P.foundName} est née ! Tes dons sont désormais déductibles d’impôts.`},
 philDon(){const P=S.phil;const amtModal=(c)=>({title:`${c[0]} ${c[1]}`,rt:'Don',text:'<p>Combien donnes-tu ?</p>',choices:[['Modeste',5e5],['Généreux',5e6],['Immense',5e7]].map(([lab,amt])=>({l:`${lab} · ${fmt(amt)}`,dis:S.cash<amt,f:()=>({title:'Comment ?',rt:'Don',text:`<p>Un don de ${fmt(amt)}. Discrètement, ou sous les projecteurs ?</p>`,choices:giveWays(amt,c[2]==='rep'?2:1)})})).concat([{l:'Retour'}])});openModal({title:'❤️ Faire un don',rt:'Philanthropie',text:`<p>Quelle cause soutenir ?${P.found?' <span class="muted">(déductible via ta fondation)</span>':''}</p>`,choices:CAUSES.map(c=>({l:`${c[0]} ${c[1]}`,f:()=>amtModal(c)})).concat([{l:'Annuler'}])})},
 philProj(){const P=S.phil;openModal({title:'🏗️ Bâtir pour la postérité',rt:'Mécénat',text:`<p>Finance un grand projet qui portera ton nom pour toujours.</p><p class="muted">Legs actuel : <b>${Math.round(P.legacy)} pts</b> · sincérité ${Math.round(P.sincere)}/100</p>`,choices:Object.entries(PROJ).map(([k,pr])=>({l:`${pr.e} ${pr.n}`,sub:`${fmt(pr.cost)} · +${pr.leg} legs${pr.perk?' · bonus permanent':''}${pr.ego?' · pur ego':''}`,dis:S.cash<pr.cost,f:()=>{S.cash-=pr.cost;P.projects.push({k,n:pr.n,y:curDate().getUTCFullYear()});P.given+=pr.cost;P.legacy+=pr.leg;mod({rep:pr.rep});if(pr.ego)P.sincere=clamp(P.sincere-10);else P.sincere=clamp(P.sincere+3);if(pr.perk==='sante')addMod&&addMod('Mécénat santé',{},99999);stat('philProj');chron(`${S.name} ${S.family.sur} inaugure : ${pr.n} ${S.family.sur}`);pushNews(`Inauguration du ${pr.n} ${S.family.sur}`);return `${pr.e} ${pr.n} ${S.family.sur} : inauguré ! Ton nom est gravé pour les générations futures.`}})).concat([{l:'Annuler'}])})},
 philInflu(){const P=S.phil;openModal({title:'🎩 Monnayer ton influence',rt:'Pouvoir',text:`<p>Ta stature de mécène t’ouvre des portes. Influence politique : <b>${Math.round(inf())}/100</b> · faveurs en réserve : <b>${P.favors}</b></p>`,choices:[
  {l:'🤝 Cultiver les puissants',sub:'500 k€ · +influence, +faveur',dis:S.cash<5e5,f:()=>{S.cash-=5e5;S.pol.inf=clamp(S.pol.inf+6);P.favors++;return 'Dîners, galas, cercles fermés : tu te constitues un réseau de gens qui te doivent quelque chose.'}},
  {l:'📜 Obtenir un contrat public',sub:'Influence ≥ 35 · gros revenus pour ta banque',dis:inf()<35||!S.bank,f:()=>{if(P.favors<1)return 'Il te faut une faveur en réserve (cultive les puissants).';P.favors--;const g=Math.max(5e6,S.bank.clients*50);S.bank.cash+=g;mod({heat:4});return `📜 L’État te confie un marché public : +${fmt(g)} pour ta banque.`}},
  {l:'⚖️ Étouffer une enquête',sub:'Influence ≥ 50 · −soupçons, mais cynique',dis:inf()<50,f:()=>{if(P.favors<1)return 'Il te faut une faveur en réserve.';P.favors--;mod({heat:-25});P.sincere=clamp(P.sincere-12);return 'Un coup de fil au bon ministre, et le dossier se perd dans un tiroir.'}},
  {l:'🏷️ Acheter une distinction',sub:'2 M€ + influence ≥ 40 · risqué',dis:S.cash<2e6||inf()<40,f:()=>{S.cash-=2e6;P.sincere=clamp(P.sincere-15);const avail=Object.keys(AWARDS).filter(k=>!P.awards.includes(k)&&k!=='nobel');if(!avail.length)return 'Tu as déjà tout.';if(Math.random()<0.7){grantAward(pick(avail));return 'Quelques dons « bien placés » et te voilà décoré. Personne n’a rien vu… pour l’instant.'}mod({rep:-10,heat:8});stat('philScandal');return '❌ Un journaliste révèle que ta médaille est achetée. Humiliation publique.'}},
  {l:'Fermer'}]})}});
 ['philFound','philDon','philProj','philInflu'].forEach(x=>FREE_ACTS.add(x))}
// ---- Section UI ----
function philSection(){const P=S.phil;return sec('e_phil',`🤝 Philanthropie · legs ${philScore()} pts`,()=>{
 let h=`<div class="card"><div class="grid2"><div><span>Total donné</span><br><b>${fmt(P.given)}</b></div><div><span>Titre</span><br><b>${philTitle()}</b></div><div><span>Score de legs</span><br><b>${philScore()}</b></div><div><span>Sincérité</span><br><b class="${P.sincere<35?'down':P.sincere>65?'up':''}">${Math.round(P.sincere)}/100</b></div></div><div class="bar" style="margin-top:6px"><i style="width:${clamp(P.sincere)}%;background:${P.sincere<35?'var(--red)':'#6fcf79'}"></i></div><p class="muted">${P.sincere>65?'Un mécène sincère, respecté pour ses convictions.':P.sincere<35?'On te soupçonne de n’acheter que ton image.':'Entre conviction et calcul, ton image reste ambiguë.'}</p></div>`;
 if(!P.found)h+=abtn('philFound','🏛️ Créer ta fondation','1 M€ · rend tes dons déductibles');else h+=`<p class="muted">🏛️ <b>${esc(P.foundName)}</b> · dons déductibles à 66 %</p>`;
 h+=abtn('philDon','❤️ Faire un don','Soutiens une cause — discrètement ou sous les projecteurs');
 h+=fbtn('philProj','🏗️ Bâtir pour la postérité','Hôpital, université, musée… à ton nom');
 h+=fbtn('philInflu','🎩 Monnayer ton influence','Contrats publics, lois, enquêtes étouffées, distinctions');
 if(P.awards.length)h+=`<p style="margin-top:8px"><b>🏅 Tes distinctions</b></p>`+P.awards.map(k=>`<div class="stock"><div class="nm"><b>${AWARDS[k][0]}</b></div></div>`).join('');
 if(P.projects.length)h+=`<p style="margin-top:8px"><b>🏛️ Ton héritage bâti</b></p>`+P.projects.map(p=>`<div class="stock"><div class="nm"><b>${PROJ[p.k].e} ${esc(p.n)} ${esc(S.family.sur)}</b><small>inauguré en ${p.y}</small></div></div>`).join('');
 return h})}
