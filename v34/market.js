// ================= MARCHÉS, ACTU, MACRO =================
function regimeTxt(){return {normal:'🟢 Normal',bulle:'🚀 Bulle',krach:'🔻 Krach'}[S.market.regime]}
function pushNews(t,kind){S.news.unshift({d:dateStr(),t,k:kind||''});if(S.news.length>50)S.news.pop()}

// Génère l'actu de la semaine ; renvoie {shock:{sec:x}, tk:{tk:x}, big:[titres]}
function weeklyNews(){const mac=S.macro,out={sec:{},tk:{},big:[]};
 // réunion de la BCE toutes les 6 semaines
 mac.nextBce=(mac.nextBce??6)-1;
 if(mac.nextBce<=0){mac.nextBce=6;
  if(S.job==='gouverneur'&&free()){out.bce=true}
  else{let d=0;if(mac.infl>0.026&&Math.random()<0.65)d=0.0025;else if(mac.infl<0.015&&Math.random()<0.6)d=-0.0025;else if(Math.random()<0.3&&Math.abs(mac.rate-0.0225)>0.004)d=mac.rate>0.0225?-0.0025:0.0025;
   if(d){applyRate(d,out)}else{pushNews(`La BCE maintient son taux directeur à ${pc(mac.rate,2)}.`,'macro')}}}
 mac.infl=clamp(mac.infl+gauss()*0.0008+(0.02-mac.infl)*0.01,-0.01,0.12);
 // événements durables
 mac.events=mac.events.filter(e=>{e.d--;for(const k in e.sec)out.sec[k]=(out.sec[k]||0)+e.sec[k];if(e.d<=0){pushNews(`Fin de l’épisode « ${e.n} ».`);return false}return true});
 // nouvelles du jour
 if(Math.random()<0.22){const n=pick(NEWS);
  if(n.macro){if(n.macro.rate){applyRate(n.macro.rate,out,n.t);}if(n.macro.infl)mac.infl=clamp(mac.infl+n.macro.infl,-0.01,0.12)}
  if(!(n.macro&&n.macro.rate))pushNews(n.t,n.fun?'fun':n.big?'big':'');
  for(const k in (n.sec||{}))out.sec[k]=(out.sec[k]||0)+n.sec[k];
  for(const k in (n.tk||{}))out.tk[k]=(out.tk[k]||0)+n.tk[k];
  if(n.ev&&!mac.events.find(e=>e.n===n.ev.n))mac.events.push({...n.ev,sec:{...n.ev.sec}});
  if(n.big||n.fun)out.big.push((n.fun?'🤪 ':'📰 ')+n.t)}
 return out}
function applyRate(d,out,txt){const mac=S.macro;mac.rate=clamp(mac.rate+d,-0.005,0.08);
 const t=txt||(d>0?`La BCE relève son taux directeur à ${pc(mac.rate,2)}.`:`La BCE abaisse son taux directeur à ${pc(mac.rate,2)}.`);
 pushNews(t,'macro');out.big.push('🏦 '+t);
 const s=d>0?1:-1;[['oblig',-0.025],['immo',-0.03],['banque',0.025],['tech',-0.03],['or',-0.01]].forEach(([k,v])=>out.sec[k]=(out.sec[k]||0)+v*s);out.rateMove=(out.rateMove||0)+d}

