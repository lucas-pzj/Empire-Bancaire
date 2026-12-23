// ================= DÉBLOCAGE PROGRESSIF : LES MENUS S'OUVRENT AU FIL DE TA CARRIÈRE =================
// 5 paliers de carrière (Petit nouveau → Magnat). Chaque rubrique s'ouvre à un palier,
// ou tout de suite si tu l'utilises déjà. Une fois ouverte, une rubrique ne se referme jamais.
// La banque a ses propres niveaux (selon son âge) pour ses sous-onglets.
const UNL_N=['','Petit nouveau','Confirmé','Requin','Ponte','Magnat'];
const UNL_MSG=['','',
 'Tu commences à te faire un nom : le jeu s’ouvre un peu plus.',
 'T’es plus un débutant. Place aux gros coups.',
 'Les puissants te prennent au sérieux. Les vrais leviers sont à toi.',
 'T’es dans la cour des très grands. Plus rien ne t’est fermé.'];
const UNL_TABS={home:['🏠','Accueil'],work:['💼','Carrière'],bank:['🏦','Banque'],bourse:['📈','Marchés'],vie:['🏡','Vie'],empire:['👑','Empire'],gris:['🕶️','Zone grise'],plus:['☰','Plus']};
function unlHeld(cat){return Object.keys(S.port||{}).some(tk=>S.port[tk]>0&&typeof MK!=='undefined'&&MK[tk]&&MK[tk].cat===cat)}
// id : [onglet, palier (ou niveau de banque), nom affiché, « déjà utilisé » ?]
const UNL_SEC={
 // Accueil
 h_wealth:['home',3,'D’où vient ta fortune'],
 // Carrière
 w_job:['work',1,'Missions'],
 w_dev:['work',1,'Évolution'],
 w_edu:['work',2,'Diplômes & formations',()=>S.edu&&(S.edu.degrees||[]).length>0],
 w_vent:['work',2,'Fonder ton entreprise',()=>(S.ventures||[]).length>0],
 w_found:['work',3,'Fonder ta propre banque',()=>S.cash>=250000],
 // Marchés
 news:['bourse',1,'Actualité'],
 porto:['bourse',1,'Mon portefeuille'],
 cat_action:['bourse',1,'Actions'],
 cat_crypto:['bourse',1,'Cryptos'],
 cat_matiere:['bourse',2,'Or & matières premières',()=>unlHeld('matiere')],
 cat_oblig:['bourse',2,'Obligations',()=>unlHeld('oblig')],
 m_eco:['bourse',2,'Économie'],
 m_paper:['bourse',3,'Le Journal du mois'],
 b_adv:['bourse',3,'Bourse avancée',()=>(S.options||[]).length>0||Object.keys(S.corp||{}).length>0||!!S.insider],
 // Vie
 v_act:['vie',1,'Activités'],
 v_sante:['vie',1,'Santé'],
 v_love:['vie',1,'Amour'],
 v_fam:['vie',1,'Famille'],
 v_cast:['vie',1,'Ton entourage & tes histoires'],
 v_amis:['vie',2,'Amis & personnages',()=>(S.friends||[]).length>0||!!(S.chars&&S.chars.mentor&&S.chars.mentor.met)],
 v_immo:['vie',2,'Immobilier locatif',()=>(S.props||[]).length>0],
 v_loisirs:['vie',3,'Loisirs & passions',()=>(S.art||[]).length>0||(S.horses||[]).length>0],
 v_luxe:['vie',3,'Biens de luxe',()=>(S.assets||[]).length>0],
 v_realty:['vie',4,'Immobilier & promotion',()=>{const R=S.realty;return !!R&&(!!R.firm||(R.devs||[]).length>0||(R.giants||[]).length>0)}],
 // Empire
 e_debt:['empire',2,'Prêts & dettes',()=>(S.debts||[]).length>0||S.cash<0],
 e_rich:['empire',2,'Les plus grandes fortunes'],
 e_wbank:['empire',3,'Le monde bancaire'],
 e_people:['empire',3,'Personnalités'],
 e_angel:['empire',3,'Investisseur',()=>(S.angel||[]).length>0],
 e_soc:['empire',3,'Réseaux sociaux',()=>!!S.soc&&S.soc.f>=5000],
 e_hold:['empire',3,'Holding',()=>!!S.holding],
 e_vent:['empire',3,'Mes entreprises fondées',()=>(S.ventures||[]).length>0],
 e_pol:['empire',4,'Politique',()=>{const P=S.pol;return !!P&&(P.inf>0||!!P.mandat||!!P.cand||!!P.party)}],
 e_enem:['empire',4,'Ennemis & alliés',()=>(S.enemies||[]).length>1||(S.allies||[]).length>0],
 e_res:['empire',4,'Résidence',()=>!!S.res&&S.res!=='paris'],
 e_work:['empire',4,'Travailler pour les autres',()=>(S.boards||[]).length>0],
 e_phil:['empire',4,'Philanthropie',()=>!!S.phil&&(!!S.phil.found||S.phil.given>0)],
 e_down:['empire',4,'Liquidation & faillite',()=>(S.debts||[]).some(d=>d.missed)||netWorth()<-1e5],
 e_hist:['empire',5,'Banques de légende',()=>Object.values(S.hist||{}).includes('res')],
 // Zone grise (s'ouvre au palier 2)
 g_money:['gris',2,'Argent sale'],
 g_job:['gris',2,'Au travail'],
 g_cop:['gris',2,'Se protéger'],
 g_mkt:['gris',3,'Manipulations',()=>!!S.stats&&(S.stats.pump>0||S.stats.manip>0)],
 g_def:['gris',3,'Te défendre',()=>(!!S.crime&&(S.crime.lawyer!=null||S.crime.stage>0))||S.heat>=40],
 g_fin:['gris',4,'Criminalité financière',()=>(!!S.crime&&!!S.crime.ponzi)||(!!S.stats&&S.stats.ponziStart>0)],
 g_cyber:['gris',4,'Cybercrime',()=>!!S.stats&&(S.stats.hack>0||S.stats.ransom>0)],
 g_mafia:['gris',4,'Réseau mafieux',()=>!!S.crime&&(!!S.crime.mafia||(S.crime.cartels||[]).length>0)],
 g_spy:['gris',5,'Espionnage industriel',()=>!!S.crime&&(S.crime.moles||[]).length>0],
 g_empire:['gris',5,'Empire criminel',()=>{const C=S.crime;return !!C&&(C.dirty>0||(C.circuits||[]).length>0||C.standing>0||!!C.crew||(C.dossiers||[]).length>0)}],
 // Plus
 p_ach:['plus',1,'Succès'],
 p_log:['plus',1,'Journal'],
 p_diff:['plus',1,'Difficulté'],
 p_slots:['plus',1,'Sauvegardes'],
 p_save:['plus',1,'Sauvegarde'],
 p_trophy:['plus',2,'Médailles & titres',()=>typeof META!=='undefined'&&Object.keys(META.medals||{}).length>0],
 p_best:['plus',2,'Tes meilleures parties',()=>typeof META!=='undefined'&&(META.best||[]).length>0],
 p_lb:['plus',2,'Classement en ligne'],
 p_chron:['plus',3,'Chronique du monde'],
 // Banque : niveau 1 à la fondation, 2 après 4 mois, 3 après 1 an (ou 6 mois si cotée)
 b2_dash:['bank',1,'Tableau de bord'],
 b_board:['bank',1,'Conseil d’administration'],
 b_grow:['bank',1,'Développement'],
 b_team:['bank',1,'Directeurs'],
 b2_emp:['bank',1,'Employés'],
 b_fin:['bank',1,'Rémunération & actions'],
 b2_reg:['bank',1,'Note & régulation'],
 b_div:['bank',2,'Activités',()=>!!S.bank&&(S.bank.lines||[]).length>1],
 b2_map:['bank',2,'Agences'],
 b2_brand:['bank',2,'Marque',()=>!!S.bank&&(!!(S.bank.brand&&S.bank.brand.slogan)||(S.bank.camp||[]).length>0)],
 b2_vip:['bank',2,'Clients VIP',()=>!!S.bank&&(S.bank.vip||[]).length>0],
 b2_jobs:['bank',2,'Métiers de la banque',()=>{const b=S.bank;return !!b&&(((b.desk&&b.desk.traders)||[]).length>0||Object.values(b.funds||{}).some(f=>f&&f.aum>0))}],
 b_world:['bank',2,'Concurrents en France'],
 b_intl:['bank',3,'International',()=>!!S.bank&&Object.keys(S.bank.world||{}).length>0]
};
// ---- Mesure de la progression ----
function unlJob(){return S.job&&typeof JOBS!=='undefined'&&JOBS[S.job]?JOBS[S.job].lvl:0}
function unlMonths(){return (S.week||0)/4.33}
function unlBankAge(){return S.bank?(S.bank.mhist||[]).length:0}
function unlBankLvl(){const b=S.bank;if(!b)return 0;const m=(b.mhist||[]).length;return m>=12||(b.listed&&m>=6)?3:m>=4?2:1}
function unlGroup(){return typeof inGroup==='function'&&inGroup()}
function unlGoals(){const nw=netWorth(),m=unlMonths(),j=unlJob(),j0=(S.unl&&S.unl.j0)||0,bm=unlBankAge();
 return [null,null,
  {d:'100 k€ de fortune, une promotion ou 6 mois de jeu',c:[[nw,1e5],[m,6],[j>j0?1:0,1]]},
  {d:'1 M€ de fortune, un poste de cadre sup (directeur régional, VP…), 6 mois à la tête d’une banque ou 2 ans de carrière',c:[[nw,1e6],[j,4],[m,24],[bm,6]]},
  {d:'20 M€ de fortune, un poste au sommet (MD, hedge fund, ministre…) ou 1 an à la tête de ta banque',c:[[nw,2e7],[j,5],[bm,12]]},
  {d:'200 M€ de fortune ou un groupe d’au moins 2 banques',c:[[nw,2e8],[unlGroup()?1:0,1]]}]}
