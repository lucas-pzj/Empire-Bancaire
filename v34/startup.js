// ================= FONDER SES PROPRES ENTREPRISES =================
const VSEC={
 resto:{t:'🍔 Restauration',m:0.08,g:0.3,vol:0.15,fail:0.12,prods:['Food truck','Restaurant concept','Franchise','Dark kitchen de livraison'],names:['Le Petit Creux','Burger Royal','Sushi Express','La Cantine Chic']},
 tech:{t:'📱 Appli / Tech',m:0.25,g:0.9,vol:0.4,fail:0.3,prods:['Appli mobile','Plateforme SaaS','IA générative','Marketplace'],names:['Zappy','Clic&Co','NeuroApp','Pixelo']},
 mode:{t:'👗 Mode',m:0.15,g:0.4,vol:0.3,fail:0.2,prods:['Collection capsule','Baskets en édition limitée','Ligne de luxe','Collab avec un rappeur'],names:['Maison Lou','Urban Coq','Atelier Nova']},
 media:{t:'🎙️ Média',m:0.12,g:0.5,vol:0.35,fail:0.25,prods:['Podcast','Chaîne YouTube','Magazine en ligne','Émission de télé'],names:['Le Mégaphone','Studio Bavard','Onde Libre']},
 sante:{t:'💊 Santé',m:0.2,g:0.5,vol:0.3,fail:0.3,prods:['Appli de bien-être','Compléments alimentaires','Téléconsultation','Dispositif médical'],names:['VitaPlus','Doc&Moi','Zen Santé']},
 ecom:{t:'📦 E-commerce',m:0.1,g:0.6,vol:0.25,fail:0.2,prods:['Boutique en ligne','Box par abonnement','Marque de cosmétiques','Produit viral TikTok'],names:['Colis Malin','BoxFrance','Pépite Shop']},
 energie:{t:'☀️ Énergie verte',m:0.18,g:0.4,vol:0.2,fail:0.15,prods:['Panneaux solaires','Bornes de recharge','Batteries domestiques','Éoliennes urbaines'],names:['SolArt','VoltVert','Brise Énergie']},
 jeux:{t:'🎮 Jeux vidéo',m:0.3,g:0.7,vol:0.5,fail:0.3,prods:['Jeu mobile','Jeu indé','Jeu AAA','Jeu en réalité virtuelle'],names:['Pixel Coq Studio','Manette d’Or','LudiFrance']},
 libre:{t:'✍️ Activité libre',m:0.15,g:0.5,vol:0.3,fail:0.2,prods:['Nouveau produit','Nouveau service','Offre premium','Version low-cost'],names:['Ma Boîte']}
};
const VPHASE=['💡 Idée (garage)','🚀 Startup','🏢 PME','🏙️ Grand groupe','🌍 Multinationale'];
const VPH_UP=[0,5e6,1e8,2e9];// CA pour passer de la phase 1→2, 2→3, 3→4
const VG=[0,0.6,0.3,0.15,0.08],VFIX=[1500,5000,30000,500000,5e6],VMULT=[0,8,4,3,2.5];
const MISES=[10000,100000,1e6,1e7,1e8];

function vMul(v){return (S.job?0.75:1.25)*(v.boost||1)}
function vVal(v){if(v.phase===0)return Math.max(0,v.cash)+v.invested*0.8;return Math.max(0,v.cash)+v.ca*VMULT[v.phase]*clamp(1+(v.m-0.12)*3,0.5,2.5)}
function venturesValue(){return (S.ventures||[]).reduce((s,v)=>s+vVal(v)*v.own,0)}
function vFixed(v){return VFIX[v.phase]*(0.6+v.q*0.8)*(v.phase<=1?1+v.invested/2e6:1)+v.sal}
function ensureVentures(o){o.ventures??=[];o.ventures.forEach(v=>{v.hist??=[];v.prods??=[];v.neg??=0;v.raised??={}})}

