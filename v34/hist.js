// ================= BANQUES DE LÉGENDE (historiques) & REPRISES DE FAILLITES =================
// [id, nom, pays, création, disparition, type, prix (M€), bonus, histoire]
const HIST=[
 ['law','Banque royale (John Law)','fr',1716,1720,'crypto',60,{rev:0.12},'L’Écossais John Law convainc le Régent de lancer une banque qui imprime du papier-monnaie. La spéculation sur la Compagnie du Mississippi s’emballe, puis la bulle éclate en 1720 et ruine la moitié de Paris.'],
 ['credmob','Crédit Mobilier','fr',1852,1867,'affaires',40,{val:0.1},'Créé par les frères Pereire sous Napoléon III pour financer chemins de fer et grands travaux. Trop gourmand, il s’effondre en 1867 face à la haute banque.'],
 ['ug','Union Générale','fr',1878,1882,'affaires',25,{rep:5},'Banque catholique lancée pour concurrencer les Rothschild. Son action monte en flèche puis s’écroule en janvier 1882, déclenchant un krach à la Bourse de Paris.'],
 ['cep','Comptoir d’escompte de Paris','fr',1848,1889,'pro',30,{inf:0.1},'Né de la révolution de 1848 pour aider les commerçants. Il sombre en 1889 après une spéculation ratée sur le cuivre ; son directeur se suicide.'],
 ['lyonnais','Crédit Lyonnais','fr',1863,2003,'detail',250,{inf:0.2},'Fierté nationale, plus grande banque du monde vers 1900. Des pertes géantes le mettent au bord de la faillite en 1993 ; l’État le sauve, puis le Crédit Agricole l’absorbe en 2003 (la marque devient LCL).'],
 ['bic','Banque industrielle de Chine','fr',1913,1921,'affaires',20,{val:0.08},'Banque franco-chinoise qui finance le commerce avec la Chine depuis Paris. Elle fait faillite en 1921 dans un scandale qui éclabousse le Quai d’Orsay.'],
 ['barings','Barings Bank','gb',1762,1995,'privee',200,{rep:10,rev:0.08},'La plus vieille banque d’affaires de Londres, banquier de la reine. En 1995, un seul trader de Singapour, Nick Leeson, cache 827 millions de livres de pertes : Barings est revendue pour une livre symbolique.'],
 ['overend','Overend, Gurney & Co','gb',1800,1866,'pro',30,{inf:0.08},'La « banque des banquiers » de la City. Sa faillite le « Black Friday » de mai 1866 provoque une panique dans tout Londres.'],
 ['glasgow','City of Glasgow Bank','gb',1839,1878,'detail',15,{inf:0.08},'Grande banque écossaise dont les dirigeants maquillaient les comptes. Sa chute en 1878 ruine des milliers d’actionnaires à responsabilité illimitée.'],
 ['northernrock','Northern Rock','gb',1965,2012,'immo',60,{inf:0.12},'Spécialiste du crédit immobilier. En 2007, la première panique bancaire britannique depuis 150 ans : files d’attente devant les agences. Nationalisée en 2008.'],
 ['herstatt','Bankhaus Herstatt','de',1955,1974,'affaires',30,{rev:0.08},'Banque de Cologne qui jouait sur les devises. Sa fermeture en 1974 en pleine journée laisse des contreparties impayées : on parle depuis du « risque Herstatt ».'],
 ['danat','Danat-Bank','de',1922,1931,'detail',40,{inf:0.1},'La Darmstädter und Nationalbank, l’une des plus grandes d’Allemagne. Sa faillite en juillet 1931 fait basculer le pays dans la crise bancaire.'],
 ['wirecard','Wirecard Bank','de',2006,2020,'neo',50,{inf:0.15,heat:1},'Fintech star du DAX allemand… jusqu’à ce qu’on découvre que 1,9 milliard d’euros n’ont jamais existé. Faillite en 2020.'],
 ['popular','Banco Popular','es',1926,2017,'detail',80,{inf:0.12},'Sixième banque d’Espagne, plombée par l’immobilier. En juin 2017, elle est revendue à Santander… pour un euro.'],
 ['banesto','Banesto','es',1902,2013,'detail',60,{rep:4,inf:0.08},'Banco Español de Crédito, géant historique. Son patron Mario Conde est condamné après l’intervention de la Banque d’Espagne en 1993. Absorbée par Santander en 2013.'],
 ['ambrosiano','Banco Ambrosiano','it',1896,1982,'discrete',70,{rev:0.12,heat:1.5},'Banque milanaise liée au Vatican. Son président Roberto Calvi, « le banquier de Dieu », est retrouvé pendu sous un pont de Londres en 1982.'],
 ['vicenza','Banca Popolare di Vicenza','it',1866,2017,'mutualiste',25,{inf:0.1},'Banque coopérative de Vénétie qui avait poussé ses clients à acheter ses propres actions. Liquidée en 2017.'],
 ['dexia','Dexia','be',1996,2012,'pro',60,{val:0.08},'Banque franco-belge des collectivités locales, gavée de prêts toxiques. Sauvée deux fois en 2008 et 2011 puis démantelée.'],
 ['creditsuisse','Credit Suisse','ch',1856,2023,'privee',300,{rev:0.12,rep:6},'Pilier de la finance suisse pendant 167 ans. Après une avalanche de scandales, elle est rachetée en urgence par UBS en mars 2023.'],
 ['wegelin','Wegelin & Co','ch',1741,2013,'privee',40,{rev:0.1},'La plus vieille banque de Suisse. Elle ferme en 2013 après avoir plaidé coupable d’avoir aidé des Américains à frauder le fisc.'],
 ['bcci','BCCI','lu',1972,1991,'discrete',90,{rev:0.15,heat:2},'Bank of Credit and Commerce International, enregistrée au Luxembourg : blanchiment, trafic d’armes, dictateurs… Fermée dans 69 pays le même jour de 1991.'],
 ['lehman','Lehman Brothers','us',1850,2008,'affaires',400,{rev:0.15,val:0.1},'Quatrième banque d’affaires de Wall Street. Sa faillite le 15 septembre 2008, la plus grande de l’histoire des États-Unis, déclenche la crise financière mondiale.'],
 ['bear','Bear Stearns','us',1923,2008,'affaires',150,{rev:0.1},'Banque d’affaires réputée pour son agressivité. Au bord du gouffre en mars 2008, elle est vendue à JPMorgan pour une bouchée de pain.'],
 ['wamu','Washington Mutual','us',1889,2008,'immo',150,{inf:0.15},'La plus grande caisse d’épargne américaine. Sa faillite en 2008 reste la plus grosse faillite bancaire de l’histoire des États-Unis.'],
 ['bus','Bank of United States','us',1913,1930,'detail',40,{inf:0.1},'Banque new-yorkaise de la classe ouvrière. Sa faillite en décembre 1930 aggrave la Grande Dépression.'],
 ['svb','Silicon Valley Bank','us',1983,2023,'pro',120,{inf:0.12,rev:0.05},'La banque des start-up de la Silicon Valley. En mars 2023, 42 milliards de dollars de retraits en une journée la font tomber.'],
 ['continental','Continental Illinois','us',1857,1994,'pro',50,{val:0.06},'Septième banque américaine, sauvée par l’État en 1984 : c’est là qu’est née l’expression « too big to fail ».'],
 ['homebank','Home Bank of Canada','ca',1903,1923,'detail',15,{inf:0.08},'Banque des petits épargnants de Toronto. Sa faillite en 1923 ruine des milliers de familles et pousse le Canada à mieux surveiller ses banques.'],
 ['ccb','Canadian Commercial Bank','ca',1975,1985,'pro',15,{inf:0.06},'Banque d’Edmonton plombée par le pétrole et l’immobilier de l’Ouest canadien. Première faillite bancaire du pays depuis 1923.'],
 ['union','Banco Unión-Cremi','mx',1991,1994,'detail',20,{inf:0.1,heat:1},'Rachetées lors des privatisations par Carlos Cabal Peniche, Banco Unión et Banca Cremi sont mises sous tutelle en septembre 1994 pour fraude.'],
 ['bnacional','Banco Nacional','br',1944,1995,'detail',35,{inf:0.1},'Grande banque de Minas Gerais qui cachait ses pertes derrière des milliers de comptes fictifs. Reprise en 1995.'],
 ['economico','Banco Econômico','br',1834,1995,'detail',25,{rep:3,inf:0.06},'L’une des plus vieilles banques du Brésil, née à Bahia. Placée sous tutelle par la Banque centrale en 1995.'],
 ['firstcayman','First Cayman Bank','ky',null,1997,'offshore',15,{rev:0.12,heat:1},'Banque offshore des Caïmans dont la chute révèle des prêts douteux aux propriétaires et embarrasse un ministre local.'],
 ['caledonian','Caledonian Bank','ky',1970,2015,'offshore',20,{rev:0.12},'Une des plus vieilles banques des Caïmans. Accusée par les autorités américaines dans une affaire de manipulation boursière, elle est liquidée en 2015.'],
 ['bnde','BNDE','ma',1959,2003,'pro',15,{inf:0.08},'Banque nationale pour le développement économique, qui finançait l’industrie marocaine. Sa faillite sur fond de malversations mène à sa liquidation.'],
 ['bmaci','Banque marocaine pour l’agriculture, le commerce et l’industrie','ma',1919,1922,'mutualiste',8,{inf:0.06},'Banque coloniale de Casablanca, emportée par la crise de l’après-guerre en 1922.'],
 ['oceanic','Oceanic Bank','ng',1990,2011,'detail',20,{inf:0.12},'Grande banque nigériane dont la patronne Cecilia Ibru est condamnée pour avoir détourné des fortunes. Absorbée par Ecobank en 2011.'],
 ['vbs','VBS Mutual Bank','za',1982,2018,'mutualiste',10,{inf:0.08,heat:1},'Petite banque mutualiste pillée par ses dirigeants : le rapport « The Great Bank Heist » révèle le scandale en 2018.'],
 ['africanbank','African Bank','za',1975,2014,'detail',25,{inf:0.1},'Spécialiste du crédit aux ménages modestes, effondrée en 2014 sous les impayés.'],
 ['dubaibank','Dubai Bank','ae',2002,2012,'privee',30,{rev:0.08},'Banque islamique de Dubaï frappée par l’effondrement de l’immobilier. Nationalisée en 2011 puis absorbée par Emirates NBD.'],
 ['awal','Awal Bank (groupe Saad)','sa',null,2009,'affaires',30,{rev:0.08},'Banque du conglomérat saoudien Saad, emportée en 2009 dans la plus grosse faillite d’entreprises du Golfe.'],
 ['inkombank','Inkombank','ru',1988,1998,'detail',25,{inf:0.1},'L’une des premières banques privées russes. Elle s’effondre lors de la crise du rouble de 1998.'],
 ['menatep','Menatep','ru',1988,1998,'affaires',30,{rev:0.08,heat:1},'Banque du futur oligarque Mikhaïl Khodorkovski, qui servit à racheter le pétrolier Ioukos. Emportée par la crise de 1998.'],
 ['gtb','Global Trust Bank','in',1994,2004,'detail',20,{inf:0.12},'Étoile montante des banques privées indiennes, plombée par des prêts douteux. Fusionnée de force en 2004.'],
 ['lvb','Lakshmi Vilas Bank','in',1926,2020,'mutualiste',20,{inf:0.1},'Banque centenaire du Tamil Nadu, reprise en catastrophe par DBS en 2020.'],
 ['hainan','Hainan Development Bank','cn',1995,1998,'detail',25,{inf:0.12},'Première banque fermée par les autorités chinoises depuis 1949, après une panique bancaire en 1998.'],
 ['baoshang','Baoshang Bank','cn',1998,2020,'detail',30,{inf:0.12},'Banque de Mongolie-Intérieure saisie par la banque centrale en 2019 puis déclarée en faillite en 2020.'],
 ['takugin','Hokkaido Takushoku Bank','jp',1900,1997,'detail',50,{inf:0.1},'Première grande banque japonaise à faire faillite après l’éclatement de la bulle, en novembre 1997.'],
 ['ltcb','Long-Term Credit Bank of Japan','jp',1952,1998,'pro',60,{val:0.08},'Banque d’État qui finançait l’industrie japonaise. Nationalisée en 1998, elle renaît sous le nom de Shinsei.'],
 ['yamaichi','Yamaichi Securities','jp',1897,1997,'affaires',50,{rev:0.08,rep:3},'Une des quatre grandes maisons de titres japonaises. Son PDG annonce en larmes sa fermeture à la télévision en 1997.'],
 ['kwongyik','Kwong Yik Bank','sg',1903,1913,'detail',10,{inf:0.08},'La toute première banque locale de Singapour. Une panique bancaire l’emporte en 1913.'],
 ['otb','Overseas Trust Bank','hk',1955,1985,'detail',20,{inf:0.08},'Banque de Hong Kong reprise par le gouvernement en 1985 après la découverte de fraudes.'],
 ['sbv','State Bank of Victoria','au',1842,1990,'detail',35,{inf:0.1},'Banque d’État de l’État de Victoria, coulée par sa filiale Tricontinental. Vendue à la Commonwealth Bank en 1990.'],
 ['vdl','Bank of Van Diemen’s Land','au',1823,1891,'detail',10,{rep:3},'Banque de Tasmanie, l’une des plus anciennes d’Australie, victime de la crise de 1891.']];
