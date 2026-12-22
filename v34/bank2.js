// ================= BANQUE ENRICHIE =================
// ---- Données ----
const FRC=[['paris','Paris',12,1.6,1.3,48.86,2.35],['lyon','Lyon',2.3,1.2,1.1,45.76,4.84],['marseille','Marseille',1.9,1.1,1,43.3,5.37],['lille','Lille',1.5,1,1,50.63,3.06],['toulouse','Toulouse',1.4,1,1,43.6,1.44],['bordeaux','Bordeaux',1.3,1.1,1.05,44.84,-0.58],['nice','Nice',1,1.3,1.25,43.7,7.27],['nantes','Nantes',1,1,1,47.22,-1.55],['strasbourg','Strasbourg',0.8,1,1,48.57,7.75],['rennes','Rennes',0.7,0.9,1,48.11,-1.68],['montpellier','Montpellier',0.8,1,1,43.61,3.88],['grenoble','Grenoble',0.7,1,1,45.19,5.72],['rouen','Rouen',0.7,0.9,0.95,49.44,1.1],['clermont','Clermont-Ferrand',0.5,0.8,0.9,45.78,3.08],['dijon','Dijon',0.4,0.8,0.95,47.32,5.04],['brest','Brest',0.4,0.8,0.9,48.39,-4.49],['ajaccio','Corse',0.3,1,1,41.93,8.74],['outremer','Outre-mer',2.2,1.2,0.9,null,null]];
const FR_POLY=[[51.1,2.5],[50.1,4.2],[49.5,6.4],[48.9,8.2],[47.6,7.6],[46.4,6.1],[45.9,7],[44.1,7.6],[43.7,7.5],[43.1,6],[43.4,3.6],[42.5,3.1],[43.3,-1.8],[44.6,-1.2],[46.3,-1.8],[47.3,-2.5],[47.8,-4.4],[48.6,-4.7],[48.8,-3],[48.6,-1.6],[49.7,-1.9],[49.4,0.1],[50,1.5],[51.1,2.5]];
const COR_POLY=[[43,9.4],[42.5,9.5],[41.4,9.2],[41.9,8.6],[42.6,8.6],[43,9.4]];
const VIPT=[{t:'🎬 Star de cinéma',w:[5e6,50e6]},{t:'⚽ Footballeur',w:[3e6,40e6]},{t:'👔 PDG du CAC 40',w:[10e6,100e6]},{t:'👸 Héritière',w:[20e6,200e6]},{t:'🛢️ Oligarque',w:[30e6,300e6],shady:1},{t:'🕌 Cheikh',w:[50e6,500e6]},{t:'🤳 Influenceuse',w:[1e6,20e6]},{t:'🏛️ Ministre',w:[1e6,5e6]},{t:'🎤 Rappeur',w:[5e6,80e6]},{t:'🧑‍💻 Fondateur de licorne',w:[30e6,300e6]}];
const RATINGS=['D','C','CCC','B','BB','BBB','A','AA','AAA'];
const AGENCIES_R=['S&P Global','Moody’s','Fitch Ratings'];
const DESK_STY={Prudent:{v:0.008,e:0.0006},Quant:{v:0.012,e:0.001},Star:{v:0.022,e:0.0012},Cowboy:{v:0.04,e:0.0008}};
const DESK_LIM=[['Faible',0.5],['Normale',1],['Élevée',2],['Sans limite',4]];
const FUNDS={actions:{t:'📈 Fonds actions',fee:0.015},immo:{t:'🏢 Fonds immobilier (SCPI)',fee:0.012},crypto:{t:'🪙 Fonds crypto',fee:0.02},oblig:{t:'📜 Fonds obligataire',fee:0.006},esg:{t:'🌱 Fonds responsable (ESG)',fee:0.014}};
const INS={auto:{t:'🚗 Assurance auto',prem:600},hab:{t:'🏠 Assurance habitation',prem:300},sante:{t:'🩺 Mutuelle santé',prem:900},vie:{t:'💼 Prévoyance',prem:450}};
const LOGOS=['🏦','🦁','🦅','💎','🌳','⚓','🐓','🔱','⭐','🏛️','🐺','🌊'];
const BCOLORS=[['Or','#d8b45a'],['Bleu roi','#3a6fd8'],['Rouge','#d84a3a'],['Vert','#3aa86a'],['Violet','#8a4ad8'],['Noir & argent','#c0c6cc']];
const CULT={equilibre:{t:'⚖️ Équilibrée',d:'Rien de spécial'},agressive:{t:'🦈 Agressive',d:'+5 % de revenus, moral en baisse'},bienveillante:{t:'🤗 Bienveillante',d:'Moral en hausse, −3 % de revenus'},innovante:{t:'💡 Innovante',d:'+5 % de nouveaux clients, +3 % de coûts'}};

function ensureBank2(b){b.vip??=[];b.brand??={logo:'🏦',color:'#d8b45a',slogan:'',notor:10};b.camp??=[];b.rating??=4;b.desk??={traders:[],lim:1,mPnl:0,rogue:0};b.funds??={};b.ib??=null;b.ins??={};b.mhist??=[];b.emp??={moral:65,cult:'equilibre',tele:false};b.upkMod??=0;b.bestYear??=null;b.world??={};b.visit??={};b.opt??=0;b.taxSaved??=0;b.hedge??=false;b.licTry??={};b.legends??=[];
 if(!b.geo){b.geo={};const l=b.lines[0],tot=FRC.reduce((s,c)=>s+c[2],0);let left=l.units;FRC.forEach(c=>{const n=Math.floor(l.units*c[2]/tot);b.geo[c[0]]=n;left-=n});b.geo.paris+=left}}
