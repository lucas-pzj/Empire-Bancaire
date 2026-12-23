// ================= CONSEIL D'ADMINISTRATION EXIGEANT =================
// Toute banque que tu diriges a un conseil, même à 100 % : des administrateurs indépendants imposés par le régulateur.
// Chaque année : des objectifs (croissance, solidité, bourse & dividendes, image) qui dépendent de la difficulté.
// Jauge de confiance (0-100) : 🟢 ≥ 50 · 🟡 < 50 sous surveillance · 🟠 < 35 pouvoirs bloqués
// · 🔴 < 20 plan de redressement imposé · 💥 < 10 révocation (minoritaire) ou mise sous tutelle (majoritaire).
const BRD_D={
 facile:{gp:0.03,gc:0.02,gs:0,div:0.1,rep:40,heat:55,neg:1,rtSlack:1,win:0.6,up:25,mid:0,down:15,loss:1,prime:0.5,ero:80,eroV:1},
 normal:{gp:0.08,gc:0.05,gs:0.04,div:0.2,rep:50,heat:40,neg:0,rtSlack:0,win:0.7,up:20,mid:-5,down:25,loss:2,prime:0.75,ero:70,eroV:1},
 difficile:{gp:0.15,gc:0.08,gs:0.08,div:0.25,rep:55,heat:30,neg:0,rtSlack:0,win:0.8,up:15,mid:-10,down:35,loss:3,prime:1,ero:60,eroV:1.5}};
function brdD(){return BRD_D[(S&&S.diff)||'normal']||BRD_D.normal}
const BRD_LV=[['🟢','Confiance','Le conseil te laisse travailler.'],['🟡','Sous surveillance','Salaire gelé, pas de stock-options.'],['🟠','Pouvoirs bloqués','Le conseil peut refuser tes grosses décisions.'],['🔴','Plan de redressement','Un plan t’est imposé. Encore une chute et c’est fini.'],['💥','Dernière chance','Sous 10 : révocation si t’es minoritaire, tutelle si t’es majoritaire.']];
const BRD_PLAN={eco:'✂️ plan d’économies',sell:'🏷️ cession d’actifs',dep:'👔 DG adjoint imposé',cap:'💰 recapitalisation'};
// Décisions que le conseil peut refuser quand la confiance est basse
const BRD_VETO=['diversify','lever','buyback','cession','ibOpen','divrate','sub','dividende','ipo','pdgsal','unit'];
// Actions de pilotage gelées pendant une tutelle
const BRD_TUT=new Set(['diversify','lever','buyback','cession','ibOpen','divrate','sub','dividende','ipo','pdgsal','unit','launch','pub','recruit','brand','desk','emp','funds','ins','hedge','optim','vendre']);
function brdLvl(c){return c<10?4:c<20?3:c<35?2:c<50?1:0}
function brdOf(b){if(!b.brd){b.brd={conf:Math.round(clamp(b.sat??60,35,70)),fails:0,wins:0,since:S.week||0,grace:1,pres:typeof CEO_N==='function'?CEO_N():'Jean Dupont',neg:0,obj:null,blk:{}};b.obj=null}
 const B=b.brd;B.blk=B.blk||{};if(B.lvl==null)B.lvl=brdLvl(B.conf);return B}
function brdTut(b){return !!(b&&b.brd&&b.brd.tut&&S.week<b.brd.tut.until)}
function brdWhen(w){const d=new Date(T0()+w*7*864e5);return `${MOIS[d.getUTCMonth()].toLowerCase()} ${d.getUTCFullYear()}`}
// ---- Objectifs de l'année ----
function setBoardObj(b){const B=brdOf(b),D=brdD();const run=(b.avgP||0)*52;let base=b.lyProfit||0;
 if(!base||(b.mhist||[]).length<12)base=run||base;
 const profit=base>0?Math.round(base*(1+D.gp)):base<0?Math.round(base*0.5):0;
 B.obj={y:curDate().getUTCFullYear(),profit,cl:Math.round(b.clients*(1+D.gc)),c0:b.clients,rt:clamp(b.rating-D.rtSlack,3,7),neg:D.neg,
  px:b.listed?Math.round(sharePrice()*(1+D.gs)*100)/100:null,div:b.listed?D.div:null,rep:D.rep,heat:D.heat};B.neg=0}
