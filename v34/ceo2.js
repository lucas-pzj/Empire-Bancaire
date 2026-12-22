// ================= PDG : mini-jeu RH approfondi =================
const CSKILL={
 ma:{t:'🤝 Fusions-acquisitions',d:'Rachats et fusions moins chers, flaire les bonnes cibles'},
 ib:{t:'📈 Banque d’affaires',d:'Dope les revenus de marché et d’investissement'},
 turn:{t:'🚑 Redressement',d:'Redresse les banques en difficulté'},
 intl:{t:'🌍 Expansion internationale',d:'Licences et agences à l’étranger facilitées'},
 retail:{t:'🏪 Banque de détail',d:'Attire les particuliers en masse'},
 trade:{t:'🎲 Trading',d:'Gros gains de marché… et gros risques'}};
const CTRAIT={
 ambitieux:['🔥 Ambitieux','Veut toujours plus de pouvoir'],
 loyal:['🤝 Loyal','Fidèle même dans la tempête'],
 ego:['👑 Égocentrique','Exige reconnaissance et gros salaire'],
 integre:['😇 Intègre','Jamais de fraude ni de scandale'],
 charisma:['✨ Charismatique','Motive les équipes, soigne l’image'],
 bosseur:['💼 Bosseur','Abat un travail colossal'],
 cost:['✂️ Cost-killer','Taille dans les coûts'],
 cascadeur:['🎰 Casse-cou','Prend des paris énormes']};
const CV_SCHOOLS=['HEC Paris','Polytechnique','ENA','Harvard','Wharton','Oxford','Sciences Po','ESSEC'];
function enrichCeo(c,home){if(!c||c._rh)return c;c._rh=1;
 const sk=Object.keys(CSKILL);c.skill=c.skill||pick(sk);
 const tr=Object.keys(CTRAIT);c.traits=c.traits||[pick(tr),pick(tr)].filter((v,i,a)=>a.indexOf(v)===i);
 c.exp=c.exp??RI(5,30);c.rep=c.rep??clamp(c.tal*0.6+RI(0,40));c.ego=c.ego??(c.traits.includes('ego')?RI(60,95):RI(20,70));c.ambition=c.ambition??(c.traits.includes('ambitieux')?RI(65,98):RI(20,70));
 c.record=c.record||{w:RI(0,c.exp),f:RI(0,Math.max(1,c.exp/3))};c.school=c.school||pick(CV_SCHOOLS);c.past=c.past||pastBanks();
 c.sal=Math.round(fairSal(c)/1000)*1000;return c}