const FRK=Object.fromEntries(FRC.map(c=>[c[0],c]));
// ---- Multiplicateurs utilisés par bankWeek ----
function geoCov(){const b=S.bank;if(!b||!b.geo||(b.home&&b.home!=='fr'))return 0.5;const tot=FRC.reduce((s,c)=>s+c[2],0);return FRC.reduce((s,c)=>s+c[2]*Math.min(1,(b.geo[c[0]]||0)/(c[2]*20)),0)/tot}
function geoRev(){const b=S.bank;if(b&&b.home&&b.home!=='fr'&&CTRY[b.home])return CTRY[b.home].rev;if(!b||!b.geo)return 1;const u=Object.values(b.geo).reduce((s,x)=>s+x,0)||1;return FRC.reduce((s,c)=>s+(b.geo[c[0]]||0)*c[4],0)/u}
function trust(){return 0.85+S.bank.rating*0.03}
function bankInflowMult(l){const b=S.bank;let m=(0.75+0.5*geoCov())*(0.8+b.brand.notor/250)*trust();b.camp.forEach(c=>{if(c.types==='all'||c.types.includes(l.t))m*=1+c.inf});if(b.emp.cult==='innovante')m*=1.05;if(b.emp.tele)m*=0.95;return m*(1+legend('inf'))*(typeof ceoInfMult==='function'?ceoInfMult():1)*(typeof synInf==='function'?synInf():1)*(typeof ecoMult==='function'?ecoMult()*lawMod('inflow')*typeMult(l.t):1)}
function bankRevMult(){const b=S.bank;let m=geoRev()*(0.92+b.emp.moral/600);if(b.emp.cult==='agressive')m*=1.05;if(b.emp.cult==='bienveillante')m*=0.97;return m*(1+legend('rev'))*(typeof ceoRevMult==='function'?ceoRevMult():1)*(typeof synRev==='function'?synRev():1)}
function bankUpkMod(){const b=S.bank;return b.upkMod+(b.emp.cult==='innovante'?0.03:0)}
function bankExtrasWeek(krach){const b=S.bank,mk=S.market;let vip=0,desk=0,funds=0,ins=0,sal=0;
 b.vip.forEach(v=>vip+=v.w*0.004/52*(v.deal||1));
 const base=Math.max(2e5,Math.max(0,b.cash)*0.03),rcap=Math.max(5e5,Math.max(0,b.cash)*0.35+((b.lm&&b.lm.revenue)||0)*2);b.desk.traders.forEach(t=>{const st=DESK_STY[t.sty];let p=base*b.desk.lim*((t.sk-50)/50*st.e*5+gauss()*st.v-(krach&&t.sty==='Cowboy'?0.02:0));if(t.sty==='Cowboy'&&b.desk.lim>=2&&Math.random()<0.005){b.desk.rogue=Math.min(rcap,b.desk.rogue+base*b.desk.lim*R(0.5,2));p=Math.max(p,0)}t.pnl=(t.pnl||0)+p;desk+=p;sal+=t.sal/52});
 const idx=mk.lastIdx,cr=['BTB','CAMB','DOGQ'].reduce((s,t)=>{const x=stockBy(t);return s+(x.p/x.prev-1)},0)/3,be=stockBy('BETON'),oa=stockBy('OAT');
 Object.entries(b.funds).forEach(([k,f])=>{const r={actions:idx,esg:idx*0.9,immo:be.p/be.prev-1,crypto:cr,oblig:oa.p/oa.prev-1}[k]||0;f.aum*=1+r;f.perf=(f.perf||0)*0.98+r;f.aum+=Math.max(-f.aum*0.01,f.aum*0.002*(0.5+b.brand.notor/100)+clamp(f.perf,-0.3,0.3)*f.aum*0.01+b.clients*20/52);f.aum=Math.max(1e5,f.aum);funds+=f.aum*FUNDS[k].fee/52});
 Object.entries(b.ins).forEach(([k,x])=>{x.pen=Math.min(0.35,x.pen+(0.3-x.pen)*0.01*(0.8+b.brand.notor/200));const pr=b.clients*x.pen*INS[k].prem/52;x.claims=clamp(0.8+gauss()*0.05,0.6,1.2);ins+=pr*(1-x.claims)*0.25});
 return {vip,desk:desk-sal,funds,ins,total:vip+desk-sal+funds+ins}}
function geoAdd(n){const b=S.bank;if(!b||!b.geo||(b.home&&b.home!=='fr'))return;for(let i=0;i<n;i++){let best=null,bv=1e9;FRC.forEach(c=>{const r=(b.geo[c[0]]||0)/c[2];if(r<bv){bv=r;best=c[0]}});b.geo[best]=(b.geo[best]||0)+1}}

// ---- Mois ----
function bank2Month(imp){const b=S.bank;if(!b)return;const d=curDate(),mo=d.getUTCMonth(),L=b.lm||b.last||{revenue:5000};const Rw=Math.max(5000,L.revenue/4.33||5000);
 b.brand.notor=Math.max(5,b.brand.notor-0.8);b.camp.forEach(c=>c.w--);b.camp=b.camp.filter(c=>c.w>0);
 // moral
 const tgt=60+(b.emp.cult==='bienveillante'?12:b.emp.cult==='agressive'?-12:0)+(b.emp.tele?8:0)-(b.cash<0?15:0)+(L.profit>0?3:-5);b.emp.moral=clamp(b.emp.moral+(tgt-b.emp.moral)*0.08);
 // VIP
 const maxV=4+Math.floor(S.rep/25);if(b.vip.length<maxV&&Math.random()<0.08+b.brand.notor/400+S.rep/400+(has('privee')||has('luxe')?0.1:0))newVip(imp);
 b.vip.forEach(v=>v.mood=clamp(v.mood-2));const gone=b.vip.filter(v=>v.mood<15);gone.forEach(v=>{imp.push(`👋 ${v.n} (${v.t}) quitte ta banque, mécontent(e). −${fmt(v.w)} de dépôts.`);addEnemy(v.n,'un ancien client VIP déçu',30,20)});b.vip=b.vip.filter(v=>v.mood>=15);
 // salle des marchés
 if(b.desk.rogue>0&&Math.random()<0.15){const loss=b.desk.rogue;b.cash-=loss;b.desk.rogue=0;const t=b.desk.traders.find(x=>x.sty==='Cowboy');if(t)b.desk.traders=b.desk.traders.filter(x=>x!==t);mod({rep:-12,heat:10});stat('rogue');openModal({title:'💣 Trader fou !',text:`<p>Ton trader ${t?esc(t.n):'vedette'} cachait des positions géantes depuis des mois. Perte révélée : <b>${fmt(loss)}</b>.</p><p>La presse parle de « l’affaire ${t?esc(t.n.split(' ')[1]||t.n):'du siècle'} ».</p>`,choices:[{l:'Catastrophe'}]})}
 b.desk.mPnl=b.desk.traders.reduce((s,t)=>s+(t.pnl||0),0);b.desk.traders.forEach(t=>t.pnl=0);
 // historique
 b.mhist.push({p:L.profit||0,c:b.clients,v:bankValue(),r:rank()});if(b.mhist.length>120)b.mhist.shift();
 // notation (chaque trimestre)
 if(mo%3===0)rateBank(imp);
 // stress test en novembre
 if(mo===10&&b.stY!==d.getUTCFullYear()){b.stY=d.getUTCFullYear();openModal(stressTestModal())}
 // rapport annuel en janvier
 else if(mo===0&&b.arY!==d.getUTCFullYear()&&b.mhist.length>=6){b.arY=d.getUTCFullYear();openModal(annualReportModal())}
 // conseil d'administration (janvier, avril, juillet, octobre)
 else if([3,6,9].includes(mo)&&b.cY!==d.getUTCFullYear()*12+mo){b.cY=d.getUTCFullYear()*12+mo;openModal(boardMeetingModal())}
 // panique bancaire
 else if(Math.random()<(b.rating<=3?0.04:0.004)+(S.market.regime==='krach'?0.02:0)+(S.heat>70?0.02:0))openModal(bankRunModal());
 // employés
 else if(b.emp.moral<30&&Math.random()<0.4)openModal(strikeModal());
 else if(b.emp.moral>85&&Math.random()<0.05){mod({rep:4});imp.push('🏆 Ta banque est élue « meilleure entreprise où travailler » !');stat('bestEmployer')}
 // VIP : demandes
 else if(b.vip.length&&Math.random()<0.25)openModal(vipRequest());
 // banque d'investissement : mandats
 else if(b.ib&&Math.random()<0.35)openModal(ibMandate());
 // assurances : catastrophe
 if(Object.keys(b.ins).length&&Math.random()<0.03){const c=pick(['Tempête historique sur l’Ouest','Inondations dans le Sud','Grêle géante sur la région parisienne','Épidémie de grippe']);let cost=0;Object.entries(b.ins).forEach(([k,x])=>{if(k!=='vie')cost+=b.clients*x.pen*INS[k].prem*R(0.025,0.075)});b.cash-=cost;imp.push(`🌪️ ${c} : tes assurances indemnisent les clients (−${fmt(cost)}).`)}}