function brdStatus(b,rev){const B=brdOf(b),o=B.obj;if(!o)return [];const yp=rev?(b.lyProfit||0):(b.yProfit||0),L=[];
 L.push({e:'💰',l:o.profit>0?`Bénéfice annuel ≥ ${fmt(o.profit)}`:o.profit===0?'Finir l’année rentable':`Pertes limitées à ${fmt(-o.profit)}`,cur:fmt(yp),ok:yp>=o.profit});
 L.push({e:'👥',l:`Clients ≥ ${nb(o.cl)}`,cur:nb(b.clients),ok:b.clients>=o.cl});
 L.push({e:'🏛️',l:`Note financière ≥ ${RATINGS[o.rt]}`,cur:RATINGS[b.rating]||'?',ok:b.rating>=o.rt});
 L.push({e:'💶',l:o.neg?`Trésorerie dans le rouge ${o.neg} mois au plus`:'Trésorerie jamais dans le rouge',cur:`${B.neg||0} mois`,ok:(B.neg||0)<=o.neg});
 if(o.px!=null&&b.listed)L.push({e:'📈',l:`Cours de l’action ≥ ${fmt(o.px)}`,cur:fmt(sharePrice()),ok:sharePrice()>=o.px});
 if(o.div!=null&&b.listed){const ban=(b.noDivUntil||0)>S.week;L.push({e:'💸',l:`Dividendes ≥ ${Math.round(o.div*100)} % du bénéfice`,cur:ban?'🚫 interdits':`${Math.round((b.divRate||0)*100)} %`,ok:(b.divRate||0)>=o.div&&!ban})}
 L.push({e:'⭐',l:`Image : réputation ≥ ${o.rep}, soupçons ≤ ${o.heat}`,cur:`${Math.round(S.rep)} / ${Math.round(S.heat)}`,ok:S.rep>=o.rep&&S.heat<=o.heat});
 return L}
// ---- Bilan annuel (remplace l'ancien bilan, qui ne concernait que le PDG nommé minoritaire) ----
function brdReview(lines){const b=S.bank;if(!b||S.quiet||b.ceo)return;const B=brdOf(b);if(brdTut(b))return;if(!B.obj){setBoardObj(b);return}
 const D=brdD(),st=brdStatus(b,true),ok=st.filter(x=>x.ok).length,n=st.length,r=n?ok/n:1,grace=!!B.grace||(S.week-(B.since||0))<40;
 const v=r>=D.win-1e-9?'win':r>=0.45?'mid':'fail';let dc=v==='win'?D.up:v==='mid'?D.mid:-(D.down+((B.fails||0)>0?10:0));
 if(B.promise){dc+=v==='win'?5:-15;B.promise=0}
 if(grace)dc=dc<0?Math.max(-8,Math.round(dc/2)):Math.round(dc/2);
 const c0=B.conf;B.conf=clamp(B.conf+dc);let rew='';
 if(v==='win'){B.fails=0;B.wins=(B.wins||0)+1;stat('objOk');if(B.wins>=3)stat('brdStreak');b.sat=clamp((b.sat??60)+10);
  if(!grace){const prime=Math.round(Math.max(50000,(b.pdgSal||0)*D.prime));S.cash+=prime;S.inc+=prime;rew+=`Prime du conseil : <b>+${fmt(prime)}</b>. `;
   if(b.own<0.999){const g=0.002+0.004*r;b.own=Math.min(1,b.own+g);if(typeof normHolders==='function')normHolders();rew+=`Actions gratuites : +${pc(g,1)} du capital.`}}}
 else if(v==='fail'){B.wins=0;if(!grace)B.fails=(B.fails||0)+1;b.sat=clamp((b.sat??60)-15)}
 else B.wins=0;
 const yr=B.obj.y;lines.push(`🏛️ Conseil d’administration : ${ok}/${n} objectifs ${yr} atteints · confiance ${Math.round(c0)} → ${Math.round(B.conf)}${grace?' (bilan à blanc)':''}`);
 openModal(brdReviewModal(b,st,ok,n,v,c0,grace,rew,yr));
 B.grace=0;setBoardObj(b);brdCheck()}
