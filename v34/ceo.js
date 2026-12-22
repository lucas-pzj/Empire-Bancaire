// ================= PDG DES BANQUES DU GROUPE =================
const CSTYLE={
 prudent:{t:'🛡️ Prudent',d:'Dépense peu, évite les risques, fait rarement de bêtises',spend:0.7,risk:0.3,inf:0.97,rev:1.02},
 gestionnaire:{t:'📊 Gestionnaire',d:'Réduit les coûts, rentabilité avant tout',spend:0.9,risk:0.5,inf:1,rev:1.05},
 visionnaire:{t:'🔭 Visionnaire',d:'Innove, lance de nouvelles activités et va à l’étranger',spend:1.1,risk:1,inf:1.06,rev:1},
 agressif:{t:'🦈 Agressif',d:'Croissance à tout prix, pubs massives, flirte avec les règles',spend:1.3,risk:1.6,inf:1.1,rev:0.98},
 flambeur:{t:'🎰 Flambeur',d:'Paris risqués : coups de génie… ou désastres',spend:1.4,risk:2.5,inf:1.04,rev:1}};
const ROADS={equilibre:{t:'⚖️ Équilibrée',d:'Un peu de tout'},croissance:{t:'🚀 Croissance',d:'Agences, pub, nouveaux clients ; pas de dividendes'},rentab:{t:'💰 Rentabilité',d:'Améliorations, coûts maîtrisés, dividendes modérés'},intl:{t:'🌍 International',d:'Licences et agences à l’étranger'},divid:{t:'💶 Dividendes',d:'Verser un maximum à la maison mère'}};
const PACES={lent:{t:'🐢 Lent',r:0.05},normal:{t:'🚶 Normal',r:0.15},rapide:{t:'🏃 Rapide',r:0.3},max:{t:'🚀 À fond',r:0.5}};
function genCeo(home){const style=pick(Object.keys(CSTYLE)),tal=RI(40,95);return {id:uid(),n:home&&home!=='fr'?ceoFor(home):CEO_N(),style,tal,sal:Math.round((300000+tal*tal*250)/1000)*1000,loy:RI(45,80),since:S.week}}
function ceoInfMult(){const b=S.bank;if(!b||!b.ceo)return 1;const st=CSTYLE[b.ceo.style];return st.inf*(0.85+b.ceo.tal/300)}
function ceoRevMult(){const b=S.bank;if(!b||!b.ceo)return 1;return CSTYLE[b.ceo.style].rev*(0.95+b.ceo.tal/1000)}
function clog(b,t){b.ceoLog=b.ceoLog||[];b.ceoLog.push(t)}
// Réponse automatique du PDG aux événements de sa banque
function ceoAutoResolve(m,depth){const b=S.bank,c=b&&b.ceo;if(!c||!m||!m.choices||depth>3)return;const ok=m.choices.map((x,i)=>i).filter(i=>{const x=m.choices[i],d=typeof x.dis==='function'?x.dis():x.dis;return !d&&x.f&&!/Annuler|Fermer|Retour|Démissionner|Accepter et encaisser/.test(x.l)});if(!ok.length)return;
 const st=c.style;let i=st==='agressif'||st==='flambeur'?ok[0]:st==='prudent'?ok[ok.length-1]:pick(ok);if(c.tal>75&&Math.random()<0.3)i=ok[0];
 const ch=m.choices[i];let r;try{r=ch.f()}catch(e){return}clog(b,`a répondu « ${String(ch.l).replace(/<[^>]+>/g,'').slice(0,50)} » à : ${String(m.title).replace(/<[^>]+>/g,'').slice(0,60)}`);if(r&&typeof r==='object')ceoAutoResolve(r,(depth||0)+1)}