const HK=Object.fromEntries(HIST.map(h=>[h[0],h]));
const CTRY_FR={fr:{n:'France',f:'🇫🇷'}};
function hCtry(k){return CTRY[k]||CTRY_FR[k]}
function ensureHist(o){o.hist??={};o.failing??=[];if(o.bank){o.bank.legends??=[]}}
function hPrice(h){return h[6]*1e6*DIF().cost/1.6}
function legend(key){const b=S&&S.bank;if(!b||!b.legends)return 0;return Math.min({inf:0.6,rev:0.4}[key]??99,b.legends.reduce((s,id)=>{const h=HK[id];return s+(h&&h[7][key]||0)*(id===b.legendMain?1:0.5)},0))}
function discover(k){const pool=HIST.filter(h=>!S.hist[h[0]]&&(!k||h[2]===k));if(!pool.length)return null;const h=pick(pool);S.hist[h[0]]='found';stat('histFound');return h}
function histFile(id){const h=HK[id];if(!h)return null;const st=S.hist[id],C=hCtry(h[2]),T=TYPES[h[5]],p=hPrice(h),b=S.bank;
 const bon=Object.entries(h[7]).map(([k,v])=>({inf:`+${Math.round(v*100)} % de nouveaux clients`,rev:`+${Math.round(v*100)} % de revenus`,rep:`+${v} réputation`,val:`+${Math.round(v*100)} % de valeur`,heat:`+${v} soupçons/mois`}[k])).join(' · ');
 const ch=[];if(st==='found'){
  if(!b){ch.push({l:'🏦 La ressusciter comme ta banque',sub:`${fmt(p)} pour la marque + ${fmt(Math.max(1e6,T.cost*3))} de capital`,dis:S.cash<p+Math.max(1e6,T.cost*3),f:()=>resurrect(id,'main')});ch.push({l:'🏢 La détenir comme filiale',sub:`${fmt(p)} · une banque complète, dans ta maison mère`,dis:S.cash<p+Math.max(1e5,T.cost*2),f:()=>{S.cash-=Math.max(1e5,T.cost*2);return resurrect(id,'sub')}})}
  else{ch.push({l:'🏷️ Renommer ta banque avec ce nom',sub:`${fmt(p)} · ta banque devient « ${h[1]} » et reçoit le bonus complet`,dis:b.cash+S.cash<p,f:()=>resurrect(id,'rename')});ch.push({l:'🧩 En faire une filiale de ta banque',sub:`${fmt(p)} · une banque complète (${T.n}) dans ta maison mère`,dis:b.cash+S.cash<p,f:()=>resurrect(id,'sub')})}}
 ch.push({l:'Fermer'});
 return {title:`🏛️ ${esc(h[1])}`,rt:h[1],text:`<p>${C.f} ${C.n} · ${h[3]||'?'} – ${h[4]} · ${T.e} ${T.n}</p><p>${h[8]}</p><p><b>Bonus de légende :</b> ${bon}</p>${st==='res'?'<p class="up">✅ Déjà ressuscitée par ta famille.</p>':''}`,choices:ch}}
