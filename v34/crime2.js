// ========= PÈGRE FINANCIÈRE : blanchiment, cybercrime, espionnage, personnages =========
function ensureCrime2(o){const C=o.crime;if(!C)return;C.dirty??=0;C.circuits??=[];C.standing??=0;C.crew??=null;C.fixer??=null;C.cop??=null;C.cartels??=[];C.dossiers??=[];if(C.mafia&&!C.mafia.boss)C.mafia.boss=personName(pick(['mx','it','ru','fr']))}
function stand(x){S.crime.standing=clamp((S.crime.standing||0)+x,0,100)}
function standRank(){const s=S.crime.standing||0;return s>=80?'Légende du crime en col blanc':s>=55?'Financier respecté de la pègre':s>=30?'Partenaire de confiance':s>=10?'Petite main':'Inconnu au bataillon'}
// ---- Argent sale : alimenté par les coups, à blanchir ----
function dirtyGain(x){S.crime.dirty+=x}
// quand un coup rapporte, une part devient "sale" (non dépensable tant que non blanchie)
function splitDirty(gain,share){const d=Math.round(gain*share);S.cash-=d;dirtyGain(d);return d}
const CIRC={
 casino:{n:'Casino & salles de jeux',e:'🎰',cost:3e6,cap:8e5,loss:0.12,heat:2},
 offshore:{n:'Sociétés-écrans offshore',e:'🏝️',cost:5e6,cap:2e6,loss:0.08,heat:3},
 crypto:{n:'Mixeur de cryptomonnaies',e:'🪙',cost:4e6,cap:1.5e6,loss:0.1,heat:4},
 immo:{n:'Immobilier de prestige',e:'🏛️',cost:8e6,cap:1.2e6,loss:0.05,heat:1},
 art:{n:'Galerie d’art & ports francs',e:'🖼️',cost:6e6,cap:9e5,loss:0.07,heat:1}};
function launderCap(){let c=S.crime.circuits.reduce((s,k)=>s+CIRC[k].cap,0);if(S.crime.fixer)c*=1+S.crime.fixer.skill/150;return Math.round(c)}
function crime2Month(imp){const C=S.crime;if(!C)return;
 // blanchiment automatique
 if(C.dirty>0&&C.circuits.length){const cap=launderCap(),amt=Math.min(C.dirty,cap);const loss=amt*(C.circuits.reduce((s,k)=>s+CIRC[k].loss,0)/C.circuits.length);C.dirty-=amt;S.cash+=amt-loss;S.inc+=(amt-loss)*0.2;const h=C.circuits.reduce((s,k)=>s+CIRC[k].heat,0);mod({heat:h*0.4});addEvid(h*0.3)}
 // bras droit
 if(C.fixer){C.fixer.loy=clamp(C.fixer.loy-0.4);if(C.fixer.loy<22&&Math.random()<0.12){fixerBetray(imp)}}
 // juge/flic sur ta trace
 copMonth(imp);
 // cartels rivaux
 if(C.cartels.length&&Math.random()<0.04)cartelEvent(imp);
 // standing décroît doucement si inactif
 if(Math.random()<0.1)stand(-0.5)}