function marketUpdate(newsOut){const m=S.market,r=Math.random(),prev=m.regime,lines=[];
 if(m.regime==='normal'){if(r<0.006)m.regime='bulle';else if(r<0.006+0.0035*DIF().crisis)m.regime='krach'}
 else if(m.regime==='bulle'){if(r<0.02)m.regime='krach';else if(r<0.035)m.regime='normal'}
 else if(r<0.045)m.regime='normal';
 const adj={normal:0,bulle:0.07,krach:-0.17}[m.regime]/13,shock=prev!==m.regime?(m.regime==='krach'?-0.08:m.regime==='bulle'?0.04:0):0;let sum=0,n=0;
 const ns=newsOut||{sec:{},tk:{}};
 m.stocks.forEach(s=>{const d=MK[s.tk];if(!d)return;let ret;
  if(d.cat==='oblig'){ret=-(ns.rateMove||0)*7+gauss()*d.vol/Math.sqrt(13)+(100-s.p)*0.002}
  else{ret=d.drift/13+(adj+shock)*d.beta+gauss()*d.vol/Math.sqrt(13)+(ns.sec[d.sec]||0)}
  ret+=ns.tk[s.tk]||0;
  if(d.cat!=='oblig'&&Math.random()<0.004){const e=pick(STOCK_EV);ret+=e.m;lines.push(`📰 ${d.n} : ${e.t} (${pct(e.m)})`);pushNews(`${d.n} : ${e.t}.`)}
  if(S.tip&&S.tip.tk===s.tk)ret+=S.tip.fake?-S.tip.mag*0.5:S.tip.mag;
  if(s.tk==='BTB'&&m.dump){ret-=R(0.25,0.4);m.dump=false;lines.push('📉 Le Bitcoin s’effondre après le pump…')}
  ret=Math.max(-0.9,ret);s.prev=s.p;s.p=Math.max(0.0001,s.p*(1+ret));s.hist.push(s.p);if(s.hist.length>104)s.hist.shift();if(d.cat==='action'){sum+=ret;n++}});
 S.tip=null;m.lastIdx=n?sum/n:0;
 if(prev!==m.regime){const t=m.regime==='krach'?'🔻 KRACH BOURSIER : panique sur les marchés !':m.regime==='bulle'?'🚀 Euphorie : les marchés s’envolent, bulle en vue.':'🟢 Les marchés se calment.';lines.unshift(t);pushNews(t.replace(/^\S+ /,''),'big')}
 return lines}

// Coupons, dividendes, financement et appels de marge des positions à levier
function portfolioWeek(imp,newQ){let inc=0;
 const oat=S.port.OAT||0;if(oat>0){inc+=oat*stockBy('OAT').p*(S.macro.rate+0.005)/52}
 if(newQ){S.market.stocks.forEach(s=>{const d=MK[s.tk];if(d&&d.div&&S.port[s.tk]>0)inc+=S.port[s.tk]*s.p*d.div/4})}
 if(inc>0){S.cash+=inc;S.inc+=inc;if(newQ&&inc>100)imp.push(`💶 Dividendes et coupons reçus : ${fmt(inc)}`)}
 S.cfd=S.cfd.filter(c=>{const s=stockBy(c.tk);c.margin-=c.qty*s.p*0.0004*(c.lev>1?1:0.5);const v=cfdValue(c);
  if(v<=0){imp.push(`💥 Position ${c.side>0?'longue':'courte'} ×${c.lev} sur ${MK[c.tk].n} liquidée : mise perdue (${fmt(c.margin0)}).`);stat('liquidations');return false}
  if(v<c.margin0*0.3&&!c.called){c.called=true;openModal(marginCallModal(c.id))}
  else if(v>=c.margin0*0.3)c.called=false;
  return true})}
function marginCallModal(id){const c=S.cfd.find(x=>x.id===id);if(!c)return null;const v=cfdValue(c),add=Math.round(c.margin0*0.5);
 return {title:'📞 Appel de marge !',rt:'Appel de marge',text:`<p>Ta position ${c.side>0?'longue':'courte'} ×${c.lev} sur <b>${MK[c.tk].n}</b> ne vaut plus que <b>${fmt(v)}</b> (mise de départ ${fmt(c.margin0)}).</p><p>Ton courtier exige que tu remettes de l’argent, sinon la position risque d’être liquidée à zéro.</p>`,choices:[
  {l:`Remettre ${fmt(add)}`,dis:S.cash<add,f:()=>{S.cash-=add;c.margin+=add;c.margin0+=add;return `Tu remets ${fmt(add)}. La position tient… pour l’instant.`}},
  {l:'Clôturer et limiter la casse',f:()=>closeCfd(c.id,true)},
  {l:'Ne rien faire et prier'}]}}

