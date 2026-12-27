// ================= NOYAU =================
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.random()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function fmt(n){if(!isFinite(n))n=0;const a=Math.abs(n),s=n<0?'-':'';if(a>=1e9)return s+(a/1e9).toFixed(2).replace('.',',')+' Md€';if(a>=1e6)return s+(a/1e6).toFixed(2).replace('.',',')+' M€';if(a>=1e4)return s+Math.round(a/1e3)+' k€';if(a>=100||a===0)return s+Math.round(a).toLocaleString('fr-FR')+' €';return s+a.toFixed(2).replace('.',',')+' €'}
function pct(x){return (x>=0?'+':'')+(x*100).toFixed(1).replace('.',',')+' %'}
function pc(x,d=1){return (x*100).toFixed(d).replace('.',',')+' %'}
const uid=()=>Math.random().toString(36).slice(2,9);
function esc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let S=null,queue=[],startOrigin='heritier',OPEN={};

// ---- Dates ----
function T0(){return Date.UTC((S&&S.y0)||2026,window.MEGA?MEGA.m0:0,5)}
function curDate(){return new Date(T0()+(S.week||0)*7*864e5)}
const MOIS=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
function dateStr(d){d=d||curDate();return `${String(d.getUTCMonth()+1).padStart(2,'0')}/${d.getUTCFullYear()}`}
function quarterOf(d){return Math.floor(d.getUTCMonth()/3)+1}
function qlabel(){const d=curDate();return `${dateStr(d)} · T${quarterOf(d)}`}
function ageOf(bornW){return Math.floor((S.week-bornW)/52)}

// ---- Création / migration de l'état ----
function genParentWealth(origin){const r=ORIGINS[origin]?ORIGINS[origin].pw:[50000,300000];return Math.round(R(r[0],r[1]))}
function newKid(o,ageW,parentLooks){const m=Math.random()<0.5;return {id:uid(),n:pick(m?MALE:FEMALE),sex:m?'M':'F',bornW:o.week-(ageW||0),rel:70,smart:RI(20,90),looks:clamp(RI(20,90)+((parentLooks||50)-50)/3),money:0}}
function genFamily(o){const sur=pick(NOMS);const fam={sur,parents:[{id:uid(),n:pick(MALE.concat(['Philippe','Michel','Alain','Éric'])),role:'Père',bornW:o.week-(o.age+RI(24,34))*52,alive:true,rel:RI(45,85),wealth:genParentWealth(o.origin)},{id:uid(),n:pick(['Isabelle','Catherine','Sylvie','Nathalie','Valérie','Christine']),role:'Mère',bornW:o.week-(o.age+RI(22,32))*52,alive:true,rel:RI(55,90),wealth:0}],sibs:[]};
 const ns=RI(0,2);for(let i=0;i<ns;i++){const m=Math.random()<0.5;fam.sibs.push({id:uid(),n:pick(m?MALE:FEMALE),role:m?'Frère':'Sœur',bornW:o.week-(o.age+RI(-8,8))*52,alive:true,rel:RI(35,85),money:RI(500,20000)})}
 return fam}
function defaultChars(){return {mentor:{n:'Bernard Lefort',rel:40,met:false,alive:true},rival:{n:'Kevin Moreau',rel:30,met:true,lvl:1},journo:{n:'Élise Navarro',interest:0,met:false},cop:{n:'Commandant Garnier',met:false}}}
function mkStock(d){return {tk:d.tk,p:d.p,prev:d.p,hist:[d.p]}}
function blankState(name,origin){return {v:3,name:name||'Toi',origin,age:22,week:0,gen:1,y0:2026,cash:0,health:85,happy:60,stress:20,rep:40,skill:10,perf:50,heat:0,looks:RI(35,75),
 job:null,best:null,loansBook:[],port:{},cost:{},cfd:[],assets:[],partner:null,married:false,kids:[],bank:null,hours:200,uses:{},log:[],
 prison:0,prisonTotal:0,tip:null,offshore:false,chomage:0,chomageAmt:0,tab:'home',over:false,ending:null,negQ:0,
 market:{regime:'normal',lastIdx:0,dump:false,stocks:MKT.map(mkStock)}}}