// ---- Le bras droit (fixer financier) ----
function recruitFixerModal(){const C=S.crime;if(C.fixer)return {title:'🤵 Ton bras droit',text:`<p><b>${esc(C.fixer.n)}</b> — ${C.fixer.role}. Talent ${C.fixer.skill}/100 · loyauté ${Math.round(C.fixer.loy)}/100.</p><p class="muted">Il réduit les preuves laissées par tes coups et augmente ta capacité de blanchiment. Paie-le bien, sinon il parlera.</p>`,choices:[{l:'💵 Augmenter sa paie (+loyauté)',sub:'200 k€',dis:S.cash<2e5,f:()=>{S.cash-=2e5;C.fixer.loy=clamp(C.fixer.loy+25);return `${C.fixer.n} apprécie le geste.`}},{l:'🔪 Te débarrasser de lui',sub:'Risqué : il en sait trop',f:()=>{if(Math.random()<0.5){addEvid(20,0);mod({heat:10});C.fixer=null;return 'Il disparaît… mais laisse des documents compromettants à un notaire. +20 preuves.'}C.fixer=null;return 'Tu règles le problème proprement. Personne ne posera de questions.'}},{l:'Fermer'}]};
 const cands=[['Un ex-inspecteur des impôts reconverti',' Fiscaliste',RI(70,90),6e5],['Un avocat d’affaires sans scrupules','Avocat',RI(60,85),4e5],['Un ancien banquier suisse','Gestionnaire',RI(65,88),5e5],['Un comptable surdoué','Comptable',RI(55,80),3e5]];
 return {title:'🤵 Recruter un bras droit',text:'<p>Un homme de confiance qui gère le sale boulot financier : il efface des traces et fait tourner tes circuits.</p>',choices:cands.map(c=>({l:c[0],sub:`${c[1]} · talent ${c[2]} · ${fmt(c[3])}/an`,dis:S.cash<c[3],f:()=>{S.cash-=c[3];C.fixer={n:personName('fr'),role:c[1],skill:c[2],loy:70,sal:c[3]};stat('fixer');return `${C.fixer.n} rejoint ton organisation comme ${c[1].toLowerCase()}.`}})).concat([{l:'Annuler'}])}}
function fixerEvidMult(){const f=S.crime.fixer;return f?clamp(1-f.skill/220-0.1,0.5,1):1}
function fixerBetray(imp){const f=S.crime.fixer;S.crime.fixer=null;S.crime.wit.push({id:uid(),n:f.n,role:'ton ex-bras droit',know:RI(18,30),loy:0});addEvid(25,0);S.crime.stage=Math.max(S.crime.stage,2);mod({heat:12});stat('betrayed');imp.push(`🗣️ <b>${esc(f.n)}, ton bras droit, t’a trahi !</b> Il livre tout aux enquêteurs (+25 preuves).`);pushNews(`L’ancien bras droit de ${S.name} ${S.family.sur} balance tout`)}
// ---- Le juge / flic sur ta trace ----
function copMonth(imp){const C=S.crime;if(!C.cop){if((S.heat>35||C.evid>30)&&Math.random()<0.25){C.cop={n:personName('fr'),title:pick(['juge d’instruction','procureure du PNF','commandant de la brigade financière']),zeal:RI(35,55),bribe:0};imp.push(`🕵️ <b>${C.cop.title==='juge d’instruction'?'Le':'La'} ${C.cop.title} ${esc(C.cop.n)}</b> a ouvert un dossier à ton nom. Il/elle ne te lâchera plus.`)}return}
 const cop=C.cop;cop.zeal=clamp(cop.zeal+(S.heat>40?1.5:-0.5)+(C.evid>50?1:0)-(cop.bribe?2:0));
 if(cop.zeal<15&&Math.random()<0.2){imp.push(`😌 ${esc(cop.n)} abandonne l’enquête, faute d’éléments.`);C.cop=null}}
function copFactor(){const cop=S.crime.cop;if(!cop)return 1;return clamp(0.6+cop.zeal/80,0.6,2)}
function copModal(){const cop=S.crime.cop;if(!cop)return null;return {title:`🕵️ ${esc(cop.n)}`,text:`<p><b>${cop.title}</b> · acharnement ${Math.round(cop.zeal)}/100.</p><p class="muted">Plus son acharnement est haut, plus vite l’enquête avance contre toi.</p>`,choices:[
  {l:'💰 Tenter de le/la corrompre',sub:'2 M€ · risqué : certains sont incorruptibles',dis:S.cash<2e6,f:()=>{S.cash-=2e6;if(Math.random()<0.55){cop.bribe=1;cop.zeal=clamp(cop.zeal-30);return `${cop.n} accepte l’enveloppe et lève le pied.`}addEvid(25,0);mod({heat:15});return `${cop.n} refuse et ajoute la corruption au dossier ! +25 preuves.`}},
  {l:'📸 Chercher un dossier compromettant',sub:'Avec ton réseau d’espionnage',dis:!S.crime.dossiers.length&&!(S.crime.standing>40),f:()=>{if(Math.random()<0.6){cop.zeal=clamp(cop.zeal-40);return `Tu trouves de quoi faire chanter ${cop.n}. Soudain, l’enquête ralentit.`}return 'Rien à se mettre sous la dent : ce magistrat est irréprochable.'}},
  {l:'🕴️ Demander au parrain de s’en occuper',sub:'Nécessite un réseau mafieux',dis:!S.crime.mafia||S.crime.mafia.rel<55,f:()=>{S.crime.mafia.rel=clamp(S.crime.mafia.rel-25);cop.zeal=clamp(cop.zeal-50);mod({heat:5});return `Après une "visite", ${cop.n} demande sa mutation. Le parrain a réglé ça.`}},
  {l:'Laisser courir'}]}}