function brdReviewModal(b,st,ok,n,v,c0,grace,rew,yr){const B=b.brd,lv=brdLvl(B.conf);
 const head=v==='win'?'🎉 Année réussie !':v==='mid'?'😐 Année passable.':'❌ Année ratée.';
 return {title:`🏛️ Rapport annuel du conseil — ${yr}`,rt:'Conseil d’administration',text:`<p><b>${head}</b> ${ok}/${n} objectifs atteints${grace?' · <i>bilan à blanc : première année, le conseil est indulgent</i>':''}.</p>`+st.map(x=>`<div class="log">${x.ok?'✅':'❌'} ${x.e} ${x.l} <span class="muted">· ${x.cur}</span></div>`).join('')+
  `<p style="margin-top:8px">Confiance du conseil : <b>${Math.round(c0)} → ${Math.round(B.conf)}</b>/100 · ${BRD_LV[lv][0]} ${BRD_LV[lv][1]}</p>${rew?`<p class="good">${rew}</p>`:''}${v==='fail'&&!grace?`<p class="warn">${(B.fails||0)>=2?'Nouvel échec : le conseil perd patience.':'Le conseil attend un vrai redressement cette année.'}</p>`:''}<p class="muted">Tes objectifs ${curDate().getUTCFullYear()} sont dans Banque → Vue d’ensemble → Conseil d’administration.</p>`,choices:[{l:'Compris'}]}}
// ---- Chaque mois : la confiance bouge avec tes résultats ----
function boardMonth(imp){const b=S.bank;if(!b||b.ceo)return;const B=brdOf(b);
 if(B.tut){if(S.week>=B.tut.until)brdEndTut();return}
 if(!B.obj)setBoardObj(b);
 const D=brdD(),L=b.lm||{},o=B.obj,why=[],grace=!!B.grace||(S.week-(B.since||0))<40;let d=0;
 if((L.profit||0)<0&&!grace){d-=D.loss;why.push('mois dans le rouge')}
 if(b.cash<0){d-=5;B.neg=(B.neg||0)+1;why.push('trésorerie négative')}
 if(B.lr!=null&&b.rating<B.lr){d-=6*(B.lr-b.rating);why.push('note dégradée')}else if(B.lr!=null&&b.rating>B.lr)d+=3;B.lr=b.rating;
 if(B.lh!=null&&S.heat-B.lh>=8){d-=4;why.push('soupçons en hausse')}else if(S.heat>o.heat)d-=1;B.lh=S.heat;
 if(B.lrep!=null&&B.lrep-S.rep>=5){d-=3;why.push('réputation abîmée')}B.lrep=S.rep;
 const mo=curDate().getUTCMonth(),need=o.profit>0?o.profit*mo/12:o.profit,clNeed=o.c0+(o.cl-o.c0)*mo/12;if(d>=0&&(b.yProfit||0)>=need&&b.clients>=clNeed)d+=1;if(B.conf>D.ero)d-=D.eroV;
 const c0=B.conf;B.conf=clamp(B.conf+d);
 if(B.plan&&S.week>=B.plan.until)B.plan=null;if(B.dep&&S.week>=B.dep)B.dep=0;
 if(B.conf>=35)B.planDone=0;if(B.hadPlan&&B.conf>=50){B.hadPlan=0;stat('brdPhoenix')}
 if(d<=-4)imp.push(`🏛️ Le conseil s’inquiète (${why.join(', ')}) : confiance ${Math.round(c0)} → ${Math.round(B.conf)}/100.`);
 brdCheck()}