// ---- Création ----
function vFoundModal(){return {title:'🚀 Fonder une entreprise',text:'<p>Dans quel secteur te lances-tu ?</p>',choices:Object.entries(VSEC).map(([k,s])=>({l:s.t,sub:k==='libre'?'Tu inventes ton activité et tu règles prix, qualité et risque':`Marge ${pc(s.m,0)} · croissance ${s.g>=0.6?'forte':s.g>=0.4?'moyenne':'modérée'} · risque ${s.fail>=0.3?'élevé':s.fail>=0.2?'moyen':'faible'}`,f:()=>vFound2(k)})).concat([{l:'Annuler'}])}}
function vFound2(k){const s=VSEC[k];const lib=k==='libre';
 return {title:`${s.t}`,text:`<p>Nom de ton entreprise :</p><div style="display:flex;gap:6px;align-items:center"><input type="text" id="vname" style="flex:1" value="${esc(genName('v_'+k))}" maxlength="28">${diceBtn('vname','v_'+k)}</div>${lib?'<p>Ton activité (ex : « Croquettes bio pour chats ») :</p><input type="text" id="vdesc" value="" maxlength="50">':''}<p class="muted">Ensuite : la qualité${lib?', le prix et le risque':''}, puis ta mise de départ.</p>`,choices:[{l:'Continuer',f:()=>{const d={k,name:((($('#vname')||{}).value||'').trim()||pick(s.names)).slice(0,28),desc:lib?((($('#vdesc')||{}).value||'').trim()||'Activité mystère').slice(0,50):''};return vQuality(d)}},{l:'← Autre secteur',f:()=>vFoundModal()}]}}
function vQuality(d){return {title:'⭐ Qualité',text:'<p>Quel niveau de qualité vises-tu ?</p>',choices:[['Basique',0.3,'Pas cher à produire, les clients sont moins fidèles'],['Correcte',0.6,'Le bon compromis'],['Haut de gamme',0.9,'Coûte plus cher, mais les produits cartonnent plus souvent']].map(([l,q,s])=>({l,sub:s,f:()=>{d.q=q;return d.k==='libre'?vPrice(d):vMise(d)}}))}}
function vPrice(d){return {title:'🏷️ Prix',text:'<p>Ton positionnement prix ?</p>',choices:[['Low-cost',0.06,0.7,'Petite marge, croissance rapide'],['Milieu de gamme',0.15,0.5,'Équilibré'],['Premium',0.28,0.3,'Grosse marge, croissance plus lente']].map(([l,m,g,s])=>({l,sub:s,f:()=>{d.m=m;d.g=g;return vRisk(d)}}))}}
function vRisk(d){return {title:'🎲 Prise de risque',text:'<p>Quelle stratégie ?</p>',choices:[['Prudente',0.15,0.1,0.7,'Moins de surprises, croissance modérée'],['Équilibrée',0.3,0.2,1,'Un peu de tout'],['Audacieuse',0.5,0.35,1.6,'Tout ou rien : croissance folle ou faillite']].map(([l,vol,fail,gm,s])=>({l,sub:s,f:()=>{d.vol=vol;d.fail=fail;d.g=(d.g||0.5)*gm;return vMise(d)}}))}}
function vMise(d){return {title:'💰 Mise de départ',text:`<p>Combien mets-tu de ton argent perso (${fmt(S.cash)}) ? Plus tu mets, plus tu démarres fort… et plus tu dépenses chaque mois.</p>`,choices:MISES.map(a=>({l:fmt(a),sub:a<=1e5?'Petit lancement dans un garage':a<=1e6?'Une vraie équipe dès le départ':a<=1e7?'Lancement ambitieux':'Lancement de géant',dis:S.cash<a,f:()=>vCreate(d,a)})).concat([{l:'Annuler'}])}}
function vCreate(d,a){if(!spend('vfound'))return 'Pas assez de temps ce mois-ci (il faut 20 h).';const s=VSEC[d.k];S.cash-=a;
 const v={id:uid(),name:d.name,sec:d.k,desc:d.desc||'',q:d.q,m:d.m??s.m,g:d.g??s.g,vol:d.vol??s.vol,fail:d.fail??s.fail,phase:0,cash:a,invested:a,ca:0,own:1,sal:0,prods:[],hist:[],neg:0,raised:{},born:S.week,lastP:0,boost:1,gb:0};
 S.ventures.push(v);stat('ventures');mod({happy:6,stress:5});addLog(`Création de ${v.name}.`);
 return `🚀 <b>${esc(v.name)}</b> est née ! ${s.t}${v.desc?` — « ${esc(v.desc)} »`:''}.<br><br>💡 Étape suivante : <b>lance ton premier produit</b> pour trouver tes premiers clients (fiche de l’entreprise, onglet Empire). Ta trésorerie : ${fmt(a)}.`}