// ---- Cartels rivaux (clients mafieux multiples) ----
const CARTELS=[['le cartel de Sinaloa','🇲🇽'],['la ’Ndrangheta','🇮🇹'],['la Bratva de Saint-Pétersbourg','🇷🇺'],['le clan Zemmouri','🇩🇿'],['les triades de Hong Kong','🇭🇰'],['le cartel de Medellín','🇨🇴']];
function newCartelModal(){const C=S.crime;const taken=C.cartels.map(c=>c.n).concat(C.mafia?[C.mafia.n]:[]);const av=CARTELS.filter(c=>!taken.includes(c[0]));if(!av.length)return {title:'🕴️ Nouveaux clients',text:'<p>Tu banques déjà pour toutes les organisations de la place.</p>',choices:[{l:'Fermer'}]};
 return {title:'🕴️ Prendre un nouveau cartel comme client',text:`<p>Chaque organisation rapporte gros… mais multiplie les risques et les demandes. Les cartels rivaux n’aiment pas partager leur banquier.</p><p class="muted">Réputation criminelle : <b>${Math.round(C.standing)}/100</b> — ${standRank()}.</p>`,choices:av.slice(0,3).map(c=>{const fee=Math.max(1.5e5,netWorth()*0.004);return {l:`${c[1]} ${c[0]}`,sub:`${fmt(fee)}/mois${C.standing<25?' · demande une réputation établie':''}`,dis:C.standing<10&&C.cartels.length>0,f:()=>{C.cartels.push({n:c[0],f:c[1],fee,rel:55});if(!C.mafia)C.mafia={n:c[0],f:c[1],fee,rel:55,boss:personName(pick(['mx','it','ru','fr']))};stat('cartel');stand(5);mod({heat:8});return `Tu deviens le banquier de ${c[0]}. Les commissions pleuvent, la pression aussi.`}}}).concat([{l:'Annuler'}])}}
function cartelEvent(imp){const C=S.crime,a=pick(C.cartels);if(Math.random()<0.5&&C.cartels.length>1){const b=C.cartels.find(x=>x!==a);openModal({title:'⚔️ Guerre entre tes clients',text:`<p>${esc(a.n)} et ${esc(b.n)} se font la guerre. Chacun exige que tu coupes les fonds de l’autre.</p>`,choices:[
  {l:`Soutenir ${esc(a.n)}`,f:()=>{a.rel=clamp(a.rel+20);C.cartels=C.cartels.filter(x=>x!==b);addEnemy(b.n,'un cartel que tu as lâché',85,80);mod({heat:6});return `Tu lâches ${b.n}. ${a.n} te récompense, mais tu t’es fait un ennemi mortel.`}},
  {l:'🤝 Tenter une médiation',sub:'Risqué',f:()=>{if(Math.random()<0.4){stand(10);return 'Contre toute attente, tu réconcilies les deux familles. Ta réputation explose.';}a.rel-=20;b.rel-=20;mod({heat:10,stress:15});return 'La médiation tourne mal. Les deux camps te soupçonnent de double jeu.'}}]})}
 else openModal(mafiaDemand(a))}