function unlRangNow(G){G=G||unlGoals();let r=1;for(let k=2;k<=5;k++)if(G[k].c.some(([v,t])=>v>=t))r=k;return r}
function unlProg(G,k){if(k>5)return 1;return Math.min(0.99,Math.max(0,...G[k].c.map(([v,t])=>v/t)))}
// ---- État ----
function ensureUnl(){if(!S)return null;if(!S.unl)S.unl={r:1,s:{},n:{},nt:{},q:[],all:0,j0:unlJob(),intro:(S.week||0)>0?0:1,init:0};
 const U=S.unl;U.s=U.s||{};U.n=U.n||{};U.nt=U.nt||{};U.q=U.q||[];return U}
function unlCond(id){const d=UNL_SEC[id];if(!d)return true;try{if(d[3]&&d[3]())return true}catch(e){}
 if(d[0]==='bank')return !!S.bank&&unlBankLvl()>=d[1];return S.unl.r>=d[1]}
function unlOk(id){const U=S&&S.unl;if(!U||U.all||!UNL_SEC[id])return true;return U.s[id]!=null}
function unlSync(announce){if(!S||S.over)return;const U=ensureUnl();if(!U.init){announce=false;U.init=1}if(!(S.week>0))announce=false;U.nt=U.nt||{};
 const G=unlGoals(),r0=U.r||1,rn=Math.max(r0,unlRangNow(G));U.r=rn;
 const fresh=[];for(const id in UNL_SEC){if(U.s[id]!=null)continue;if(unlCond(id)){U.s[id]=S.week||0;if(announce){U.n[id]=1;fresh.push(id)}}}
 for(const id in U.n){if((S.week||0)-(U.s[id]||0)>13){delete U.n[id];delete U.nt[id]}}for(const id in U.nt){if(!U.n[id])delete U.nt[id]}
 if(!announce)return;
 if(rn>r0){U.q=U.q.concat(fresh);U.pend=rn}
 else if(fresh.length){if(U.pend)U.q=U.q.concat(fresh);else unlToast(fresh)}}