// ---- Mois ----
function ventureMonth(imp){if(!S.ventures||!S.ventures.length)return;const krach=S.market.regime==='krach';
 S.ventures.slice().forEach(v=>{
  if(v.phase>0){const g=(VG[v.phase]*v.g+v.gb)*vMul(v);v.ca*=Math.max(0.2,1+g/12+gauss()*v.vol/Math.sqrt(12)+(krach?-0.02:0))}
  let p=v.ca*v.m/12-vFixed(v);if(p>0)p*=DIF().biz*(1-0.25*DIF().tax);v.cash+=p;v.lastP=p;if(v.sal&&v.cash>0){S.cash+=v.sal;S.inc+=v.sal}
  v.hist.push(vVal(v));if(v.hist.length>60)v.hist.shift();
  if(v.phase>=1&&v.phase<4&&v.ca>=VPH_UP[v.phase])openModal(vPhaseModal(v.id));
  if(v.cash<0){v.neg++;if(v.neg===1)imp.push(`⚠️ ${esc(v.name)} n’a plus de trésorerie (${fmt(v.cash)}) ! Renfloue-la ou lève des fonds, sinon faillite dans 3 mois.`);
   if(v.neg>=3){S.ventures=S.ventures.filter(x=>x!==v);stat('vFail');mod({happy:-10,rep:-2});imp.push(`💥 <b>${esc(v.name)}</b> fait faillite. L’aventure s’arrête là.`);addLog(`Faillite de ${v.name}.`)}}
  else v.neg=0});
 if(S.ventures.length&&Math.random()<0.3)openModal(ventureEvent())}