// ---- Cybercrime : équipe de hackers ----
function crewModal(){const C=S.crime;if(C.crew)return {title:'💻 Ton équipe de hackers',text:`<p>Collectif « ${esc(C.crew.n)} » · compétence ${C.crew.skill}/100 · ${C.crew.size} membres.</p><p class="muted">Une meilleure équipe réussit de plus gros coups et se fait moins repérer.</p>`,choices:[{l:'⬆️ Améliorer l’équipe',sub:'1 M€ · +compétence',dis:S.cash<1e6,f:()=>{S.cash-=1e6;C.crew.skill=clamp(C.crew.skill+12);C.crew.size++;return `Deux nouveaux cracks rejoignent « ${C.crew.n} ».`}},{l:'🧨 Dissoudre l’équipe',f:()=>{if(Math.random()<0.4){addEvid(15,0.4);imp2('Un membre dépité te dénonce (+15 preuves).')}C.crew=null;return 'Tu dissous le collectif.'}},{l:'Fermer'}]};
 return {title:'💻 Monter une équipe de hackers',text:'<p>Un collectif clandestin qui frappe les banques rivales : vol de données, rançongiciels, détournements.</p>',choices:[{l:'Recruter un collectif (800 k€)',dis:S.cash<8e5,f:()=>{S.cash-=8e5;C.crew={n:pick(['DarkVault','ZeroDay','LaMatrice','GhostWire','Les Fantômes']),skill:RI(45,65),size:3};stat('crew');return `Le collectif « ${C.crew.n} » est à tes ordres.`}},{l:'Annuler'}]}}