// ---- Achat / vente ----
function buyRaw(tk,amt){const s=stockBy(tk);S.port[tk]=(S.port[tk]||0)+amt*0.995/s.p;S.cost[tk]=(S.cost[tk]||0)+amt;S.cash-=amt}
function insider(tk,dir){if(S.tip&&S.tip.tk===tk&&Math.sign(S.tip.mag)===dir&&!S.tip.used){S.tip.used=true;mod({heat:12});stat('initie');return ' <span class="warn">Délit d’initié : +soupçons.</span>'}return ''}
function buyModal(tk){const s=stockBy(tk),d=MK[tk];const opts=[1000,10000,100000,1e6,1e7].filter(a=>a<=S.cash);if(S.cash>0)opts.push(Math.floor(S.cash));
 return {title:`Acheter ${d.n}`,rt:'Ordre exécuté',text:`<p>Cours : <b>${fmt(s.p)}</b> · Cash : ${fmt(S.cash)}</p>`,choices:opts.map((a,i)=>({l:i===opts.length-1?`Tout (${fmt(a)})`:fmt(a),f:()=>{buyRaw(tk,a);return `Tu achètes ${fmt(a)} de ${d.n}.`+insider(tk,1)}})).concat([{l:'Retour',f:()=>assetModal(tk)}])}}
function sellModal(tk){const s=stockBy(tk),d=MK[tk],own=(S.port[tk]||0)*s.p;
 return {title:`Vendre ${d.n}`,rt:'Ordre exécuté',text:`<p>Ta position : <b>${fmt(own)}</b></p>`,choices:[0.25,0.5,1].map(f=>({l:f===1?'Tout vendre':`${f*100} %`,f:()=>{const sh=(S.port[tk]||0)*f,v=sh*s.p;const basis=(S.cost[tk]||0)*f;S.cost[tk]=(S.cost[tk]||0)-basis;S.port[tk]-=sh;if(S.port[tk]<1e-9){delete S.port[tk];delete S.cost[tk]}const g=v-basis,ft=g>0?g*0.3*DIF().tax*lawMod('pfu'):0;S.cash+=v*0.995-ft;return `Vendu pour ${fmt(v)} (${g>=0?'plus-value':'moins-value'} : ${fmt(g)}${ft?` · impôt ${fmt(ft)}`:''} · frais ${fmt(v*0.005)}).`+insider(tk,-1)}})).concat([{l:'Retour',f:()=>assetModal(tk)}])}}
function levModal(tk){const d=MK[tk];return {title:`Effet de levier — ${d.n}`,text:'<p>Parie sur la hausse (long) ou sur la baisse (short). Le levier multiplie les gains… et les pertes. Si la position tombe trop bas : appel de marge, puis liquidation.</p>',choices:[
  ...[2,5,10].map(l=>({l:`📈 Long ×${l}`,sub:'Gagne si le cours monte',f:()=>marginModal(tk,1,l)})),
  ...[1,2,5,10].map(l=>({l:`📉 Short ×${l}`,sub:'Gagne si le cours baisse',f:()=>marginModal(tk,-1,l)})),
  {l:'Retour',f:()=>assetModal(tk)}]}}
function marginModal(tk,side,lev){const opts=[1000,10000,100000,1e6].filter(a=>a<=S.cash);if(S.cash>0)opts.push(Math.floor(S.cash));
 return {title:`${side>0?'📈 Long':'📉 Short'} ×${lev} — ${MK[tk].n}`,rt:'Position ouverte',text:`<p>Combien mets-tu en garantie ? Exposition = mise × ${lev}.</p>`,choices:opts.map((a,i)=>({l:i===opts.length-1?`Tout (${fmt(a)})`:fmt(a),sub:`Exposition ${fmt(a*lev)}`,f:()=>{const p=stockBy(tk).p;S.cash-=a;S.cfd.push({id:uid(),tk,side,lev,margin:a,margin0:a,entry:p,qty:a*lev/p});stat('cfdOpened');return `Position ${side>0?'longue':'courte'} ×${lev} ouverte sur ${MK[tk].n} (${fmt(a*lev)} d’exposition).`+insider(tk,side)}})).concat([{l:'Retour',f:()=>levModal(tk)}])}}
