// ================= ÉPOQUES ENRICHIES (timeline cohérente, infinie) =================
// Nouvelles époques ajoutées au pool existant (ERAS, dans world.js)
const ERA_EXTRA=[
 {k:'ia_boom',n:'🚀 L’âge d’or de l’IA',d:'Les IA dopent toute l’économie, les valeurs tech explosent.',sec:{tech:0.02,banque:0.004},types:{neo:1.4,affaires:1.2},g:0.006},
 {k:'ia_bust',n:'🫧 L’hiver de l’IA',d:'La bulle a éclaté : la tech dégringole, prudence générale.',sec:{tech:-0.012,luxe:-0.004},types:{neo:0.85,detail:1.05},g:-0.005},
 {k:'fusion',n:'⚡ L’ère de l’énergie libre',d:'La fusion nucléaire rend l’énergie quasi gratuite.',sec:{energie:-0.02,petrole:-0.025,tech:0.01,transport:0.008},types:{verte:1.3,affaires:1.2},g:0.006},
 {k:'bio',n:'🧬 La révolution biotech',d:'Thérapies géniques et longévité bouleversent la santé.',sec:{sante:0.02,tech:0.006},types:{privee:1.2,affaires:1.15},g:0.004},
 {k:'robo',n:'🤖 L’âge des robots',d:'L’automatisation remplace des millions d’emplois.',sec:{tech:0.012,transport:0.008,luxe:0.004},types:{neo:1.1,affaires:1.2},g:0.002,u:0.02},
 {k:'meta',n:'🕶️ L’ère du métavers',d:'La vie bascule dans des mondes virtuels et des actifs numériques.',sec:{tech:0.014,crypto:0.02,luxe:0.006},types:{crypto:1.5,influ:1.4,neo:1.2},g:0.003},
 {k:'longevity',n:'⏳ L’ère de la longévité',d:'On vit 120 ans : l’épargne et la santé sont rois.',sec:{sante:0.014,immo:0.004,oblig:0.003},types:{mutualiste:1.2,privee:1.25},g:-0.001},
 {k:'eau',n:'💧 La grande crise de l’eau',d:'Les ressources se raréfient, les matières premières flambent.',sec:{ble:0.02,energie:0.01,luxe:-0.008,immo:-0.004},types:{mutualiste:1.1},g:-0.004,infl:0.003},
 {k:'reconstruction',n:'🏗️ La grande reconstruction',d:'Après la crise, relance massive : BTP et infrastructures.',sec:{immo:0.012,energie:0.006,tech:0.004},types:{detail:1.1,mutualiste:1.15},g:0.007},
 {k:'multipolaire',n:'🌐 Le monde multipolaire',d:'Plusieurs blocs rivaux : relocalisation et paradis fiscaux prospèrent.',sec:{defense:0.01,energie:0.006,luxe:-0.004},types:{offshore:1.4,discrete:1.3,affaires:1.1},g:-0.002}];
(function(){if(typeof ERAS!=='undefined'){const have=new Set(ERAS.map(e=>e.k));ERA_EXTRA.forEach(e=>{if(!have.has(e.k))ERAS.push(e)})}})();
// Transitions cohérentes : chaque époque mène naturellement à certaines autres
const ERA_NEXT={
 ia:['ia_boom','quant','meta'],ia_boom:['ia_bust','robo','quant'],ia_bust:['stag','reconstruction','vert'],
 crypto:['infl','froide','meta'],vert:['fusion','demo','espace'],fusion:['espace','folles','quant'],
 stag:['reconstruction','infl','vert'],infl:['stag','froide','folles'],espace:['folles','multipolaire','quant'],
 froide:['multipolaire','infl','reconstruction'],folles:['stag','infl','crypto'],quant:['ia_boom','bio','espace'],
 demo:['longevity','bio','stag'],bio:['longevity','vert','demo'],robo:['ia_bust','folles','demo'],
 meta:['ia_bust','crypto','folles'],longevity:['demo','bio','stag'],eau:['vert','reconstruction','froide'],
 reconstruction:['folles','vert','ia_boom'],multipolaire:['froide','reconstruction','infl']};
function nextEra(curK){const opts=(ERA_NEXT[curK]||[]).filter(k=>ERAS.some(e=>e.k===k));const pool=opts.length?opts:ERAS.map(e=>e.k).filter(k=>k!==curK);const k=pick(pool);return ERAS.find(e=>e.k===k)||ERAS[0]}
// Technos/banques qui apparaissent avec l’époque
const ERA_TECH={ia_boom:['NeuralBank','neo'],crypto:['BitVault','neo'],meta:['MetaBank','neo'],quant:['Qubit Finance','neo'],espace:['Orbital Bank','neo'],bio:['GenomaBank','neo'],robo:['AutoBank','neo'],fusion:['Fusion Capital','aff'],longevity:['EverBank','neo'],vert:['GreenLeaf Bank','neo'],reconstruction:['BâtiBanque','reg']};
function spawnEraTech(k,imp){const t=ERA_TECH[k];if(!t)return;const n=t[0];if(S.rivals.some(r=>r.n===n)||(S.bnUsed&&S.bnUsed.includes(n)))return;
 const r={id:uid(),n,t:t[1],cap:R(3e8,2e9),clients:RI(80000,500000),rate:0.02,branches:0,ceo:(typeof ceoFor==='function'?ceoFor('fr'):'?'),h:[],ev:'née de la nouvelle époque',born:S.week};
 S.rivals.push(r);if(S.bnUsed)S.bnUsed.push(n);if(typeof wnews==='function')wnews(`${n} se lance, portée par la nouvelle époque`);if(imp)imp.push(`🆕 ${n} émerge avec l’époque.`)}
