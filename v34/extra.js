// ================= EMPIRE : holding, politique, réseau social, philanthropie, ennemis, résidence, crises, mini-jeux =================
const PARTIES=['Parti du Progrès','Union de la Droite Moderne','Les Écologistes Unis','Rassemblement Populaire'];
const RESID={
 paris:{t:'🇫🇷 Paris',tax:1,cost:1,d:'Ville natale. Impôts plein pot.'},
 londres:{t:'🇬🇧 Londres',tax:0.9,cost:1.3,sk:0.2,d:'La City : +compétence chaque mois'},
 geneve:{t:'🇨🇭 Genève',tax:0.6,cost:1.8,st:-1,d:'Calme et discret : −stress, impôts réduits'},
 lisbonne:{t:'🇵🇹 Lisbonne',tax:0.7,cost:0.8,hp:1,d:'Douceur de vivre, impôts réduits'},
 newyork:{t:'🇺🇸 New York',tax:1.1,cost:2,sk:0.3,rep:0.2,st:1,d:'Le centre du monde : +compétence, +réputation, +stress'},
 tokyo:{t:'🇯🇵 Tokyo',tax:1,cost:1.4,sk:0.15,hp:0.5,d:'Fascinante et inspirante'},
 dubai:{t:'🇦🇪 Dubaï',tax:0,cost:1.6,heat:-0.5,d:'Zéro impôt, et on ne pose pas de questions',min:2e6},
 monaco:{t:'🇲🇨 Monaco',tax:0,cost:2.5,rep:0.3,hp:1,d:'Zéro impôt sur le revenu, jet-set',min:5e6},
 bali:{t:'🇮🇩 Bali',tax:0.5,cost:0.5,st:-2,hp:1.5,sk:-0.2,d:'Vie de rêve : −stress, mais tu rouilles un peu'}
};
const ELECTIONS={maire:{t:'Maire',m:2,every:6,y0:2026,inf:15,dur:6},depute:{t:'Député',m:5,every:5,y0:2027,inf:35,dur:5},president:{t:'Président de la République',m:4,every:5,y0:2027,inf:65,dur:5}};

function ensureExtra(o){o.holding??=null;ensureHolding(o);ensureVentures(o);ensureReverse(o);o.pol??={inf:0,party:null,mandat:null,end:0,cand:null};o.soc??={f:RI(150,900)};o.phil??={found:false,given:0,legacy:0};
 o.enemies??=[{id:'kevin',n:o.chars?o.chars.rival.n:'Kevin Moreau',why:'ton rival de toujours',hate:40,power:20}];o.allies??=[];o.res??='paris';o.crisis??=null;o.lastCrisisW??=o.week||0}
function inf(){return S.pol.inf}

// ---- Mois : effets de l'empire ----
function extraMonth(imp){const P=S.pol,d=curDate(),mo=d.getUTCMonth(),yr=d.getUTCFullYear(),krach=S.market.regime==='krach';
 holdingMonth(imp);ventureMonth(imp);reverseMonth(imp);
 // politique
 P.inf=clamp(P.inf-1+companyInf()/12+(P.mandat==='maire'?0.5:P.mandat==='depute'?1:P.mandat==='president'?3:0)+Math.log10(Math.max(10,S.soc.f))/20);
 if(P.mandat&&S.week>=P.end){imp.push(`🏛️ Fin de ton mandat de ${ELECTIONS[P.mandat].t}.`);P.mandat=null}
 if(P.cand){const E=ELECTIONS[P.cand];if(mo===E.m&&(yr-E.y0)%E.every===0){openModal(electionModal(P.cand));P.cand=null}}
 // réseau social
 const s=S.soc;s.f=Math.max(50,s.f*0.99);const spons=s.f>=10000?s.f*0.01:0;if(spons){S.cash+=spons;S.inc+=spons}s.last=spons;
 // résidence
 const Rz=RESID[S.res];if(Rz.sk)S.skill=Math.max(0,S.skill+Rz.sk);if(Rz.st)S.stress=clamp(S.stress+Rz.st);if(Rz.hp)S.happy=clamp(S.happy+Rz.hp);if(Rz.rep)S.rep=Math.max(0,S.rep+Rz.rep);if(Rz.heat)S.heat=clamp(S.heat+Rz.heat);
 S.cash-=2400*4.33/13*(Rz.cost-1);
 // ennemis
 S.enemies.forEach(e=>e.hate=clamp(e.hate-0.8));S.enemies=S.enemies.filter(e=>e.hate>5);
 // crises
 if(S.crisis&&(S.crisis.done||S.crisis.step>=CRISES[S.crisis.k].steps.length)){S.crisis=null;stat('crises')}else if(S.crisis&&S.week>=S.crisis.next)openModal(crisisStep());
 else if(!S.crisis&&S.week-S.lastCrisisW>52*Math.round(6/DIF().crisis)&&Math.random()<0.012*DIF().crisis)startCrisis();
}
function enemyPlot(){const e=S.enemies.filter(e=>e.hate>=60).sort((a,b)=>b.hate-a.hate)[0];if(!e||Math.random()>0.08)return null;
 const types=['proces','presse','rumeur'];if(S.bank)types.push('sabotage');const t=pick(types);
 const dmd=RI(50000,500000),lose=RI(100000,900000);
 const T={proces:{t:`⚖️ ${e.n} t’attaque en justice`,x:`${e.n} (${e.why}) te poursuit pour « préjudice moral ». Il réclame ${fmt(dmd)}.`,ch:[
   {l:'Payer pour qu’il retire sa plainte',f:()=>{S.cash-=dmd;e.hate-=20;return 'Il encaisse. Pour l’instant.'}},
   {l:'Aller au procès',f:()=>{if(Math.random()<0.5+(S.friends.some(f=>f.type==='Avocat')?0.2:0)){e.hate+=10;e.power-=5;return 'Tu gagnes ! Il est ridiculisé.'}S.cash-=lose;mod({rep:-4});return 'Tu perds. Ça coûte cher.'}}]},
  presse:{t:`📰 ${e.n} balance à la presse`,x:`${e.n} (${e.why}) raconte à la presse tout ce qu’il sait sur toi.`,ch:[
   {l:'Démentir en bloc',f:()=>{if(S.holding&&S.holding.cos.some(c=>HD[c.k].cat==='media'))return 'Ton propre journal publie un démenti en une. Affaire étouffée.';mod({rep:-6,heat:6});return 'Personne ne te croit vraiment.'}},
   {l:'Contre-attaquer avec ses propres secrets',f:()=>{if(Math.random()<0.6){e.power-=10;e.hate+=10;return 'Tu ressors ses vieux dossiers. Match nul, mais il est affaibli.'}mod({rep:-10});return 'La guerre médiatique tourne à ton désavantage.'}}]},
  rumeur:{t:`🗣️ ${e.n} lance une rumeur`,x:`${e.n} répand sur les réseaux que tu serais ruiné.`,ch:[
   {l:'Poster une photo de ton yacht',f:()=>{S.soc.f*=1.05;return 'Rumeur balayée. Tes followers adorent.'}},
   {l:'Ignorer',f:()=>{S.soc.f*=0.9;mod({rep:-3});return 'Tu perds 10 % de followers.'}}]},
  sabotage:{t:`🕵️ ${e.n} sabote ta banque`,x:`${e.n} (${e.why}) débauche tes clients avec des méthodes douteuses.`,ch:[
   {l:'Porter plainte',f:()=>{mod({heat:-2});e.power-=5;S.bank.clients*=0.98;return 'La procédure traîne, tu perds 2 % de clients.'}},
   {l:'Rendre coup pour coup',f:()=>{mod({heat:6});e.hate+=15;return 'Guerre ouverte. Ça ne fait que commencer.'}}]}}[t];
 return {title:T.t,rt:T.t,text:`<p>${T.x}</p>`,choices:T.ch}}