// ---- Fiche ----
function ventureModal(id){const v=S.ventures.find(x=>x.id===id);if(!v)return null;const s=VSEC[v.sec],val=vVal(v);const nx=v.phase>=1&&v.phase<4?VPH_UP[v.phase]:null;
 return {title:`🚀 ${esc(v.name)}`,rt:v.name,text:`<p class="muted">${s.t}${v.desc?` — « ${esc(v.desc)} »`:''} · ${VPHASE[v.phase]}</p>${chartSVG(v.hist.length>1?v.hist:[val,val],300,90)}
 <div class="grid2" style="margin-top:6px"><div><span>Valeur</span><br><b>${fmt(val)}</b></div><div><span>Ta part</span><br><b>${pc(v.own,0)} (${fmt(val*v.own)})</b></div><div><span>Trésorerie</span><br><b class="${v.cash<0?'down':''}">${fmt(v.cash)}</b></div><div><span>Résultat du mois</span><br><b class="${v.lastP>=0?'up':'down'}">${fmt(v.lastP)}</b></div><div><span>Chiffre d’affaires</span><br><b>${fmt(v.ca)}/an</b></div><div><span>Charges fixes</span><br><b>${fmt(vFixed(v))}/mois</b></div><div><span>Marge</span><br><b>${pc(v.m)}</b></div><div><span>Qualité</span><br><b>${v.q>=0.8?'⭐⭐⭐':v.q>=0.5?'⭐⭐':'⭐'}</b></div></div>
 ${v.phase===0?'<p class="warn">Pas encore de clients : lance un produit pour démarrer !</p>':nx?`<p class="muted">Prochaine phase (${VPHASE[v.phase+1]}) à ${fmt(nx)} de CA/an</p><div class="bar"><i style="width:${Math.min(100,v.ca/nx*100)}%;background:var(--or)"></i></div>`:'<p class="muted">🌍 Sommet atteint : multinationale !</p>'}
 ${v.prods.length?`<p class="muted" style="margin-top:6px">Produits : ${v.prods.slice(-6).map(p=>`${p.r==='carton'?'🔥':p.r==='succes'?'✅':'❌'} ${esc(p.n)}`).join(' · ')}</p>`:''}
 <p class="muted">${S.job?'⚠️ Tu as un emploi à côté : ta startup grandit 25 % moins vite.':'💪 Tu es à plein temps dessus : +25 % de croissance.'}</p>`,
 choices:[{l:'🧪 Lancer un produit',sub:`⏱️ 15 h · ${usesLeft('vlaunch')}/3 ce mois-ci`,dis:!canDo('vlaunch')||v.cash<=0,f:()=>vLaunchModal(v.id)},
  {l:'💼 Lever des fonds',sub:`⏱️ 10 h · ${usesLeft('vraise')}/3`,dis:!canDo('vraise'),f:()=>vRaiseModal(v.id)},
  {l:'🛟 Injecter de l’argent',sub:`Ton cash : ${fmt(S.cash)}`,dis:S.cash<1000,f:()=>({title:'🛟 Injecter',text:`<p>Trésorerie de ${esc(v.name)} : ${fmt(v.cash)}</p>`,choices:[0.1,0.25,0.5].map(f=>({l:`${f*100} % de ton cash (${fmt(S.cash*f)})`,f:()=>{const a=S.cash*f;S.cash-=a;v.cash+=a;v.invested+=a;return ventureModal(v.id)}})).concat([{l:'Retour',f:()=>ventureModal(v.id)}])})},
  {l:'💶 Ton salaire de fondateur',sub:`Actuel : ${fmt(v.sal)}/mois`,f:()=>({title:'💶 Salaire',text:'<p>Payé chaque mois par l’entreprise (si elle a de la trésorerie).</p>',choices:[0,2000,5000,15000,50000,500000].map(x=>({l:`${fmt(x)}/mois`,f:()=>{v.sal=x;return ventureModal(v.id)}}))})},
  {l:'💸 Se verser un dividende',sub:'25 % de la trésorerie',dis:v.cash<=0||v.phase<2,f:()=>{const a=v.cash*0.25;v.cash-=a;S.cash+=a*v.own;S.inc+=a*v.own*0.3;return `Tu touches ${fmt(a*v.own)}.`}},
  {l:'✂️ Céder une branche (30 % du CA)',sub:`+${fmt(val*0.3*v.own)}`,dis:v.phase<2,f:()=>{S.cash+=val*0.3*v.own;v.ca*=0.7;stat('cession');return `Branche cédée : +${fmt(val*0.3*v.own)}.`}},
  {l:'🏷️ Revendre l’entreprise',sub:`≈ ${fmt(val*v.own*0.9)}`,dis:v.phase===0,f:()=>({title:'🏷️ Revendre ?',text:`<p>Vendre ${esc(v.name)} pour ${fmt(val*v.own*0.9)} ?</p>`,choices:[{l:'Oui',f:()=>{const p=val*v.own*0.9;S.cash+=p;S.inc+=p*0.2;S.ventures=S.ventures.filter(x=>x!==v);stat('vExit');if(p>=1e8)stat('vBigExit');return `Vendue ${fmt(p)} ! Belle sortie.`}},{l:'Non',f:()=>ventureModal(v.id)}]})},
  {l:'Fermer'}]}}