function payFrom(p){const b=S.bank;if(b&&b.cash>=p){b.cash-=p;return}const x=b?Math.max(0,b.cash):0;if(b)b.cash-=x;S.cash-=p-x}
function resurrect(id,mode){const h=HK[id],T=TYPES[h[5]],p=hPrice(h);
 if(mode==='main'){const cap=Math.max(1e6,T.cost*3);S.cash-=p+cap;S.bank={name:h[1],type:h[5],cash:cap,own:1,lines:[{t:h[5],units:2,clients:T.start*3}],listed:false,last:null};ensureBank(S.bank);ensureHist(S);S.bank.brand.notor=40;
  if(h[2]!=='fr')S.bank.world[h[2]]={units:2,clients:3000,since:S.week,lastP:0};if(T.shady)S.offshore=true;S.job=null;S.loansBook=[];S.chomage=0;S.tab='work';stat('banks')}
 else payFrom(p);
 const b=S.bank;if(b&&mode!=='sub'){b.legends.push(id);b.legendMain=id;if(mode==='rename')b.name=h[1]}
 if(mode==='sub'){const nb2={name:h[1],type:h[5],cash:Math.max(1e5,T.cost*2),own:1,lines:[{t:h[5],units:3,clients:T.start*3}],listed:false,last:null,pdgSal:0};ensureBank(nb2);nb2.legends=[id];nb2.legendMain=id;nb2.brand.notor=40;if(h[2]!=='fr'&&CTRY[h[2]])nb2.world[h[2]]={units:3,clients:6000,since:S.week,lastP:0};addToGroup(nb2);stat('bankSub')}
 S.hist[id]='res';const hv=h[7];if(hv.rep)mod({rep:hv.rep*(mode==='sub'?0.5:1)});if(hv.val&&b)b.gw=(b.gw||0)+p*hv.val*10;
 if(b)b.brand.notor=clamp(b.brand.notor+15);stat('legends');if(id==='lehman')stat('lehman');wnews(`${h[1]} renaît de ses cendres grâce à ${S.name} ${S.family.sur}`);addLog(`Résurrection de ${h[1]}.`);
 return `🔥 <b>${esc(h[1])}</b> renaît de ses cendres, ${curDate().getUTCFullYear()-h[4]} ans après sa disparition ! La presse du monde entier en parle.${mode==='sub'?' Elle rejoint ta maison mère : touche-la dans l’onglet Ma banque pour la gérer.':''}`}