function pastBanks(){const pool=['BNP Paribas','Société Générale','Goldman Sachs','JPMorgan','HSBC','Deutsche Bank','UBS','Crédit Agricole','Morgan Stanley','Barclays'];return [pick(pool),pick(pool)].filter((v,i,a)=>a.indexOf(v)===i)}
function fairSal(c){return 250000+c.tal*c.tal*180+c.rep*6000+(c.skill==='ib'||c.skill==='trade'?400000:0)+c.exp*15000}
function ceoStar(c){return (c.tal+c.rep)/2}
// ---- enrichir à la génération + migration ----
if(typeof genCeo==='function'){const _gc=genCeo;genCeo=function(home){return enrichCeo(_gc(home),home)}}
function ensureCeo2(o){const S0=S;S=o;(o.bank?[o.bank]:[]).concat(o.banks||[]).forEach(b=>{if(b&&b.ceo)enrichCeo(b.ceo,b.home)});o.talentPool=o.talentPool||[];if(o.talentPool.length<4)while(o.talentPool.length<4)o.talentPool.push(genStar());S=S0}
function genStar(){const c=enrichCeo(genCeo('fr'));c.tal=RI(70,98);c.rep=RI(70,99);c.sal=Math.round(fairSal(c)/1000)*1000;c._rh=1;return c}
// ---- multiplicateurs enrichis par compétence/traits ----
if(typeof ceoRevMult==='function'){const _r=ceoRevMult;ceoRevMult=function(){let m=_r();const b=S.bank,c=b&&b.ceo;if(c){if(c.skill==='ib'||c.skill==='retail')m*=1.06;if(c.skill==='trade')m*=1.04;if((c.traits||[]).includes('bosseur'))m*=1.03;m*=1+(ceoStar(c)-50)/900}return m}}
if(typeof ceoInfMult==='function'){const _i=ceoInfMult;ceoInfMult=function(){let m=_i();const b=S.bank,c=b&&b.ceo;if(c){if(c.skill==='retail')m*=1.08;if((c.traits||[]).includes('charisma'))m*=1.05}return m}}
// ---- boucle RH mensuelle : loyauté, drames ----
function profitOf(b){return (b.lm&&b.lm.profit)||(b.last&&b.last.profit)||0}
function ceo2Month(imp){if(!inGroup()&&!(S.bank&&S.bank.ceo))return;groupAll().forEach(b=>{const c=b.ceo;if(!c)return;enrichCeo(c,b.home);
 // ajustement fin de loyauté selon respect (salaire vs juste prix, autonomie)
 const fair=fairSal(c),under=c.sal<fair*0.8;c.loy=clamp(c.loy+(under?-1.2:0)+((c.traits||[]).includes('loyal')?0.6:0)-((c.traits||[]).includes('ego')?0.4:0));
 // compétence spéciale : coups réguliers
 if(Math.random()<0.06)skillAction(b,c,imp);
 // 1 drame max par banque et par mois
 const r=Math.random();
 if(under&&c.ego>60&&r<0.07){openModal(raiseModal(b,c));return}
 if(ceoStar(c)>72&&r<0.05){openModal(poachModal(b,c));return}
 if(c.ambition>80&&c.loy<55&&r<0.035){openModal(foundRivalModal(b,c));return}
 if(c.ambition>75&&c.ego>70&&b.own<0.95&&r<0.03){openModal(putschModal(b,c));return}
})}
function skillAction(b,c,imp){const nm=`${esc(c.n)} (${esc(b.name)})`;switch(c.skill){
 case 'ma':if(S.rivals.length&&Math.random()<0.5){const t=pick(S.rivals);imp.push(`🤝 ${nm} repère une cible de rachat : ${esc(t.n)} serait à bon prix.`)}break;
 case 'turn':if(profitOf(b)<0){b.cash+=Math.abs(profitOf(b))*2;b.ceoLog=b.ceoLog||[];b.ceoLog.push('🚑 a redressé les comptes déficitaires')}break;
 case 'trade':{const x=Math.max(0,b.cash)*R(0.01,0.04);if(Math.random()<0.55){b.cash+=x;b.ceoLog=(b.ceoLog||[]).concat(`🎲 a gagné ${fmt(x)} au trading`)}else{b.cash-=x;b.ceoLog=(b.ceoLog||[]).concat(`🎲 a perdu ${fmt(x)} au trading`)}break}
 case 'retail':b.lines[0].clients=Math.round(b.lines[0].clients*1.01);break;
 case 'ib':b.cash+=Math.max(0,profitOf(b))*0.05;break;
 case 'intl':if(Math.random()<0.3){const k=pick(Object.keys(CTRY).filter(k=>!b.world[k]&&k!==b.home));if(k){b.world[k]={units:1,clients:300,since:S.week,lastP:0};b.ceoLog=(b.ceoLog||[]).concat(`🌍 a ouvert ${CTRY[k].n} sans frais`)}}break}}