// ---- Produits ----
function vLaunchModal(id){const v=S.ventures.find(x=>x.id===id),s=VSEC[v.sec];const used=v.prods.map(p=>p.n);const names=s.prods.concat(s.prods.map(n=>n+' 2.0'));
 const nm=(v.sec==='libre'?['Nouveau produit','Nouveau service','Offre premium','Version low-cost']:names).filter(n=>!used.includes(n)).slice(0,4);
 return {title:'🧪 Lancer un produit',text:`<p>Trésorerie disponible : <b>${fmt(v.cash)}</b>. Plus le budget est gros, plus le succès rapporte (et plus le flop coûte).</p>`,choices:(nm.length?nm:['Nouvelle version']).map(n=>({l:n,f:()=>({title:`🧪 ${n}`,text:'<p>Quel budget de lancement ?</p>',choices:[0.1,0.3,0.6].map(f=>({l:`${f*100} % de la trésorerie (${fmt(Math.max(0,v.cash)*f)})`,sub:f===0.1?'Test discret':f===0.3?'Vraie campagne':'Tout miser dessus',f:()=>vLaunch(v,n,f)})).concat([{l:'Retour',f:()=>vLaunchModal(v.id)}])})})).concat([{l:'Retour',f:()=>ventureModal(v.id)}])}}
function vLaunch(v,n,f){if(!spend('vlaunch'))return 'Pas assez de temps ce mois-ci (il faut 15 h, 3 fois par mois max).';const b=Math.max(0,v.cash)*f;v.cash-=b;
 const sk=Math.min(150,S.skill),pFlop=clamp(v.fail+0.2-v.q*0.2-sk/500-(S.job?0:0.05),0.05,0.75),pCarton=0.12+v.q*0.12+(f>=0.6?0.05:0);const r=Math.random();let res,gain;
 const base=Math.max(b,Math.min(v.invested*0.05,2e6),20000);
 const sc=[1,1,0.5,0.25,0.15][v.phase];if(r<pFlop){res='flop';gain=0;mod({happy:-3})}else if(r<pFlop+pCarton){res='carton';gain=base*R(2,4)*sc;mod({rep:2,happy:6});stat('vCarton')}else{res='succes';gain=base*R(0.6,1.4)*sc}
 v.ca+=gain;v.prods.push({n,r:res,w:S.week});let t=res==='flop'?`❌ « ${n} » fait un flop. Budget perdu : ${fmt(b)}.`:res==='carton'?`🔥 « ${n} » CARTONNE ! +${fmt(gain)} de chiffre d’affaires annuel.`:`✅ « ${n} » marche bien : +${fmt(gain)} de chiffre d’affaires annuel.`;
 if(v.phase===0&&v.ca>0){v.phase=1;t+=`<br><br>🚀 ${esc(v.name)} a ses premiers clients : c’est officiellement une <b>startup</b> !`}
 return {title:'🧪 Résultat du lancement',text:`<p>${t}</p>`,choices:[{l:'Retour à l’entreprise',f:()=>ventureModal(v.id)},{l:'Fermer'}]}}