// Décisions mensuelles
function ceoMonth(){const b=S.bank;if(!b||!b.ceo)return;const c=b.ceo,st=CSTYLE[c.style],road=b.road||'equilibre',pace=PACES[b.pace||'normal'].r;b.ceoLog=[];
 b.cash-=c.sal/12;let bud=Math.max(0,b.cash)*pace*st.spend;const spendB=x=>{if(x>bud||x>b.cash)return false;bud-=x;b.cash-=x;return true};
 // dividendes selon la feuille de route
 b.divRate=road==='divid'?0.75:road==='croissance'?0:road==='rentab'?0.4:road==='intl'?0.1:0.25;
 // directeurs
 if(Math.random()<0.5){const miss=Object.keys(ROLES).filter(r=>!b.keys[r]);if(miss.length&&b.cash>2e6){const r=pick(miss),k=genCandidate(r);if(b.cash>k.sal*5){b.keys[r]=k;clog(b,`a recruté ${k.n} (${ROLES[r].t})`)}}}
 // améliorations
 if(road!=='croissance'||Math.random()<0.4){const ups=[];b.lines.forEach(l=>(TYPES[l.t].ups||[]).forEach(([id,lb,cst])=>{if(!b.up[id])ups.push([id,lb,cst])}));COMMON_UPS.forEach(([id,lb,cst])=>{if(!b.up[id])ups.push([id,lb,cst])});ups.sort((a,x)=>a[2]-x[2]);const u=ups[0];if(u&&spendB(u[2])){b.up[u[0]]=1;clog(b,`a acheté « ${u[1]} »`)}}
 // agences
 const share=road==='croissance'?0.7:road==='intl'?0.25:road==='divid'?0.2:0.45;b.lines.forEach(l=>{const T=TYPES[l.t],fill=l.clients/Math.max(1,lineCap(l));if(fill<0.8)return;const n=Math.floor(bud*share/b.lines.length/T.cost);if(n>0&&spendB(n*T.cost)){l.units+=n;if(l===b.lines[0])geoAdd(n);clog(b,`a ouvert ${nb(n)} ${n>1?T.units:T.unit} (${T.n})`)}});
 // marketing
 if((road==='croissance'||c.style==='agressif')&&b.brand.notor<70&&Math.random()<0.5){const x=Math.max(5e4,((b.lm&&b.lm.revenue)||1e6)*0.3);if(spendB(x)){b.brand.notor=clamp(b.brand.notor+8);b.camp.push({t:'📺 Campagne du PDG',types:'all',inf:0.4,w:9});clog(b,`a lancé une campagne de pub (${fmt(x)})`)}}
 // employés
 if(b.emp&&b.emp.moral<45&&c.style!=='agressif'){const x=empCount()*800;if(spendB(x)){b.emp.moral=clamp(b.emp.moral+10);clog(b,'a offert un séminaire aux équipes')}}
 // nouvelles activités
 if((c.style==='visionnaire'||road==='croissance')&&Math.random()<0.08){const owned=b.lines.map(l=>l.t);const t=pick(Object.keys(TYPES).filter(t=>!owned.includes(t)&&(!TYPES[t].req||TYPES[t].req())&&!TYPES[t].shady));if(t&&spendB(divCost(t))){const T=TYPES[t];b.lines.push({t,units:1,clients:T.start,tier:0});clog(b,`a lancé une nouvelle activité : ${T.n}`)}}
 // international
 if((road==='intl'||c.style==='visionnaire')&&Math.random()<(road==='intl'?0.4:0.1)){const ks=Object.keys(CTRY).filter(k=>!b.world[k]&&k!==b.home);const k=pick(ks);if(k&&spendB(licFee(k))){if(Math.random()<licChance(k)){b.world[k]={units:1,clients:200,since:S.week,lastP:0};clog(b,`a obtenu une licence en ${CTRY[k].f} ${CTRY[k].n}`)}else clog(b,`a raté une licence en ${CTRY[k].f} ${CTRY[k].n}`)}}
 if(road==='intl')Object.entries(b.world).forEach(([k,w])=>{const uc=unitCostW(k);const n=Math.floor(bud*0.3/uc);if(w.lastP>=0&&n>0&&spendB(n*uc)){w.units+=n;clog(b,`a ouvert ${n} agence(s) en ${CTRY[k].n}`)}});
 // bêtises selon le profil
 const rk=st.risk*(1.3-c.tal/150)*(c.loy<40?1.8:1);
 if(Math.random()<0.02*rk){const r=Math.random();
  if(c.style==='flambeur'||r<0.3){const x=Math.max(0,b.cash)*R(0.05,0.15);if(Math.random()<0.4){b.cash+=x*1.5;clog(b,`🎰 a parié gros… et gagné ${fmt(x*1.5)} !`)}else{b.cash-=x;clog(b,`🎰 a perdu ${fmt(x)} dans un pari risqué`);ceoAlert(b,`${c.n} a perdu ${fmt(x)} dans un pari risqué`)}}
  else if(r<0.55){mod({heat:8,rep:-4});clog(b,'📰 est mêlé à un scandale');ceoAlert(b,`Scandale : ${c.n} (${b.name}) fait la une des journaux`)}
  else if(r<0.75&&c.loy<45){const x=Math.max(0,b.cash)*R(0.02,0.06);b.cash-=x;ceoAlert(b,`💼 ${c.n} a détourné ${fmt(x)} et s’est enfui !`);b.ceo=null;stat('ceoFraud');return}
  else if(c.loy<55){ceoAlert(b,`👋 ${c.n} démissionne de ${b.name} pour rejoindre ${pick(S.rivals.concat(S.wr)).n||'un concurrent'}`);b.ceo=null;return}}
 // loyauté et performance
 const L=b.lm||{};c.loy=clamp(c.loy+(L.profit>0?0.5:-1)+(c.sal>400000?0.3:-0.3));c.perf=(c.perf||0)*0.8+(L.profit||0)*0.2}