function unlToast(ids){const t=UNL_SEC[ids[0]];if(ids.length>1&&ids.every(id=>UNL_SEC[id][0]==='bank')){toast(`🏦 Ta banque grandit : ${ids.map(id=>UNL_SEC[id][2]).join(', ')} débloqués`);return}
 toast(ids.length===1?`🔓 Nouvelle rubrique : ${t[2]} (${UNL_TABS[t[0]][1]})`:`🔓 ${ids.length} nouvelles rubriques débloquées`)}
// ---- Onglets & sous-onglets ----
function unlTabIds(t){return Object.keys(UNL_SEC).filter(id=>UNL_SEC[id][0]===t)}
function unlEmpireOn(){const U=S&&S.unl;if(!U||U.all)return true;return unlTabIds('empire').some(id=>U.s[id]!=null)||(!S.bank&&(S.bsubs||[]).length>0)}
function unlTabOk(k){return k==='empire'?unlEmpireOn():true}
function unlNav(nav){return nav.filter(([k])=>unlTabOk(k))}
function unlTabOf(id){const d=UNL_SEC[id];if(!d)return null;return d[0]==='bank'?'work':d[0]==='gris'?'plus':d[0]}
function unlDot(k){const U=S&&S.unl;if(!U)return false;const nt=U.nt||{};return Object.keys(U.n).some(id=>!nt[id]&&unlTabOf(id)===k)}
function unlGrisDot(){const U=S&&S.unl;if(!U)return false;const L=Object.keys(U.n).filter(id=>UNL_SEC[id]&&UNL_SEC[id][0]==='gris');U.nt=U.nt||{};L.forEach(id=>U.nt[id]=1);return L.length>0}
function unlSubOk(k){const U=S&&S.unl;if(k==='vue'||!U||U.all||typeof SECMAP==='undefined')return true;return Object.keys(SECMAP).some(id=>SECMAP[id]===k&&unlOk(id))}
function unlSubDot(k){const U=S&&S.unl;if(!U||typeof SECMAP==='undefined')return false;const nt=U.nt||{};return Object.keys(U.n).some(id=>!nt[id]&&SECMAP[id]===k)}
// ---- Rubriques : masquées tant que verrouillées, badge 🆕 tant que pas ouvertes ----
const _secUnl=sec;
sec=function(id,title,fn,defOpen){if(!S||!S.unl)return _secUnl(id,title,fn,defOpen);if(!unlOk(id))return '';
 const U=S.unl;if(U.n[id]){U.nt=U.nt||{};if(OPEN[id]){delete U.n[id];delete U.nt[id]}else{U.nt[id]=1;title+=' <span class="pill pnew">🆕</span>'}}return _secUnl(id,title,fn,defOpen)};