// ---- Levées de fonds ----
function vRaiseModal(id){const v=S.ventures.find(x=>x.id===id),val=Math.max(vVal(v),v.invested,50000);const ph=v.phase;
 const trac=clamp(0.25+v.q*0.25+Math.min(150,S.skill)/400+S.rep/500+(v.prods.some(p=>p.r==='carton')?0.15:0),0.05,0.9);
 const opts=[];
 if(ph<=1&&!v.raised.love)opts.push(['👪 Love money (famille et amis)',`≈ ${fmt(Math.min(100000,val*0.1))} contre 5 %`,0.85,Math.min(100000,val*0.1),0.05,'love']);
 const A=Math.min(500000,Math.max(50000,val*0.15)),VC=Math.max(300000,Math.min(val*0.25,v.ca*1.5+1e6)),SC=Math.min(val*0.2,v.ca*1.2);
 if(ph<=1&&!v.raised['angel'+ph])opts.push(['😇 Business angel',`≈ ${fmt(A)} contre 15 %`,trac,A,0.15,'angel']);
 if(ph<=2&&!v.raised.tv)opts.push(['📺 Passer dans « Qui veut être mon associé ? »',`Jusqu’à ${fmt(Math.max(200000,val*0.25))} contre 20 % · pub télé · risque d’humiliation`,clamp(trac+S.looks/400-0.1,0.05,0.85),Math.max(200000,val*0.25),0.2,'tv']);
 if(ph>=1&&ph<=2&&!v.raised['vc'+ph])opts.push(['🏦 Fonds de capital-risque (Partech)',`≈ ${fmt(VC)} contre 20 %`,clamp(trac+(v.ca>1e6?0.15:-0.1),0.05,0.9),VC,0.2,'vc']);
 if(ph>=2&&ph<=3&&!v.raised['c'+ph])opts.push(['🏛️ Grand fonds international (SoftBank)',`≈ ${fmt(SC)} contre 15 %`,clamp(trac+0.1,0.1,0.9),SC,0.15,'c']);
 if(ph>=3&&!v.listed)opts.push(['🔔 Introduction en bourse',`L’entreprise lève ${fmt(val*0.2)} et tu revends ${fmt(val*v.own*0.1)} de tes parts`,0.85,val*0.2,0.25,'ipo']);
 return {title:'💼 Lever des fonds',rt:'Levée de fonds',text:`<p>Valeur estimée : <b>${fmt(val)}</b> · ta part : ${pc(v.own,0)}. Chaque levée dilue ta part. Chaque type d’investisseur ne peut être sollicité qu’une fois par phase.</p>${opts.length?'':'<p class="warn">Aucun investisseur disponible pour l’instant : fais grandir l’entreprise jusqu’à la prochaine phase.</p>'}`,choices:(opts.length?opts:[]).map(([l,sub,ch,amt,pct,k])=>({l,sub:`${sub} · chances ≈ ${Math.round(ch*100)} %`,dis:v.own<pct+0.05,f:()=>{if(!spend('vraise'))return 'Pas assez de temps ce mois-ci (il faut 10 h).';
  if(k==='tv'){v.raised.tv=1;if(Math.random()<ch){const a=amt*R(0.5,1);v.cash+=a;v.own*=1-pct;v.ca=Math.max(v.ca,20000)*1.3;if(v.phase===0)v.phase=1;mod({rep:5});stat('vTV');return `📺 Les investisseurs se battent pour toi ! Tu lèves ${fmt(a)} et l’émission te fait une pub énorme (+30 % de CA).`}mod({rep:-2,happy:-6});stat('vTVfail');return '📺 « Pour toutes ces raisons… je suis sorti(e). » Les cinq investisseurs refusent. Le passage télé est gênant, mais on parle de toi.'}
  if(k==='ipo'){v.listed=true;v.cash+=amt;const cash=val*v.own*0.1;S.cash+=cash;S.inc+=cash*0.2;v.own*=0.75;mod({rep:8});stat('vIpo');pushNews(`${v.name} fait son entrée en bourse !`,'big');return `🔔 ${esc(v.name)} entre en bourse ! L’entreprise lève ${fmt(amt)} et tu encaisses ${fmt(cash)}.`}
  if(k==='love'){v.raised.love=1;S.family.parents.forEach(p=>p.rel=clamp(p.rel+5))}
  if(['angel','vc','c'].includes(k))v.raised[k+ph]=1;
  if(Math.random()<ch){v.cash+=amt;v.own*=1-pct;stat('vRaise');if(v.cash+amt>=0)v.neg=0;return `🤝 Levée réussie : +${fmt(amt)} dans la trésorerie. Ta part passe à ${pc(v.own,0)}.`}
  return 'Les investisseurs déclinent : « Revenez quand vous aurez plus de traction. » (Tu pourras retenter auprès d’autres investisseurs à la prochaine phase.)'}})).concat([{l:'Retour',f:()=>ventureModal(v.id)}])}}

