// ================= 5 EMPLACEMENTS DE SAUVEGARDE =================
const NSLOT=5,SLOT_KEY='empire-bancaire-slot',SLOTS_KEY='empire-bancaire-slots';
let SLOT=1,SLOTS={},cloudDB=null,cloudUID=null,slotsRef=null;
try{SLOT=Math.min(NSLOT,Math.max(1,+localStorage.getItem(SLOT_KEY)||1));SLOTS=JSON.parse(localStorage.getItem(SLOTS_KEY)||'{}')||{}}catch(e){}
function slotKey(n){return n===1?KEY:KEY+'-s'+n}
function slotDoc(n){return 'data/users/'+cloudUID+'/'+(n===1?'partie':'partie'+n)}
function summary(o){const prev=S;let r=null;try{S=o;r={title:o.slotName||'',name:`${o.name} ${(o.family&&o.family.sur)||''}`.trim(),age:o.age,gen:o.gen||1,nw:netWorth(),bank:o.bank?o.bank.name:null,job:o.job&&JOBS[o.job]?JOBS[o.job].t:null,date:dateStr(),diff:o.diff||'normal',savedAt:o.savedAt||0,over:!!o.over}}catch(e){}S=prev;return r}
function saveSlots(){try{localStorage.setItem(SLOTS_KEY,JSON.stringify(SLOTS))}catch(e){}if(slotsRef){clearTimeout(saveSlots.t);saveSlots.t=setTimeout(()=>slotsRef.set({json:JSON.stringify(SLOTS)}).catch(()=>{}),1500)}}
function save(){if(!S)return;S.savedAt=Date.now();try{localStorage.setItem(slotKey(SLOT),JSON.stringify(S))}catch(e){}const sm=summary(S);if(sm){SLOTS[SLOT]=sm;saveSlots()}scheduleCloud()}
function localLoadSlot(n){try{const t=localStorage.getItem(slotKey(n));if(t)return ensure(JSON.parse(t))}catch(e){}return null}
function localLoad(){return localLoadSlot(SLOT)}
function load(){const a=localLoad(),b=cloudSave;if(a&&b)return (b.savedAt||0)>(a.savedAt||0)?b:a;return a||b||null}
function wipe(){try{localStorage.removeItem(slotKey(SLOT))}catch(e){}cloudSave=null;clearTimeout(cloudTimer);cloudDirty=false;if(cloudRef)cloudRef.delete().catch(()=>{});delete SLOTS[SLOT];saveSlots()}
async function initCloud(){const to=setTimeout(()=>{if(cloudState==='loading'){cloudState='off';if(!S)render()}},10000);
 try{if(!window.claude||!window.claude.use)throw 0;const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);const id=user?await user.id():null;
  if(db&&id){cloudDB=db;cloudUID=id;cloudRef=db.doc(slotDoc(SLOT));metaRef=db.doc('data/users/'+id+'/meta');slotsRef=db.doc('data/users/'+id+'/slots');
   const [snap,ms,ss]=await Promise.all([cloudRef.get(),metaRef.get().catch(()=>null),slotsRef.get().catch(()=>null)]);
   if(snap.exists){try{cloudSave=ensure(JSON.parse(snap.data().json))}catch(e){}}
   if(ms&&ms.exists){try{mergeMeta(JSON.parse(ms.data().json))}catch(e){}}
   if(ss&&ss.exists){try{const c=JSON.parse(ss.data().json)||{};for(let n=1;n<=NSLOT;n++){if(c[n]&&(!SLOTS[n]||(c[n].savedAt||0)>(SLOTS[n].savedAt||0)))SLOTS[n]=c[n]}}catch(e){}}
   if(cloudSave&&!SLOTS[SLOT]){const sm=summary(cloudSave);if(sm)SLOTS[SLOT]=sm}
   cloudState='on'}else cloudState='off'}catch(e){cloudState='off'}
 clearTimeout(to);
 if(!S)render();else if(cloudSave&&!cloudSave.over&&(cloudSave.savedAt||0)>(S.savedAt||0)&&!queue.length){S=cloudSave;render()}else if(cloudState==='on')scheduleCloud();
 updCloudBadge()}
function migrateSlots(){for(let n=1;n<=NSLOT;n++){if(!SLOTS[n]){const o=localLoadSlot(n);if(o){const sm=summary(o);if(sm)SLOTS[n]=sm}}}saveSlots()}
async function selectSlot(n,play){if(queue.length&&S)return;if(S&&!S.over)save();SLOT=n;try{localStorage.setItem(SLOT_KEY,String(n))}catch(e){}
 clearTimeout(cloudTimer);cloudDirty=false;cloudSave=null;S=null;queue=[];OPEN={};
 if(cloudDB&&cloudUID){cloudRef=cloudDB.doc(slotDoc(n));try{const snap=await cloudRef.get();if(snap.exists)cloudSave=ensure(JSON.parse(snap.data().json))}catch(e){}}
 const sv=load();if(play&&sv&&(!sv.over||sv.kids.length)){S=sv;if(S.over&&!S.kids.length)S=null}
 showTop();render()}