function addEnemy(n,why,hate,power){const ex=S.enemies.find(e=>e.n===n);if(ex){ex.hate=clamp(ex.hate+hate);return}S.enemies.push({id:uid(),n,why,hate:clamp(hate),power:power||RI(10,50)});if(S.enemies.length>8)S.enemies.shift()}

// ---- Politique ----
function nextElection(k){const E=ELECTIONS[k],d=curDate();let y=d.getUTCFullYear();while((y-E.y0)%E.every!==0||(y===d.getUTCFullYear()&&d.getUTCMonth()>E.m))y++;return {y,m:E.m}}
function electionModal(k){const E=ELECTIONS[k];const ch=clamp((inf()*0.6+S.rep*0.4-E.inf*0.6)/100+0.35-(S.heat>50?0.2:0),0.05,0.9);
 if(Math.random()<ch){S.pol.mandat=k;S.pol.end=S.week+E.dur*52;stat('elu_'+k);mod({rep:6,happy:15});pushNews(`${S.name} élu(e) ${E.t} !`,'big');
  return {title:`🗳️ Élu(e) ${E.t} !`,text:`<p>Les urnes ont parlé : tu es élu(e) <b>${E.t}</b> pour ${E.dur} ans ! ${k==='president'?'Tu entres à l’Élysée. Tu peux accorder une grâce présidentielle (une seule fois).':k==='depute'?'Ton immunité parlementaire réduit tes soupçons futurs.':'Tu gagnes de l’influence chaque mois.'}</p>`,choices:[{l:'Discours de victoire'}]}}
 mod({happy:-8,rep:-2});return {title:'🗳️ Défaite',text:`<p>Tu perds l’élection (${E.t}). Il te faudra plus d’influence et de réputation la prochaine fois.</p>`,choices:[{l:'Rentrer à la maison'}]}}