// Événements typiques par époque
const ERA_EV={
 ia_boom:['🤖 Une IA gère seule un fonds et bat tous les records.','💻 Ta banque automatise ses services : coûts en baisse.'],
 ia_bust:['🫧 Faillites en série de start-up d’IA.','📉 Les investisseurs fuient la tech.'],
 crypto:['🪙 Un memecoin fait des millionnaires du jour au lendemain.','🏦 Une banque crypto s’effondre en 48 h.'],
 meta:['🕶️ Une parcelle virtuelle se vend plus cher qu’un immeuble.','🎮 Les banques ouvrent des agences dans le métavers.'],
 vert:['🌱 Taxe carbone renforcée sur les énergies fossiles.','☀️ Boom du solaire : les factures s’effondrent.'],
 fusion:['⚡ Première centrale à fusion raccordée au réseau.','🛢️ Le pétrole devient presque sans valeur.'],
 espace:['🚀 Un astéroïde minier rapporte des milliards.','🛰️ Les télécoms spatiales explosent.'],
 froide:['🧊 Nouvelles sanctions entre grandes puissances.','🛡️ Budgets militaires record.'],
 folles:['💎 Fêtes somptueuses : le luxe flambe.','🥂 Les fortunes s’étalent sans complexe.'],
 infl:['🔥 L’inflation ronge l’épargne des ménages.','💶 La BCE relève brutalement ses taux.'],
 stag:['🐌 Croissance atone, les ménages serrent les cordons.','🏦 Les dépôts stagnent.'],
 bio:['🧬 Une thérapie génique guérit une maladie incurable.','💊 Les biotechs s’envolent en Bourse.'],
 robo:['🤖 Des usines 100 % robotisées ferment des sites.','😟 Le chômage technologique inquiète.'],
 longevity:['⏳ L’espérance de vie atteint 100 ans en moyenne.','👵 Les retraites explosent les budgets.'],
 eau:['💧 Rationnement de l’eau dans plusieurs régions.','🌾 Flambée des prix agricoles.'],
 reconstruction:['🏗️ Plan de relance massif dans les infrastructures.','🏢 Le BTP tourne à plein régime.'],
 multipolaire:['🌐 Relocalisation des usines stratégiques.','🏝️ Les paradis fiscaux prospèrent.'],
 quant:['⚛️ Un ordinateur quantique casse un chiffrement bancaire.','🔐 Course à la cryptographie post-quantique.'],
 demo:['👶 Natalité en berne : l’économie ralentit.','🏥 La santé devient le premier poste de dépense.']};
function ensureEras(o){if(o.eraLog)return;const y=new Date((typeof T0==='function'?T0():Date.UTC((o.y0||2026),0,5))+(o.era?o.era.since:0)*7*864e5).getUTCFullYear();o.eraLog=[{k:o.era?o.era.k:'ia',y}]}
function onEraChange(k,imp){ensureEras(S);const y=curDate().getUTCFullYear();if(S.eraLog[S.eraLog.length-1]&&S.eraLog[S.eraLog.length-1].k===k)return;S.eraLog.push({k,y});if(S.eraLog.length>40)S.eraLog.shift();spawnEraTech(k,imp)}
function eraMonth(imp){if(!S.era)return;ensureEras(S);
 // enregistrer un changement d’époque survenu ailleurs (worldMonth/blackSwan)
 const last=S.eraLog[S.eraLog.length-1];if(!last||last.k!==S.era.k)onEraChange(S.era.k,imp);
 // événement typique de l’époque
 const pool=ERA_EV[S.era.k];if(pool&&Math.random()<0.05){const t=pick(pool);pushNews(t);head&&head(t,2);imp.push('🗞️ '+t)}}
// ---- Frise des époques ----
function eraFrise(){if(!S.eraLog||!S.eraLog.length)return '';const arr=S.eraLog.slice(-12);
 return `<p style="margin-top:8px"><b>🕰️ Les époques que tu as traversées</b></p><div class="frise">${arr.map((e,i)=>{const E=ERAS.find(x=>x.k===e.k)||{n:e.k};const ic=(E.n||'').split(' ')[0];const nm=(E.n||'').replace(/^\S+ /,'');return `<div class="fri ${i===arr.length-1?'on':''}"><div class="fy">${e.y}</div><div class="fic">${ic}</div><div class="fn">${esc(nm)}</div></div>`}).join('')}</div>`}
// injecter la frise dans la section Économie
(function(){if(typeof ecoSection==='function'){const _e=ecoSection;ecoSection=function(){const html=_e();return html.replace('</details>',eraFrise()+'</details>')}}})();
// CSS de la frise
(function(){if(typeof document==='undefined')return;const st=document.createElement('style');st.textContent=`
.frise{display:flex;gap:6px;overflow-x:auto;padding:4px 0;scrollbar-width:none}.frise::-webkit-scrollbar{display:none}
.fri{flex:0 0 auto;min-width:68px;text-align:center;background:var(--card2,rgba(0,0,0,.15));border:1px solid var(--line);border-radius:10px;padding:6px 4px}
.fri.on{border-color:var(--gold);background:rgba(216,180,90,.12)}
.fri .fy{font:700 11px Inter,sans-serif;color:var(--mut)}.fri .fic{font-size:20px;margin:1px 0}.fri .fn{font-size:10px;color:var(--mut);line-height:1.1}`;document.head.appendChild(st)})();