function newVip(imp){const T=pick(VIPT),w=Math.round(R(...T.w)/1e5)*1e5;const vn=vipName(T.t);const v={id:uid(),n:vn.n,o:vn.o,t:T.t,w,mood:70,shady:!!T.shady};S.bank.vip.push(v);stat('vips');if(S.bank.vip.length>=10)stat('vip10');imp&&imp.push(`👑 Nouveau client VIP : ${v.n}, ${v.t} (${fmt(w)} de fortune) !`);return v}
function vipModal(id){const b=S.bank,v=b.vip.find(x=>x.id===id);if(!v)return null;
 return {title:`👑 ${OFLAG[v.o]||''} ${esc(v.n)}`,rt:v.n,text:`<p>${v.t} · fortune confiée : <b>${fmt(v.w)}</b> · rapporte ≈ ${fmt(v.w*0.004/12*(v.deal||1))}/mois</p><p>Humeur : <b>${Math.round(v.mood)}/100</b> ${v.mood>70?'😊':v.mood>40?'😐':'😠'}</p>`,choices:[
  {l:'🍽️ L’inviter à déjeuner au Ritz',sub:'+15 humeur · 3 000 €',f:()=>{S.cash-=3000;v.mood=clamp(v.mood+15);if(Math.random()<0.2){giveTip(true);return `${v.n} te confie une info en or au dessert… (tuyau dans Marchés)`}return `${v.n} a passé un excellent moment.`}},
  {l:'💎 Lui proposer une gestion sur mesure',sub:'60 % : +30 % de revenus · 40 % : −10 humeur',f:()=>{if(Math.random()<0.6){v.deal=(v.deal||1)*1.3;return 'Accepté ! Ton client te confie plus de business.'}v.mood-=10;return '« Vous me prenez pour un pigeon ? »'}},
  {l:'🚪 Se séparer de ce client',f:()=>{b.vip=b.vip.filter(x=>x!==v);if(v.shady)mod({heat:-8});return `Tu mets fin à la relation avec ${v.n}.`}},{l:'Fermer'}]}}
function vipRequest(){const b=S.bank,v=pick(b.vip);const big=v.w*0.01;
 const R2=[[`💸 ${v.n} exige un taux exceptionnel`,`${v.t} menace d’aller voir ailleurs sans un geste.`,[['Accepter','−30 % de revenus sur ce client, +25 humeur',()=>{v.deal=(v.deal||1)*0.7;v.mood+=25;return 'Ton client est ravi.'}],['Refuser','−25 humeur',()=>{v.mood-=25;return 'Il boude.'}]]],
  [`🕵️ ${v.n} veut « optimiser » sa fortune`,`${v.t} te demande de cacher une partie de sa fortune au fisc.`,[['Accepter','+30 humeur, soupçons +10',()=>{v.mood+=30;mod({heat:10});stat('laundry');return 'Un petit montage aux îles Caïmans…'}],['Refuser','−30 humeur, +2 réputation',()=>{v.mood-=30;mod({rep:2});return 'Tu restes dans les clous.'}]]],
  [`🎉 Invitation de ${v.n}`,`${v.t} t’invite à son anniversaire sur son yacht à Saint-Tropez.`,[['Y aller','+20 humeur, +2 réputation, −stress',()=>{v.mood+=20;mod({rep:2,stress:-5});if(Math.random()<0.4){const n=newVip();return `Soirée folle. Tu y rencontres ${n.n}, qui devient client !`}return 'Soirée inoubliable.'}],['Décliner poliment','−10 humeur',()=>{v.mood-=10;return 'Il est un peu vexé.'}]]],
  [`🛥️ ${v.n} veut un crédit géant`,`${v.t} veut emprunter ${fmt(big)} pour un nouveau yacht.`,[['Accorder',`80 % : +${fmt(big*0.15)} d’intérêts · 20 % : −${fmt(big*0.5)}`,()=>{if(Math.random()<0.8+bon('cro')*0.2){b.cash+=big*0.15;v.mood+=15;return 'Il rembourse rubis sur l’ongle.'}b.cash-=big*0.5;return 'Il fait faillite. Le yacht est saisi… à moitié prix.'}],['Refuser','−20 humeur',()=>{v.mood-=20;return 'Il trouve un autre banquier pour ça.'}]]],
  [`😤 ${v.n} se plaint`,`${v.t} trouve que son conseiller ne le rappelle pas assez vite.`,[['Lui dédier un conseiller 24h/24',`−${fmt(30000)} · +25 humeur`,()=>{b.cash-=30000;v.mood+=25;return 'Service 5 étoiles.'}],['Lui envoyer des fleurs','+8 humeur',()=>{v.mood+=8;return 'C’est un début.'}]]]];
 if(v.shady)R2.push([`🔫 ${v.n} a un service à te demander`,`${v.t} veut faire transiter des fonds « sensibles ».`,[['Accepter',`+${fmt(big*0.05)} pour la banque, soupçons +18`,()=>{b.cash+=big*0.05;mod({heat:18*(1-bon('compliance'))});v.mood+=30;return 'Les fonds transitent discrètement.'}],['Refuser','Il part (et il est rancunier)',()=>{b.vip=b.vip.filter(x=>x!==v);addEnemy(v.n,'un oligarque à qui tu as dit non',60,60);return 'Il quitte ta banque en te jurant que tu le regretteras.'}]]]);
 const [t,x,ch]=pick(R2);return {title:t,rt:t,text:`<p>${x}</p>`,choices:ch.map(([l,sub,f])=>({l,sub,f:()=>{const r=f();v.mood=clamp(v.mood);return r}}))}}