// ---- Crises mondiales ----
const CRISES={
 subprimes:{n:'Crise des subprimes 2.0',steps:[
  ()=>({t:'🌪️ Crise des subprimes 2.0',x:'Des millions de crédits immobiliers pourris contaminent les marchés mondiaux. Les banques américaines vacillent. Les marchés plongent.',fx:()=>{S.market.regime='krach';S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.cat==='action')s.p*=d.sec==='banque'?0.8:0.9})},ch:[
   {l:'Vendre toutes tes actions maintenant',f:()=>{let v=0;S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.cat==='action'&&S.port[s.tk]){v+=S.port[s.tk]*s.p;delete S.port[s.tk];delete S.cost[s.tk]}});S.cash+=v;return `Tu sors du marché : ${fmt(v)} mis à l’abri.`}},
   {l:'Parier contre le marché (20 % de ton cash)',dis:()=>S.cash<10000,f:()=>{const a=Math.round(S.cash*0.2);S.cash-=a;S.crisis.bet=a;return `Tu mises ${fmt(a)} sur l’effondrement. Comme dans le film…`}},
   {l:'Ne rien faire et attendre',f:()=>'Tu gardes ton sang-froid.'}]}),
  ()=>({t:'💥 Une banque géante s’effondre',x:'Une banque d’affaires américaine centenaire fait faillite. C’est la panique mondiale.',fx:()=>{S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.cat==='action')s.p*=0.82;if(s.tk==='OR')s.p*=1.15})},ch:S.bank?[
   {l:'Accepter le plan de sauvetage de l’État',sub:'+trésorerie massive, mais l’État prend 30 % de ta banque',f:()=>{S.bank.cash+=Math.max(5e6,bankValue()*0.4);S.bank.own*=0.7;mod({rep:-5});return 'L’État te sauve… et entre à ton capital.'}},
   {l:'Racheter une banque en faillite pour 1 €',sub:'+beaucoup de clients, risque de pertes cachées',f:()=>{const l=S.bank.lines[0];l.clients+=lineCap(l)*0.5;l.units=Math.ceil(l.units*1.5);if(Math.random()<0.4){S.bank.cash-=Math.max(2e6,bankValue()*0.15);return 'Tu récupères des clients… et des pertes cachées énormes !'}mod({rep:6});return 'Coup de génie : tu rachètes un concurrent pour une bouchée de pain !'}},
   {l:'Tenir seul',sub:'Risqué',f:()=>{if(Math.random()<0.5){S.bank.cash-=Math.max(1e6,bankValue()*0.1);return 'Ta banque encaisse de lourdes pertes, mais tient debout.'}mod({rep:5});return 'Ta banque tient bon. Tu deviens un symbole de solidité.'}}]:[
   {l:'Acheter des actions bradées',sub:'Investit 20 % de ton cash',f:()=>{const a=Math.round(Math.max(0,S.cash)*0.2);['LUXE','GAUL','NVAI'].forEach(t=>buyRaw(t,a/3));return `Tu achètes ${fmt(a)} d’actions à prix cassé.`}},
   {l:'Se réfugier dans l’or',f:()=>{const a=Math.round(Math.max(0,S.cash)*0.2);buyRaw('OR',a);return `Tu places ${fmt(a)} en or.`}}]}),
  ()=>({t:'🌅 Les banques centrales sauvent le monde',x:'La BCE et la Fed inondent les marchés d’argent. La reprise s’annonce.',fx:()=>{S.market.regime='bulle';S.macro.rate=Math.max(0,S.macro.rate-0.01);if(S.crisis.bet){const g=S.crisis.bet*R(3,6);S.cash+=g;stat('bigshort_crisis');pushNews(`${S.name} a gagné une fortune en pariant sur la crise.`,'big')}},ch:[{l:'Ouf',f:()=>S.crisis.bet?`Ton pari contre le marché rapporte <b>${fmt(S.crisis.bet*4)}</b> environ ! 🎯`:'La tempête est passée.'}]})]},
 euro:{n:'Crise de l’euro',steps:[
  ()=>({t:'🇪🇺 Crise de l’euro',x:'Un pays du sud de l’Europe ne peut plus rembourser sa dette. Les taux s’envolent, l’euro vacille.',fx:()=>{S.market.stocks.forEach(s=>{const d=MK[s.tk];if(!d)return;if(d.sec==='banque')s.p*=0.75;if(d.cat==='oblig')s.p*=0.88;if(s.tk==='OR')s.p*=1.1})},ch:[
   {l:'Acheter sa dette à prix cassé (15 % de ton cash)',dis:()=>S.cash<10000,f:()=>{const a=Math.round(S.cash*0.15);S.cash-=a;S.crisis.bet=a;S.crisis.greek=1;return `Tu achètes ${fmt(a)} d’obligations à 30 % de leur valeur. Pari risqué !`}},
   {l:'Tout convertir en or',f:()=>{const a=Math.round(Math.max(0,S.cash)*0.3);buyRaw('OR',a);return `${fmt(a)} placés en or.`}},
   {l:'Attendre',f:()=>'Tu observes la tempête.'}]}),
  ()=>({t:'🗳️ Référendum de sortie de l’euro',x:'Le pays organise un référendum pour quitter l’euro. Le monde retient son souffle.',fx:()=>{},ch:[{l:'Voir le résultat',f:()=>{if(Math.random()<0.6){S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.sec==='banque')s.p*=1.2});if(S.crisis.greek){S.cash+=S.crisis.bet*2.5;return `Le pays reste dans l’euro ! Ta dette rachetée vaut 2,5 fois ta mise : +${fmt(S.crisis.bet*2.5)}.`}return 'Le pays reste dans l’euro. Soulagement général.'}S.market.regime='krach';return S.crisis.greek?'Le pays quitte l’euro. Ta dette ne vaut plus rien.':'Le pays quitte l’euro. Nouveau coup de froid sur les marchés.'}}]})]},
 crypto:{n:'Krach crypto',steps:[
  ()=>({t:'🪙 Krach crypto',x:'Une plateforme crypto géante fait faillite du jour au lendemain. Les cryptos s’effondrent de 60 %.',fx:()=>{['BTB','CAMB','DOGQ'].forEach(t=>stockBy(t).p*=0.4);if(has('crypto')){const l=S.bank.lines.find(l=>l.t==='crypto');l.clients*=lineUp(l,'safe')?0.9:0.7}},ch:[
   {l:'Acheter le creux (10 % de ton cash)',f:()=>{const a=Math.round(Math.max(0,S.cash)*0.1);['BTB','CAMB','DOGQ'].forEach(t=>buyRaw(t,a/3));return `Tu achètes ${fmt(a)} de cryptos bradées.`}},
   {l:'Tout vendre',f:()=>{let v=0;['BTB','CAMB','DOGQ'].forEach(t=>{if(S.port[t]){v+=S.port[t]*stockBy(t).p;delete S.port[t];delete S.cost[t]}});S.cash+=v;return `Tu sauves ${fmt(v)}.`}},
   {l:'HODL 💎🙌',f:()=>'Tu ne vends jamais. Jamais.'}]}),
  ()=>({t:'🚀 La crypto renaît',x:'Six mois plus tard, un grand pays adopte le Bitcoin comme monnaie officielle.',fx:()=>{['BTB','CAMB','DOGQ'].forEach(t=>stockBy(t).p*=R(1.8,3))},ch:[{l:'To the moon !'}]})]},
 bankrun:{n:'Panique bancaire',steps:[
  ()=>({t:'🏃 Panique bancaire généralisée',x:'Une rumeur folle sur les réseaux : « les banques vont bloquer les comptes ». Des files d’attente partout.',fx:()=>{S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.sec==='banque')s.p*=0.8})},ch:S.bank?[
   {l:'Garantir tous les dépôts',sub:'Coûte cher mais aucun client ne part',f:()=>{S.bank.cash-=Math.max(500000,bankValue()*0.08);mod({rep:6});return 'Tes clients sont rassurés. Ta réputation grimpe.'}},
   {l:'Fermer les guichets une semaine',sub:'Gratuit, mais −15 % de clients',f:()=>{S.bank.clients*=0.85;mod({rep:-8});return 'La colère gronde devant tes agences fermées.'}},
   {l:'Demander l’aide de la BCE',sub:'Elle prend 15 % de ta banque',f:()=>{S.bank.own*=0.85;return 'La BCE te soutient. Tu perds un peu de contrôle.'}}]:[
   {l:'Retirer tout ton argent en liquide',f:()=>{mod({stress:5});return 'Tu caches des billets sous ton matelas. Au cas où.'}},
   {l:'Garder ton calme',f:()=>{mod({stress:-2});return 'La panique retombe en quelques semaines.'}}]})]}
};
function startCrisis(){const k=pick(Object.keys(CRISES));S.crisis={k,step:0,next:S.week};S.lastCrisisW=S.week;pushNews(`DÉBUT DE LA ${CRISES[k].n.toUpperCase()}`,'big');openModal(crisisStep())}
function crisisStep(){const C=CRISES[S.crisis.k],st=C.steps[S.crisis.step](),nw0=netWorth();st.fx&&st.fx();S.crisis.step++;
 if(S.crisis.step>=C.steps.length){S.crisis.done=1}else S.crisis.next=S.week+RI(8,17);
 return {title:st.t,rt:st.t,text:`<p>${st.x}</p><p class="muted">${C.n} — étape ${S.crisis.step}/${C.steps.length}</p>`,choices:st.ch.map(c=>({...c,f:()=>{const r=c.f?c.f():null;if(S.crisis&&S.crisis.done){S.crisis=null;stat('crises');if(netWorth()>nw0)stat('crisisWin')}return r||null}}))}}