function histMonth(){
 // les reprises de faillite expirent
 S.failing=S.failing.filter(f=>{if(S.week>f.w){wnews(`${f.n} est finalement dépecée par ses créanciers`);return false}return true})}
function histSection(){const n=Object.values(S.hist).length,r=Object.values(S.hist).filter(x=>x==='res').length;
 return sec('e_hist',`🏛️ Banques de légende (${n}/${HIST.length} découvertes · ${r} ressuscitées)`,()=>{let h=`<p class="muted">Lehman Brothers, Barings, le Crédit Lyonnais… Des dizaines de banques disparues dans l’histoire de tous les pays dorment dans les archives. Retrouve-les, puis ressuscite leur nom pour profiter de leur légende.</p>`;
  h+=abtn('archives','📚 Fouiller les archives','Chance de découvrir une banque disparue')+fbtn('historienne','🎓 Engager une historienne de la finance',`${fmt(200000)} · découvre 2 banques d’un coup`)+`<p class="muted">✈️ Les voyages d’affaires font aussi découvrir les banques disparues du pays visité.</p>`;
  const by={};HIST.forEach(x=>{(by[x[2]]=by[x[2]]||[]).push(x)});
  h+=Object.entries(by).map(([k,L])=>{const C=hCtry(k);return `<p style="margin-top:8px"><b>${C.f} ${C.n}</b> <small class="muted">${L.filter(x=>S.hist[x[0]]).length}/${L.length}</small></p>`+L.map(x=>S.hist[x[0]]?`<div class="stock" onclick="if(!queue.length)openModal(histFile('${x[0]}'))"><div class="nm"><b>${S.hist[x[0]]==='res'?'🔥':'📜'} ${esc(x[1])}</b><small>${x[3]||'?'} – ${x[4]} · ${TYPES[x[5]].n}</small></div><div class="px">${S.hist[x[0]]==='res'?'<span class="pill">Ressuscitée</span>':fmt(hPrice(x))}</div></div>`:`<div class="stock"><div class="nm"><b>❓ Banque disparue</b><small>${C.n} · disparue en ${String(x[4]).slice(0,2)}..</small></div></div>`).join('')}).join('');
  return h})}