function crewBonus(){const c=S.crime.crew;return c?c.skill/100:0}
function imp2(t){/* file dans l'inbox via toast si hors sim */if(typeof toast==='function')toast(t)}
// ---- Espionnage : dossiers compromettants ----
function dossierAct(){const C=S.crime;if(!spend())return;const targets=(S.npcs||[]).concat(S.rivals.slice(0,6).map(r=>({n:r.ceo||('la direction de '+r.n),r:'biz',rival:r})));if(!targets.length)return 'Personne à espionner.';const t=pick(targets);if(Math.random()<0.6+crewBonus()*0.2){C.dossiers.push({n:t.n,w:S.week});addEvid(4,0.2);mod({heat:3});stand(2);return `📸 Tu réunis un dossier compromettant sur ${esc(t.n)}. Utile pour faire pression le moment venu.`}addEvid(8,0.3);mod({heat:6});return `❌ Ton espion se fait griller en surveillant ${esc(t.n)}. +preuves.`}
// ---- Enrichir les coups existants : part d'argent sale + équipe ----
function registerCrime2Acts(){Object.assign(ACT,{
 blanchiment(){openModal(launderModal())},
 launderManual(){const C=S.crime;if(C.dirty<=0)return 'Tu n’as pas d’argent sale à blanchir.';if(!C.circuits.length)return 'Monte d’abord un circuit de blanchiment.';const cap=launderCap(),amt=Math.min(C.dirty,cap);const loss=amt*0.1;C.dirty-=amt;S.cash+=amt-loss;addEvid(3);mod({heat:2});return `🧼 Tu blanchis ${fmt(amt)} (perte ${fmt(loss)}).`},
 fixer(){openModal(recruitFixerModal())},
 crew(){openModal(crewModal())},
 cop(){const m=copModal();if(m)openModal(m);else return 'Aucun enquêteur n’est à tes trousses pour l’instant.'},
 newCartel(){openModal(newCartelModal())},
 dossier(){return dossierAct()}});
 ['blanchiment','launderManual','fixer','crew','cop','newCartel'].forEach(x=>FREE_ACTS.add(x));HOURS.dossier=10;
 // la pègre nourrit l'argent sale : on détourne une part des gains des coups vers "dirty"
 ['mafiaWash','hackData','ransom','cryptoHeist','ponziOut'].forEach(k=>{const f=ACT[k];if(!f||f._d2)return;ACT[k]=function(...a){const c0=S.cash,r=f.apply(this,a);const g=S.cash-c0;if(g>0)splitDirty(g,0.5);return r};ACT[k]._d2=1});
 // bonus équipe sur les cyber-coups : re-wrap ransom/heist pour tenir compte de crewBonus déjà géré via taux de réussite si besoin
}
function launderModal(){const C=S.crime;const owned=C.circuits;return {title:'🧼 Circuits de blanchiment',rt:'Blanchiment',text:`<p>Argent sale à blanchir : <b>${fmt(C.dirty)}</b> · capacité ${fmt(launderCap())}/mois.</p><p class="muted">L’argent sale ne se dépense pas tant qu’il n’est pas blanchi. Chaque circuit prend une commission et attire l’attention.</p>`,choices:Object.entries(CIRC).filter(([k])=>!owned.includes(k)).map(([k,c])=>({l:`${c.e} ${c.n}`,sub:`${fmt(c.cost)} · capacité ${fmt(c.cap)}/mois · perte ${pc(c.loss)}`,dis:S.cash<c.cost,f:()=>{S.cash-=c.cost;C.circuits.push(k);stat('circuit');return `${c.e} ${c.n} : circuit ouvert.`}})).concat(C.dirty>0&&owned.length?[{l:'🧼 Blanchir maintenant',f:()=>ACT.launderManual()}]:[],[{l:'Fermer'}])}}
// ---- Section UI enrichie ----
function crime2Section(){const C=S.crime;return sec('g_empire','👑 Empire criminel',()=>{
 let h=`<div class="card"><h3>👑 Ta pègre financière</h3><div class="grid2"><div><span>Réputation criminelle</span><br><b>${Math.round(C.standing)}/100</b></div><div><span>Rang</span><br><b>${standRank()}</b></div><div><span>💵 Argent sale</span><br><b class="${C.dirty>0?'down':''}">${fmt(C.dirty)}</b></div><div><span>Clients mafieux</span><br><b>${C.cartels.length||(C.mafia?1:0)}</b></div></div>${C.dirty>0&&!C.circuits.length?'<p class="warn">⚠️ Ton argent sale n’est pas blanchissable : monte un circuit, sinon il ne vaut rien de dépensable.</p>':''}</div>`;
 h+=abtn('dossier','📸 Monter un dossier compromettant','Espionne une personnalité ou une banque rivale');
 h+=fbtn('blanchiment','🧼 Circuits de blanchiment',`${C.circuits.length} circuit(s) · capacité ${fmt(launderCap())}/mois`);
 h+=fbtn('fixer',C.fixer?`🤵 Ton bras droit : ${esc(C.fixer.n)}`:'🤵 Recruter un bras droit',C.fixer?`Loyauté ${Math.round(C.fixer.loy)}/100`:'Il efface tes traces et gère tes circuits');
 h+=fbtn('crew',C.crew?`💻 Équipe : ${esc(C.crew.n)}`:'💻 Monter une équipe de hackers',C.crew?`Compétence ${C.crew.skill}/100`:'Pour frapper les banques rivales');
 h+=fbtn('newCartel','🕴️ Prendre un cartel comme client','Plus de clients = plus de revenus et de risques');
 if(C.cop)h+=fbtn('cop',`🕵️ ${esc(C.cop.n)} enquête sur toi`,`${C.cop.title} · acharnement ${Math.round(C.cop.zeal)}/100`);
 if(C.dossiers.length)h+=`<p class="muted" style="margin-top:6px">📁 ${C.dossiers.length} dossier(s) compromettant(s) en réserve.</p>`;
 if(C.cartels.length>1)h+=`<p style="margin-top:6px"><b>Tes clients :</b> ${C.cartels.map(c=>esc(c.f+' '+c.n)).join(' · ')}</p>`;
 return h})}
// netWorth inclut l'argent sale (ta fortune, mais non dépensable avant blanchiment)
const _nw2=window.netWorth;window.netWorth=function(){return _nw2()+(S&&S.crime&&S.crime.dirty?S.crime.dirty:0)};
// injecter la section dans la Zone grise (après le panneau crime existant)
const _gp2=window.grisPanel;window.grisPanel=function(){if(S.crime&&S.crime.fugitive)return _gp2();return _gp2()+crime2Section()};