// ---- Mini-jeux ----
function tradeGame(g){// g:{stake,p,hist,pos,entry,t,cash}
 if(!g){const stakes=[1000,10000,100000,1e6].filter(a=>a<=S.cash);return {title:'⚡ Trading éclair',text:'<p>8 tours. Achète bas, vends haut (ou vends à découvert). Ta mise est multipliée par le mouvement du cours ×10. Chaque position coûte 3 % de frais.</p>',choices:stakes.map(a=>({l:`Miser ${fmt(a)}`,f:()=>{S.cash-=a;return tradeGame({stake:a,p:100,hist:[100],pos:0,entry:0,t:0,mom:gauss()*0.5})}})).concat([{l:'Annuler'}])}}
 const step=()=>{g.mom=gauss()*1.1;g.p=Math.max(20,g.p*(1+g.mom/100));g.hist.push(g.p);g.t++};
 const pnl=()=>g.pos?g.pos*(g.p-g.entry)/g.entry*10*g.stake:0;
 if(g.t>=8){const res=Math.max(0,g.stake+pnl());S.cash+=res;stat('tradeGame',res-g.stake);return {title:'⚡ Trading éclair — fin',text:`${chartSVG(g.hist,300,90)}<p>Résultat : <b class="${res>=g.stake?'up':'down'}">${res>=g.stake?'+':''}${fmt(res-g.stake)}</b></p>`,choices:[{l:'Rejouer',f:()=>tradeGame()},{l:'Fermer'}]}}
 const act=a=>()=>{if(a==='long'){g.pos=1;g.entry=g.p;g.stake*=0.97}else if(a==='short'){g.pos=-1;g.entry=g.p;g.stake*=0.97}else if(a==='close'){g.stake=Math.max(0,g.stake+pnl());g.pos=0}step();return tradeGame(g)};
 return {title:`⚡ Trading éclair — tour ${g.t+1}/8`,text:`${chartSVG(g.hist,300,90)}<p>Cours : <b>${g.p.toFixed(2)}</b> · position : ${g.pos>0?'📈 achetée':g.pos<0?'📉 vendue à découvert':'aucune'} · valeur : <b>${fmt(g.stake+pnl())}</b></p>`,choices:g.pos?[{l:'Clôturer la position',f:act('close')},{l:'Garder',f:act('wait')}]:[{l:'📈 Acheter',f:act('long')},{l:'📉 Vendre à découvert',f:act('short')},{l:'⏳ Attendre',f:act('wait')}]}}