// ---- Notation, stress test, panique ----
function rateBank(imp){const b=S.bank,L=b.lm||b.last||{};const yc=(L.agCost||0)*12+(L.staff||0)*12;let t=4+(b.avgP>0?1:-1)+(b.cash>yc?1:b.cash<0?-2:0)+(bankValue()>1e9?1:0)+(bankValue()>1e10?1:0)-(S.heat>50?1:0)-(b.neg?2:0)+(b.stPass?1:0)+(b.keys.cro?1:0)-(b.desk.lim>=4?1:0);t=clamp(t,0,8);
 if(t!==b.rating){const up=t>b.rating;b.rating+=up?1:-1;const ag=pick(AGENCIES_R);const msg=`${ag} ${up?'relève':'dégrade'} la note de ${b.name} à ${RATINGS[b.rating]}.`;pushNews(msg,up?'':'big');imp.push(`${up?'📈':'📉'} ${msg}`);b.sent*=up?1.04:0.94;if(b.rating===8)stat('aaa')}}
function stressTestModal(){const b=S.bank,L=b.lm||b.last||{};const yc=((L.agCost||0)+(L.staff||0))*12;const sc=b.rating/2+(b.cash>yc?2:b.cash>0?1:-2)+R(-1,1)+(b.keys.cro?1:0)-(b.desk.lim>=2?1:0);
 let res,t;if(sc>=6){res='A';b.stPass=1;mod({rep:3});b.sent*=1.03;t='Ta banque passe le test haut la main. La BCE la cite en exemple.';stat('stressA')}else if(sc>=3.5){res='B';b.stPass=0;t='Test réussi, sans briller. La BCE te recommande de renforcer ta trésorerie.'}else{res='C';b.stPass=0;const f=Math.max(1e5,bankValue()*0.01);b.cash-=f;b.noDivUntil=S.week+52;mod({rep:-6});b.sent*=0.92;t=`Échec ! Amende de ${fmt(f)} et interdiction de verser des dividendes pendant 1 an.`;stat('stressC')}
 return {title:`🏛️ Stress test de la BCE — note ${res}`,text:`<p>La BCE simule une crise géante (krach, chômage de masse, faillites en chaîne) sur ta banque.</p><p><b>${t}</b></p><p class="muted">Pour réussir : bonne notation, trésorerie supérieure à un an de charges, directeur des risques, salle des marchés pas trop risquée.</p>`,choices:[{l:'Compris'}]}}
function bankRunModal(){const b=S.bank,v=bankValue(),gc=Math.max(2e5,Math.min(v*0.05,Math.max(0,b.cash)*0.4));stat('bankrun');
 return {title:'🏃 Panique bancaire !',rt:'Panique bancaire',text:`<p>Une rumeur affole les clients de ${esc(b.name)} : des files d’attente se forment devant les agences, l’appli plante sous les demandes de retrait.</p><p class="muted">Note actuelle : ${RATINGS[b.rating]}</p>`,choices:[
  {l:'🛡️ Garantir tous les dépôts',sub:`−${fmt(gc)}`,f:()=>{b.cash-=gc;mod({rep:3});return 'Les clients se calment. La confiance revient.'}},
  {l:'🏦 Prêt d’urgence de la BCE',sub:'La BCE prend 10 % de ta banque',f:()=>{b.own*=0.9;b.rating=Math.max(0,b.rating-1);return 'La BCE éteint l’incendie, contre une part de ta banque.'}},
  {l:'📺 Rassurer en direct au JT',sub:`${Math.round(clamp(0.3+S.rep/200,0.1,0.9)*100)} % de réussite`,f:()=>{if(Math.random()<clamp(0.3+S.rep/200,0.1,0.9)){mod({rep:4});return 'Ton calme impressionne : la panique s’arrête net.'}b.clients*=0.8;mod({rep:-6});return 'Tu transpires à l’écran… la panique s’aggrave. −20 % de clients.'}},
  {l:'🚫 Limiter les retraits',sub:'−15 % de clients, −8 réputation',f:()=>{b.clients*=0.85;mod({rep:-8});b.brand.notor=clamp(b.brand.notor-10);return 'Les clients restants sont furieux.'}}]}}