// ---- Escalade des sanctions ----
function brdCheck(){const b=S.bank;if(!b||b.ceo)return;const B=brdOf(b);if(brdTut(b))return;let lv=brdLvl(B.conf);
 if(lv===4&&!B.planDone){lv=3;B.conf=Math.max(B.conf,10)}
 if(lv<B.lvl)lv=Math.min(B.lvl,Math.max(lv,brdLvl(B.conf-5)));
 B.seen=B.seen||{};
 if(lv>B.lvl){B.lvl=lv;const planOn=lv===3&&B.plan&&S.week<B.plan.until;
  if(planOn){toast('🏛️ Le conseil s’impatiente : ton plan de redressement est toujours en cours.');return}
  if(lv<=2&&B.seen[lv]!=null&&S.week-B.seen[lv]<26){toast(`🏛️ Le conseil te remet « ${BRD_LV[lv][1].toLowerCase()} » (confiance ${Math.round(B.conf)}/100).`);return}
  B.seen[lv]=S.week;openModal(lv===1?brdSurvModal(b):lv===2?brdBlockModal(b):lv===3?brdPlanModal(b):brdFall(b))}
 else if(lv<B.lvl){const was=B.lvl;B.lvl=lv;if(was>=2&&lv<=1)toast('🏛️ Le conseil te rend ta liberté de décision.');else if(lv===0)toast('🏛️ Le conseil retrouve confiance en toi.')}}
function brdSurvModal(b){const B=b.brd;return {title:'⚠️ Le conseil te met sous surveillance',rt:'Conseil d’administration',text:`<p>Confiance : <b>${Math.round(B.conf)}/100</b>. ${esc(B.pres)}, président du conseil, te convoque : les chiffres ne suivent pas.</p><p>Tant que la confiance reste sous 50 : <b>salaire gelé</b> et <b>pas de stock-options</b>. Sous 35, le conseil pourra bloquer tes grosses décisions.</p>`,choices:[
 {l:'🤞 Promettre des résultats',sub:'+5 de confiance, mais −15 au prochain bilan si tu échoues',dis:!!B.promise,f:()=>{B.conf=clamp(B.conf+5);B.promise=1;return 'Le président note ta promesse dans son carnet. En rouge.'}},
 {l:'✂️ Baisser ton salaire de 30 %',sub:b.pdgSal>0?`${fmt(b.pdgSal)} → ${fmt(b.pdgSal*0.7)}/an · +7 de confiance`:'Ton salaire est déjà à zéro',dis:!(b.pdgSal>0),f:()=>{b.pdgSal=Math.round(b.pdgSal*0.7);B.conf=clamp(B.conf+7);return 'Geste apprécié : le conseil desserre un peu l’étau.'}},
 {l:'🌍 Accuser la conjoncture',sub:'Une chance sur deux que ça passe',f:()=>{if(Math.random()<0.5){B.conf=clamp(B.conf+3);return '« C’est vrai que le marché est compliqué… » Le conseil acquiesce, à moitié convaincu.'}B.conf=clamp(B.conf-4);return '« Les autres banques, elles, s’en sortent. » Raté.'}},
 {l:'😤 Taper du poing sur la table',sub:b.own>=0.5?'T’es majoritaire : ils vont grincer, mais se taire':'Risqué quand t’es minoritaire',f:()=>{if(b.own>=0.5){B.conf=clamp(B.conf-3);mod({stress:-5});return 'Tu rappelles qui est le patron. Ambiance glaciale autour de la table.'}B.conf=clamp(B.conf-8);return 'Mauvaise idée : les administrateurs se regardent en coin. Ça sent le roussi.'}}]}}