const HANDS=['Hauteur valet','Hauteur roi','Hauteur as','Paire de 4','Paire de 9','Paire de dames','Paire d’as','Double paire','Brelan','Quinte','Couleur','Full','Carré','Quinte flush'];
function pokerGame(g){if(!g){const stakes=[1000,10000,100000,1e6].filter(a=>a*3<=S.cash);return {title:'🃏 Poker chez les milliardaires',text:'<p>Une partie privée dans un palace. Choisis ta cave.</p>',choices:stakes.map(a=>({l:`Blinde de ${fmt(a)}`,f:()=>{S.addict.jeu=clamp(S.addict.jeu+2);return pokerGame({b:a,me:RI(0,13),op:RI(0,13),pot:a*2,paid:a})}})).concat([{l:'Annuler'}])}}
 const opRaise=g.op>=8||Math.random()<0.25;const opMsg=opRaise?'Ton adversaire, un magnat du pétrole, relance en souriant.':'Ton adversaire tapote nerveusement ses jetons et suit.';
 const show=(mult)=>{const tot=g.paid*mult;S.cash-=tot-g.paid;let t;if(g.me>g.op||(g.me===g.op&&Math.random()<0.5)){const w=tot*2;S.cash+=w;stat('poker',w-tot);if(w-tot>=1e6)stat('pokerBig');t=`✅ Il montre ${HANDS[g.op]}. Tu gagnes ${fmt(w-tot)} !`}else{stat('poker',-tot);t=`❌ Il montre ${HANDS[g.op]}. Tu perds ${fmt(tot)}.`}return {title:'🃏 Abattage',text:`<p>Ta main : <b>${HANDS[g.me]}</b>.</p><p>${t}</p>`,choices:[{l:'Nouvelle main',f:()=>pokerGame()},{l:'Quitter la table'}]}};
 S.cash-=g.paid;
 return {title:'🃏 Ta main',text:`<p>Ta main : <b>${HANDS[g.me]}</b> (force ${g.me+1}/14).</p><p>${opMsg}</p>`,choices:[{l:'Se coucher',sub:`Tu perds ta blinde (${fmt(g.paid)})`,f:()=>{stat('poker',-g.paid);return {title:'🃏 Couché',text:`<p>Tu te couches. Il montre… ${opRaise&&g.op<8?'rien du tout. C’était un bluff !':HANDS[g.op]+'.'}</p>`,choices:[{l:'Nouvelle main',f:()=>pokerGame()},{l:'Quitter la table'}]}}},{l:'Suivre',sub:`Mise totale ×2`,dis:S.cash<g.paid,f:()=>{S.cash+=g.paid;return show(2)}},{l:'Tapis !',sub:'Mise totale ×5',dis:S.cash<g.paid*4,f:()=>{S.cash+=g.paid;if(g.op<9&&Math.random()<0.6){const w=g.paid*3;S.cash+=w;stat('poker',w);return {title:'🃏 Il se couche !',text:`<p>Ton tapis l’impressionne : il se couche. Tu ramasses ${fmt(w)}.</p>`,choices:[{l:'Nouvelle main',f:()=>pokerGame()},{l:'Quitter la table'}]}}return show(5)}}]}}
function auctionGame(g){if(!g){const [a,tr]=pick(ARTISTS);const est=Math.round(Math.exp(R(Math.log(20000),Math.log(8e6)))/100)*100;return auctionGame({artist:a,tr,t:pick(ART_TITLES),est,cur:est*0.6,max:est*R(0.8,1.6),r:0})}
 if(g.cur>g.max){return {title:'🔨 Adjugé !',text:`<p>Ton rival abandonne. « ${g.t} » de ${g.artist} est à toi pour <b>${fmt(g.cur)}</b> (estimation ${fmt(g.est)}).</p>`,choices:[{l:'Payer et repartir avec',dis:S.cash<g.cur,f:()=>{S.cash-=g.cur;S.art.push({id:uid(),artist:g.artist,tr:g.tr,t:g.t,v:g.est*R(0.85,1.15)});stat('auction');mod({happy:4});return `« ${g.t} » rejoint ta collection.`}},{l:'Renoncer (mauvaise réputation)',f:()=>{mod({rep:-3});return 'La salle murmure.'}}]}}
 return {title:'🔨 Vente aux enchères',text:`<p>« ${g.t} » — ${g.artist}. Estimation : ${fmt(g.est)}.</p><p>Enchère actuelle : <b>${fmt(g.cur)}</b>. Un collectionneur mystérieux surenchérit à chaque fois.</p>`,choices:[
  {l:`+5 % (${fmt(g.cur*1.05)})`,dis:S.cash<g.cur*1.05,f:()=>{g.cur*=1.05;if(g.cur<=g.max)g.cur*=1.03;return auctionGame(g)}},
  {l:`+20 % (${fmt(g.cur*1.2)})`,sub:'Peut décourager le rival… ou te faire surpayer',dis:S.cash<g.cur*1.2,f:()=>{g.cur*=1.2;if(Math.random()<0.3)g.max=Math.min(g.max,g.cur*0.99);if(g.cur<=g.max)g.cur*=1.03;return auctionGame(g)}},
  {l:'Abandonner',f:()=>`Le collectionneur mystérieux l’emporte à ${fmt(g.cur*1.05)}.`}]}}