function slotLine(n){const s=SLOTS[n],cur=n===SLOT;
 if(!s)return `<div class="stock ${cur?'sel':''}" style="${cur?'outline:1px solid var(--gold);border-radius:10px;padding-left:6px':''}" onclick="selectSlot(${n},false)"><div class="nm"><b>Emplacement ${n}${cur?' · sélectionné':''}</b><small>Libre : choisis tes origines plus bas pour commencer une partie ici</small></div><div class="px">＋</div></div>`;
 return `<div class="stock" style="${cur?'outline:1px solid var(--gold);border-radius:10px;padding-left:6px':''}"><div class="nm" onclick="selectSlot(${n},true)"><b>${n}. ${esc(s.title||s.name)}${s.over?' ⚰️':''}</b><small>${s.title?esc(s.name)+' · ':''}${s.age} ans${s.gen>1?` · génération ${s.gen}`:''} · ${fmt(s.nw)}<br>${s.bank?'🏦 '+esc(s.bank):s.job?'💼 '+esc(s.job):'Sans emploi'} · ${s.date} · ${DIFFS[s.diff]?DIFFS[s.diff].t:''}</small></div><div class="btns"><button class="mini" onclick="selectSlot(${n},true)">▶</button><button class="mini" onclick="if(!queue.length)openModal(renameSlotModal(${n}))">✏️</button><button class="mini" onclick="if(!queue.length)openModal(deleteSlotModal(${n}))">🗑️</button></div></div>`}
function slotsHtml(){let h='';for(let n=1;n<=NSLOT;n++)h+=slotLine(n);return h}
function deleteSlotModal(n){const s=SLOTS[n];if(!s)return null;return {title:`🗑️ Supprimer l’emplacement ${n} ?`,text:`<p>La partie de <b>${esc(s.title||s.name)}</b> (${s.age} ans, ${fmt(s.nw)}) sera <b>définitivement</b> effacée.</p><p class="warn">Cette action est irréversible.</p>`,choices:[{l:'🗑️ Oui, supprimer',f:()=>{doDeleteSlot(n);return null}},{l:'Annuler'}]}}
function doDeleteSlot(n){try{localStorage.removeItem(slotKey(n))}catch(e){}delete SLOTS[n];saveSlots();try{if(cloudDB)cloudDB.doc(slotDoc(n)).delete().catch(()=>{})}catch(e){}if(n===SLOT&&S&&!S.over){S=null}renderStart()}
function renameSlotModal(n){const s=SLOTS[n];if(!s)return null;return {title:`✏️ Renommer l’emplacement ${n}`,text:`<input type="text" id="slotname" value="${esc(s.title||'')}" maxlength="30" placeholder="${esc(s.name)}">`,choices:[{l:'Valider',f:()=>{const v=(($('#slotname')||{}).value||'').trim().slice(0,30);s.title=v;if(n===SLOT&&S)S.slotName=v;else{const o=localLoadSlot(n);if(o){o.slotName=v;try{localStorage.setItem(slotKey(n),JSON.stringify(o))}catch(e){}if(cloudDB&&cloudUID)cloudDB.doc(slotDoc(n)).set({json:JSON.stringify(o),t:o.savedAt||0}).catch(()=>{})}}saveSlots();if(S)save();render();return null}},{l:'Annuler'}]}}
function slotsSection(){return sec('p_slots',`💾 Sauvegardes (emplacement ${SLOT})`,()=>`<p class="muted">5 parties indépendantes, chacune sauvegardée automatiquement. Touche ▶ pour changer de partie (la partie en cours est sauvegardée).</p>`+slotsHtml(),true)}
function newGameSlotCheck(){const s=SLOTS[SLOT];if(s&&!s.over){openModal({title:`Écraser l’emplacement ${SLOT} ?`,text:`<p>Cet emplacement contient la partie de <b>${esc(s.title||s.name)}</b> (${s.age} ans, ${fmt(s.nw)}). Elle sera remplacée.</p><p class="muted">Pour garder cette partie, choisis un emplacement libre en haut.</p>`,choices:[{l:'Oui, remplacer',f:()=>{const nm=(($('#pname')||{}).value||'').trim();wipe();setTimeout(()=>newGame(nm,startOrigin),30);return null}},{l:'Annuler'}]});return}newGame((($('#pname')||{}).value||'').trim(),startOrigin)}