function brdBlockModal(b){const B=b.brd;return {title:'⚠️ Le conseil bloque tes pouvoirs',rt:'Conseil d’administration',text:`<p>Confiance : <b>${Math.round(B.conf)}/100</b>. Le conseil reprend la main : il peut désormais <b>refuser tes grosses décisions</b> (diversification, levée de fonds, dividendes, rachats, cessions, filiales, grosses expansions…).</p><p class="muted">Plus la confiance remonte, plus il te laisse faire. Sous 20, un plan de redressement te sera imposé.</p>`,choices:[{l:'🤝 Aller voir le président',f:()=>brdMeetModal(b)},{l:'Compris'}]}}
function brdPlanModal(b){const B=b.brd,cut=b.lines.reduce((s,l)=>s+Math.floor(l.units*0.15),0),amt=Math.max(1e6,Math.round(bankValue()*0.08));
 const done=(k,txt,dc)=>{B.plan={k,until:S.week+52};B.planDone=1;B.hadPlan=1;B.conf=clamp(B.conf+dc);B.lvl=brdLvl(B.conf);stat('brdPlan');return `${txt} Confiance du conseil : ${Math.round(B.conf)}/100.`};
 return {title:'⚠️ Plan de redressement imposé',rt:'Plan de redressement',text:`<p>Confiance du conseil : <b>${Math.round(B.conf)}/100</b>. ${esc(B.pres)} exige un plan pour sauver ${esc(b.name)}. Tu dois en choisir un.</p><p class="warn">Si la confiance retombe sous 10, ce sera ${b.own<0.5?'la révocation':'la mise sous tutelle de ta banque'}.</p>`,choices:[
  {l:'✂️ Plan d’économies',sub:'Profits +6 % pendant 1 an, mais moins de nouveaux clients et des salariés démotivés · +10 de confiance',f:()=>{addMod('✂️ Plan d’économies',{rev:0.06,inflow:-0.2},52);if(b.emp)b.emp.moral=clamp(b.emp.moral-20);mod({rep:-2});return done('eco','Plan d’économies lancé : primes gelées, bureaux fermés, machine à café supprimée.',10)}},
  {l:'🏷️ Vendre des actifs',sub:cut?'Céder ~15 % de tes unités pour renflouer la trésorerie · +15 de confiance':'Pas assez d’unités à céder',dis:!cut,f:()=>{let cash=0;b.lines.forEach(l=>{const k=Math.floor(l.units*0.15);if(!k)return;const sh=k/l.units;cash+=k*TYPES[l.t].cost*0.7;l.units-=k;l.clients=Math.round(l.clients*(1-sh*0.6))});b.cash+=cash;return done('sell',`Tu cèdes une partie du réseau : +${fmt(cash)} dans la trésorerie de la banque.`,15)}},
  {l:'👔 Accepter un DG adjoint',sub:'Salaire divisé par deux, et il surveille tes grosses décisions pendant 1 an · +12 de confiance',f:()=>{b.pdgSal=Math.round((b.pdgSal||0)/2);B.dep=S.week+52;return done('dep',`${typeof CEO_N==='function'?CEO_N():'Un ancien de la maison'} devient ton DG adjoint. Il a déjà pris le bureau d’à côté.`,12)}},
  {l:'💰 Recapitaliser de ta poche',sub:`${fmt(amt)} de ton argent perso vers la banque · +20 de confiance`,dis:S.cash<amt,f:()=>{S.cash-=amt;b.cash+=amt;return done('cap',`Tu remets ${fmt(amt)} au pot. Le conseil apprécie le geste.`,20)}}]}}
function brdFall(b){if(b.own<0.5)return revokeModal('le conseil d’administration n’a plus confiance en toi');brdStartTut(b);return brdTutModal(b)}
// ---- Tutelle (quand t'es majoritaire) ----
function brdStartTut(b){const B=brdOf(b);B.tut={until:S.week+52,sal:b.pdgSal||0};b.pdgSal=0;b.noDivUntil=Math.max(b.noDivUntil||0,S.week+52);stat('tutelle');mod({rep:-6,stress:10});addLog(`${b.name} placée sous tutelle par le régulateur.`)}
function brdTutModal(b){return {title:'💥 Ta banque est placée sous tutelle',rt:'Tutelle',text:`<p>Le régulateur nomme un <b>administrateur provisoire</b> à la tête de ${esc(b.name)} jusqu’en ${brdWhen(b.brd.tut.until)}.</p><p>Tu restes actionnaire (${pc(b.own,0)}), mais tu ne pilotes plus rien : <b>décisions gelées, salaire suspendu, dividendes interdits</b>.</p>`,choices:[
 {l:'😤 Encaisser le coup',f:()=>{mod({happy:-8});return 'L’administrateur provisoire s’installe dans ton bureau. Il garde même ta plante.'}},
 {l:'⚖️ Contester au tribunal',sub:'300 000 € · environ 1 chance sur 3',dis:S.cash<300000,f:()=>{S.cash-=300000;if(Math.random()<0.33){brdEndTut(true);return '⚖️ Le tribunal annule la tutelle ! Tu récupères les commandes, mais le conseil te surveille de près.'}return '⚖️ Recours rejeté. 300 000 € envolés.'}}]}}
