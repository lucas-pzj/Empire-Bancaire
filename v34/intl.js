// ================= DIFFICULTÉ =================
const DIFFS={
 facile:{t:'😎 Facile',d:'Pour s’amuser : la banque rapporte bien, peu d’impôts et de crises.',rev:0.9,upk:1.1,cost:1.5,tax:0.5,wealth:0.4,crisis:0.6,biz:1,risk:0.6,mkt:1.3},
 normal:{t:'⚖️ Normal',d:'Devenir riche demande du temps et des bons choix.',rev:0.55,upk:1.4,cost:2.5,tax:1,wealth:1,crisis:1.3,biz:0.8,risk:1,mkt:1},
 difficile:{t:'💀 Difficile',d:'Impôts lourds, crises fréquentes, croissance lente. Pour les vrais requins.',rev:0.5,upk:1.5,cost:3.2,tax:1.25,wealth:1.6,crisis:1.8,biz:0.65,risk:1.5,mkt:0.75}};
let startDiff='normal';
function DIF(){return DIFFS[(typeof S!=='undefined'&&S&&S.diff)||'normal']||DIFFS.normal}
const TYPES0=Object.fromEntries(Object.entries(TYPES).map(([k,T])=>[k,{cost:T.cost,upk:T.upk,rev:T.rev}]));
function applyDiff(){const D=DIF();Object.entries(TYPES).forEach(([k,T])=>{const o=TYPES0[k];T.cost=o.cost*D.cost;T.upk=o.upk*D.upk;T.rev=o.rev*D.rev})}
// Marché national limité : la croissance ralentit quand on approche de la taille du pays (l’international l’agrandit)
function lineSat(l){const T=TYPES[l.t],hb=S.bank&&S.bank.home&&S.bank.home!=='fr'&&CTRY[S.bank.home]?CTRY[S.bank.home].mk:1,M=(T.mkt||1e7)*DIF().mkt*hb*(1+worldMkt());return 1/(1+Math.pow(l.clients/M,1.5))}
function isRate(){const b=S.bank;return Math.min(0.6,0.25*DIF().tax*(1-havenCut())*(typeof lawMod==='function'?lawMod('is'):1))}
function structCost(rev,cl){return rev*Math.min(0.4,0.08*Math.log10(1+cl/10000))}

// ================= INTERNATIONAL =================
const CTRY={
 gb:{n:'Royaume-Uni',f:'🇬🇧',cur:'GBP',reg:'FCA',lat:52.5,lon:-1.5,mk:1,rev:1.1,cost:1.4,risk:0.1,strict:0.6,tax:0.25},
 de:{n:'Allemagne',f:'🇩🇪',cur:'EUR',reg:'BaFin',lat:51,lon:10,mk:1.2,rev:1,cost:1.2,risk:0.05,strict:0.6,tax:0.3},
 es:{n:'Espagne',f:'🇪🇸',cur:'EUR',reg:'Banque d’Espagne',lat:40,lon:-4,mk:0.7,rev:0.85,cost:0.9,risk:0.1,strict:0.4,tax:0.25},
 it:{n:'Italie',f:'🇮🇹',cur:'EUR',reg:'Banque d’Italie',lat:42.5,lon:12.5,mk:0.9,rev:0.9,cost:1,risk:0.15,strict:0.4,tax:0.24},
 be:{n:'Belgique',f:'🇧🇪',cur:'EUR',reg:'BNB',lat:50.6,lon:4.6,mk:0.2,rev:1,cost:1,risk:0.05,strict:0.5,tax:0.25},
 ch:{n:'Suisse',f:'🇨🇭',cur:'CHF',reg:'FINMA',lat:46.8,lon:8.2,mk:0.15,rev:2.5,cost:2,risk:0.02,strict:0.5,tax:0.15,haven:1},
 lu:{n:'Luxembourg',f:'🇱🇺',cur:'EUR',reg:'CSSF',lat:49.6,lon:6.1,mk:0.02,rev:3,cost:1.5,risk:0.02,strict:0.4,tax:0.17,haven:1},
 us:{n:'États-Unis',f:'🇺🇸',cur:'USD',reg:'la Fed et la SEC',lat:39,lon:-98,mk:5,rev:1.4,cost:2,risk:0.05,strict:0.9,tax:0.21,lic:0.6},
 ca:{n:'Canada',f:'🇨🇦',cur:'CAD',reg:'BSIF',lat:56,lon:-106,mk:0.6,rev:1.1,cost:1.4,risk:0.03,strict:0.6,tax:0.26},
 mx:{n:'Mexique',f:'🇲🇽',cur:'MXN',reg:'CNBV',lat:23,lon:-102,mk:1.9,rev:0.5,cost:0.6,risk:0.3,strict:0.3,tax:0.3},
 br:{n:'Brésil',f:'🇧🇷',cur:'BRL',reg:'Banco Central',lat:-10,lon:-52,mk:3.2,rev:0.6,cost:0.7,risk:0.35,strict:0.4,tax:0.34},
 ky:{n:'Îles Caïmans',f:'🇰🇾',cur:'USD',reg:'CIMA',lat:19.3,lon:-81.3,mk:0.002,rev:5,cost:1,risk:0.05,strict:0.1,tax:0,haven:1},
 ma:{n:'Maroc',f:'🇲🇦',cur:'MAD',reg:'Bank Al-Maghrib',lat:32,lon:-6,mk:0.55,rev:0.4,cost:0.5,risk:0.2,strict:0.3,tax:0.31},
 ng:{n:'Nigeria',f:'🇳🇬',cur:'NGN',reg:'CBN',lat:9,lon:8,mk:3.2,rev:0.25,cost:0.5,risk:0.5,strict:0.2,tax:0.3},
 za:{n:'Afrique du Sud',f:'🇿🇦',cur:'ZAR',reg:'SARB',lat:-29,lon:24,mk:0.9,rev:0.5,cost:0.7,risk:0.3,strict:0.4,tax:0.27},
 ae:{n:'Émirats arabes unis',f:'🇦🇪',cur:'AED',reg:'la Banque centrale des EAU',lat:24,lon:54,mk:0.15,rev:2.5,cost:1.6,risk:0.1,strict:0.2,tax:0.09,haven:1},
 sa:{n:'Arabie saoudite',f:'🇸🇦',cur:'SAR',reg:'SAMA',lat:24,lon:45,mk:0.5,rev:1.6,cost:1.5,risk:0.25,strict:0.4,tax:0.2,lic:0.6},
 ru:{n:'Russie',f:'🇷🇺',cur:'RUB',reg:'la Banque de Russie',lat:58,lon:50,mk:2.1,rev:0.6,cost:0.8,risk:0.7,strict:0.3,tax:0.2,sanct:1},
 in:{n:'Inde',f:'🇮🇳',cur:'INR',reg:'RBI',lat:22,lon:79,mk:21,rev:0.15,cost:0.4,risk:0.25,strict:0.5,tax:0.25},
 cn:{n:'Chine',f:'🇨🇳',cur:'CNY',reg:'la PBoC',lat:35,lon:104,mk:21,rev:0.35,cost:1,risk:0.35,strict:0.8,tax:0.25,lic:0.35,visit:1},
 jp:{n:'Japon',f:'🇯🇵',cur:'JPY',reg:'FSA',lat:36,lon:138,mk:1.9,rev:0.9,cost:1.5,risk:0.05,strict:0.7,tax:0.3},
 sg:{n:'Singapour',f:'🇸🇬',cur:'SGD',reg:'MAS',lat:1.35,lon:103.8,mk:0.09,rev:2.5,cost:1.7,risk:0.02,strict:0.5,tax:0.17,haven:1},
 hk:{n:'Hong Kong',f:'🇭🇰',cur:'HKD',reg:'HKMA',lat:22.3,lon:114.2,mk:0.11,rev:2,cost:1.7,risk:0.2,strict:0.4,tax:0.165,haven:1},
 au:{n:'Australie',f:'🇦🇺',cur:'AUD',reg:'APRA',lat:-25,lon:134,mk:0.4,rev:1.2,cost:1.4,risk:0.03,strict:0.6,tax:0.3}};