// ---- DRAMES ----
function raiseModal(b,c){const want=Math.round(fairSal(c)*R(1.1,1.4)/1000)*1000;return {title:`👔 ${esc(c.n)} exige une augmentation`,rt:'Négociation',text:`<p>« Je vaux mieux que ça. » ${esc(c.n)}, PDG de <b>${esc(b.name)}</b>, réclame <b>${fmt(want)}/an</b> (actuel : ${fmt(c.sal)}).</p><p class="muted">Refuser fera chuter sa loyauté (${Math.round(c.loy)}/100).</p>`,choices:[
  {l:'✅ Accepter',sub:fmt(want),f:()=>{c.sal=want;c.loy=clamp(c.loy+20);return `${esc(c.n)} est ravi et reste fidèle.`}},
  {l:'🤝 Proposer un compromis',sub:fmt(Math.round((want+c.sal)/2)),f:()=>{c.sal=Math.round((want+c.sal)/2);c.loy=clamp(c.loy+((c.traits||[]).includes('ego')?-5:8));return (c.traits||[]).includes('ego')?`${esc(c.n)} accepte en grinçant des dents.`:`${esc(c.n)} accepte le compromis.`}},
  {l:'❌ Refuser',f:()=>{c.loy=clamp(c.loy-25);return `${esc(c.n)} encaisse mal. Sa loyauté s’effondre.`}}]}}
function poachModal(b,c){const rivName=(pick(S.rivals.concat(S.wr))||{}).n||'un concurrent';const counter=Math.round(c.sal*1.3/1000)*1000;return {title:`🎯 On débauche ${esc(c.n)} !`,rt:'Débauchage',text:`<p><b>${esc(rivName)}</b> fait les yeux doux à ${esc(c.n)} (PDG de ${esc(b.name)}, réputation ${Math.round(c.rep)}/100). Il hésite à partir.</p>`,choices:[
  {l:'💰 Surenchérir pour le garder',sub:`${fmt(counter)}/an`,dis:b.cash<counter,f:()=>{c.sal=counter;c.loy=clamp(c.loy+15);return `${esc(c.n)} reste chez toi, flatté par la hausse.`}},
  {l:'🎁 Lui offrir plus de pouvoir',sub:'Autonomie totale : +loyauté',f:()=>{c.loy=clamp(c.loy+((c.traits||[]).includes('ambitieux')?22:10));return `Tu lui donnes les pleins pouvoirs sur ${esc(b.name)}. Il reste.`}},
  {l:'🤷 Le laisser partir',f:()=>{ceoLeaves(b,c,`rejoint ${esc(rivName)}`);b.lines[0].clients=Math.round(b.lines[0].clients*0.95);return `${esc(c.n)} part chez ${esc(rivName)} et emporte quelques clients.`}}]}}
function foundRivalModal(b,c){return {title:`🚀 ${esc(c.n)} veut fonder sa propre banque`,rt:'Départ',text:`<p>${esc(c.n)}, ambitieux (${Math.round(c.ambition)}/100), veut voler de ses propres ailes et lancer une banque concurrente.</p>`,choices:[
  {l:'💰 Le retenir à prix d’or',sub:`${fmt(c.sal*2)}/an + autonomie`,dis:b.cash<c.sal*2,f:()=>{c.sal=c.sal*2;c.loy=clamp(c.loy+25);c.ambition=clamp(c.ambition-20);return `Tu convaincs ${esc(c.n)} de rester… pour le moment.`}},
  {l:'🤝 L’aider à partir en bons termes',sub:'Il te sera redevable, moins agressif',f:()=>{foundRival(b,c,true);return `${esc(c.n)} fonde sa banque avec ta bénédiction.`}},
  {l:'😤 Le laisser claquer la porte',f:()=>{foundRival(b,c,false);return `${esc(c.n)} part en furie fonder un concurrent qui va te faire mal.`}}]}}
function foundRival(b,c,friendly){ceoLeaves(b,c,'part fonder sa propre banque');const v=Math.max(3e8,valOf(b)*R(0.1,0.3));const stealC=friendly?0.03:0.08;const cl=Math.round(b.lines[0].clients*stealC);b.lines[0].clients-=cl;
 const n=(typeof genBankName==='function'&&genBankName('fr'))||`Banque ${c.n.split(' ').pop()}`;const r={id:uid(),n,t:'neo',cap:v,clients:Math.max(5e4,cl*5),rate:0.02,branches:0,ceo:c.n,h:[],ev:`fondée par l’ex-PDG ${c.n}`,born:S.week,exCeo:1};S.rivals.push(r);if(S.bnUsed)S.bnUsed.push(n);
 if(!friendly)addEnemy(c.n,'ton ancien PDG devenu rival',70,60);stat('ceoFoundRival');pushNews(`${c.n} fonde ${n} et défie son ancien employeur`,'big');chron(`${c.n} quitte ${b.name} et fonde ${n}`)}