function ensure(o){if(!o)return o;
 if(o.week==null){const q=((o.year||2026)-2026)*4+(o.q||0);o.week=Math.round(q*13.04);o.prison=(o.prison||0)*13;o.prisonTotal=(o.prisonTotal||0)*13;o.chomage=(o.chomage||0)*13;o.chomageAmt=(o.chomageAmt||0)/13;o.negQ=0;o.qCash0=o.cash;
  const cv=l=>{l.durW=(l.dur||8)*13;l.leftW=(l.left||1)*13};(o.loansBook||[]).forEach(cv);if(o.bank){(o.bank.loans||[]).forEach(cv);o.bank.adsQ=(o.bank.adsQ||0)*13}delete o.q;delete o.year}
 o.v=3;o.gen??=1;o.looks??=RI(35,75);o.conditions??=[];o.addict??={alcool:0,jeu:0,fete:0};o.props??=[];o.art??=[];o.horses??=[];o.cfd??=[];o.cost??={};o.pend??=[];o.stats??={};o.friends??=[];o.ach??={};
 o.uses??={};if(o.hours==null){const S0=S;S=o;o.hours=freeHours();S=S0}o.qCash0??=o.cash;o.inc??=0;o.maxHeat??=o.heat||0;o.lastSport??=o.week;o.lowHappyW??=0;o.newsSeen??=0;
 if(typeof o.kids==='number'){const n=o.kids;o.kids=[];for(let i=0;i<n;i++)o.kids.push(newKid(o,RI(0,8*52),o.looks))}o.kids??=[];
 o.family??=genFamily(o);o.chars??=defaultChars();o.macro??={rate:0.0225,infl:0.021,events:[],nextBce:6};o.news??=[];
 o.rivals??=RIVALS0.map(r=>({...r}));o.gallery??=null;o.horseMkt??=null;
 if(o.partner)o.partner.looks??=RI(30,90);
 const st=o.market.stocks;MKT.forEach(d=>{if(!st.find(s=>s.tk===d.tk))st.push(mkStock(d))});st.forEach(s=>{s.hist=(s.hist||[s.p]).slice(-104);s.prev??=s.p});
 if(o.bank)ensureBank(o.bank);
 ensureExtra(o);if(typeof ensurePhil==='function')ensurePhil(o);if(typeof ensureBourse2==='function')ensureBourse2(o);if(typeof ensureIntl==='function'){ensureIntl(o);applyDiff()}if(typeof ensureDyn==='function')ensureDyn(o);if(typeof ensureHist==='function')ensureHist(o);if(typeof ensureIdent==='function')ensureIdent(o);if(typeof ensureSubs==='function')ensureSubs(o);if(typeof ensureGroup==='function')ensureGroup(o);if(typeof ensureAcq==='function')ensureAcq(o);if(typeof ensureEdu==='function')ensureEdu(o);if(typeof ensureWorld==='function')ensureWorld(o);if(typeof ensureEras==='function')ensureEras(o);if(typeof ensurePpl==='function')ensurePpl(o);if(typeof ensureCrime==='function')ensureCrime(o);if(typeof ensureCrime2==='function')ensureCrime2(o);if(typeof ensureCrime3==='function')ensureCrime3(o);if(typeof ensureHoldco==='function')ensureHoldco(o);if(typeof ensureCeo2==='function')ensureCeo2(o);if(typeof ensureBanks==='function')ensureBanks(o);if(typeof ensureRealty==='function')ensureRealty(o);if(typeof ensureScen==='function')ensureScen(o);
 return o}
function ensureBank(b,o){b.staff??={com:2,cons:Math.max(2,Math.ceil((b.clients||300)/350)),conf:1,it:1};b.keys??={};b.products??={};b.fees??='normal';b.satisf??=65;b.subs??=[];b.autoBook??=0;b.privAum??=0;b.priceWar??=0;b.qProfit??=0;b.warn??=0;b.bigDep??=0;b.pdgSal??=80000;b.adsQ??=0;b.deskPnl??=0;b.loans??=[];b.strat??='prudent'}