// ---- Conseil d'administration & employés & rapport ----
function boardMeetingModal(){const b=S.bank;const R3=[
  ['💰 Augmenter le dividende de 25 points',()=>{b.divRate=Math.min(0.75,b.divRate+0.25);b.sat=clamp(b.sat+10);return 'Dividende augmenté. Les actionnaires applaudissent.'}],
  ['✂️ Plan d’économies (−10 % de coûts des unités)',()=>{b.upkMod-=0.1;b.emp.moral-=15;return 'Coûts réduits. Les salariés grincent des dents.'}],
  ['🎁 Te verser des stock-options (+2 % du capital)',()=>{b.own=Math.min(1,b.own+0.02);b.sat=clamp(b.sat-10);mod({rep:-2});return 'Tu t’offres 2 % de la banque. Les petits actionnaires râlent.'}],
  ['🛒 Acquisition ambitieuse (−15 % de trésorerie, +20 % de clients)',()=>{b.cash-=Math.max(0,b.cash)*0.15;b.lines[0].clients*=1.2;return 'Acquisition bouclée.'}],
  ['🧑‍⚖️ Nommer un administrateur indépendant',()=>{b.sat=clamp(b.sat+10);mod({heat:-5});return 'La gouvernance s’améliore. Les régulateurs apprécient.'}],
  ['🌱 Plan climat (sortir des énergies fossiles)',()=>{mod({rep:5});b.brand.notor+=5;return 'Ta banque devient plus verte. Image en hausse.'}]];
 const [t,f]=pick(R3);const pass=()=>b.own>=0.5||Math.random()<b.sat/100;
 return {title:'🏛️ Conseil d’administration',rt:'Vote du conseil',text:`<p>Les administrateurs de ${esc(b.name)} se réunissent. À l’ordre du jour :</p><p><b>${t}</b></p><p class="muted">${b.own>=0.5?'Tu as la majorité : ton vote est décisif.':`Tu n’as pas la majorité : le conseil suit ou non selon la satisfaction des actionnaires (${Math.round(b.sat)}/100).`}</p>`,choices:[
  {l:'✅ Voter pour',f:()=>pass()?f():'❌ Le conseil rejette la résolution malgré ton vote.'},
  {l:'❌ Voter contre',f:()=>b.own<0.5&&Math.random()<0.3?`Le conseil passe outre ton avis ! ${f()}`:'Résolution rejetée.'}]}}
function strikeModal(){const b=S.bank,L=b.lm||b.last||{revenue:20000};return {title:'✊ Grève générale dans ta banque',text:`<p>Le moral est au plus bas (${Math.round(b.emp.moral)}/100). Les syndicats bloquent les agences.</p>`,choices:[
 {l:'Négocier une augmentation générale',sub:`−${fmt(L.revenue*0.5)} · moral +25`,f:()=>{b.cash-=L.revenue*0.5;b.emp.moral+=25;return 'Accord signé. Le travail reprend.'}},
 {l:'Tenir bon',sub:`Perte d’une semaine de revenus · −4 réputation`,f:()=>{b.cash-=L.revenue/4.33;mod({rep:-4});b.emp.moral+=5;return 'Une semaine de grève. Les clients sont furieux.'}}]}}
function annualReportModal(){const b=S.bank,H=b.mhist.slice(-12);const P=H.reduce((s,x)=>s+x.p,0),c0=H[0].c,c1=b.clients,v0=H[0].v,v1=bankValue();const yr=curDate().getUTCFullYear()-1;
 const rec=!b.bestYear||P>b.bestYear.p;if(rec)b.bestYear={y:yr,p:P};
 return {title:`📊 Rapport annuel ${yr} — ${esc(b.name)}`,text:`<div class="grid2"><div><span>Bénéfice de l’année</span><br><b class="${P>=0?'up':'down'}">${fmt(P)}</b>${rec?' 🏆':''}</div><div><span>Clients</span><br><b>${nb(c1)}</b> <small class="${c1>=c0?'up':'down'}">${pct(c1/Math.max(1,c0)-1)}</small></div><div><span>Valeur</span><br><b>${fmt(v1)}</b> <small class="${v1>=v0?'up':'down'}">${pct(v1/Math.max(1,v0)-1)}</small></div><div><span>Classement</span><br><b>${rank()}e</b></div><div><span>Note financière</span><br><b>${RATINGS[b.rating]}</b></div><div><span>Clients VIP</span><br><b>${b.vip.length}</b></div><div><span>Notoriété</span><br><b>${Math.round(b.brand.notor)}/100</b></div><div><span>Moral des salariés</span><br><b>${Math.round(b.emp.moral)}/100</b></div></div>
 ${chartSVG(H.map(x=>x.v),300,80,1)}<p class="muted">${rec?`🏆 Meilleure année de l’histoire de la banque !`:`Record : ${fmt(b.bestYear.p)} en ${b.bestYear.y}.`}</p>`,choices:[{l:'Fermer le rapport'}]}}

// ---- Métiers ----
function genTrader(){const sty=pick(Object.keys(DESK_STY)),sk=RI(35,95);return {id:uid(),n:`${Math.random()<0.5?pick(MALE):pick(FEMALE)} ${pick(NOMS)}`,sty,sk,sal:Math.round((80000+sk*3000)*(sty==='Star'?1.6:1)/1000)*1000,pnl:0}}
function deskModal(){const b=S.bank,D=b.desk;const c3=[genTrader(),genTrader(),genTrader()];
 return {title:'📉 Salle des marchés',rt:'Salle des marchés',text:`<p>${D.traders.length} trader(s) · limite de risque : <b>${DESK_LIM.find(x=>x[1]===D.lim)[0]}</b> · résultat du dernier mois : <b class="${D.mPnl>=0?'up':'down'}">${fmt(D.mPnl)}</b></p>${D.traders.map(t=>`<div class="log">📈 <b>${esc(t.n)}</b> · ${t.sty} · talent ${t.sk} · ${fmt(t.sal)}/an</div>`).join('')}<p class="muted">Styles : Prudent (stable), Quant (régulier), Star (gros gains), Cowboy (tout ou rien… et parfois des positions cachées si la limite est élevée).</p>`,choices:[
  ...(D.traders.length<6?c3.map(t=>({l:`➕ Recruter ${t.n} (${t.sty}, ${t.sk})`,sub:`${fmt(t.sal)}/an`,f:()=>{D.traders.push(t);return deskModal()}})):[]),
  {l:'⚖️ Changer la limite de risque',f:()=>({title:'⚖️ Limite de risque',text:'<p>Plus la limite est haute, plus les gains et les pertes sont gros.</p>',choices:DESK_LIM.map(([l,v])=>({l:l+(D.lim===v?' ✓':''),f:()=>{D.lim=v;return deskModal()}}))})},
  ...(D.traders.length?[{l:'🚪 Licencier le moins bon',f:()=>{const w=D.traders.slice().sort((a,c)=>a.sk-c.sk)[0];D.traders=D.traders.filter(x=>x!==w);return deskModal()}}]:[]),{l:'Fermer'}]}}