function ceoAlert(b,t){S.ceoAlerts=S.ceoAlerts||[];S.ceoAlerts.push(t);pushNews(t)}
function ceoReportModal(){const all=groupAll().filter(b=>b.ceo||(b.ceoLog&&b.ceoLog.length));return {title:'📋 Rapport mensuel des PDG',text:all.length?all.map(b=>`<p style="margin-top:8px"><b>${esc(b.name)}</b> · ${b.ceo?`${esc(b.ceo.n)} (${CSTYLE[b.ceo.style].t})`:'<span class="down">sans PDG</span>'} · bénéfice ${fmt((b.lm&&b.lm.profit)||0)}</p>`+((b.ceoLog||[]).length?b.ceoLog.map(x=>`<div class="log">${esc(x)}</div>`).join(''):'<p class="muted">Rien de spécial ce mois-ci.</p>')).join(''):'<p class="muted">Aucun PDG nommé pour l’instant.</p>',choices:[{l:'Fermer'}]}}
// ---- Interface de nomination ----
function ceoPanelModal(id){const b=groupAll().find(x=>x.id===id)||S.bank;if(!b)return null;const c=b.ceo;
 const ch=[];
 ch.push({l:c?'🔄 Remplacer le PDG':'👔 Nommer un PDG',sub:'Le chasseur de têtes te présente 3 candidats',f:()=>ceoHireModal(b.id)});
 if(c){ch.push({l:`🧭 Feuille de route : ${ROADS[b.road||'equilibre'].t}`,f:()=>({title:'🧭 Feuille de route',text:'<p>La priorité que tu fixes au PDG.</p>',choices:Object.entries(ROADS).map(([k,x])=>({l:x.t+((b.road||'equilibre')===k?' ✓':''),sub:x.d,f:()=>{b.road=k;return ceoPanelModal(b.id)}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:`⏩ Rythme de développement : ${PACES[b.pace||'normal'].t}`,sub:'Part de la trésorerie qu’il peut investir chaque mois',f:()=>({title:'⏩ Rythme de développement',text:'<p>Plus c’est rapide, plus il investit… et moins il reste de trésorerie.</p>',choices:Object.entries(PACES).map(([k,x])=>({l:x.t+((b.pace||'normal')===k?' ✓':''),sub:`Jusqu’à ${Math.round(x.r*100)} % de la trésorerie par mois`,f:()=>{b.pace=k;return ceoPanelModal(b.id)}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])})});
  ch.push({l:'🚪 Révoquer le PDG',sub:`Indemnités : ${fmt(c.sal)}`,f:()=>{b.cash-=c.sal;b.ceo=null;return `${esc(c.n)} quitte ${esc(b.name)}. La banque est sans PDG.`}});
  ch.push({l:'✋ Reprendre la main',sub:'Tu diriges toi-même cette banque (le PDG part)',f:()=>{b.cash-=c.sal/2;b.ceo=null;if(S.bank!==b)switchBank(b.id);return `Tu reprends la direction de ${esc(b.name)}.`}})}
 ch.push({l:'Fermer'});
 return {title:`👔 Direction de ${esc(b.name)}`,rt:'Direction',text:c?`<p><b>${esc(c.n)}</b> · ${CSTYLE[c.style].t}</p><p class="muted">${CSTYLE[c.style].d}</p><div class="grid2"><div><span>Talent</span><br><b>${c.tal}/100</b></div><div><span>Loyauté</span><br><b class="${c.loy<45?'down':''}">${Math.round(c.loy)}/100</b></div><div><span>Salaire</span><br><b>${fmt(c.sal)}/an</b></div><div><span>En poste depuis</span><br><b>${Math.max(0,Math.round((S.week-c.since)/4.33))} mois</b></div></div><p style="margin-top:6px">Feuille de route : <b>${ROADS[b.road||'equilibre'].t}</b> · rythme : <b>${PACES[b.pace||'normal'].t}</b></p>${(b.ceoLog||[]).length?`<p><b>Ce mois-ci :</b></p>${b.ceoLog.slice(-6).map(x=>`<div class="log">${esc(x)}</div>`).join('')}`:''}`:`<p>Personne ne dirige ${esc(b.name)} : ${S.bank===b?'c’est toi qui t’en occupes.':'elle n’investit plus et ne répond plus aux événements. Nomme un PDG !'}</p>`,choices:ch}}
function ceoHireModal(id){const b=groupAll().find(x=>x.id===id);if(!b)return null;const C=[genCeo(b.home),genCeo(b.home),genCeo(b.home)],fee=50000;
 return {title:'🔎 Candidats du chasseur de têtes',text:`<p>Honoraires du chasseur : ${fmt(fee)} (payés par la banque).</p>`,choices:C.map(c=>({l:`${c.n} · ${CSTYLE[c.style].t} · talent ${c.tal}`,sub:`${fmt(c.sal)}/an · loyauté ${c.loy} · ${CSTYLE[c.style].d}`,f:()=>{b.cash-=fee;b.ceo=c;b.road??='equilibre';b.pace??='normal';stat('ceoHired');if(S.bank===b&&inGroup()){const other=S.banks.find(x=>!x.ceo);if(other)switchBank(other.id)}return `👔 ${esc(c.n)} prend la tête de ${esc(b.name)}.`}})).concat([{l:'← Retour',f:()=>ceoPanelModal(b.id)}])}}
function ceoBadge(b){return b.ceo?`👔 ${esc(b.ceo.n)}`:(b===S.bank?'👤 toi':'⚠️ sans PDG')}