// ---- Faillites en cours : reprise totale, enchères, aide de l'État ----
function addFailing(r,dom){const v0=Math.max(1e7,rVal(r));S.failing.push({id:r.id,n:r.n,dom,home:r.home||'fr',f:r.f||'🇫🇷',cl:rClients(r),v0,hole:v0*R(0.08,0.2),price:v0*0.03,w:S.week+13});if(S.failing.length>5)S.failing.shift()}
function failModal(id){const F=S.failing.find(x=>x.id===id);if(!F)return null;const b=S.bank,tot=F.price+F.hole,aid=F.hole*0.6;const can=x=>(b?Math.max(0,b.cash):0)+S.cash>=x;
 return {title:`⚰️ ${esc(F.n)} en faillite`,rt:'Reprise',text:`<p>Le liquidateur cherche un repreneur pour ${esc(F.n)} : <b>${nb(F.cl)}</b> clients, un réseau, une marque… et un trou de <b>${fmt(F.hole)}</b> dans les comptes.</p><p>Prix symbolique : ${fmt(F.price)} + combler le trou = <b>${fmt(tot)}</b>.</p><p class="muted">Offre valable jusqu’à ${wkDate(F.w)}. Tu peux reprendre la banque ${b?'pour l’intégrer à la tienne ou en faire ta banque principale':'et en devenir le patron'}.</p>`,choices:[
  {l:'💰 Reprise totale',sub:fmt(tot),dis:!can(tot),f:()=>takeoverMode(id,tot,false)},
  {l:'🏛️ Reprise avec l’aide de l’État',sub:`L’État paie ${fmt(aid)} · en échange : pas de dividendes 3 ans, salaire du PDG plafonné à 450 k€`,dis:!can(tot-aid),f:()=>takeoverMode(id,tot-aid,true)},
  {l:'🔨 Participer aux enchères',sub:'D’autres banques veulent aussi les clients',dis:!can(F.price*2),f:()=>auctionFail(id,F.price*1.5,0)},
  {l:'Passer mon tour'}]}}