function brdEndTut(court){const b=S.bank;if(!b||!b.brd||!b.brd.tut)return;const B=b.brd;b.pdgSal=B.tut.sal||0;B.tut=null;B.conf=court?30:40;B.lvl=brdLvl(B.conf);B.plan=null;B.planDone=0;B.fails=0;B.grace=1;B.since=S.week;setBoardObj(b);
 if(!court)openModal({title:'🔓 Fin de la tutelle',rt:'Tutelle',text:`<p>L’administrateur provisoire te rend les clés de ${esc(b.name)}. Ton salaire est rétabli.</p><p>Le conseil te laisse une dernière chance : confiance <b>${B.conf}/100</b>. Ta première année sera jugée « à blanc ».</p>`,choices:[{l:'Reprendre les commandes 🔥'}]})}
// ---- Rendez-vous avec le président du conseil (une fois par trimestre) ----
function brdMeetModal(b){const B=brdOf(b),d=curDate(),q=`${d.getUTCFullYear()}-${Math.floor(d.getUTCMonth()/3)}`;
 if(brdTut(b))return {title:'🔒 Sous tutelle',text:'<p>Le président ne reçoit plus que l’administrateur provisoire.</p>',choices:[{l:'OK'}]};
 if(B.mq===q)return {title:`🤝 ${esc(B.pres)}`,text:'<p>Il t’a déjà reçu ce trimestre. « Revenez avec des résultats. »</p>',choices:[{l:'OK'}]};
 const set=()=>{B.mq=q},sk=clamp(0.35+S.skill/150,0.3,0.9);
 return {title:`🤝 Rendez-vous avec ${esc(B.pres)}`,rt:'Président du conseil',text:`<p>Confiance actuelle : <b>${Math.round(B.conf)}/100</b>. Il te reçoit une fois par trimestre.</p>`,choices:[
  {l:'🍽️ Déjeuner au Fouquet’s',sub:'30 000 € de ta poche · +3 à +6 de confiance',dis:S.cash<30000,f:()=>{set();S.cash-=30000;const g=RI(3,6);B.conf=clamp(B.conf+g);return `Homard, grand cru et confidences. Confiance +${g}.`}},
  {l:'📊 Présenter ta stratégie',sub:`${Math.round(sk*100)} % de chances de convaincre (selon ta compétence) · +8 ou −4`,f:()=>{set();if(Math.random()<sk){B.conf=clamp(B.conf+8);return 'Slides propres, chiffres solides : il est convaincu. Confiance +8.'}B.conf=clamp(B.conf-4);return 'Il bâille dès la troisième slide. Confiance −4.'}},
  {l:'🤞 Promettre de dépasser les objectifs',sub:'+10 tout de suite, mais −15 au bilan si tu échoues',dis:!!B.promise,f:()=>{set();B.promise=1;B.conf=clamp(B.conf+10);return 'Promesse enregistrée. Il ne l’oubliera pas.'}},
  {l:'✂️ Baisser ton salaire de 30 %',sub:b.pdgSal>0?'+6 de confiance':'Ton salaire est déjà à zéro',dis:!(b.pdgSal>0),f:()=>{set();b.pdgSal=Math.round(b.pdgSal*0.7);B.conf=clamp(B.conf+6);return 'Le conseil salue ton sens du sacrifice. Confiance +6.'}},
  {l:'Retour'}]}}