// ---- Passages de phase ----
function vPhaseModal(id){const v=S.ventures.find(x=>x.id===id);if(!v||v.phase>=4||v.ca<VPH_UP[v.phase])return null;v.phase++;const ph=v.phase;mod({rep:2+ph,happy:8});stat('vPhase'+ph);
 const C={2:[['🧑‍💼 Recruter un vrai directeur général','+qualité, +charges',()=>{v.q=Math.min(1,v.q+0.15);return 'Un DG expérimenté structure l’entreprise.'}],['🇪🇺 S’étendre en Europe','+15 % de croissance/an',()=>{v.gb+=0.15;return 'Bureaux ouverts à Berlin, Madrid et Milan.'}],['💰 Rester rentable','+3 pts de marge',()=>{v.m+=0.03;return 'Tu privilégies les profits.'}]],
  3:[['🛒 Racheter un concurrent','−30 % de trésorerie, +40 % de CA',()=>{v.cash*=0.7;v.ca*=1.4;return 'Concurrent avalé !'}],['🌈 Diversifier les activités','Moins de risque, +5 % de croissance',()=>{v.vol*=0.7;v.gb+=0.05;return 'Nouveaux métiers lancés.'}],['🏭 Délocaliser la production','+4 pts de marge, −4 réputation',()=>{v.m+=0.04;mod({rep:-4});addEnemy('Le syndicat des salariés',`les syndicats de ${v.name}`,50,30);return 'Production délocalisée. Les syndicats sont furieux.'}]],
  4:[['🇺🇸 Conquérir l’Amérique','+15 % de croissance/an, plus de risque',()=>{v.gb+=0.15;v.vol*=1.3;return 'Lancement géant aux États-Unis.'}],['🇮🇪 Optimisation fiscale en Irlande','+5 pts de marge, +soupçons',()=>{v.m+=0.05;mod({heat:8});return 'Siège fiscal déplacé à Dublin.'}],['🌱 Devenir une entreprise à mission','+10 réputation, −2 pts de marge',()=>{v.m-=0.02;mod({rep:10});return 'Ton entreprise devient un modèle.'}]]}[ph];
 return {title:`${VPHASE[ph]} !`,rt:VPHASE[ph],text:`<p><b>${esc(v.name)}</b> dépasse ${fmt(VPH_UP[ph-1])} de chiffre d’affaires et devient une <b>${VPHASE[ph].replace(/^\S+ /,'').toLowerCase()}</b> !</p><p>Quelle direction prendre ?</p>`,choices:C.map(([l,sub,f])=>({l,sub,f}))}}