function takeoverMode(id,cost,aid){const b=S.bank;if(!b)return doTakeover(id,cost,aid,'main');
 return {title:'🏦 Que faire de la banque reprise ?',text:'<p>Tu peux l’intégrer à ta banque ou en faire ta nouvelle banque principale (ta banque actuelle est alors revendue).</p>',choices:[{l:'🧩 L’intégrer à ma banque',sub:'Ses clients rejoignent ton réseau',f:()=>doTakeover(id,cost,aid,'sub')},{l:'🔄 En faire ma banque principale',sub:`Tu revends ta banque actuelle (≈ ${fmt(bankShare())} pour toi)`,f:()=>doTakeover(id,cost,aid,'main')},{l:'Annuler'}]}}
function doTakeoverBase(id,cost,aid,mode){const F=S.failing.find(x=>x.id===id);if(!F)return 'Trop tard : la banque a été dépecée.';
 if(mode==='main'&&S.bank){const c=bankShare()*0.95;S.cash+=c;S.rivals.push({id:uid(),n:S.bank.name,cap:Math.max(1e7,bankValue()),clients:S.bank.clients,rate:0.015,branches:0,ceo:CEO_N(),h:[],ev:'Revendue',born:S.week});S.bank=null}
 if(S.bank)payFrom(cost);else S.cash-=cost;
 const neo=NEO_N.includes(F.n),t=neo?'neo':'detail',T=TYPES[t],cl=F.cl*0.85;
 if(mode==='main'){S.bank={name:F.n,type:t,cash:Math.max(T.cost*2,F.v0*0.01),own:1,lines:[{t,units:1,clients:T.start}],listed:false,last:null};ensureBank(S.bank);ensureHist(S);S.job=null;S.loansBook=[];S.chomage=0;
  const b=S.bank;if(F.dom){b.lines[0].clients=cl;b.lines[0].units=Math.max(1,Math.ceil(cl/(T.cap*0.95)));geoAdd(b.lines[0].units-1)}else{b.world[F.home]={units:Math.ceil(cl*0.15/2500),clients:cl*0.15,since:S.week,lastP:0}}b.rating=2;b.brand.notor=30;b.gw=F.v0*0.2}
 else{const b=S.bank;if(F.dom){const l=b.lines.find(x=>x.t===t)||b.lines[0];l.clients+=cl;const u=Math.ceil(cl/(TYPES[l.t].cap*0.95));l.units+=u;if(l===b.lines[0])geoAdd(u)}else{const w=b.world[F.home]||(b.world[F.home]={units:0,clients:0,since:S.week,lastP:0});w.clients+=cl*0.15;w.units+=Math.ceil(cl*0.15/2500)}}
 const b=S.bank;if(aid){b.noDivUntil=S.week+156;b.stateAid=S.week+156;b.pdgSal=Math.min(b.pdgSal,450000);stat('stateAid')}
 S.failing=S.failing.filter(x=>x!==F);stat('rescueFull');stat('rescue');mod({rep:6});wnews(`${S.name} ${S.family.sur} reprend ${F.n} après sa faillite`);addLog(`Reprise de ${F.n}.`);
 return `🛟 Tu reprends <b>${esc(F.n)}</b> ! ${mode==='main'?'C’est maintenant ta banque : à toi de la redresser (sa note est au plus bas).':`Ses ${nb(F.dom?cl:cl*0.15)} clients rejoignent ${esc(b.name)}.`}${aid?' L’État veille : pas de dividendes pendant 3 ans.':''}`}