// ---- Accueil : carte de progression ----
function unlCard(){const U=S&&S.unl;if(!U)return '';const r=U.r||1,G=unlGoals();
 const locked=Object.keys(UNL_SEC).filter(id=>U.s[id]==null&&(UNL_SEC[id][0]!=='bank'||S.bank)).length;const p=r<5?unlProg(G,r+1):1;
 return `<div class="card unlc"><div class="unlh"><b>🧭 Palier ${r}/5 · ${UNL_N[r]}</b>${U.all?'<span class="pill">Tout affiché</span>':locked?`<span class="muted">🔒 ${locked} rubrique${locked>1?'s':''}</span>`:''}</div><div class="bar"><i style="width:${Math.round(p*100)}%;background:var(--or)"></i></div><p class="muted" style="margin-top:5px">${r<5?`Prochain palier <b>${UNL_N[r+1]}</b> : ${G[r+1].d}.`:'Palier maximum : tout le jeu est ouvert. 👑'}</p></div>`}
function unlToggleAll(){const U=ensureUnl();if(!U)return;U.all=U.all?0:1;toast(U.all?'🗂️ Tous les menus sont affichés':'🧹 Menus simplifiés : les rubriques s’ouvrent au fil de ta carrière');save();render()}
// ---- Fenêtres : palier atteint, présentation pour les parties en cours ----
function unlRangModal(r,ids){const G=unlGoals(),U=S.unl,by={};ids.forEach(id=>{const t=UNL_SEC[id][0];(by[t]=by[t]||[]).push(id)});
 const rows=Object.entries(by).map(([t,L])=>{const[e,n]=UNL_TABS[t];const isNew=(t==='empire'||t==='gris')&&unlTabIds(t).every(id=>U.s[id]==null||L.includes(id));
  return `<div class="stock"><div class="nm"><b>${e} ${n}${isNew?' <span class="pill pnew">Nouvel espace</span>':''}${t==='gris'?' <small class="muted">(dans Plus)</small>':''}</b><small>${L.map(id=>UNL_SEC[id][2]).join(' · ')}</small></div></div>`}).join('');
 return {title:`🎉 Bienvenue au palier «\u00a0${UNL_N[r]}\u00a0» (${r}/5)`,rt:'Progression',text:`<p>${UNL_MSG[r]||''}</p>${rows?`<p class="muted" style="margin-top:8px">Ce qui s’ouvre :</p>${rows}`:''}<p class="muted" style="margin-top:8px">${r<5?`Prochain palier « ${UNL_N[r+1]} » : ${G[r+1].d}.`:'Palier maximum : tout le jeu est à toi. 👑'}</p>`,choices:[{l:'C’est parti 🔥'}]}}
function unlIntroModal(){const r=S.unl.r||1;return {title:'🧹 Bienvenue dans les menus simplifiés',rt:'Nouveauté',text:`<p>Les rubriques s’ouvrent maintenant <b>au fil de ta carrière</b>, en 5 paliers : de Petit nouveau à Magnat.</p><p>Tout ce que tu utilises déjà reste affiché. Tu es au palier <b>${UNL_N[r]}</b> (${r}/5).</p><p class="muted">Envie de tout voir quand même ? Plus → 🗂️ Tout afficher.</p>`,choices:[{l:'👍 Garder les menus simplifiés'},{l:'🗂️ Tout afficher',f:()=>{S.unl.all=1;save();render();return null}}]}}
function unlAfterRender(){setTimeout(()=>{const U=S&&S.unl;if(!U||S.over||S._sim||queue.length)return;
 if(U.intro===0){U.intro=1;save();openModal(unlIntroModal());return}
 if(U.pend){const r=U.pend,q=U.q||[];U.pend=0;U.q=[];save();openModal(unlRangModal(r,q))}},60)}
// ---- Styles ----
(function(){const st=document.createElement('style');st.textContent=`
.pill.pnew{background:#c42a38;border-color:#c42a38;color:#fff}
.unlc .unlh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}
.bnav button{position:relative}.ndot{position:absolute;top:2px;left:calc(50% + 8px);width:8px;height:8px;border-radius:50%;background:var(--red)}
.subtabs button{position:relative}.sdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--red);margin-left:5px;vertical-align:middle}
`;document.head.appendChild(st)})();