function closeCfd(id,inModal){const c=S.cfd.find(x=>x.id===id);if(!c)return;const v=cfdValue(c),g=v-c.margin0;S.cash+=v;S.cfd=S.cfd.filter(x=>x!==c);if(g>0){S.cash-=g*0.3*DIF().tax*lawMod('pfu');if(c.side<0)stat('shortGain',g)}stat('cfdPnl',g);
 const t=`Position clôturée : tu récupères ${fmt(v)} (${g>=0?'gain':'perte'} : ${fmt(g)}).`;if(inModal)return t;toast(t);addLog(t);save();render()}

// ---- Graphique et fiche ----
function chartSVG(h,w=320,ht=130,per=4.33,fm=fmt){if(h.length<2)return '<p class="muted">Pas encore d’historique.</p>';const mn=Math.min(...h),mx=Math.max(...h),rg=mx-mn||1;
 const pts=h.map((v,i)=>[(i/(h.length-1)*w),(ht-8-(v-mn)/rg*(ht-16))]);const line=pts.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ');const up=h[h.length-1]>=h[0],c=up?'var(--green)':'var(--red)';
 return `<svg viewBox="0 0 ${w} ${ht+14}" style="width:100%;height:auto"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><polygon points="0,${ht} ${line} ${w},${ht}" fill="url(#gr)"/><polyline points="${line}" fill="none" stroke="${c}" stroke-width="2"/><text x="2" y="10" fill="#97ad9f" font-size="10">${fm(mx)}</text><text x="2" y="${ht+12}" fill="#97ad9f" font-size="10">${fm(mn)} · ${Math.round(h.length/per)} mois</text></svg>`}