// ---- Événements ----
function ventureEvent(){const v=pick(S.ventures);const M=Math.max(10000,v.ca/12),nm=esc(v.name),val=vVal(v);
 const E=[
  ['🦖 Un géant te copie',`Une multinationale lance un produit identique à celui de ${nm}.`,[['Procès pour contrefaçon',`−${fmt(M)} · 50 % de victoire`,()=>{v.cash-=M;if(Math.random()<0.5){v.ca*=1.1;return 'Victoire ! Le géant retire son produit.'}v.ca*=0.85;return 'Défaite. Le géant écrase le marché.'}],['Innover plus vite','+qualité, −10 % de CA ce mois',()=>{v.q=Math.min(1,v.q+0.1);v.ca*=0.9;return 'Tu repars de l’avant.'}]]],
  ['🚀 Buzz viral',`Une vidéo sur ${nm} fait des millions de vues.`,[['Surfer dessus',`−${fmt(M*0.3)} · +25 % de CA`,()=>{v.cash-=M*0.3;v.ca*=1.25;return 'Les commandes explosent !'}],['Laisser faire','+10 % de CA',()=>{v.ca*=1.1;return 'Joli coup de pouce.'}]]],
  ['😡 Bad buzz',`Des clients mécontents de ${nm} font le buzz sur les réseaux.`,[['Rembourser et s’excuser',`−${fmt(M*0.5)}`,()=>{v.cash-=M*0.5;return 'Crise désamorcée.'}],['Ignorer','−12 % de CA',()=>{v.ca*=0.88;return 'L’image en prend un coup.'}]]],
  ['👋 Ton associé veut partir',`Ton cofondateur chez ${nm} veut quitter l’aventure et revendre ses parts.`,[['Racheter ses parts',`${fmt(val*0.1)} · ta part +10 %`,()=>{if(S.cash<val*0.1)return 'Pas assez d’argent : il part avec ses parts.';S.cash-=val*0.1;v.own=Math.min(1,v.own+0.1);return 'Tu récupères ses parts.'}],['Le laisser partir','−qualité',()=>{v.q=Math.max(0.2,v.q-0.1);return 'Il part. L’équipe est secouée.'}]]],
  ['💰 Offre de rachat',`Un géant du secteur veut racheter ${nm} pour ${fmt(val*R(1.3,2))}.`,[['Accepter',`+${fmt(val*1.5*v.own)} pour toi`,()=>{const p=val*1.5*v.own;S.cash+=p;S.inc+=p*0.2;S.ventures=S.ventures.filter(x=>x!==v);stat('vExit');if(p>=1e8)stat('vBigExit');return `Vendu ! Tu encaisses ${fmt(p)}.`}],['Refuser','Tu crois en ton projet',()=>{mod({happy:2});return '« Pas à vendre. »'}]]],
  ['🤝 Contrat géant',`Un grand groupe veut signer un énorme contrat avec ${nm}.`,[['Signer','+25 % de CA',()=>{v.ca*=1.25;return 'Contrat signé !'}],['Négocier plus cher','60 % : +40 % · 40 % : rien',()=>{if(Math.random()<0.6){v.ca*=1.4;return 'Ils acceptent ton prix !'}return 'Ils vont voir ailleurs.'}]]],
  ['🧾 Contrôle de l’URSSAF',`L’URSSAF débarque chez ${nm}.`,[['Tout payer',`−${fmt(M*0.4)}`,()=>{v.cash-=M*0.4;return 'Contrôle soldé.'}],['Contester','50 % : rien · 50 % : −'+fmt(M),()=>{if(Math.random()<0.5)return 'Contrôle sans suite !';v.cash-=M;return 'Redressement salé.'}]]],
  ['🔀 Pivoter ?',`Ton équipe chez ${nm} propose de changer complètement de modèle.`,[['Pivoter','50 % : +30 % de croissance · 50 % : −20 % de CA',()=>{if(Math.random()<0.5){v.gb+=0.3;return 'Le pivot est un coup de génie !'}v.ca*=0.8;return 'Le pivot déroute les clients.'}],['Garder le cap','',()=>'Tu restes fidèle à ton idée.']]],
  ['🔥 Épuisement',`Diriger ${nm} te prend toute ton énergie.`,[['Lever le pied','−stress, −5 % de CA',()=>{mod({stress:-10});v.ca*=0.95;return 'Tu respires un peu.'}],['Foncer','+stress, +5 % de CA',()=>{mod({stress:12,health:-3});v.ca*=1.05;return 'Nuits blanches et café.'}]]]];
 const [t,x,ch]=pick(v.phase===0?E.filter((e,i)=>[3,6,8].includes(i)):E);
 return {title:t,rt:t,text:`<p>${x}</p>`,choices:ch.map(([l,sub,f])=>({l,sub,f}))}}

// ---- Panneau ----
function ventureSection(){const V=S.ventures||[];return sec('e_vent',`🚀 Mes entreprises fondées${V.length?` · ${fmt(venturesValue())}`:''}`,()=>(V.length?V.map(v=>`<div class="stock" onclick="doAct('venture','${v.id}')"><div class="nm"><b>${esc(v.name)}</b><small>${VSEC[v.sec].t} · ${VPHASE[v.phase]} · ${fmt(v.lastP)}/mois${v.cash<0?' · ⚠️ trésorerie négative':''}</small></div><div class="px">${fmt(vVal(v)*v.own)}<br><span class="muted">${pc(v.own,0)}</span></div></div>`).join(''):'<p class="muted">Crée ta propre boîte : du garage à la multinationale.</p>')+abtn('vfound','🚀 Fonder une entreprise','Choisis ton secteur et ta mise (dès 10 000 €)'),true)}
Object.assign(ACT,{vfound(){if(!canDo('vfound'))return 'Il faut 20 h de temps libre ce mois-ci.';openModal(vFoundModal())},venture(id){openModal(ventureModal(id))}});