function fundsModal(){const b=S.bank;
 return {title:'💼 Gestion d’actifs',rt:'Gestion d’actifs',text:`<p>Lance des fonds d’investissement et touche des frais sur l’argent géré. Ils grossissent avec tes clients, ta notoriété et leurs performances.</p>${Object.entries(b.funds).map(([k,f])=>`<div class="log">${FUNDS[k].t} · encours <b>${fmt(f.aum)}</b> · perf récente ${pct(f.perf||0)} · frais ${pc(FUNDS[k].fee)}</div>`).join('')}`,choices:Object.entries(FUNDS).filter(([k])=>!b.funds[k]).map(([k,F])=>({l:`🚀 Lancer : ${F.t}`,sub:`2 M€ · frais ${pc(F.fee)}/an sur l’encours`,dis:b.cash<2e6,f:()=>{b.cash-=2e6;b.funds[k]={aum:1e7+b.clients*500,perf:0};if(k==='esg')mod({rep:2});stat('funds');return fundsModal()}})).concat([{l:'Fermer'}])}}
function ibMandate(){const b=S.bank,D=pick(HOLDS),L=b.lm||b.last||{revenue:20000};const fee=Math.max(50000,L.revenue*R(0.5,3)),typ=pick(['🤝 Fusion','🔔 Introduction en bourse','💼 Rachat avec effet de levier (LBO)','🛡️ Défense contre une OPA']),ch=clamp(0.45+(b.ib.sk||0)/200+bon('cco')+S.skill/500,0.1,0.92);
 return {title:`${typ} : nouveau mandat`,rt:'Mandat',text:`<p>${D.n.replace(/^\S+ /,'')} cherche une banque conseil. Commission : <b>${fmt(fee)}</b>.</p><p class="muted">Chances de succès ≈ ${Math.round(ch*100)} % (elles montent avec l’expérience de ton pôle).</p>`,choices:[
  {l:'Accepter le mandat',f:()=>{if(Math.random()<ch){b.cash+=fee;b.ib.sk=Math.min(60,(b.ib.sk||0)+3);b.ib.deals=(b.ib.deals||0)+1;stat('ibDeals');mod({rep:1});return `✅ Opération réussie ! +${fmt(fee)} de commission.`}mod({rep:-2});return '❌ L’opération capote. Pas de commission.'}},
  {l:'Exiger une commission double',sub:`${Math.round(ch*60)} % de chances`,f:()=>{if(Math.random()<ch*0.6){b.cash+=fee*2;b.ib.deals=(b.ib.deals||0)+1;stat('ibDeals');return `💰 Ils acceptent ! +${fmt(fee*2)}.`}return 'Le client choisit une banque concurrente.'}},
  {l:'Refuser'}]}}
function insModal(){const b=S.bank;
 return {title:'🛡️ Assurances',rt:'Assurances',text:`<p>Vends des assurances à tes clients : chaque contrat rapporte une prime, moins les sinistres. Attention aux catastrophes naturelles !</p>${Object.entries(b.ins).map(([k,x])=>`<div class="log">${INS[k].t} · ${pc(x.pen,0)} des clients · sinistres ${pc(x.claims||0.8,0)} des primes</div>`).join('')}`,choices:Object.entries(INS).filter(([k])=>!b.ins[k]).map(([k,I])=>({l:`🚀 Lancer : ${I.t}`,sub:`1 M€ · prime moyenne ${fmt(I.prem)}/an`,dis:b.cash<1e6,f:()=>{b.cash-=1e6;b.ins[k]={pen:0.01,claims:0.8};stat('insurance');return insModal()}})).concat([{l:'Fermer'}])}}

// ---- Marque ----
function brandModal(){const b=S.bank,B=b.brand,L=b.lm||b.last||{revenue:20000},Rw=Math.max(20000,L.revenue/4.33);
 return {title:`${B.logo} Marque & marketing`,rt:'Marketing',text:`<p>Notoriété : <b>${Math.round(B.notor)}/100</b> (elle baisse un peu chaque mois)${B.slogan?` · slogan : « ${esc(B.slogan)} »`:''}</p><p class="muted">La notoriété augmente les nouveaux clients et les chances d’attirer des VIP.</p>`,choices:[
  {l:'📣 Lancer une campagne',f:()=>campModal()},
  {l:'🏷️ Renommer ta banque',sub:'Nom au choix ou au hasard 🎲',f:()=>bankRenameModal()},
  {l:'🎨 Changer le logo',f:()=>({title:'🎨 Logo',text:'<p>Choisis ton emblème :</p>',choices:LOGOS.map(l=>({l:`${l}${B.logo===l?' ✓':''}`,f:()=>{B.logo=l;return brandModal()}}))})},
  {l:'🖌️ Changer la couleur',f:()=>({title:'🖌️ Couleur',text:'<p>Couleur de la marque :</p>',choices:BCOLORS.map(([n,c])=>({l:`<span style="color:${c}">●</span> ${n}${B.color===c?' ✓':''}`,f:()=>{B.color=c;return brandModal()}}))})},
  {l:'✍️ Changer le slogan',f:()=>({title:'✍️ Slogan',text:`<input type="text" id="slogan" value="${esc(B.slogan)}" maxlength="60" placeholder="Ex : Votre argent, notre passion">`,choices:[{l:'Valider',f:()=>{B.slogan=(($('#slogan')||{}).value||'').trim().slice(0,60);if(B.slogan)B.notor=clamp(B.notor+2);return brandModal()}},{l:'Retour',f:()=>brandModal()}]})},
  {l:'Fermer'}]}}