function putschModal(b,c){return {title:`⚔️ Tentative de putsch chez ${esc(b.name)}`,rt:'Lutte de pouvoir',text:`<p>${esc(c.n)} rallie le conseil d’administration contre toi (tu ne détiens que ${pc(b.own,0)} de ${esc(b.name)}). Il veut le contrôle.</p>`,choices:[
  {l:'🛒 Racheter des actions pour verrouiller',sub:`${fmt(valOf(b)*0.1)} · +contrôle`,dis:S.cash<valOf(b)*0.1&&groupTreasury()<valOf(b)*0.1,f:()=>{const x=valOf(b)*0.1;if(groupTreasury()>=x&&typeof addGroupCash==='function')addGroupCash(-x);else S.cash-=x;b.own=clamp(b.own+0.1,0,1);c.ambition=clamp(c.ambition-15);return `Tu montes à ${pc(b.own,0)}. Le putsch est étouffé.`}},
  {l:'🚪 Le limoger immédiatement',sub:`Indemnités ${fmt(c.sal*2)} · le conseil gronde`,dis:b.cash<c.sal*2,f:()=>{b.cash-=c.sal*2;ceoLeaves(b,c,'limogé après sa tentative de putsch');mod({rep:-5});return `Tu limoges ${esc(c.n)}. Coûteux, mais tu gardes le contrôle.`}},
  {l:'🤝 Lui céder plus de pouvoir',sub:'Il devient incontournable (−ton contrôle)',f:()=>{c.loy=clamp(c.loy+30);c.ambition=clamp(c.ambition-25);b.own=clamp(b.own-0.05,0,1);return `Tu calmes ${esc(c.n)} en lui lâchant du lest.`}}]}}
function ceoLeaves(b,c,why){b.ceoLog=(b.ceoLog||[]).concat(`👋 ${why}`);ceoAlert(b,`👔 ${c.n} quitte ${b.name} : ${why}`);
 if(b.succ){const s=b.succ;b.ceo=enrichCeo(s,b.home);b.succ=null;ceoAlert(b,`${s.n}, le dauphin, prend la relève chez ${b.name}.`)}else b.ceo=null;stat('ceoLeft')}
// ---- Interface : CV, embauche, formation, succession ----
function cvHtml(c){return `<div class="grid2"><div><span>Talent</span><br><b>${c.tal}/100</b></div><div><span>Réputation</span><br><b>${Math.round(c.rep)}/100</b></div><div><span>Spécialité</span><br><b>${CSKILL[c.skill].t}</b></div><div><span>Expérience</span><br><b>${c.exp} ans</b></div><div><span>Formation</span><br><b>${esc(c.school)}</b></div><div><span>Palmarès</span><br><b class="up">${c.record.w}</b> / <b class="down">${c.record.f}</b></div></div><p class="muted" style="margin-top:4px">Traits : ${(c.traits||[]).map(t=>CTRAIT[t][0]).join(' · ')}<br>Anciens postes : ${(c.past||[]).join(', ')}<br>Loyauté ${Math.round(c.loy)} · ego ${Math.round(c.ego)} · ambition ${Math.round(c.ambition)}</p>`}
function ceoHireModal(id){const b=groupAll().find(x=>x.id===id)||S.bank;if(!b)return null;const fee=50000;
 const budget=[genCeo(b.home),genCeo(b.home)].map(c=>{c.rep=clamp(c.rep-15);c.tal=clamp(c.tal-5);c.sal=Math.round(fairSal(c)/1000)*1000;return c});
 return {title:'🔎 Chasseur de têtes',rt:'Recrutement',text:`<p>Honoraires : ${fmt(fee)} (payés par la banque). Choisis un profil, consulte son CV complet.</p>`,choices:budget.map(c=>({l:`${esc(c.n)} · ${CSKILL[c.skill].t}`,sub:`talent ${c.tal} · réputation ${Math.round(c.rep)} · ${fmt(c.sal)}/an`,f:()=>cvModal(b,c,fee,false)})).concat([{l:'⭐ Débaucher une star (vivier premium)',sub:'Les meilleurs PDG du marché, hors de prix',f:()=>starPoolModal(b,fee)},{l:'← Retour',f:()=>ceoPanelModal(b.id)}])}}