// ---- Sauvegarde (navigateur + cloud) et méta (succès, classement) ----
let cloudRef=null,metaRef=null,cloudSave=null,cloudState='loading',cloudBusy=false,cloudDirty=false,cloudTimer=null,metaTimer=null;
let META={ach:{},best:[],medals:{},titles:[]};
function save(){if(!S)return;S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}scheduleCloud()}
function localLoad(){try{const t=localStorage.getItem(KEY);if(t)return ensure(JSON.parse(t))}catch(e){}return null}
function load(){const a=localLoad(),b=cloudSave;if(a&&b)return (b.savedAt||0)>(a.savedAt||0)?b:a;return a||b||null}
function wipe(){try{localStorage.removeItem(KEY)}catch(e){}cloudSave=null;clearTimeout(cloudTimer);cloudDirty=false;if(cloudRef)cloudRef.delete().catch(()=>{})}
function scheduleCloud(){if(!cloudRef)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(pushCloud,1200)}
async function pushCloud(){if(!cloudRef||!S)return;if(cloudBusy){cloudDirty=true;return}cloudBusy=true;cloudDirty=false;const snap=JSON.parse(JSON.stringify(S));
 try{await cloudRef.set({json:JSON.stringify(snap),t:snap.savedAt});cloudSave=snap;cloudState='on'}catch(e){if(e&&e.code==='unavailable')cloudDirty=true;else cloudState='err'}
 cloudBusy=false;updCloudBadge();if(cloudDirty)setTimeout(pushCloud,1500)}
function loadMetaLocal(){try{const t=localStorage.getItem(META_KEY);if(t)mergeMeta(JSON.parse(t))}catch(e){}}
function mergeMeta(m){if(!m)return;META.medals=Object.assign({},m.medals||{},META.medals);const rk={bronze:1,argent:2,or:3};Object.entries(m.medals||{}).forEach(([k,v])=>{if(!META.medals[k]||rk[v]>rk[META.medals[k]])META.medals[k]=v});META.titles=[...new Set([...(META.titles||[]),...(m.titles||[])])];Object.assign(META.ach,m.ach||{});const all=(META.best||[]).concat(m.best||[]);const seen=new Set();META.best=all.filter(x=>{const k=x.id||x.name+x.nw;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>b.nw-a.nw).slice(0,10)}
function saveMeta(){try{localStorage.setItem(META_KEY,JSON.stringify(META))}catch(e){}if(!metaRef)return;clearTimeout(metaTimer);metaTimer=setTimeout(()=>{metaRef.set({json:JSON.stringify(META)}).catch(()=>{})},1500)}
async function initCloud(){const to=setTimeout(()=>{if(cloudState==='loading'){cloudState='off';if(!S)render()}},10000);
 try{if(!window.claude||!window.claude.use)throw 0;const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);const id=user?await user.id():null;
  if(db&&id){cloudRef=db.doc('data/users/'+id+'/partie');metaRef=db.doc('data/users/'+id+'/meta');
   const [snap,ms]=await Promise.all([cloudRef.get(),metaRef.get().catch(()=>null)]);
   if(snap.exists){try{cloudSave=ensure(JSON.parse(snap.data().json))}catch(e){}}
   if(ms&&ms.exists){try{mergeMeta(JSON.parse(ms.data().json))}catch(e){}}
   cloudState='on'}else cloudState='off'}catch(e){cloudState='off'}
 clearTimeout(to);
 if(!S)render();else if(cloudSave&&!cloudSave.over&&(cloudSave.savedAt||0)>(S.savedAt||0)&&!queue.length){S=cloudSave;render()}else if(cloudState==='on')scheduleCloud();
 updCloudBadge()}