function campModal(){const b=S.bank,L=b.lm||b.last||{revenue:20000},Rw=Math.max(20000,L.revenue/4.33);
 const CAN=[['📱 Réseaux sociaux',1,5,0.3,0],['🪧 Affichage dans le métro',2,8,0.4,0],['📺 Publicité télé',5,15,0.7,0],['🏟️ Sponsoring sportif',4,10,0.3,3]];
 return {title:'📣 Campagne de pub',rt:'Campagne',text:'<p>Quel canal ?</p>',choices:CAN.map(([l,c,n,inf,rp])=>({l,sub:`${fmt(Rw*c)} · +${n} notoriété · +${Math.round(inf*100)} % de nouveaux clients (2 mois)${rp?` · +${rp} réputation`:''}`,dis:b.cash<Rw*c,f:()=>({title:`${l} — cible`,text:'<p>Quelle cible ?</p>',choices:[['🧑‍🎤 Les jeunes',['neo','crypto','influ','detail']],['👨‍👩‍👧 Les familles',['detail','mutualiste','immo','verte']],['🎩 Les riches',['privee','luxe','foot','offshore','discrete']],['🏭 Les entreprises',['pro','affaires']],['🌍 Tout le monde','all']].map(([tl,types])=>({l:tl,f:()=>{b.cash-=Rw*c;b.brand.notor=clamp(b.brand.notor+n);b.camp.push({t:l,types,inf:types==='all'?inf*0.7:inf,w:9});if(rp)mod({rep:rp});if(tl.includes('riches')&&Math.random()<0.5){const v=newVip();return `Campagne lancée ! Et un VIP te rejoint : ${v.n} (${v.t}).`}stat('campaigns');return `${l} lancée auprès de la cible « ${tl.replace(/^\S+ /,'')} » !`}}))})})).concat([{l:'Retour',f:()=>brandModal()}])}}

// ---- Employés ----
function empCount(){const b=S.bank;return Math.round(b.lines.reduce((s,l)=>s+l.units*({detail:12,mutualiste:8,verte:10,pro:15,immo:10}[l.t]||6),0)+b.desk.traders.length+Object.values(b.keys).filter(Boolean).length+Object.keys(b.funds).length*20+(b.ib?40:0)+Object.keys(b.ins).length*30)}
function empModal(){const b=S.bank,E=b.emp,n=empCount();
 return {title:'👥 Employés & culture',rt:'Employés',text:`<p><b>${nb(n)}</b> salariés · moral <b>${Math.round(E.moral)}/100</b> ${E.moral>70?'😊':E.moral>40?'😐':'😠'} · culture ${CULT[E.cult].t}${E.tele?' · télétravail ✓':''}</p><p class="muted">Le moral joue sur les revenus. Sous 30, gare à la grève.</p>`,choices:[
  {l:'🎁 Prime pour tout le monde',sub:`${fmt(n*1000)} · moral +15`,dis:b.cash<n*1000,f:()=>{b.cash-=n*1000;E.moral=clamp(E.moral+15);return empModal()}},
  {l:'🌴 Séminaire à Marrakech',sub:`${fmt(n*800)} · moral +10, +1 réputation`,dis:b.cash<n*800,f:()=>{b.cash-=n*800;E.moral=clamp(E.moral+10);mod({rep:1});return empModal()}},
  {l:E.tele?'🏢 Supprimer le télétravail':'🏠 Autoriser le télétravail',sub:E.tele?'Moral −10':'Moral +8, −5 % de nouveaux clients',f:()=>{E.tele=!E.tele;E.moral=clamp(E.moral+(E.tele?8:-10));return empModal()}},
  {l:'🎭 Changer la culture d’entreprise',f:()=>({title:'🎭 Culture',text:'<p>Quelle culture veux-tu ?</p>',choices:Object.entries(CULT).map(([k,c])=>({l:c.t+(E.cult===k?' ✓':''),sub:c.d,f:()=>{E.cult=k;return empModal()}}))})},
  {l:'✂️ Plan social',sub:'−10 % de coûts des unités · moral −30 · −5 réputation',f:()=>{b.upkMod-=0.1;E.moral=clamp(E.moral-30);mod({rep:-5});addEnemy('Les syndicats de ta banque','les salariés de ta banque',50,35);return empModal()}},
  {l:'Fermer'}]}}