function starPoolModal(b,fee){ensureCeo2(S);return {title:'⭐ Vivier de stars',text:'<p>Des PDG d’élite, très chers et courtisés. En embaucher une épuise le vivier.</p>',choices:S.talentPool.map((c,i)=>({l:`${esc(c.n)} · ${CSKILL[c.skill].t}`,sub:`talent ${c.tal} · réputation ${Math.round(c.rep)} · ${fmt(c.sal)}/an`,f:()=>cvModal(b,c,fee*4,true,i)})).concat([{l:'← Retour',f:()=>ceoHireModal(b.id)}])}}
function cvModal(b,c,fee,star,poolIdx){const signing=star?Math.round(c.sal*0.5):0;return {title:`📄 CV — ${esc(c.n)}`,rt:'CV',text:`<p><b>${esc(c.n)}</b> — ${CSKILL[c.skill].t}</p><p class="muted">${CSKILL[c.skill].d}</p>${cvHtml(c)}${star?`<p class="muted">Prime à la signature : ${fmt(signing)}</p>`:''}`,choices:[
  {l:'✅ L’embaucher',sub:`${fmt(fee+signing)} à la signature · ${fmt(c.sal)}/an`,dis:b.cash<fee+signing,f:()=>{b.cash-=fee+signing;b.ceo=enrichCeo(c,b.home);b.road??='equilibre';b.pace??='normal';if(star&&poolIdx!=null){S.talentPool.splice(poolIdx,1)}stat('ceoHired');if(S.bank===b&&inGroup()){const other=(S.banks||[]).find(x=>!x.ceo);if(other)switchBank(other.id)}return `👔 ${esc(c.n)} prend la tête de ${esc(b.name)}.`}},
  {l:'💬 Négocier le salaire',sub:'Proposer 20 % de moins',f:()=>{if(Math.random()<0.4+(c.traits||[]).includes('ego')*-0.2){c.sal=Math.round(c.sal*0.8/1000)*1000;return cvModal(b,c,fee,star,poolIdx)}return (({...cvModal(b,c,fee,star,poolIdx),text:cvModal(b,c,fee,star,poolIdx).text+'<p class="warn">Il refuse de baisser son salaire.</p>'}))}},
  {l:'← Retour',f:()=>star?starPoolModal(b,fee):ceoHireModal(b.id)}]}}