function cloudTxt(){return {loading:'⏳ Connexion à la sauvegarde…',on:'☁️ Partie sauvegardée en ligne',off:'⚠️ Sauvegarde en ligne indisponible ici (seulement dans ce navigateur)',err:'⚠️ Échec de la sauvegarde en ligne'}[cloudState]}
function updCloudBadge(){const e=document.getElementById('cloudb');if(e)e.textContent=cloudTxt()}
function exportCode(){const c=btoa(unescape(encodeURIComponent(JSON.stringify(S))));const ta=`<textarea id="codeout" readonly style="width:100%;height:120px;background:var(--card2);color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:8px;font-size:11px">${c}</textarea>`;
 openModal({title:'💾 Code de sauvegarde',text:`<p>Garde ce code dans tes notes : tu pourras le recoller pour récupérer ta partie.</p>${ta}`,choices:[{l:'📋 Copier',f:()=>{try{navigator.clipboard.writeText(c).then(()=>toast('Code copié !'),()=>toast('Sélectionne et copie le code à la main'))}catch(e){}return {title:'💾 Code de sauvegarde',text:`<p>Code copié (sinon, sélectionne-le à la main).</p>${ta}`,choices:[{l:'Fermer'}]}}},{l:'Fermer'}]})}
function importCode(){const v=(document.getElementById('codein')||{}).value||'';try{const o=JSON.parse(decodeURIComponent(escape(atob(v.trim()))));if(!o||!o.market||!o.name)throw 0;S=ensure(o);S.over=false;queue=[];showTop();save();render();toast('Partie récupérée !')}catch(e){toast('Code invalide.')}}

// ---- Modales et toasts ----
function openModal(m){if(!m)return;if(S&&S.quiet){if(S.bank&&S.bank.ceo&&typeof ceoAutoResolve==='function')ceoAutoResolve(m,0);return}queue.push(m);if(queue.length===1)showTop()}
function showTop(){const md=$('#modal');const m=queue[0];if(m&&!m.title){queue.shift();return showTop()}if(!m){md.classList.add('hidden');md.innerHTML='';return}
 md.classList.remove('hidden');const ch=m.choices||[{l:'OK'}];
 const te=/^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3]*)\s*/u.exec(m.title),tt=te?m.title.slice(te[0].length):m.title;
 md.innerHTML=`<div class="box"><div class="sh-head">${m.face||(te?`<span class="badge">${te[1]}</span>`:'')}<h2>${tt}</h2></div><div class="mtext">${m.text||''}</div><div class="choices">${ch.map((c,i)=>{const d=typeof c.dis==='function'?c.dis():c.dis;const sub=typeof c.sub==='function'?c.sub():c.sub;return `<button ${d?'disabled':''} onclick="choose(${i})">${c.l}${sub?`<small>${sub}</small>`:''}</button>`}).join('')}</div></div>`;
 md.querySelector('.box').scrollTop=0}
function choose(i){const m=queue[0];if(!m)return;const c=(m.choices||[])[i];let res=null;
 try{if(c&&c.f)res=c.f()}catch(e){toast('⚠️ Erreur : '+e.message);console.error(e);queue.shift();render();showTop();return}
 if(res&&typeof res==='object')queue[0]=res;
 else if(res){queue[0]={title:m.rt||'Résultat',text:`<p>${res}</p>`,choices:[{l:'Continuer'}]};addLog(String(res).replace(/<[^>]+>/g,''))}
 else queue.shift();
 if(S&&!S.over){checkLimits();checkAch();save()}render();showTop()}
let tT,tMsgs=[];function toast(m){const t=$('#toast');if(m.startsWith('🗓️'))tMsgs=tMsgs.filter(x=>!x.startsWith('🗓️'));tMsgs.push(m);if(tMsgs.length>3)tMsgs.shift();t.innerHTML=tMsgs.join('<hr>');t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>{t.classList.remove('on');tMsgs=[]},3200)}
const BANK_ONLY=['pdgsal','divrate','buyown','sellown','buyback','recruit','launch','sub','agence','unit','diversify','pub','lever','ipo','dividende','renflouer','vendre','detourner','espion'];
function doAct(id,arg){if(!S||S.over)return;if(queue.length){if($('#modal').classList.contains('hidden'))queue=[];else return}const fn=ACT[id];if(!fn){toast('⚠️ Action inconnue : '+id+' (recharge la page)');return}CUR=id;if(BANK_ONLY.includes(id)&&!S.bank)return;if(S.prison>0&&!PRISON_ACTS.has(id))return;let r;try{r=fn(arg)}catch(e){toast('⚠️ Erreur : '+e.message);console.error(e);return}if(typeof r==='string'){toast(r);addLog(r.replace(/<[^>]+>/g,''))}checkLimits();checkAch();save();render()}