// ---- Affichage ----
function brdBar(c){const col=c<20?'var(--red)':c<50?'#f0a22e':'var(--green)';return `<div class="bar" style="position:relative;margin:8px 0"><i style="width:${clamp(c)}%;background:${col}"></i>${[10,20,35,50].map(x=>`<span style="position:absolute;left:${x}%;top:-2px;bottom:-2px;width:2px;background:#edf3ee;opacity:.5"></span>`).join('')}</div>`}
function boardSection(){const b=S.bank;if(!b||b.ceo)return '';const B=brdOf(b);if(!B.obj&&!brdTut(b))setBoardObj(b);const lv=brdTut(b)?4:brdLvl(B.conf),LV=BRD_LV[lv];
 return sec('b_board',`🏛️ Conseil d’administration · ${brdTut(b)?'🔒 tutelle':`${LV[0]} ${Math.round(B.conf)}/100`}`,()=>{let h='';
  if(brdTut(b))h+=`<div class="log down">🔒 <b>Sous tutelle</b> jusqu’en ${brdWhen(B.tut.until)} : l’administrateur provisoire pilote la banque. Pas de décisions, pas de salaire, pas de dividendes.</div>`;
  h+=`<p class="muted">Président : <b>${esc(B.pres)}</b> · ${b.own>=0.999?'administrateurs indépendants imposés par le régulateur':b.own>=0.5?'tu contrôles l’assemblée générale, mais le conseil reste indépendant':'t’es minoritaire : il peut te révoquer'}</p>`;
  if(!brdTut(b))h+=brdBar(B.conf)+`<p><b>${LV[0]} ${LV[1]}</b> — ${lv===4?(b.own<0.5?'révocation imminente.':'mise sous tutelle imminente.'):LV[2]}</p>`;
  if(B.plan)h+=`<p class="muted">🔴 Plan en cours : ${BRD_PLAN[B.plan.k]||'plan'} (jusqu’en ${brdWhen(B.plan.until)})</p>`;
  if(B.dep&&S.week<B.dep)h+=`<p class="muted">👔 Un DG adjoint surveille tes grosses décisions jusqu’en ${brdWhen(B.dep)}.</p>`;
  if(B.promise)h+='<p class="muted">🤞 Tu as promis de dépasser les objectifs : −15 au bilan si tu échoues.</p>';
  if(B.obj&&!brdTut(b)){const st=brdStatus(b,false),D=brdD(),need=Math.ceil(st.length*D.win-1e-9),mo=curDate().getUTCMonth();
   h+=`<p style="margin-top:8px"><b>🎯 Objectifs ${B.obj.y}</b> <span class="muted">· bilan au 1er janvier · réussite à ${need}/${st.length} · ${DIF().t}</span></p>`+st.map(x=>{const pace=x.e==='💰'&&!x.ok&&B.obj.profit>0&&(b.yProfit||0)>=B.obj.profit*mo/12;return `<div class="log">${x.ok?'✅':pace?'📈':'⏳'} ${x.e} ${x.l} <span class="muted">· ${x.cur}${pace?' · en bonne voie':''}</span></div>`}).join('');
   if(B.grace||(S.week-(B.since||0))<40)h+='<p class="muted">🍀 Première année : le bilan sera « à blanc », le conseil sera indulgent.</p>'}
  h+=`<p class="muted" style="margin-top:6px">Échelle : 🟡 sous 50 salaire gelé · 🟠 sous 35 décisions bloquées · 🔴 sous 20 plan imposé · 💥 sous 10 ${b.own<0.5?'révocation':'tutelle'}.</p>`;
  return h+fbtn('brdMeet','🤝 Voir le président du conseil','Une entrevue par trimestre pour regagner sa confiance')},true)}
function boardAlert(b){if(!b||!b.brd||b.ceo)return '';const B=b.brd;if(brdTut(b))return `<div class="log down">🔒 ${esc(b.name)} est sous tutelle jusqu’en ${brdWhen(B.tut.until)}.</div>`;const lv=brdLvl(B.conf);if(!lv)return '';
 return `<div class="log ${lv>=2?'down':''}" onclick="S.tab='work';S.bsub='vue';render();window.scrollTo(0,0)" style="cursor:pointer">🏛️ Conseil de ${esc(b.name)} : ${BRD_LV[lv][0]} ${BRD_LV[lv][1].toLowerCase()} (confiance ${Math.round(B.conf)}/100)</div>`}