// surcharge du panneau de direction : profil complet + formation + succession
function ceoPanelModal(id){const b=groupAll().find(x=>x.id===id)||S.bank;if(!b)return null;const c=b.ceo;if(c)enrichCeo(c,b.home);
 const ch=[];ch.push({l:c?'🔄 Remplacer le PDG':'👔 Nommer un PDG',sub:'Le chasseur de têtes te présente des candidats',f:()=>ceoHireModal(b.id)});
 if(c){
  ch.push({l:`🧭 Feuille de route : ${ROADS[b.road||'equilibre'].t}`,f:()=>({title:'🧭 Feuille de route',text:'<p>La priorité que tu fixes au PDG.</p>',choices:Object.entries(ROADS).map(([k,x])=>({l:x.t+((b.road||'equilibre')===k?' ✓':''),sub:x.d,f:()=>{b.road=k;return ceoPanelModal(b.id)}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:`⏩ Rythme : ${PACES[b.pace||'normal'].t}`,f:()=>({title:'⏩ Rythme de développement',text:'<p>Part de la trésorerie investie chaque mois.</p>',choices:Object.entries(PACES).map(([k,x])=>({l:x.t+((b.pace||'normal')===k?' ✓':''),sub:`Jusqu’à ${Math.round(x.r*100)} %/mois`,f:()=>{b.pace=k;return ceoPanelModal(b.id)}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:'🎓 Former le PDG',sub:'Investir pour augmenter son talent',f:()=>({title:'🎓 Formation & coaching',text:`<p>Talent actuel : ${c.tal}/100.</p>`,choices:[['Executive MBA',8e5,6],['Coaching de dirigeant',3e5,3],['Séminaire international',1.5e6,10]].map(([l,cost,g])=>({l:`${l} (+${g})`,sub:fmt(cost),dis:b.cash<cost,f:()=>{b.cash-=cost;c.tal=clamp(c.tal+g);c.rep=clamp(c.rep+g/2);return `${esc(c.n)} progresse : talent ${c.tal}/100.`}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:b.succ?`👥 Dauphin : ${esc(b.succ.n)}`:'👥 Préparer un plan de succession',sub:b.succ?'Prendra la relève si le PDG part':'Un n°2 prêt à reprendre en cas de départ',f:()=>{if(b.succ)return ceoPanelModal(b.id);const s=genCeo(b.home);if(b.cash<s.sal*0.3)return 'Trésorerie insuffisante.';b.cash-=s.sal*0.3;b.succ=s;return `${esc(s.n)} est formé comme dauphin de ${esc(b.name)}.`}});
  ch.push({l:'💶 Négocier son salaire',sub:`Actuel : ${fmt(c.sal)} · juste prix ${fmt(fairSal(c))}`,f:()=>({title:'💶 Salaire du PDG',text:`<p>Un salaire généreux fidélise, surtout les ego.</p>`,choices:[['−20 %',0.8],['Juste prix',fairSal(c)/c.sal],['+30 % (fidélise)',1.3]].map(([l,f])=>({l,sub:fmt(Math.round(c.sal*f/1000)*1000),f:()=>{const ns=Math.round(c.sal*f/1000)*1000;if(ns<c.sal)c.loy=clamp(c.loy-((c.traits||[]).includes('ego')?15:6));else c.loy=clamp(c.loy+10);c.sal=ns;return ceoPanelModal(b.id)}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:'🚪 Révoquer le PDG',sub:`Indemnités : ${fmt(c.sal)}`,f:()=>{b.cash-=c.sal;ceoLeaves(b,c,'révoqué');return `${esc(c.n)} quitte ${esc(b.name)}.`}});
  ch.push({l:'✋ Reprendre la main',sub:'Tu diriges toi-même (le PDG part)',f:()=>{b.cash-=c.sal/2;b.ceo=null;if(S.bank!==b)switchBank(b.id);return `Tu reprends la direction de ${esc(b.name)}.`}});
 }
 ch.push({l:'Fermer'});
 return {title:`👔 Direction de ${esc(b.name)}`,rt:'Direction',text:c?`<p><b>${esc(c.n)}</b> · ${CSTYLE[c.style].t} · ${CSKILL[c.skill].t}</p>${cvHtml(c)}<p style="margin-top:6px">Feuille de route : <b>${ROADS[b.road||'equilibre'].t}</b> · rythme : <b>${PACES[b.pace||'normal'].t}</b> · salaire <b>${fmt(c.sal)}/an</b></p>${(b.ceoLog||[]).length?`<p><b>Ce mois-ci :</b></p>${b.ceoLog.slice(-6).map(x=>`<div class="log">${esc(x)}</div>`).join('')}`:''}`:`<p>Personne ne dirige ${esc(b.name)} : ${S.bank===b?'c’est toi qui t’en occupes.':'elle n’investit plus. Nomme un PDG !'}</p>`,choices:ch}}