function spark(h){h=h.slice(-26);if(h.length<2)return '';const mn=Math.min(...h),mx=Math.max(...h),w=50,ht=18;const pts=h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(ht-(mx===mn?ht/2:(v-mn)/(mx-mn)*ht)).toFixed(1)}`).join(' ');const c=h[h.length-1]>=h[0]?'var(--green)':'var(--red)';return `<svg width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="1.6"/></svg>`}
function assetModal(tk){const s=stockBy(tk),d=MK[tk],h=s.hist,own=(S.port[tk]||0)*s.p,basis=S.cost[tk]||0;
 const y=h.length>52?s.p/h[h.length-53]-1:null;const pos=S.cfd.filter(c=>c.tk===tk);
 const extra=d.cat==='oblig'?`<p>Coupon : <b>${pc(S.macro.rate+0.005,2)}</b>/an versé en continu. Le prix baisse quand la BCE monte ses taux.</p>`:d.div?`<p>Dividende : <b>${pc(d.div)}</b>/an, versé chaque trimestre.</p>`:'';
 return {title:`${d.n} <span class="pill">${tk}</span>`,text:`${chartSVG(h)}<div class="grid2" style="margin-top:6px"><div><span>Cours</span><br><b>${fmt(s.p)}</b></div><div><span>Dernier mois</span><br><b class="${s.p>=(s.m0||s.prev)?'up':'down'}">${pct(s.p/(s.m0||s.prev)-1)}</b></div><div><span>Sur 1 an</span><br><b>${y==null?'—':pct(y)}</b></div><div><span>Plus haut / bas</span><br><b>${fmt(Math.max(...h))} / ${fmt(Math.min(...h))}</b></div>${own>0?`<div><span>Tu détiens</span><br><b>${fmt(own)}</b></div><div><span>Plus-value latente</span><br><b class="${own>=basis?'up':'down'}">${fmt(own-basis)}</b></div>`:''}</div>${extra}${pos.length?`<p class="muted">Positions à levier ouvertes : ${pos.length}</p>`:''}`,
  choices:[{l:'🛒 Acheter',dis:S.cash<1,f:()=>buyModal(tk)},{l:'💰 Vendre',dis:!(own>0),f:()=>sellModal(tk)},{l:'⚡ Effet de levier / vente à découvert',dis:S.cash<1000,f:()=>levModal(tk)},{l:'Fermer'}]}}
function openAsset(tk){if(queue.length)return;openModal(assetModal(tk))}

// ---- Panneau Marchés ----
function boursePanel(){const m=S.market,tip=S.tip&&!S.tip.used?stockBy(S.tip.tk):null;let h='';
 h+=`<div class="card"><div class="grid2"><div><span>Marché</span><br><b>${regimeTxt()}</b></div><div><span>Ton portefeuille</span><br><b>${fmt(portValue())}</b></div><div><span>Taux BCE</span><br><b>${pc(S.macro.rate,2)}</b></div><div><span>Inflation</span><br><b>${pc(S.macro.infl)}</b></div></div>
 ${S.macro.events.length?`<p class="muted" style="margin-top:6px">En cours : ${S.macro.events.map(e=>`${e.n} (${e.d} sem.)`).join(' · ')}</p>`:''}
 ${tip?`<p class="warn" style="margin-top:6px">🤫 Tuyau : <b>${MK[tip.tk].n}</b> devrait ${S.tip.mag>0?'exploser':'s’effondrer'} très bientôt. En profiter = délit d’initié.</p>`:''}</div>`;
 const unread=Math.max(0,S.news.length?S.news.length-S.newsSeen:0);
 h+=sec('news',`📰 Actualité${unread?` <span class="pill">${Math.min(unread,50)} nouv.</span>`:''}`,()=>{S.newsSeen=S.news.length;return S.news.slice(0,25).map(n=>`<div class="log"><span>${n.d}</span>${n.k==='fun'?'🤪 ':n.k==='macro'?'🏦 ':n.k==='big'?'⚡ ':''}${n.t}</div>`).join('')||'<p class="muted">Rien à signaler pour l’instant.</p>'});
 h+=sec('porto','💼 Mon portefeuille',()=>{let t='';const held=m.stocks.filter(s=>S.port[s.tk]>0);
  t+=held.length?held.map(s=>{const v=S.port[s.tk]*s.p,b=S.cost[s.tk]||v;return `<div class="stock" onclick="openAsset('${s.tk}')"><div class="nm"><b>${MK[s.tk].n}</b><small>Acheté ${fmt(b)}</small></div><div class="px">${fmt(v)}<br><span class="${v>=b?'up':'down'}">${pct(v/b-1)}</span></div></div>`}).join(''):'<p class="muted">Aucune position classique.</p>';
  if(S.cfd.length)t+=`<p class="muted" style="margin-top:8px">Positions à effet de levier</p>`+S.cfd.map(c=>{const v=cfdValue(c);return `<div class="stock"><div class="nm"><b>${c.side>0?'📈 Long':'📉 Short'} ×${c.lev} ${MK[c.tk].n}</b><small>Mise ${fmt(c.margin0)} · entrée ${fmt(c.entry)} · cours ${fmt(stockBy(c.tk).p)}</small></div><div class="px">${fmt(v)}<br><span class="${v>=c.margin0?'up':'down'}">${pct(v/c.margin0-1)}</span></div><button class="mini" onclick="closeCfd('${c.id}')">Clôturer</button></div>`}).join('');
  return t});
 Object.entries(CATS).forEach(([cat,lbl])=>{h+=sec('cat_'+cat,lbl,()=>m.stocks.filter(s=>MK[s.tk]&&MK[s.tk].cat===cat).map(s=>{const ch=s.p/(s.m0||s.prev)-1,own=(S.port[s.tk]||0)*s.p;
  return `<div class="stock" onclick="openAsset('${s.tk}')"><div class="nm"><b>${MK[s.tk].n}</b><small>${s.tk}${own>0?` · <span style="color:var(--gold)">${fmt(own)}</span>`:''}${MK[s.tk].div?` · div. ${pc(MK[s.tk].div)}`:''}</small></div>${spark(s.hist)}<div class="px">${fmt(s.p)}<br><span class="${ch>=0?'up':'down'}">${pct(ch)}</span></div></div>`}).join(''),cat==='action')});
 h+=abtn('tradegame','⚡ Mini-jeu : trading éclair','8 tours pour faire fructifier ta mise (×10)');
 return h+`<p class="muted">Touche un actif pour voir son graphique et trader. Les ordres ne coûtent pas d’action.</p>`}