// ---- Branchements sur l'existant ----
// Le conseil apparaît en haut de la Vue d'ensemble de la banque
const _bpBrd=bankPanel;bankPanel=function(){const h=_bpBrd(),s=boardSection();if(!s)return h;const i=h.indexOf('<details');return i<0?h+s:h.slice(0,i)+s+h.slice(i)};
// Le nouveau bilan remplace l'ancien (qui comparait le bénéfice après sa remise à zéro)
govYear=function(lines){brdReview(lines)};
setObjectives=function(){const b=S.bank;if(!b)return;const B=brdOf(b);B.grace=1;B.since=S.week;b.obj=null;setBoardObj(b)};
objStatus=function(){const b=S.bank;return b&&b.brd?brdStatus(b,false).map(x=>[x.l,x.ok]):[]};
// Sous surveillance : pas de stock-options
const _soBrd=stockOptions;stockOptions=function(lines){const b=S.bank;if(b&&b.brd&&!S.quiet&&!b.ceo&&b.brd.conf<50){if(b.yProfit>0&&b.yProfit>=Math.max(1,b.lyProfit)*1.2)lines.push('🚫 Pas de stock-options cette année : le conseil t’a mis sous surveillance.');b.lyProfit=b.yProfit;b.yProfit=0;return}return _soBrd(lines)};
// Sous tutelle : l'administrateur provisoire prend les décisions à ta place
const _bdBrd=bankDecision;bankDecision=function(){if(brdTut(S.bank))return null;return _bdBrd()};
const _doActBrd=doAct;doAct=function(id,arg){const b=S&&S.bank;if(b&&brdTut(b)&&BRD_TUT.has(id)){toast(`🔒 ${b.name} est sous tutelle jusqu’en ${brdWhen(b.brd.tut.until)} : l’administrateur provisoire décide de tout.`);return}return _doActBrd(id,arg)};
// Après une révocation dans un groupe, on reprend une autre banque du groupe
const _fcBrd=fireCEO;fireCEO=function(p){_fcBrd(p);if(!S.bank&&S.banks&&S.banks.length)S.bank=S.banks.shift()};
// Les paliers d'actionnariat ne te protègent plus du conseil
if(typeof PALIERS!=='undefined'){PALIERS[3][1]='Les actionnaires ne peuvent plus te virer, mais le conseil peut encore te mettre sous tutelle';PALIERS[4][1]='La banque est à toi… sous l’œil d’un conseil indépendant'}
function registerBoardActs(){
 ACT.brdMeet=function(){const b=S.bank;if(!b)return;openModal(brdMeetModal(b))};FREE_ACTS.add('brdMeet');
 BRD_VETO.forEach(id=>{const f=ACT[id];if(!f||f._brd)return;const g=function(arg){const b=S.bank;if(!b||b.ceo||!b.brd)return f(arg);const B=b.brd;
  if(brdTut(b))return `🔒 ${b.name} est sous tutelle : l’administrateur provisoire décide de tout.`;
  if(id==='pdgsal'&&B.conf<50)return '🧊 Le conseil gèle ton salaire tant que tu es sous surveillance. Remonte sa confiance au-dessus de 50.';
  if(id==='unit'&&!(+String(arg||'').split('|')[1]>=10))return f(arg);
  const strict=B.dep&&S.week<B.dep;if(B.conf>=35&&!strict)return f(arg);
  const mk=S.week-S.week%4;if(B.blk[id]===mk)return '🚫 Le conseil a déjà refusé cette décision ce mois-ci.';if(B.blk['ok_'+id]===mk)return f(arg);
  const p=B.conf>=35?0.6:clamp((B.conf-5)/40,0.1,0.8);if(Math.random()<p){B.blk['ok_'+id]=mk;return f(arg)}
  B.blk[id]=mk;return `🚫 ${strict&&B.conf>=35?'Ton DG adjoint':'Le conseil d’administration'} bloque ta décision (confiance ${Math.round(B.conf)}/100). Remonte la confiance pour retrouver ta liberté.`};g._brd=1;ACT[id]=g});
 if(typeof ACH!=='undefined'&&!ACH.some(a=>a[0]==='brdStreak'))ACH.push(['brdStreak','🏛️ Chouchou du conseil','Réussis 3 bilans annuels du conseil d’affilée',()=>S.stats.brdStreak],['brdPhoenix','🔥 Phénix','Sors d’un plan de redressement avec la confiance du conseil au vert',()=>S.stats.brdPhoenix],['tutelle','🔒 Sous tutelle','Ta banque a été placée sous tutelle par le régulateur',()=>S.stats.tutelle])}