function negoGame(g){const res=r=>({title:'🤝 Négociation',text:`<p>${r}</p>`,choices:[{l:'Continuer'}]});
 return {title:`🤝 Négociation — ${g.item}`,text:`<p>Le vendeur demande <b>${fmt(g.ask)}</b>. Patience du vendeur : ${'😐'.repeat(g.pat)}</p>`,choices:[0.7,0.85,0.95].map(f=>({l:`Proposer ${fmt(g.ask*f)}`,sub:f===0.7?'Offre agressive':f===0.85?'Offre ferme':'Offre raisonnable',dis:S.cash<g.ask*f,f:()=>{const o=g.ask*f;if(o>=g.min)return g.buy(o);g.pat--;if(g.pat<=0)return 'Le vendeur se lève et quitte la salle. Négociation rompue.';g.ask=Math.max(g.min,g.ask-(g.ask-g.min)*R(0.25,0.5));return negoGame(g)}})).concat([{l:`Accepter ${fmt(g.ask)}`,dis:S.cash<g.ask,f:()=>g.buy(g.ask)},{l:'Abandonner'}])}}

// ---- Actions de l'empire ----
Object.assign(ACT,{
 holdingCreate(){if(S.cash<50000)return 'Il faut 50 000 € pour créer une holding.';if(!spend())return;S.cash-=50000;S.holding={name:`${S.family.sur} Holding`,cos:[],last:0};stat('holding');return `🏛️ La « ${S.family.sur} Holding » est créée. Tu peux maintenant racheter des entreprises.`},
 company(k){if(!S.holding)return;openModal(S.holding.cos.find(c=>c.id===k)?companyModal(k):buyCoModal(k))},
 donParti(){openModal({title:'💰 Financer un parti',rt:'Financement politique',text:'<p>En France, les dons sont plafonnés à 7 500 € par an. Au-delà, c’est illégal…</p>',choices:PARTIES.map(p=>({l:p,f:()=>({title:`💰 Don au ${p}`,rt:'Financement',text:'<p>Combien ?</p>',choices:[[7500,'7 500 € (légal)'],[100000,'100 000 € (en liquide…)'],[1e6,'1 M€ (valise)']].map(([a,l])=>({l,dis:S.cash<a,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';S.cash-=a;S.pol.party=p;S.pol.inf=clamp(S.pol.inf+Math.log10(a)*2-4+(a>7500?Math.log10(a/7500)*4:0));if(a>7500)mod({heat:a>=1e6?15:6});return `Le ${p} te remercie chaleureusement. Influence en hausse.${a>7500?' (Financement illégal : soupçons en hausse.)':''}`}})).concat([{l:'Retour',f:()=>null}])})})).concat([{l:'Annuler'}])})},
 lobbying(){if(S.cash<500000)return 'Il faut 500 000 €.';if(!spend())return;S.cash-=500000;if(inf()>=30&&S.bank){addMod('Loi favorable aux banques',{rev:0.1},52);mod({heat:3});return '🏛️ Ton amendement passe ! +10 % de revenus pour ta banque pendant 1 an.'}if(inf()>=30){S.pol.inf+=5;return 'Tes lobbyistes font passer une niche fiscale à ton nom. +influence.'}return 'Les députés prennent ton argent… et votent contre. Il te faut plus d’influence (30).'},
 candidat(k){const E=ELECTIONS[k];if(inf()<E.inf)return `Il te faut ${E.inf} d’influence.`;if(S.pol.mandat)return 'Tu as déjà un mandat.';const c=k==='president'?5e6:k==='depute'?300000:80000;if(S.cash<c)return `Une campagne coûte ${fmt(c)}.`;if(!spend())return;S.cash-=c;S.pol.cand=k;const n=nextElection(k);return `📣 Candidature déclarée : ${E.t} ! Élection en ${MOIS[n.m].toLowerCase()} ${n.y}. Continue à soigner ta réputation et ton influence.`},
 grace(){if(S.pol.mandat!=='president'||S.pol.graced)return;S.pol.graced=1;S.heat=0;S.prison=0;mod({rep:-10});stat('grace');return '🖋️ Tu signes une grâce présidentielle… pour toi-même. Tes casseroles disparaissent. Scandale national.'},
 post(){if(!spend())return;openModal({title:'📱 Publier sur les réseaux',rt:'Publication',text:`<p>${nb(S.soc.f)} abonnés. Que publies-tu ?</p>`,choices:[
  {l:'📸 Photo de luxe (yacht, jet, montre)',f:()=>{const g=S.soc.f*R(0.03,0.08)*(S.assets.length?1.5:0.6)*(0.5+S.looks/100)+200;S.soc.f+=g;mod({rep:-0.5});return `+${nb(g)} abonnés. Les commentaires sont… partagés.`}},
  {l:'💡 Conseil finance',f:()=>{const g=S.soc.f*R(0.02,0.05)*(0.5+S.skill/100)+150;S.soc.f+=g;mod({rep:1});return `+${nb(g)} abonnés. On te trouve brillant.`}},
  {l:'🔥 Coup de gueule polémique',sub:'Buzz… ou bad buzz',f:()=>{if(Math.random()<0.5){const g=S.soc.f*0.25+2000;S.soc.f+=g;stat('viral');return `🚀 Ton post devient viral ! +${nb(g)} abonnés.`}mod({rep:-5});addEnemy(`${pick(PRENOMS)} ${pick(NOMS)}`,'un éditorialiste que tu as humilié en ligne',55,25);S.soc.f*=0.95;return 'Bad buzz. Un éditorialiste en fait une affaire personnelle.'}},
  {l:'👨‍👩‍👧 Photo de famille',f:()=>{S.soc.f+=S.soc.f*0.02+100;mod({happy:2});return 'Plein de cœurs. Ça fait du bien.'}},
  ...(S.bank?[{l:'🏦 Annonce pour ta banque',f:()=>{addMod('Post viral du PDG',{inflow:0.15+Math.min(0.5,S.soc.f/2e6)},4);return 'Tes abonnés ouvrent des comptes dans ta banque.'}}]:[])]})},
 fakeFollow(){if(S.cash<10000)return 'Il faut 10 000 €.';if(!spend())return;S.cash-=10000;S.soc.f+=50000;if(Math.random()<0.3){mod({rep:-8});S.soc.f*=0.7;return 'Démasqué ! Un journaliste révèle tes faux abonnés. La honte.'}return '+50 000 « abonnés » venus d’une ferme à clics.'},
 fondation(){if(S.cash<1e6)return 'Il faut 1 M€ pour créer une fondation.';if(!spend())return;S.cash-=1e6;S.phil.found=true;S.phil.given+=1e6;S.phil.legacy+=10;mod({rep:5,happy:5});return `🤝 La Fondation ${S.family.sur} est née ! Tes dons sont désormais déductibles d’impôts à 66 %.`},
 don(){openModal({title:'❤️ Faire un don',rt:'Philanthropie',text:'<p>Pour quelle cause ?</p>',choices:[['🏥 Hôpital pour enfants',{happy:6}],['🔬 Recherche contre le cancer',{rep:1}],['🏫 Une école dans ton ancien quartier',{happy:4}],['🖼️ Une aile de musée à ton nom',{rep:2}],['🌍 Climat et océans',{rep:1}]].map(([c,e])=>({l:c,f:()=>({title:c,rt:'Don',text:'<p>Quel montant ?</p>',choices:[0.01,0.05,0.2].map(f=>({l:`${f*100} % de ton cash (${fmt(Math.max(0,S.cash)*f)})`,dis:S.cash<1000,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';const a=Math.max(0,S.cash)*f;S.cash-=a;S.phil.given+=a;S.phil.legacy+=a/1e5;if(S.phil.found)S.inc=Math.max(0,S.inc-a*0.66);mod({rep:Math.min(8,Math.log10(Math.max(10,a))-2),heat:-2,...e});stat('dons',a);return `Merci ! Ton don de ${fmt(a)} change des vies.${S.phil.found?' (66 % déductibles d’impôts)':''}`}})).concat([{l:'Retour',f:()=>null}])})})).concat([{l:'Annuler'}])})},
 enemyAct(id){const e=S.enemies.find(x=>x.id===id);if(!e)return;openModal({title:`⚔️ ${esc(e.n)}`,rt:e.n,text:`<p>${e.why}. Haine : <b>${Math.round(e.hate)}/100</b> · pouvoir : ${Math.round(e.power)}/100</p>`,choices:[
  {l:'🕊️ Faire la paix',sub:`Lui offrir ${fmt(e.power*5000)}`,dis:S.cash<e.power*5000,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';S.cash-=e.power*5000;e.hate-=40;return `${e.n} accepte ton geste. La tension retombe.`}},
  {l:'💥 Contre-attaquer',sub:`Chance ≈ ${Math.round(clamp((inf()+S.rep)/2-e.power/2+30,10,90))} %`,f:()=>{if(!spend())return 'Pas assez de temps ce mois-ci (ou déjà fait 3 fois).';if(Math.random()*100<clamp((inf()+S.rep)/2-e.power/2+30,10,90)){e.power-=20;e.hate+=10;if(e.power<=0){S.enemies=S.enemies.filter(x=>x!==e);stat('crushed');return `Tu écrases ${e.n}. Il quitte le pays.`}return `${e.n} est sérieusement affaibli.`}mod({rep:-4});e.hate+=15;return 'Ta contre-attaque échoue et se retourne contre toi.'}},
  {l:'🤝 Proposer une alliance',sub:e.hate<30?'Il est prêt à discuter':'Il te déteste trop (haine < 30 requise)',dis:e.hate>=30,f:()=>{S.enemies=S.enemies.filter(x=>x!==e);S.allies.push({n:e.n,why:e.why});stat('allies');return `${e.n} devient ton allié ! Il te passera des infos.`}},
  {l:'Fermer'}]})},
 move(k){const Rz=RESID[k];if(S.res===k)return;if(Rz.min&&netWorth()<Rz.min)return `Il faut ${fmt(Rz.min)} de patrimoine pour s’installer là-bas.`;const c=Math.round(20000*Rz.cost);if(S.cash<c)return `Le déménagement coûte ${fmt(c)}.`;if(!spend())return;S.cash-=c;S.res=k;stat('moves');if(k==='monaco')stat('monaco');if(Rz.tax===0&&S.bank)mod({rep:-3});return `🧳 Tu t’installes : ${Rz.t}. ${Rz.d}.`},
 voyage(){const c=15000;if(S.cash<c)return 'Il faut 15 000 €.';if(!spend())return;S.cash-=c;const city=pick(['Tokyo','New York','Singapour','Rio','Le Cap','Marrakech','Reykjavik','Sydney']);mod({happy:5,stress:-6});const r=Math.random();
  if(r<0.25){giveTip(true);return `✈️ Voyage d’affaires à ${city}. Un banquier local te confie un tuyau en or.`}if(r<0.45){const f=newFriend();if(f){f.type='Héritier';return `✈️ À ${city}, tu te lies d’amitié avec ${f.n}, héritier d’une immense fortune.`}}if(r<0.55&&!S.partner){meetPartner(true);return `✈️ Coup de foudre à ${city} pour ${S.partner.n} !`}S.pol.inf+=1;return `✈️ Séjour à ${city}. Tu reviens plein d’idées et avec quelques contacts.`},
 tradegame(){if(S.cash<1000)return 'Il faut au moins 1 000 €.';if(!spend())return;openModal(tradeGame())},
 poker(){if(S.cash<3000)return 'Il faut au moins 3 000 €.';if(!spend())return;openModal(pokerGame())},
 encheres(){if(S.cash<20000)return 'Il faut au moins 20 000 €.';if(!spend())return;openModal(auctionGame())}
});

// ---- Panneau Empire ----
function empirePanel(){let h='';const P=S.pol,s=S.soc;if(!S.bank)h+=subsSection();h+=worldBankSection();h+=histSection();
 h+=ventureSection();h+=holdingSection();h+=reverseSections();
 h+=sec('e_pol',`🏛️ Politique · influence ${Math.round(P.inf)}/100`,()=>{let t=`<p class="muted">${P.mandat?`Mandat : <b>${ELECTIONS[P.mandat].t}</b> (jusqu’en ${curDate().getUTCFullYear()+Math.ceil((P.end-S.week)/52)})`:'Aucun mandat'}${P.party?` · proche du ${P.party}`:''}${P.cand?` · candidat(e) : ${ELECTIONS[P.cand].t}`:''}</p>`;
  t+=fbtn('donParti','💰 Financer un parti','+influence (au-delà de 7 500 €, c’est illégal)')+abtn('lobbying','🎩 Lobbying','500 k€ · avec 30 d’influence, fait voter une loi qui t’arrange');
  Object.entries(ELECTIONS).forEach(([k,E])=>{const n=nextElection(k);t+=abtn('candidat',`🗳️ Candidat(e) : ${E.t}`,`Influence ${E.inf} requise · prochaine élection : ${MOIS[n.m].toLowerCase()} ${n.y}`,!!P.mandat||!!P.cand||inf()<E.inf,k)});
  if(P.mandat==='president'&&!P.graced)t+=fbtn('grace','🖋️ Grâce présidentielle','Efface tes soupçons… et ta réputation');return t});
 h+=sec('e_soc',`📱 Réseaux sociaux · ${nb(s.f)} abonnés`,()=>`<p class="muted">${s.f>=10000?`Partenariats : ${fmt(s.last||0)}/mois`:'Dès 10 000 abonnés, les marques te paient pour des posts.'}</p>`+abtn('post','📱 Publier un post','+abonnés, buzz ou bad buzz'));
 h+=(typeof philSection==='function'?philSection():'');
 h+=sec('e_enem',`⚔️ Ennemis & alliés (${S.enemies.length}/${S.allies.length})`,()=>(S.enemies.length?S.enemies.map(e=>`<div class="stock" onclick="doAct('enemyAct','${e.id}')"><div class="nm"><b>😠 ${esc(e.n)}</b><small>${e.why} · pouvoir ${Math.round(e.power)}</small></div><div class="px ${e.hate>=60?'down':''}">haine ${Math.round(e.hate)}</div></div>`).join(''):'<p class="muted">Aucun ennemi. Pour l’instant.</p>')+(S.allies.length?`<p class="muted" style="margin-top:8px">Alliés : ${S.allies.map(a=>esc(a.n)).join(', ')}</p>`:'')+'<p class="muted">Au-dessus de 60 de haine, un ennemi peut comploter contre toi.</p>');
 h+=sec('e_res',`🌍 Résidence : ${RESID[S.res].t}`,()=>Object.entries(RESID).map(([k,Rz])=>`<div class="stock"><div class="nm"><b>${Rz.t}</b><small>${Rz.d} · impôts ×${Rz.tax} · coût de la vie ×${Rz.cost}${Rz.min?` · patrimoine ${fmt(Rz.min)} requis`:''}</small></div>${S.res===k?'<span class="pill">Ici</span>':`<button class="mini" ${!canDo('move')?'disabled':''} onclick="doAct('move','${k}')">S’installer</button>`}</div>`).join('')+abtn('voyage','✈️ Voyage d’affaires','15 000 € · rencontres, tuyaux, repos'));
 if(S.crisis)h+=`<div class="card"><h3>🌪️ ${CRISES[S.crisis.k].n}</h3><p class="muted">Crise en cours : étape ${S.crisis.step}/${CRISES[S.crisis.k].steps.length}. La suite arrive dans quelques mois.</p></div>`;
 return h}
function philTitle(){const g=S.phil.given;return g>=1e9?'Philanthrope légendaire':g>=1e8?'Grand mécène':g>=1e7?'Bienfaiteur':g>=1e6?'Généreux donateur':g>0?'Donateur':'—'}