// ---- Stats & helpers ----
const job=()=>S.job?JOBS[S.job]:null;
const isDetail=()=>!!S.job&&JOBS[S.job].path==='detail';
const isAffaires=()=>!!S.job&&['affaires','top'].includes(JOBS[S.job].path);
const canTrade=()=>['trader','vp','md'].includes(S.job);
const free=()=>S.prison===0;
function meetsReq(k){return Object.entries(JOBS[k].req).every(([s,v])=>S[s]>=v)&&(typeof dipOK!=='function'||dipOK(k))}
function reqTxt(k){const e=Object.entries(JOBS[k].req);const dt=typeof dipTxt==='function'?dipTxt(k):'';if(!e.length)return dt;const N={skill:'compétence',rep:'réputation'};return ' · '+e.map(([s,v])=>`${N[s]} ${v} ${S[s]>=v?'✓':'✗'}`).join(', ')+dt}
function setJob(k){S.job=k;S.perf=50;S.loansBook=[];S.chomage=0;if(!S.best||JOBS[k].lvl>=JOBS[S.best].lvl)S.best=k;S.stats['job_'+k]=1}
function fire(reason){if(!S.job)return;S.chomage=104;S.chomageAmt=Math.round(JOBS[S.job].sal/52*0.57);addLog(reason);S.job=null;S.loansBook=[];mod({rep:-8,happy:-12,stress:10})}
function mod(o){for(const k in o){let v=o[k];if(!isFinite(v))continue;if(k==='cash'){S.cash+=v;continue}if(k==='heat'&&v>0){if(S.origin==='debrouillard')v*=0.7;if(S.bank&&S.bank.keys.compliance)v*=1-bon('compliance')}S[k]=UNCAP.includes(k)?Math.max(0,S[k]+v):clamp(S[k]+v)}if(S.heat>S.maxHeat)S.maxHeat=S.heat}
function addLog(m){S.log.unshift({t:dateStr(),m});if(S.log.length>120)S.log.pop()}
// ---- Temps libre : chaque action prend des heures, et chacune est faisable 3 fois par mois ----
const HOURS={hard:20,formation:15,network:6,boss:3,dossiers:8,deal:25,trade:15,fund:20,inspect:20,reforme:20,lobby:4,postuler:10,chercher:10,
 sport:4,soiree:6,jetset:12,vacances:40,psy:2,medecin:2,soigner:3,checkup:10,coach:8,chirurgie:20,detox:0,dating:4,couple:5,bijou:1,propose:3,bebe:2,rupture:2,mentor:3,casino:6,galerie:2,vendreart:2,chevaux:3,course:6,person:4,retraite:0,
 muscu:4,lire:6,contacts:4,toxique:6,truquer:8,blanchir:10,initie:6,detourner:4,espion:8,fraude:6,enterrer:4,caisse:3,corrompre:4,offshore:4,pump:6,fakeFollow:2,
 donParti:2,lobbying:10,candidat:20,grace:1,post:2,fondation:6,don:2,enemyAct:8,move:30,voyage:30,tradegame:3,poker:6,encheres:4,demission:0,found:0,vfound:20,vlaunch:15,vraise:10,loan:3,pitchs:6,jury:10,conseil:20,mission:20,enquete:20};