// ---- Carte ----
function franceMap(){const b=S.bank,W=300,H=290,px=(la,lo)=>[((lo+5.2)/14.2)*W,((51.4-la)/10.2)*H];const poly=P=>P.map(([la,lo])=>px(la,lo).map(x=>x.toFixed(1)).join(',')).join(' ');const mx=Math.max(1,...Object.values(b.geo));
 const dots=FRC.filter(c=>c[5]).map(c=>{const [x,y]=px(c[5],c[6]),n=b.geo[c[0]]||0,r=n?3+Math.sqrt(n/mx)*14:2.5;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${n?b.brand.color:'#3a4a40'}" fill-opacity="${n?0.75:1}"/>${n?`<text x="${x.toFixed(1)}" y="${(y-r-2).toFixed(1)}" fill="#edf3ee" font-size="9" text-anchor="middle">${n}</text>`:''}`}).join('');
 return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;margin-top:6px"><polygon points="${poly(FR_POLY)}" fill="#1b2e22" stroke="#27412f" stroke-width="1.5"/><polygon points="${poly(COR_POLY)}" fill="#1b2e22" stroke="#27412f" stroke-width="1.5"/>${dots}</svg>`}
function cityModal(k){const b=S.bank,c=FRK[k],l=b.lines[0],T=TYPES[l.t],cost=T.cost*c[3];
 return {title:`📍 ${c[1]}`,rt:c[1],text:`<p>${b.geo[k]||0} ${T.units} · population ${c[2]} M · clients ${c[4]>1.1?'aisés (revenus +'+Math.round((c[4]-1)*100)+' %)':c[4]<1?'modestes':'classiques'} · coût ${c[3]>1?'+'+Math.round((c[3]-1)*100)+' %':c[3]<1?Math.round((c[3]-1)*100)+' %':'normal'}</p><p class="muted">Couverture idéale : ${Math.round(c[2]*20)} ${T.units}.</p>`,choices:[1,10,100].map(n=>({l:`+${n} ${n>1?T.units:T.unit}`,sub:fmt(cost*n),dis:b.cash<cost*n,f:()=>{b.cash-=cost*n;l.units+=n;b.geo[k]=(b.geo[k]||0)+n;return cityModal(k)}})).concat([{l:'Fermer'}])}}

// ---- Panneau ----
function bank2Sections(){const b=S.bank,H=b.mhist;let h='';
 h+=sec('b2_dash','📈 Tableau de bord',()=>H.length<2?'<p class="muted">Les graphiques apparaîtront après quelques mois.</p>':`<p class="muted">Bénéfice mensuel</p>${chartSVG(H.map(x=>x.p),300,80,1)}<p class="muted">Clients</p>${chartSVG(H.map(x=>x.c),300,80,1,nb)}<p class="muted">Valeur de la banque</p>${chartSVG(H.map(x=>x.v),300,80,1)}<p class="muted">Classement : ${H.map(x=>x.r).slice(-12).join(' → ')}</p>`);
 h+=sec('b2_reg',`🏛️ Note ${RATINGS[b.rating]} · régulation`,()=>`<div class="grid2"><div><span>Note financière</span><br><b class="${b.rating>=6?'up':b.rating<=3?'down':''}">${RATINGS[b.rating]}</b></div><div><span>Confiance des clients</span><br><b>${pc(trust()-0.85+0.85,0)}</b></div><div><span>Dernier stress test</span><br><b>${b.stY?(b.stPass?'Réussi ✓':'Moyen ou raté'):'Pas encore'}</b></div><div><span>Dividendes</span><br><b>${b.noDivUntil>S.week?'🚫 Interdits':'Autorisés'}</b></div></div><p class="muted">Note révisée chaque trimestre (bénéfices, trésorerie, taille, soupçons, risques). Stress test de la BCE chaque novembre. Une mauvaise note fait fuir les clients et peut déclencher une panique bancaire.</p>`);
 if(b.home&&b.home!=='fr'&&CTRY[b.home]){const C=CTRY[b.home],T=TYPES[b.lines[0].t];h+=sec('b2_map',`🗺️ Agences ${C.f} ${C.n}`,()=>`<p>${esc(b.name)} est une banque étrangère (${C.f} ${C.n}) : ses <b>${nb(b.lines[0].units)} ${T.units}</b> sont dans son pays d’origine. Ses revenus suivent ce marché (×${C.rev}) et sa monnaie.</p><p class="muted">Régulateur : ${C.reg} · marché de ${nb(C.mk*68e6*0.25)} clients potentiels.</p>`)}else h+=sec('b2_map',`🗺️ Agences en France · couverture ${pc(geoCov(),0)}`,()=>{const T=TYPES[b.lines[0].t];return `<p class="muted">${b.lines[0].units} ${T.units} (${T.n}). Touche une ville pour y ouvrir des ${T.units}. Une bonne couverture du territoire attire plus de clients.</p>${franceMap()}`+FRC.map(c=>`<div class="stock" onclick="if(!queue.length)openModal(cityModal('${c[0]}'))"><div class="nm"><b>${c[1]}</b><small>${b.geo[c[0]]||0} / ${Math.round(c[2]*20)} conseillé · ${c[4]>1.1?'clients aisés':c[4]<1?'clients modestes':'clients classiques'}</small></div><div class="px">›</div></div>`).join('')});
 h+=sec('b2_brand',`${b.brand.logo} Marque · notoriété ${Math.round(b.brand.notor)}`,()=>`<p style="color:${b.brand.color};font-family:'DM Serif Display',serif;font-size:22px">${b.brand.logo} ${esc(b.name)}</p>${b.brand.slogan?`<p><i>« ${esc(b.brand.slogan)} »</i></p>`:''}${b.camp.length?`<p class="muted">Campagnes en cours : ${b.camp.map(c=>`${c.t} (${Math.ceil(c.w/4.33)} mois)`).join(' · ')}</p>`:''}`+fbtn('brand','🎨 Gérer la marque','Logo, couleur, slogan, campagnes ciblées'));
 h+=sec('b2_vip',`👑 Clients VIP (${b.vip.length})`,()=>(b.vip.length?b.vip.map(v=>`<div class="stock" onclick="if(!queue.length)openModal(vipModal('${v.id}'))"><div class="nm"><b>${OFLAG[v.o]||''} ${esc(v.n)}</b><small>${v.t} · ${fmt(v.w)} · ${fmt(v.w*0.004/12*(v.deal||1))}/mois</small></div><div class="px ${v.mood<35?'down':v.mood>70?'up':''}">${v.mood>70?'😊':v.mood>40?'😐':'😠'} ${Math.round(v.mood)}</div></div>`).join(''):'<p class="muted">Aucun VIP pour l’instant. Ta réputation, ta notoriété et une banque privée ou de luxe en attirent.</p>')+`<p class="muted">Jusqu’à ${4+Math.floor(S.rep/25)} VIP (selon ta réputation). Un VIP mécontent finit par partir.</p>`);
 h+=sec('b2_jobs','🏦 Métiers de la banque',()=>{const D=b.desk,F=Object.values(b.funds).reduce((s,f)=>s+f.aum,0),L=b.lm||{};return `${L.revenue?`<p class="muted">Ce mois-ci : VIP ${fmt(L.vip||0)} · marchés ${fmt(L.deskX||0)} · gestion d’actifs ${fmt(L.funds||0)} · assurances ${fmt(L.ins||0)}</p>`:''}`+fbtn('desk','📉 Salle des marchés',`${D.traders.length} trader(s) · dernier mois ${fmt(D.mPnl)}`)+fbtn('funds','💼 Gestion d’actifs',`${Object.keys(b.funds).length} fonds · encours ${fmt(F)}`)+(b.ib?`<p class="muted">🤝 Pôle banque d’investissement : ${b.ib.deals||0} opération(s) réussie(s). Des mandats arrivent régulièrement.</p>`:fbtn('ibOpen','🤝 Ouvrir un pôle banque d’investissement','5 M€ · fusions, introductions en bourse, LBO'))+fbtn('ins','🛡️ Assurances',`${Object.keys(b.ins).length}/4 produits`)});
 h+=sec('b2_emp',`👥 Employés · moral ${Math.round(b.emp.moral)}`,()=>`<p class="muted">${nb(empCount())} salariés · culture ${CULT[b.emp.cult].t}</p>`+fbtn('emp','👥 Gérer les équipes','Primes, séminaires, télétravail, culture, plan social'));
 return h}
function registerBank2Acts(){Object.assign(ACT,{brand(){openModal(brandModal())},desk(){openModal(deskModal())},funds(){openModal(fundsModal())},ins(){openModal(insModal())},emp(){openModal(empModal())},ibOpen(){const b=S.bank;if(b.cash<5e6)return 'Il faut 5 M€ dans la trésorerie.';b.cash-=5e6;b.ib={sk:0,deals:0};stat('ib');return '🤝 Pôle banque d’investissement ouvert ! Les premiers mandats vont arriver.'}});}