const FX0={USD:[1.08,0.02],GBP:[0.86,0.015],CHF:[0.95,0.015],CAD:[1.47,0.02],MXN:[18.5,0.035],BRL:[5.4,0.04],MAD:[10.8,0.015],NGN:[1600,0.06],ZAR:[20,0.04],AED:[3.97,0],SAR:[4.05,0],RUB:[98,0.06],INR:[90,0.02],CNY:[7.8,0.012],JPY:[160,0.025],SGD:[1.45,0.012],HKD:[8.4,0],AUD:[1.63,0.025]};
const PEG={AED:3.67,SAR:3.75,HKD:7.8};
const CURN={EUR:'euro',USD:'dollar',GBP:'livre sterling',CHF:'franc suisse',CAD:'dollar canadien',MXN:'peso',BRL:'réal',MAD:'dirham',NGN:'naira',ZAR:'rand',AED:'dirham émirati',SAR:'riyal',RUB:'rouble',INR:'roupie',CNY:'yuan',JPY:'yen',SGD:'dollar de Singapour',HKD:'dollar de Hong Kong',AUD:'dollar australien'};
const WR0=[['JPMorgan Chase','🇺🇸','us',5.5e11],['Bank of America','🇺🇸','us',2.8e11],['ICBC','🇨🇳','cn',2.5e11],['Wells Fargo','🇺🇸','us',1.8e11],['HSBC','🇬🇧','gb',1.6e11],['Royal Bank of Canada','🇨🇦','ca',1.5e11],['Mitsubishi UFJ','🇯🇵','jp',1.2e11],['UBS','🇨🇭','ch',9e10],['Al Rajhi Bank','🇸🇦','sa',9e10],['Goldman Sachs','🇺🇸','us',1.3e11],['Santander','🇪🇸','es',8e10],['HDFC Bank','🇮🇳','in',7e10],['Itaú Unibanco','🇧🇷','br',5e10],['Deutsche Bank','🇩🇪','de',3e10],['Sberbank','🇷🇺','ru',2.5e10]];
const DEST=[['ch','🏔️ Forum de Davos','Réputation, réseau mondial, rencontres avec les géants',150000],['us','🗽 New York','Wall Street et les régulateurs américains',80000],['gb','🎡 Londres','La City',30000],['cn','🏯 Pékin','Indispensable pour obtenir une licence en Chine',120000],['ae','🏙️ Dubaï','Cheikhs et fonds souverains',90000],['sa','🕌 Riyad','Le fonds souverain saoudien',100000],['sg','🦁 Singapour','La porte de l’Asie',110000],['jp','🗼 Tokyo','Les banques japonaises',110000],['in','🛺 Mumbai','Un marché d’un milliard de clients',90000],['br','🌴 São Paulo','Le géant sud-américain',90000],['ng','🌍 Lagos','La finance africaine en plein boom',70000],['ru','❄️ Moscou','Des oligarques… et des risques',80000]];
const OPTS=[['Aucune',0,0,0,0],['🟡 Légère',0.25,0.5,0.004,1],['🟠 Agressive',0.45,1.5,0.012,2],['🔴 Totale',0.7,3,0.03,3]];
// Contours du monde très simplifiés [lon,lat]
const WORLD=[[[-168,66],[-140,70],[-95,72],[-80,63],[-60,55],[-53,47],[-67,44],[-76,35],[-81,25],[-97,26],[-97,18],[-87,21],[-83,9],[-79,8],[-92,15],[-105,20],[-112,31],[-117,33],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],[[-50,60],[-42,60],[-20,70],[-20,80],[-60,82],[-70,77],[-55,70]],[[-79,8],[-60,10],[-50,0],[-35,-5],[-39,-15],[-48,-26],[-58,-38],[-65,-42],[-68,-55],[-74,-50],[-72,-30],[-71,-18],[-81,-5],[-78,2]],[[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,57],[5,62],[15,69],[28,71],[40,67],[40,55],[30,46],[28,41],[23,37],[18,40],[12,44],[13,38],[8,44],[3,43],[-1,37]],[[-17,21],[-10,30],[-5,36],[10,37],[20,32],[32,31],[34,28],[43,12],[51,11],[40,-3],[40,-15],[35,-25],[27,-34],[18,-34],[12,-17],[13,-5],[9,4],[-8,4],[-17,14]],[[28,41],[36,36],[35,31],[43,13],[52,16],[57,25],[66,25],[72,20],[77,8],[80,15],[88,22],[92,22],[98,16],[100,3],[104,1],[109,12],[107,21],[118,24],[122,30],[121,40],[127,38],[130,43],[141,52],[160,60],[180,66],[180,70],[140,72],[110,77],[80,73],[60,70],[40,67],[40,55],[30,46]],[[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[131,-31],[115,-34]],[[130,31],[136,34],[141,36],[142,43],[140,41],[135,35]],[[-5,50],[1,51],[2,53],[-1,55],[-3,58],[-6,58],[-5,55],[-3,54],[-5,52]],[[47,-13],[50,-16],[47,-25],[44,-22]]];
const OLDSUB={lux:'lu',dxb:'ae',gva:'ch',lon:'gb',sg:'sg',hk:'hk',ny:'us'};


const OLDN={'Néobanque Zap':'Nickel','Caisse du Terroir':'Crédit Mutuel Arkéa','Banque Hexagone':'La Banque Postale','Crédit Gaulois':'Société Générale','Banque Phénix':'Revolut','Fintech Licorne':'Qonto','Crédit du Littoral':'BoursoBank','Banque Lumière':'N26','Monnaie Moderne':'Hello bank!','J.P. Morgane':'JPMorgan Chase','Banque d’Amérique':'Bank of America','Banque Industrielle de Chine':'ICBC','Wells Fargot':'Wells Fargo','HSBB':'HSBC','Royale Banque du Canada':'Royal Bank of Canada','Mitsubishi Yen Financial':'Mitsubishi UFJ','UBZ':'UBS','Banque du Désert':'Al Rajhi Bank','Goldman Sax':'Goldman Sachs','Santandeur':'Santander','Banque de l’Inde unie':'HDFC Bank','Itaú Samba':'Itaú Unibanco','Deutsche Bankrott':'Deutsche Bank','Banque d’État russe':'Sberbank','Vautour Capital':'KKR','Le fonds activiste Vautour Capital':'Le fonds activiste KKR'};
const PRICEFIX={BTB:45000,CAMB:3200/180,DOGQ:2.5,BAGT:5,COCO:4/22,NVAI:160/110,AIRB:180/85,ARSN:250/150};
function realNames(o){if(o.realN)return;o.realN=1;
 (o.rivals||[]).forEach(r=>{if(OLDN[r.n])r.n=OLDN[r.n]});(o.wr||[]).forEach(r=>{if(OLDN[r.n])r.n=OLDN[r.n]});(o.enemies||[]).forEach(e=>{if(OLDN[e.n])e.n=OLDN[e.n]});
 if(o.rivals&&!o.rivals.find(r=>r.id==='bnp')){o.rivals.push({id:'ca',n:'Crédit Agricole',cap:4e10,clients:2.4e7,rate:0.012,branches:7000},{id:'bnp',n:'BNP Paribas',cap:7e10,clients:2.5e7,rate:0.011,branches:1700})}
 if(o.holding&&o.holding.cos)o.holding.cos.forEach(c=>{if(c.club&&c.club.table){const cl=c.club,old=Object.entries(cl.table).filter(([n])=>n!==cl.name).map(x=>x[1]),t={};leagueTeams(c).forEach(([n],i)=>t[n]=old[i]||0);t[cl.name]=cl.table[cl.name]||0;cl.table=t}});
 if(o.market&&o.market.stocks)o.market.stocks.forEach(s=>{const f=PRICEFIX[s.tk];if(!f)return;s.p*=f;if(s.prev)s.prev*=f;if(s.m0)s.m0*=f;s.hist=s.hist.map(x=>x*f);if(o.port&&o.port[s.tk])o.port[s.tk]/=f;(o.cfd||[]).forEach(c=>{if(c.tk===s.tk){c.entry*=f;c.qty/=f}})})}
function ensureIntl(o){o.diff??='normal';
 if(!o.fx){o.fx={};Object.entries(FX0).forEach(([c,[r]])=>o.fx[c]={r,r0:r,h:[r]})}
 o.geo??={};Object.keys(CTRY).forEach(k=>o.geo[k]??={stab:Math.round(100-CTRY[k].risk*80),ev:null,w:0,tax:0});
 if(!o.wr)o.wr=WR0.map(([n,f,home,v])=>({id:uid(),n,f,home,v:v*R(0.85,1.15)}));realNames(o);
 o.stats??={};
 const b=o.bank;if(b){b.world??={};b.visit??={};b.opt??=0;b.taxSaved??=0;b.hedge??=false;b.licTry??={};
  if(b.subs&&b.subs.length){b.subs.forEach(x=>{const k=OLDSUB[x.k];if(!k||b.world[k])return;const u=Math.max(1,Math.round((CITIES[x.k].cost||3e6)*(x.g||1)/unitCostW(k)));b.world[k]={units:u,clients:u*1800,since:o.week||0,lastP:0}});b.subs=[]}}}
function unitCostW(k){return 300000*CTRY[k].cost*DIF().cost}
function unitUpkW(k){return 2500*CTRY[k].cost*DIF().upk}
function fxF(cur){if(cur==='EUR')return 1;const b=S.bank;if(b&&b.hedge)return 1;const x=S.fx[cur];return x?x.r0/x.r:1}
function worldMkt(){const b=S&&S.bank;if(!b||!b.world)return 0;return Object.entries(b.world).reduce((s,[k,w])=>s+CTRY[k].mk*Math.min(1,w.units/(CTRY[k].mk*40+2)),0)}
function havens(){const b=S.bank;return b?Object.keys(b.world).filter(k=>CTRY[k].haven).length:0}
function havenCut(){const b=S&&S.bank;if(!b)return 0;const o=OPTS[b.opt||0];return havens()>=o[4]?o[1]:0}
function geoMul(k,f){const g=S.geo[k];return g&&g.ev&&g.w>0?(g.ev[f]??1):1}
function intlWeek(krach){const b=S.bank;let net=0,rev=0,cost=0,tax=0;if(!b||!b.world)return {net,rev,cost,tax};
 Object.entries(b.world).forEach(([k,w])=>{const C=CTRY[k],g=S.geo[k],fx=fxF(C.cur);
  const M=C.mk*68e6*0.25,sat=1/(1+Math.pow(w.clients/M,1.5));
  const boost=(b.visit[k]&&S.week-b.visit[k]<13?1.3:1)*(1+bon('intl'))*geoMul(k,'inf')*(0.6+g.stab/250)*(krach?0.7:1);
  const nc=60*Math.pow(w.units,0.9)*sat*boost*R(0.8,1.2);const lost=w.clients*(0.002+(g.stab<40?0.004:0));w.clients=Math.max(0,w.clients+nc-lost);
  let r=w.clients*3*C.rev*DIF().rev*fx*geoMul(k,'rev')*(krach?0.85:1);if(w.frozen>S.week)r=0;
  const c=w.units*unitUpkW(k);let p=r-c;let t=p>0?p*Math.max(0,C.tax+g.tax/100):0;p-=t;
  w.lastP=p;net+=p;rev+=r;cost+=c;tax+=t});
 if(b.hedge){const h=rev*0.015;net-=h;cost+=h}
 return {net,rev,cost,tax}}
function worldValue(){const b=S.bank;if(!b||!b.world)return 0;return Object.entries(b.world).reduce((s,[k,w])=>s+w.units*unitCostW(k)*0.5+Math.max(0,w.lastP)*52*6,0)}
function ctryValue(k){const w=S.bank.world[k];return w.units*unitCostW(k)*0.5+Math.max(0,w.lastP)*52*6}
function licChance(k){const C=CTRY[k],b=S.bank;let c=(0.35+S.rep/250+bon('compliance')-C.strict*0.3)*(C.lic||1)+(b.visit[k]&&S.week-b.visit[k]<52?0.3:0)-(S.heat>50?(S.heat-50)/100*C.strict*2:0);if(C.visit&&!(b.visit[k]&&S.week-b.visit[k]<52))c=0.02;if(C.sanct&&S.geo.ru.ev&&S.geo.ru.ev.sanct&&S.geo.ru.w>0)c=0;return clamp(c,0.02,0.95)}
function licFee(k){return 2e6*CTRY[k].cost*DIF().cost}

// ---- Change ----
function fxMonth(imp){Object.entries(S.fx).forEach(([c,x])=>{const [r0,v]=FX0[c]||[x.r0,0.02];if(PEG[c]){x.r=S.fx.USD.r*PEG[c]}else{const drift=['NGN','RUB','BRL','ZAR'].includes(c)?0.004:0;x.r*=Math.exp(gauss()*v+drift+(x.r0/x.r-1)*0.02)}x.h.push(x.r);if(x.h.length>60)x.h.shift()})}
// ---- Géopolitique ----
const GEOEV=[
 {id:'guerre',w:k=>CTRY[k].risk,t:k=>`⚔️ Conflit armé : ${CTRY[k].n} entre en guerre`,ev:{inf:0.4,rev:0.6,t:'⚔️ Guerre'},m:10,stab:-35,cl:0.8},
 {id:'coup',w:k=>CTRY[k].risk*0.7,t:k=>`🪖 Coup d’État en ${CTRY[k].n} : l’armée prend le pouvoir`,ev:{inf:0.5,rev:0.8,t:'🪖 Junte militaire'},m:12,stab:-40,coup:1},
 {id:'sanct',w:k=>CTRY[k].sanct?0.6:CTRY[k].risk*0.2,t:k=>`🚫 L’Europe et les États-Unis sanctionnent ${CTRY[k].n}`,ev:{inf:0.2,rev:0,t:'🚫 Sanctions internationales',sanct:1},m:18,stab:-15,sanct:1},
 {id:'deval',w:k=>CTRY[k].cur!=='EUR'&&!PEG[CTRY[k].cur]?CTRY[k].risk+0.05:0,t:k=>`💱 Crise monétaire : le ${CURN[CTRY[k].cur]} s’effondre`,deval:1,stab:-10},
 {id:'popu',w:k=>0.1+CTRY[k].risk*0.3,t:k=>`🗳️ ${CTRY[k].n} : un gouvernement populiste taxe les banques`,tax:8,stab:-8},
 {id:'lib',w:k=>0.12,t:k=>`🗳️ ${CTRY[k].n} : un gouvernement libéral baisse les impôts des banques`,tax:-5,stab:5},
 {id:'boom',w:k=>0.12+CTRY[k].mk/40,t:k=>`🚀 Boom économique en ${CTRY[k].n}`,ev:{inf:1.6,rev:1.25,t:'🚀 Boom économique'},m:12,stab:10},
 {id:'paix',w:k=>S.geo[k].stab<50?0.5:0,t:k=>`🕊️ Accord de paix et retour au calme en ${CTRY[k].n}`,clear:1,stab:30}];
function geoMonth(imp){const D=DIF(),b=S.bank;Object.values(S.geo).forEach(g=>{if(g.w>0)g.w--;if(g.w<=0)g.ev=null;g.stab=clamp(g.stab+(70-g.stab)*0.03);g.tax=g.tax*0.98});
 if(Math.random()>0.18*D.risk)return;
 const ks=Object.keys(CTRY),E=pick(GEOEV),ws=ks.map(k=>E.w(k)),tot=ws.reduce((s,x)=>s+x,0);if(tot<=0)return;let r=Math.random()*tot,k=ks[0];for(let i=0;i<ks.length;i++){r-=ws[i];if(r<=0){k=ks[i];break}}
 const C=CTRY[k],g=S.geo[k],t=E.t(k);g.stab=clamp(g.stab+E.stab);pushNews(t.replace(/^\S+ /,''),'big');
 if(E.clear){g.ev=null;g.w=0}if(E.ev){g.ev=E.ev;g.w=E.m}if(E.tax)g.tax=clamp(g.tax+E.tax,-10,20);if(E.deval){S.fx[C.cur].r*=R(1.3,1.7)}
 const w=b&&b.world[k];if(!w){imp.push('🌍 '+t+'.');return}
 if(E.cl)w.clients*=E.cl;imp.push(`🌍 ${t} — ta filiale est touchée !`);
 if(E.coup)openModal(coupModal(k));else if(E.sanct)openModal(sanctModal(k))}
function coupModal(k){const b=S.bank,C=CTRY[k],v=ctryValue(k);stat('coup');
 return {title:`🪖 Coup d’État en ${C.n}`,rt:'Coup d’État',text:`<p>La junte au pouvoir menace de <b>nationaliser</b> ta filiale (valeur ≈ ${fmt(v)}).</p>`,choices:[
  {l:'💰 Verser un « don » au général',sub:`${fmt(v*0.15)} · soupçons +15`,f:()=>{b.cash-=v*0.15;mod({heat:15*(1-bon('compliance'))});return 'Le général sourit. Ta filiale est épargnée… pour l’instant.'}},
  {l:'🤝 Négocier via l’ambassade',sub:`${Math.round(clamp(0.3+S.rep/250,0.1,0.85)*100)} % de réussite`,f:()=>{if(Math.random()<clamp(0.3+S.rep/250,0.1,0.85)){mod({rep:2});return 'Les diplomates obtiennent des garanties. Ouf !'}delete b.world[k];mod({rep:-3});return `❌ Échec. Ta filiale est nationalisée : tu perds tout en ${C.n}.`}},
  {l:'🏃 Quitter le pays',sub:`Tu récupères ${fmt(v*0.3)}`,f:()=>{b.cash+=v*0.3;delete b.world[k];return 'Tu revends à la va-vite avant la nationalisation.'}}]}}
function sanctModal(k){const b=S.bank,C=CTRY[k],v=ctryValue(k),us=!!b.world.us;
 return {title:`🚫 Sanctions contre ${C.n}`,rt:'Sanctions',text:`<p>Les revenus de ta filiale sont <b>gelés</b>. ${us?'Les États-Unis menacent d’amendes géantes les banques qui restent.':''}</p>`,choices:[
  {l:'🚪 Quitter le pays',sub:`Revente forcée : ${fmt(v*0.25)}`,f:()=>{b.cash+=v*0.25;delete b.world[k];mod({rep:3});return 'Tu quittes le pays. Les médias saluent ta décision.'}},
  {l:'🕶️ Rester discrètement',sub:us?'Risque d’amende américaine énorme':'Revenus gelés 18 mois',f:()=>{b.world[k].frozen=S.week+78;if(us&&Math.random()<0.5){const f=Math.max(1e6,bankValue()*0.05);b.cash-=f;mod({rep:-10,heat:10});stat('usFine');return `🇺🇸 Washington t’inflige ${fmt(f)} d’amende pour violation des sanctions !`}mod({heat:8});return 'Tu restes. Les revenus sont gelés, mais tu gardes ta place.'}}]}}
// ---- Régulateurs ----
function regMonth(imp){const b=S.bank;if(!b)return;Object.keys(b.world).forEach(k=>{const C=CTRY[k];const p=C.strict*Math.max(0,S.heat-25)/100*0.12*DIF().risk*(1-bon('compliance'));
 if(Math.random()<p){const v=ctryValue(k);if(S.heat>80&&C.strict>=0.7&&Math.random()<0.4){b.cash+=v*0.4;delete b.world[k];mod({rep:-10});imp.push(`⛔ ${C.f} ${C.reg} te retire ta licence bancaire ! Ta filiale est revendue à prix cassé.`);stat('licLost')}
  else{const f=Math.max(1e5,v*R(0.05,0.2));b.cash-=f;mod({rep:-4});imp.push(`⚖️ ${C.f} Amende de ${C.reg} : −${fmt(f)} (contrôles anti-blanchiment)`)}}})}
// ---- Paradis fiscaux ----
function havenMonth(imp){const b=S.bank;if(!b||!b.opt)return;const o=OPTS[b.opt];if(havens()<o[4]){return}mod({heat:o[2]*(1-bon('compliance')*0.5)});
 if(Math.random()<o[3]*DIF().risk){const f=Math.max(5e5,b.taxSaved*R(1,2));b.cash-=f;mod({rep:-15,heat:20});b.opt=0;b.taxSaved=0;stat('leak');addEnemy('Le Consortium des journalistes','des journalistes qui ont révélé tes montages',40,50);
  openModal({title:'📰 « Offshore Leaks » : ton nom à la une !',text:`<p>Des millions de documents fuitent : les montages de ${esc(b.name)} dans les paradis fiscaux sont révélés au monde entier.</p><p>Le fisc récupère <b>${fmt(f)}</b> (impôts éludés + pénalités). Ta réputation s’effondre et l’optimisation est désactivée.</p>`,choices:[{l:'Aïe'}]})}}
// ---- Géants mondiaux ----
function wrMonth(imp){const b=S.bank,krach=S.market.regime==='krach';S.wr.forEach(r=>{r.v*=Math.exp(0.005+gauss()*0.03+(krach?-0.02:0))});
 if(!b)return;const mine=Object.keys(b.world);
 if(mine.length&&Math.random()<0.04*DIF().risk){const k=pick(mine),r=pick(S.wr),w=b.world[k];openModal({title:`⚔️ ${r.f} ${r.n} t’attaque en ${CTRY[k].n}`,rt:'Guerre des prix',text:`<p>Le géant ${esc(r.n)} casse les prix en ${CTRY[k].n} pour te voler tes clients.</p>`,choices:[
  {l:'💸 Riposter (baisser tes prix)',sub:`−${fmt(Math.max(1e5,Math.max(0,w.lastP)*20))}`,f:()=>{b.cash-=Math.max(1e5,Math.max(0,w.lastP)*20);return 'Tu tiens bon. Le géant finit par abandonner.'}},
  {l:'🤷 Laisser faire',sub:'−20 % de clients dans ce pays',f:()=>{if(b.world[k])b.world[k].clients*=0.8;return 'Tu perds une partie de tes clients.'}}]})}
 else if(Math.random()<0.02){const r=pick(S.wr),k=r.home;openModal({title:`🤝 ${r.f} ${r.n} te propose une alliance`,rt:'Alliance',text:`<p>Le géant te propose un partenariat : il t’ouvre les portes de ${CTRY[k].n} en échange d’un accès à tes clients français.</p>`,choices:[
  {l:'✅ Accepter',sub:b.world[k]?'+50 % de nouveaux clients là-bas pendant 1 an':'Licence offerte dans ce pays',f:()=>{if(b.world[k]){b.visit[k]=S.week+39;return 'Alliance signée : tes clients affluent.'}b.world[k]={units:1,clients:500,since:S.week,lastP:0};stat('countries');b.lines[0].clients*=0.97;return `Alliance signée : tu ouvres ta première agence en ${CTRY[k].n} !`}},
  {l:'❌ Refuser'}]})}}
function worldRank(){if(!S.bank)return 0;const v=bankValue();return 1+S.wr.filter(r=>r.v>v).length+S.rivals.filter(r=>r.cap>v).length}
function buyGiantModal(id){const b=S.bank,r=S.wr.find(x=>x.id===id);if(!r)return null;const p=r.v*1.35,cashPart=p*0.3,bv=bankValue();
 return {title:`🏦 Racheter ${r.f} ${esc(r.n)}`,text:`<p>Prix : <b>${fmt(p)}</b> (valeur + 35 % de prime). Tu paies 30 % en cash (${fmt(cashPart)}) et le reste en nouvelles actions de ta banque.</p><p class="muted">Ta part passerait de ${Math.round(b.own*100)} % à ${Math.round(b.own*bv/(bv+p*0.7)*100)} %.</p>`,choices:[
  {l:'🚀 Lancer l’offre',dis:b.cash<cashPart,f:()=>{if(Math.random()>clamp(0.4+S.rep/300+(bv>r.v?0.2:0),0.1,0.9)){b.cash-=cashPart*0.05;return '❌ Les actionnaires du géant refusent ton offre. Frais d’avocats perdus.'}
   b.cash-=cashPart;b.own*=bv/(bv+p*0.7);b.nshares*=(bv+p*0.7)/bv;S.wr=S.wr.filter(x=>x!==r);const k=r.home,u=Math.round(r.v/unitCostW(k)*0.25);const w=b.world[k]||(b.world[k]={units:0,clients:0,since:S.week,lastP:0});w.units+=u;w.clients+=u*2500;stat('buyGiant');mod({rep:15});pushNews(`${b.name} rachète le géant ${r.n} !`,'big');return `🎉 ${r.n} est à toi ! Tu deviens un poids lourd en ${CTRY[k].n}.`}},
  {l:'Retour'}]}}
// ---- Fortune : impôts et risques ----
function wealthTax(lines){const nw=netWorth(),base=nw-1.3e6;if(base<=0)return;const D=DIF();let t=Math.min(base,8.7e6)*0.007+Math.max(0,Math.min(base,1e8)-8.7e6)*0.012+Math.max(0,base-1e8)*0.015;t*=D.wealth*(RESID[S.res]?RESID[S.res].tax:1)*(typeof lawMod==='function'?lawMod('ifi'):1);if(t<100)return;S.cash-=t;stat('ifi',t);lines.push(`🏛️ Impôt sur la fortune : −${fmt(t)}`)}
function fortuneMonth(imp){const nw=netWorth();if(nw<2e6)return;const D=DIF(),p=0.012*Math.log10(nw/1e6)*D.risk;if(Math.random()>p)return;
 const E=[['🧾 Redressement fiscal','Le fisc épluche tes comptes et trouve des « irrégularités ».',0.03+S.heat/1000],['⚖️ Procès retentissant','Un ancien associé t’attaque en justice.',0.02],['🕵️ Escroquerie','Un faux placement en or vendu par un « ami » de Genève…',0.025],['💔 Train de vie','Ton entourage dépense sans compter : yachts, villas, fêtes.',0.015],['🏚️ Mauvais investissement','Un projet immobilier pharaonique tourne au fiasco.',0.03]];
 const [t,x,pc0]=pick(E),c=Math.max(5e4,nw*pc0*R(0.6,1.4));openModal({title:t,rt:t,text:`<p>${x}</p><p>Coût : <b>${fmt(c)}</b>.</p>`,choices:[{l:'Payer',f:()=>{S.cash-=c;stat('fortuneHit');return `−${fmt(c)}. Être riche coûte cher.`}},...(t.includes('Procès')?[{l:'Se battre en justice',sub:'50/50 : rien ou le double',f:()=>{if(Math.random()<0.5)return 'Tu gagnes ton procès !';S.cash-=c*2;return `Tu perds : −${fmt(c*2)}.`}}]:[])]})}

function intlMonth(imp){fxMonth(imp);geoMonth(imp);wrMonth(imp);fortuneMonth(imp);if(S.bank&&worldRank()===1)stat('world1')}

// ---- Interface ----
function worldMap(){const b=S.bank,W=320,H=170,px=(lo,la)=>[((lo+170)/350)*W,((80-la)/140)*H];const pol=P=>P.map(([lo,la])=>px(lo,la).map(x=>x.toFixed(1)).join(',')).join(' ');
 const mx=Math.max(1,...Object.values(b.world).map(w=>w.units));
 const dots=Object.entries(CTRY).map(([k,C])=>{const [x,y]=px(C.lon,C.lat),w=b.world[k],g=S.geo[k],bad=g.ev&&g.w>0&&g.ev.inf<1;const r=w?3+Math.sqrt(w.units/mx)*7:2;return `${bad?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r+3).toFixed(1)}" fill="none" stroke="var(--red)" stroke-width="1.2"/>`:''}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${w?b.brand.color:CTRY[k].haven?'#6a7f8f':'#3a4a40'}" fill-opacity="${w?0.85:1}"/>`}).join('');
 const [fx,fy]=px(2.3,46.6);
 return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;margin-top:6px">${WORLD.map(P=>`<polygon points="${pol(P)}" fill="var(--map)" stroke="var(--line)" stroke-width="1"/>`).join('')}<circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="4" fill="#fff" stroke="${b.brand.color}" stroke-width="2"/>${dots}</svg><p class="muted" style="font-size:12px">⚪ France · <span style="color:${b.brand.color}">●</span> tes filiales · <span style="color:#6a7f8f">●</span> paradis fiscaux · <span style="color:var(--red)">○</span> pays en crise</p>`}
function ctryModal(k){const b=S.bank,C=CTRY[k],w=b.world[k],g=S.geo[k],fx=S.fx[C.cur],fxc=fx?fx.r0/fx.r-1:0;const uc=unitCostW(k);
 let t=`<p>${C.f} <b>${C.n}</b> · régulateur : ${C.reg} · monnaie : ${CURN[C.cur]}${fx&&C.cur!=='EUR'?` (${pct(fxc)} face à l’euro)`:''}</p><p>Stabilité : <b class="${g.stab<40?'down':g.stab>70?'up':''}">${Math.round(g.stab)}/100</b>${g.ev&&g.w>0?` · ${g.ev.t} (${g.w} mois)`:''} · impôt sur les bénéfices ${pc(Math.max(0,C.tax+g.tax/100),0)}${C.haven?' · 🏝️ paradis fiscal':''}</p><p class="muted">Marché : ${nb(C.mk*68e6*0.25)} clients potentiels · revenus par client ×${C.rev} · régulation ${C.strict>=0.7?'très stricte':C.strict>=0.4?'normale':'souple'} · risque ${C.risk>=0.4?'élevé':C.risk>=0.15?'moyen':'faible'}</p>`;
 if(w)t+=`<div class="grid2"><div><span>Agences</span><br><b>${w.units}</b></div><div><span>Clients</span><br><b>${nb(w.clients)}</b></div><div><span>Bénéfice / mois</span><br><b class="${w.lastP>=0?'up':'down'}">${fmt(w.lastP*52/12)}</b></div><div><span>Valeur</span><br><b>${fmt(ctryValue(k))}</b></div></div>${w.frozen>S.week?'<p class="down">🧊 Revenus gelés (sanctions)</p>':''}`;
 const ch=[];
 if(!w){const tr=b.licTry[k]&&S.week-b.licTry[k]<13;ch.push({l:`📝 Demander une licence bancaire`,sub:tr?'Refusée récemment : réessaie dans quelques mois':`${fmt(licFee(k))} · ${Math.round(licChance(k)*100)} % de chances${C.visit?' · un voyage à Pékin est presque obligatoire':''}`,dis:tr||b.cash<licFee(k),f:()=>{b.cash-=licFee(k)*0.3;b.licTry[k]=S.week;if(Math.random()<licChance(k)){b.cash-=licFee(k)*0.7;b.world[k]={units:1,clients:200,since:S.week,lastP:0};stat('countries');if(C.haven)stat('haven');mod({rep:2});return `✅ Licence accordée par ${C.reg} ! Ta première agence ouvre en ${C.n}.`}return `❌ Demande refusée par ${C.reg} (30 % des frais perdus).`}})}
 else{[1,10,100].forEach(n=>ch.push({l:`+${n} agence${n>1?'s':''}`,sub:fmt(uc*n),dis:b.cash<uc*n,f:()=>{b.cash-=uc*n;w.units+=n;return ctryModal(k)}}));ch.push({l:'🚪 Revendre la filiale',sub:`+${fmt(ctryValue(k)*0.7)}`,f:()=>{b.cash+=ctryValue(k)*0.7;delete b.world[k];return `Tu quittes ${C.n}.`}})}
 ch.push({l:'Fermer'});return {title:`${C.f} ${C.n}`,rt:C.n,text:t,choices:ch}}
function optModal(){const b=S.bank,h=havens();return {title:'🏝️ Optimisation fiscale',text:`<p>Fais transiter les bénéfices de ta banque par tes filiales dans les paradis fiscaux pour payer moins d’impôt en France (25 % normalement).</p><p>Tu as <b>${h}</b> filiale(s) dans un paradis fiscal. Impôts économisés jusqu’ici : ${fmt(b.taxSaved)}.</p><p class="muted">Plus c’est agressif, plus les soupçons montent… et plus le risque d’un scandale « Offshore Leaks » est grand.</p>`,choices:OPTS.map(([l,cut,heat,leak,need],i)=>({l:l+(b.opt===i?' ✓':''),sub:i?`−${Math.round(cut*100)} % d’impôt · soupçons +${heat}/mois · fuite ${(leak*100).toFixed(1)} %/mois · ${need} paradis requis`:'Tu paies tout, rien à craindre',dis:h<need,f:()=>{b.opt=i;return optModal()}})).concat([{l:'Fermer'}])}}
function travelModal(){return {title:'✈️ Voyage d’affaires du PDG',text:'<p>Un voyage prend du temps (et fatigue), mais il ouvre des portes : licences plus faciles pendant 1 an, plus de clients sur place pendant 3 mois et des rencontres décisives.</p>',choices:DEST.map(([k,l,d,c])=>({l,sub:`${d} · jet privé ${fmt(c)}`,dis:S.cash<c,f:()=>{if(!spend('voyage'))return null;S.cash-=c;return doTravel(k,l)}})).concat([{l:'Annuler'}])}}
function doTravel(k,l){const b=S.bank,C=CTRY[k];b.visit[k]=S.week;mod({stress:5,health:-2});stat('travels');let t=`${l} : tu rencontres banquiers et ministres.`;const r=Math.random();
 if(k==='ch'){mod({rep:5,skill:2});stat('davos');t+=' Ton discours à Davos fait le tour du monde (+5 réputation).';if(Math.random()<0.4){const g=pick(S.wr);t+=` Tu sympathises avec le patron de ${g.n}.`;b.visit[g.home]=S.week}}
 else if(r<0.4){const c=Math.max(2e5,((b.lm&&b.lm.revenue)||1e6)*R(0.3,1.5));b.cash+=c;t+=` Tu décroches un gros contrat : +${fmt(c)} pour la banque !`}
 else if(r<0.6&&typeof newVip==='function'){const v=newVip();t+=` Un nouveau client VIP te suit : ${v.n} (${v.t}).`}
 else if(r<0.75){S.geo[k].tax=Math.max(-10,S.geo[k].tax-3);t+=' Le ministre des Finances te promet un régime fiscal avantageux (−3 points d’impôt).'}
 else if(r<0.85&&C.risk>=0.3){mod({heat:10,rep:-3});t+=' Une photo de toi avec un homme d’affaires sulfureux fuite dans la presse…'}
 else{mod({rep:2});t+=' Un voyage utile pour ton réseau (+2 réputation).'}
 if(Math.random()<0.6&&typeof discover==='function'){const h=discover(k);if(h)t+=` 📜 Au détour d’un dîner, un vieux banquier te raconte l’histoire de ${h[1]} (${h[4]}) : elle rejoint tes banques de légende !`}
 return t}
function intlSection(){const b=S.bank,mine=Object.entries(b.world),I=b.lm||{};
 return sec('b_intl',`🌐 International · ${mine.length} pays · ${worldRank()}e mondiale`,()=>{let h=`<p class="muted">Ouvre des filiales dans le monde : chaque pays a ses clients, sa monnaie, son régulateur, ses impôts et ses risques politiques. Ta présence à l’étranger agrandit aussi ton marché (la croissance ralentit quand tu sature la France).</p>`+worldMap();
  if(I.intl!=null)h+=`<p class="muted">Ce mois-ci à l’étranger : revenus ${fmt(I.intlRev||0)} · coûts ${fmt(I.intlCost||0)} · impôts locaux ${fmt(I.intlTax||0)} → <b class="${I.intl>=0?'up':'down'}">${fmt(I.intl)}</b></p>`;
  h+=`<p style="margin-top:8px"><b>Tes filiales</b></p>`+(mine.length?mine.map(([k,w])=>{const C=CTRY[k],g=S.geo[k];return `<div class="stock" onclick="if(!queue.length)openModal(ctryModal('${k}'))"><div class="nm"><b>${C.f} ${C.n}${C.haven?' 🏝️':''}</b><small>${w.units} agence(s) · ${nb(w.clients)} clients${g.ev&&g.w>0?` · ${g.ev.t}`:''}</small></div><div class="px ${w.lastP>=0?'up':'down'}">${fmt(w.lastP*52/12)}<br><small class="muted">/mois</small></div></div>`}).join(''):'<p class="muted">Aucune pour l’instant.</p>');
  h+=`<details class="sec"><summary>🗺️ Tous les pays</summary>`+Object.entries(CTRY).filter(([k])=>!b.world[k]).map(([k,C])=>`<div class="stock" onclick="if(!queue.length)openModal(ctryModal('${k}'))"><div class="nm"><b>${C.f} ${C.n}${C.haven?' 🏝️':''}</b><small>Licence ${fmt(licFee(k))} · ${Math.round(licChance(k)*100)} % · stabilité ${Math.round(S.geo[k].stab)}${S.geo[k].ev&&S.geo[k].w>0?` · ${S.geo[k].ev.t}`:''}</small></div><div class="px">›</div></div>`).join('')+`</details>`;
  h+=`<p style="margin-top:8px"><b>💱 Devises</b> <small class="muted">(face à l’euro depuis le début)</small></p>`+[...new Set(Object.keys(b.world).map(k=>CTRY[k].cur).concat(['USD','GBP','CNY','JPY']))].filter(c=>c!=='EUR').map(c=>{const x=S.fx[c],ch=x.r0/x.r-1;return `<div class="stock"><div class="nm"><b>${CURN[c]}</b><small>1 € = ${x.r<10?x.r.toFixed(3):x.r.toFixed(1)} ${c}</small></div><div class="px ${ch>=0?'up':'down'}">${spark(x.h.map(v=>1/v))}<br>${pct(ch)}</div></div>`}).join('')+
   fbtn('hedge',b.hedge?'🛡️ Couverture de change : activée':'🛡️ Activer la couverture de change',b.hedge?'Tes gains ne dépendent plus des devises (coûte 1,5 % des revenus étrangers). Touche pour désactiver.':'Protège tes revenus étrangers contre les variations des monnaies, pour 1,5 % des revenus');
  h+=`<p style="margin-top:8px"><b>🏝️ Paradis fiscaux</b></p>`+fbtn('optim',`Optimisation fiscale : ${OPTS[b.opt][0]}`,`Impôt sur les bénéfices en France : ${pc(isRate(),0)}${b.taxSaved?` · économisé : ${fmt(b.taxSaved)}`:''}`);
  h+=`<p style="margin-top:8px"><b>✈️ Voyages</b></p>`+abtn('voyage','✈️ Partir en voyage d’affaires','Davos, New York, Pékin, Dubaï… licences, contrats, VIP');
  const rows=[...S.wr.map(r=>({n:`${r.f} ${r.n}`,v:r.v,id:r.id})),...S.rivals.map(r=>({n:`🇫🇷 ${r.n}`,v:r.cap})),{n:`🇫🇷 ${b.name}`,v:bankValue(),me:1}].sort((a,c)=>c.v-a.v);
  h+=`<p style="margin-top:8px"><b>🏆 Classement mondial</b></p>`+trimNote(rows)+trimRows(rows).map(([r,i])=>`<div class="stock"><div class="nm"><b>${i+1}. ${esc(r.n)}${r.me?' (toi)':''}</b><small>Valeur ${fmt(r.v)}</small></div>${r.id?`<button class="mini" onclick="if(!queue.length)openModal(buyGiantModal('${r.id}'))">Racheter</button>`:''}</div>`).join('');
  return h})}
function registerIntlActs(){Object.assign(ACT,{hedge(){S.bank.hedge=!S.bank.hedge;return S.bank.hedge?'🛡️ Couverture de change activée.':'Couverture de change désactivée.'},optim(){openModal(optModal())},voyage(){openModal(travelModal())}});HOURS.voyage=40;['hedge','optim'].forEach(x=>FREE_ACTS.add(x))}
function diffModal(){return {title:'🎚️ Difficulté',text:`<p>Difficulté actuelle : <b>${DIF().t}</b></p>`,choices:Object.entries(DIFFS).map(([k,d])=>({l:d.t+(S.diff===k?' ✓':''),sub:d.d,f:()=>{S.diff=k;applyDiff();return `Difficulté : ${d.t}`}})).concat([{l:'Annuler'}])}}