const FREE_ACTS=new Set(['emprunt','dette','liquider','faillitePerso','mandats','cession','venture','fin','recruit','launch','sub','unit','agence','diversify','pub','lever','ipo','vendre','company','holdingCreate','pdgsal','divrate','buyown','sellown','buyback','dividende','renflouer','found','demission','retraite','soigner','galerie','vendreart','chevaux','bijou','brand','desk','funds','ins','emp','ibOpen']);
const MAXUSE=3;let CUR=null;const PRISON_ACTS=new Set(['muscu','lire','contacts']);
function freeHours(){return S.prison>0?120:S.edu&&S.edu.status==='etudes'?150:S.bank?110:S.job?120:200}
function hoursOf(id){return HOURS[id]??4}
function usesLeft(id){return MAXUSE-((S.uses||{})[id]||0)}
function canDo(id){if(FREE_ACTS.has(id))return true;return S.hours>=hoursOf(id)&&usesLeft(id)>0}
function costTxt(id){if(FREE_ACTS.has(id)||!hoursOf(id))return '';return ` · ⏱️ ${hoursOf(id)} h · ${usesLeft(id)}/${MAXUSE}`}
function spend(key){const id=key||CUR;if(!id||FREE_ACTS.has(id))return true;const h=hoursOf(id);
 if(usesLeft(id)<=0){toast('Tu as déjà fait ça 3 fois ce mois-ci ▶');return false}
 if(S.hours<h){toast(`Pas assez de temps : il faut ${h} h (il te reste ${Math.round(S.hours)} h)`);return false}
 S.hours-=h;S.uses[id]=(S.uses[id]||0)+1;return true}
const UNCAP=['rep','skill'];
function checkLimits(){['health','happy','stress','perf','heat','looks'].forEach(k=>S[k]=clamp(S[k]));UNCAP.forEach(k=>S[k]=Math.max(0,S[k]))}
function statTitle(k){const v=S[k];if(k==='rep')return v>=500?'Icône mondiale':v>=300?'Légende vivante':v>=200?'Célébrité internationale':v>=150?'Personnalité incontournable':v>100?'Star nationale':'';return v>=500?'Cerveau du siècle':v>=300?'Oracle de la finance':v>=200?'Génie de la finance':v>=150?'Prodige':v>100?'Expert reconnu':''}
function stat(k,v=1){S.stats[k]=(S.stats[k]||0)+v}
function assetDef(k){return ASSETS.find(a=>a.k===k)}
function propDef(k){return PROPS.find(a=>a.k===k)}
function stockBy(tk){return S.market.stocks.find(s=>s.tk===tk)}
function luxValue(){return S.assets.reduce((s,a)=>s+a.v,0)}
function spotValue(){return S.market.stocks.reduce((s,st)=>s+(S.port[st.tk]||0)*st.p,0)}
function cfdValue(c){const p=stockBy(c.tk).p;return Math.max(0,c.margin+c.side*c.qty*(p-c.entry))}
function cfdTotal(){return S.cfd.reduce((s,c)=>s+cfdValue(c),0)}
function portValue(){return spotValue()+cfdTotal()}
function propsEquity(){return S.props.reduce((s,p)=>s+p.v-(p.loan?p.loan.rem:0),0)}
function artValue(){return S.art.reduce((s,a)=>s+a.v,0)}
function horseValue(){return S.horses.reduce((s,h)=>s+h.v,0)}
function bankShare(){if(typeof groupShare==='function'&&S.banks&&S.banks.length)return groupShare();return S.bank?S.bank.own*bankValue()*(S.bank.sent||1):0}
function netWorth(){return S.cash+luxValue()+portValue()+propsEquity()+artValue()+horseValue()+bankShare()+(typeof holdValue==='function'?holdValue():0)+(typeof venturesValue==='function'?venturesValue():0)+(typeof angelValue==='function'?angelValue()-debtTotal():0)+(typeof stakeValue==='function'?stakeValue():0)+(typeof subsPersoValue==='function'?subsPersoValue():0)+(typeof realtyValue==='function'&&S.realty?realtyValue():0)}
function lifeExp(){let e=80+(S.health-70)/4-(S.stress-40)/12-S.addict.alcool/12-S.addict.fete/20;S.conditions.forEach(c=>{e-=({cancer:8,foie:6,diab:3,hyper:2}[c.k]||0)});if(S.partner&&S.married)e+=1;return Math.round(e)}