function auctionFail(id,bid,round){const F=S.failing.find(x=>x.id===id);if(!F)return null;const rivals=S.rivals.concat(S.wr).filter(r=>rVal(r)>F.v0*0.5).slice(0,3);const rv=rivals.length?pick(rivals):{n:'un fonds vautour'};
 const max=F.price*R(1.5,4);const top=round===0?F.price:bid;
 if(round>0&&bid>max){F.price=bid;return {title:'🔨 Adjugé !',text:`<p>Tu remportes les enchères pour ${esc(F.n)} à <b>${fmt(bid)}</b> (+ ${fmt(F.hole)} pour combler le trou).</p>`,choices:[{l:'Finaliser la reprise',f:()=>{stat('auctionWin');return takeoverMode(id,bid+F.hole,false)}},{l:'Renoncer finalement'}]}}
 const nb2=top*R(1.15,1.4),can=(S.bank?Math.max(0,S.bank.cash):0)+S.cash>=nb2*1.25+F.hole;
 return {title:`🔨 Enchères pour ${esc(F.n)} — tour ${round+1}`,rt:'Enchères',text:`<p>${round?`${esc(rv.n)} surenchérit à <b>${fmt(top*1.1)}</b>.`:`Mise de départ : <b>${fmt(top)}</b>. ${esc(rv.n)} est aussi sur le coup.`}</p><p class="muted">Le gagnant devra aussi combler le trou de ${fmt(F.hole)}.</p>`,choices:[
  {l:`Surenchérir à ${fmt(nb2*1.25)}`,dis:!can,f:()=>auctionFail(id,nb2*1.25,round+1)},
  {l:'Abandonner',f:()=>{S.failing=S.failing.filter(x=>x!==F);wnews(`${rv.n} remporte les enchères pour ${F.n}`);const r=S.rivals.find(x=>x.n===rv.n)||S.wr.find(x=>x.n===rv.n);if(r)setRVal(r,rVal(r)+F.v0*0.3);return `${rv.n} rafle la mise.`}}]}}
function failSection(){if(!S.failing.length)return '';return `<p style="margin-top:8px"><b>⚰️ Banques en faillite à reprendre</b></p>`+S.failing.map(F=>`<div class="stock" onclick="if(!queue.length)openModal(failModal('${F.id}'))"><div class="nm"><b>${F.f} ${esc(F.n)}</b><small>${nb(F.cl)} clients · trou ${fmt(F.hole)} · jusqu’au ${wkDate(F.w)}</small></div><div class="px">${fmt(F.price+F.hole)}</div></div>`).join('')}
function registerHistActs(){Object.assign(ACT,{archives(){if(!spend())return;const k=Math.random()<0.4?'fr':S.bank&&Object.keys(S.bank.world).length&&Math.random()<0.5?pick(Object.keys(S.bank.world)):null;if(Math.random()<0.45){const h=discover(k)||discover();if(h){openModal(histFile(h[0]));return `📜 Dans un carton poussiéreux, tu retrouves l’histoire de ${h[1]} !`}}return '📚 Des heures de lecture… rien d’intéressant cette fois.'},
 historienne(){if(S.cash<200000)return 'Il faut 200 k€.';S.cash-=200000;const a=discover(),c=discover();if(!a)return 'Tu as déjà tout découvert !';return `🎓 Ton historienne te rapporte : ${a[1]}${c?` et ${c[1]}`:''}.`}});HOURS.archives=15;FREE_ACTS.add('historienne')}

function wkDate(w){return dateStr(new Date(T0()+w*7*864e5))}
