// ================= HISTOIRES : arcs en épisodes, personnages récurrents, missions du mois =================
// - 5 arcs de 4 épisodes : Enquête & justice, Scandale médiatique, Guerre contre Kevin, L'héritage empoisonné, L'ennemi caché.
// - 11 personnages récurrents qui se souviennent de tes choix (les 4 historiques + 7 nouveaux).
// - Missions du mois : 3 au choix, tu en prends 1, récompense à la clé.
// - Anti-répétition : les événements et décisions de banque déjà vus récemment passent leur tour.
function ST(){if(!S.story)S.story={};const T=S.story;T.arcs=T.arcs||{};T.hist=T.hist||[];T.cast=T.cast||{};T.mu=T.mu||{};T.vis=T.vis||{};if(T.cool==null)T.cool=0;return T}
function stY(){return curDate().getUTCFullYear()}
function stP(){return (S.unl&&S.unl.r)||1}
function stTier(){return [0,2000,10000,50000,200000,1000000][stP()]}
function stFirst(){return String(S.name||'Toi').split(' ')[0]}
function stSur(){return (S.family&&S.family.sur)||String(S.name||'').split(' ').slice(1).join(' ')||'Dupont'}
function stOdds(base){return clamp(base+S.skill/200,0.1,0.9)}
function stKey(t){return String(t).replace(/[0-9]+/g,'#').slice(0,40)}
function stBk(){return S.bank?esc(S.bank.name):'ta banque'}
function stJobLvl(){return S.job&&JOBS[S.job]?JOBS[S.job].lvl:0}
function stDebt(){return (S.debts||[]).reduce((s,d)=>s+(d.rem||0),0)}
function stBrd(d){if(S.bank&&S.bank.brd)S.bank.brd.conf=clamp(S.bank.brd.conf+d)}
function stBC(d){if(S.bank)S.bank.cash+=d}
function stCl(p){if(S.bank)S.bank.lines.forEach(l=>l.clients=Math.max(0,Math.round(l.clients*(1+p))))}
function stUnits(){return S.bank?S.bank.lines.reduce((s,l)=>s+(l.units||0),0):0}
function stUnl(id){return typeof unlOk!=='function'||unlOk(id)}
// ---------- PERSONNAGES ----------
const CAST={
 mentor:{e:'🎓',r:'ton mentor',old:1},
 rival:{e:'😈',r:'ton rival de toujours',old:1},
 journo:{e:'📰',r:'journaliste d’investigation',old:1},
 cop:{e:'👮',r:'brigade financière',old:1},
 vogt:{e:'🏦',n:'Maximilien Vogt',r:'banquier privé à Genève'},
 marchal:{e:'🏛️',n:'Hélène Marchal',r:'députée ambitieuse'},
 oracle:{e:'🧙',n:'Gaston Lebrun',r:'« l’Oracle de Neuilly », investisseur légendaire'},
 rachid:{e:'🧢',n:'Rachid',r:'ton pote d’enfance'},
 dylan:{e:'🤡',n:'Dylan',r:'ton cousin et ses idées de génie'},
 ex:{e:'💔',r:'ton ex'},
 bras:{e:'🗂️',r:'ton bras droit'}};
function cS(k){const D=CAST[k];if(!D)return null;if(D.old){const c=S.chars&&S.chars[k];if(!c)return null;if(c.rel==null)c.rel=50;c.mem=c.mem||[];return c}
 const T=ST();if(!T.cast[k])T.cast[k]={n:D.n||personName('fr'),rel:50,met:false,mem:[],last:-99};return T.cast[k]}
function cN(k){const c=cS(k);return c?esc(c.n):'?'}
function cE(k){return CAST[k].e}
function cH(k){return `${cE(k)} ${cN(k)}`}
function cRel(k,d){const c=cS(k);if(!c)return;c.rel=clamp((c.rel??50)+d);c.met=true}
function cMem(k,t,tag){const c=cS(k);if(!c)return;c.met=true;c.mem=c.mem||[];c.mem.unshift({y:stY(),t,tag:tag||''});if(c.mem.length>6)c.mem.length=6}
function cHas(k,tag){const c=cS(k);return !!c&&(c.mem||[]).some(m=>m.tag===tag)}
function cR(k){const c=cS(k);return c?(c.rel??50):0}
function cMet(k){const c=cS(k);return !!c&&!!c.met}
function relE(r){return r>=75?'❤️':r>=50?'🙂':r>=30?'😐':r>=15?'😒':'😡'}
function stEnemy(n,why,hate){const e=(S.enemies||[]).find(x=>x.n===n);if(e){e.hate=clamp(Math.max(e.hate,hate));return}S.enemies.push({id:uid(),n,why,hate:clamp(hate),power:RI(15,40)})}
function stKevinHate(h){const e=(S.enemies||[]).find(x=>x.id==='kevin');if(e)e.hate=clamp(h)}
// ---------- VISITES DES PERSONNAGES (une par mois au plus, dans le créneau « gros événement ») ----------
const VISITS=[
 // 🎓 Bernard, le mentor
 {k:'mentor',id:'m_cafe',c:()=>S.chars.mentor.alive!==false&&cR('mentor')>=30,m:()=>({title:'🎓 Un café avec Bernard',rt:'🎓 Bernard Lefort',text:`<p>« Alors, comment tu t’en sors ? » ${cN('mentor')} t’écoute, comme toujours, en tournant son sucre pendant trois minutes.</p>`,choices:[
  {l:'👂 Lui demander conseil',f:()=>{mod({skill:2});cRel('mentor',5);cMem('mentor','Il t’a donné un conseil précieux','conseil');return 'Il te parle de patience, de réseau et de ne jamais signer un contrat après 22 h. +2 de compétence.'}},
  {l:'😮‍💨 Lui confier tes doutes',f:()=>{mod({stress:-8,happy:3});cRel('mentor',6);return 'Il t’écoute sans juger. Tu repars plus léger.'}},
  {l:'🙏 Lui demander un coup de pouce',f:()=>{if(S.job)mod({perf:6});else stBrd(3);cRel('mentor',-3);return 'Il passe un coup de fil pour toi. Mais te fait comprendre qu’il ne faudra pas en abuser.'}}]})},
 {k:'mentor',id:'m_decu',c:()=>S.chars.mentor.alive!==false&&cMet('mentor')&&cR('mentor')<30,m:()=>({title:'🎓 Bernard est déçu',rt:'🎓 Bernard Lefort',text:`<p>« Je t’ai connu plus humble. » ${cN('mentor')} a lu les articles sur toi et n’aime pas ce que tu deviens.</p>`,choices:[
  {l:'🙏 T’excuser sincèrement',f:()=>{cRel('mentor',12);mod({happy:2});return 'Il te serre l’épaule. « Tout le monde se perd un peu. L’important, c’est de revenir. »'}},
  {l:'🗣️ Te justifier',f:()=>{if(Math.random()<0.5){cRel('mentor',5);return 'Il finit par comprendre ton point de vue. À moitié.'}cRel('mentor',-5);return 'Plus tu parles, plus il soupire.'}},
  {l:'🚪 L’envoyer balader',f:()=>{cRel('mentor',-15);cMem('mentor','Tu l’as envoyé balader','rupture');mod({happy:-3});return 'Il se lève sans un mot. Tu regrettes déjà.'}}]})},
 {k:'mentor',id:'m_feu',c:()=>S.chars.mentor.alive!==false&&cMet('mentor')&&S.heat>=40&&cR('mentor')>=35,m:()=>({title:'🎓 Bernard t’a vu dans le journal',rt:'🎓 Bernard Lefort',text:'<p>« Tu joues avec le feu. Crois-en un vieux de la vieille : ça finit toujours mal. »</p>',choices:[
  {l:'🧯 Promettre de te calmer',f:()=>{mod({heat:-5,stress:-3});cRel('mentor',5);cMem('mentor','Tu lui as promis de te calmer','promesse');return 'Il te croit. Toi, tu n’en es pas sûr.'}},
  {l:'😎 « Je sais ce que je fais »',f:()=>{cRel('mentor',-8);return '« C’est ce qu’ils disent tous. » Il paie l’addition et s’en va.'}}]})},
 {k:'mentor',id:'m_retraite',once:1,c:()=>S.chars.mentor.alive!==false&&cMet('mentor')&&S.week>=260&&cR('mentor')>=40,m:()=>({title:'🎓 Bernard prend sa retraite',rt:'🎓 Bernard Lefort',text:`<p>Après 42 ans de carrière, ${cN('mentor')} raccroche. Il organise un pot de départ et compte sur toi.</p>`,choices:[
  {l:'🎤 Faire un discours à son pot',f:()=>{mod({rep:3,happy:4});cRel('mentor',10);cMem('mentor','Tu as fait son discours de départ','discours');return 'Tu racontes votre première rencontre. Bernard essuie une larme, la salle applaudit debout.'}},
  {l:'✈️ Lui offrir un voyage',sub:'8 000 €',dis:S.cash<8000,f:()=>{S.cash-=8000;cRel('mentor',15);cMem('mentor','Tu lui as offert un voyage pour sa retraite','voyage');return 'Il part au Japon et t’envoie une carte postale par semaine.'}},
  {l:'💼 Le garder comme conseiller',sub:'120 000 €/an pour la banque',dis:!S.bank,f:()=>{stBC(-120000);mod({skill:3});stBrd(4);cRel('mentor',10);cMem('mentor','Il est devenu ton conseiller','conseiller');return 'Bernard rejoint ton conseil comme sage de la maison. Le conseil d’administration apprécie.'}}]})},
 // 😈 Kevin, le rival
 {k:'rival',id:'r_selfie',c:()=>!stArc('kevin'),m:()=>({title:`😈 ${cN('rival')} t’envoie un selfie`,rt:`😈 ${cN('rival')}`,text:`<p>${cN('rival')}, en Lamborghini de location à Dubaï : « Et toi, toujours au bureau ? 😎 »</p>`,choices:[
  {l:'🤳 Répondre avec encore plus de bling',sub:'2 000 € de location de yacht pour la photo',f:()=>{S.cash-=2000;mod({happy:3});cRel('rival',-3);return 'Ta photo sur un yacht (loué pour 20 minutes) fait son effet. Il ne répond plus.'}},
  {l:'🙃 « Jolie voiture… de location »',f:()=>{mod({happy:4});cRel('rival',-6);return 'Touché. Il te bloque pendant une semaine.'}},
  {l:'👻 Laisser en vu',f:()=>{mod({happy:-1});return 'L’indifférence, l’arme ultime.'}}]})},
 {k:'rival',id:'r_aide',once:1,c:()=>!stArc('kevin')&&cR('rival')>=45,m:()=>({title:`😈 ${cN('rival')} a besoin de toi`,rt:`😈 ${cN('rival')}`,text:`<p>${cN('rival')}, d’habitude si fier, t’appelle d’une voix blanche : sa boîte est au bord du gouffre, il lui manque 50 000 € pour payer ses salariés.</p>`,choices:[
  {l:'🤝 Lui prêter 50 000 €',dis:S.cash<50000,f:()=>{S.cash-=50000;cRel('rival',20);cMem('rival','Tu lui as prêté 50 000 € quand il coulait','pret');stKevinHate(15);return 'Long silence au téléphone. Puis : « Je n’oublierai pas. Vraiment. »'}},
  {l:'🙅 Refuser',f:()=>{cRel('rival',-10);return '« Je comprends. » Il raccroche. Tu sens que si, il t’en veut.'}},
  {l:'🦈 Racheter ses parts pour une bouchée de pain',dis:S.cash<50000,f:()=>{S.cash-=50000;cRel('rival',-25);cMem('rival','Tu as profité de sa détresse','vautour');stKevinHate(80);return 'Tu deviens actionnaire de ton rival. Il signe en serrant les dents.'}}]})},
 {k:'rival',id:'r_rembourse',once:1,c:()=>cHas('rival','pret'),m:()=>({title:`😈 ${cN('rival')} te rembourse`,rt:`😈 ${cN('rival')}`,text:`<p>Un virement de 80 000 € arrive sur ton compte, avec un message : « Les 50 000, plus les intérêts. Merci de m’avoir sauvé. Mais je vais quand même te battre. »</p>`,choices:[
  {l:'😄 Le remercier',f:()=>{S.cash+=80000;cRel('rival',10);cMem('rival','Il t’a remboursé avec les intérêts','rembourse');return 'Le meilleur ennemi qu’on puisse rêver. +80 000 €.'}}]})},
 {k:'rival',id:'r_chevre',once:1,c:()=>cHas('rival','ecrase'),m:()=>({title:`😈 Des nouvelles de ${cN('rival')}… dans le Larzac`,rt:`😈 ${cN('rival')}`,text:'<p>Un colis arrive : un fromage de chèvre et une carte. « J’élève des chèvres maintenant. Elles au moins, elles ne me volent pas mes clients. »</p>',choices:[
  {l:'💌 Lui répondre gentiment',f:()=>{cRel('rival',15);mod({happy:3});return 'Vous échangez des nouvelles. Ses chèvres s’appellent Dow, Jones et Nasdaq.'}},
  {l:'🏆 Lui rappeler qui a gagné',f:()=>{cRel('rival',-10);mod({happy:4});return 'Mesquin, mais tellement satisfaisant.'}}]})},
 // 📰 Élise, la journaliste
 {k:'journo',id:'j_tuyau',c:()=>cR('journo')>=60&&cMet('journo'),m:()=>({title:`📰 ${cN('journo')} te prévient`,rt:`📰 ${cN('journo')}`,text:'<p>« Un confrère prépare un papier sur toi. Pas très flatteur. Je te préviens… par respect. »</p>',choices:[
  {l:'🛡️ Préparer ta défense',f:()=>{mod({heat:-6,rep:2});cRel('journo',3);return 'Quand l’article sort, tu as déjà répondu à tout. Il tombe à plat.'}},
  {l:'🎙️ Lui donner une interview exclusive',f:()=>{mod({rep:4});cRel('journo',6);cMem('journo','Tu lui as donné une exclu','exclu');return 'Son portrait de toi est juste, nuancé, et plutôt flatteur. Du grand journalisme.'}}]})},
 {k:'journo',id:'j_source',c:()=>(!!S.bank||!!S.job)&&cR('journo')>=30,m:()=>({title:`📰 ${cN('journo')} cherche une source`,rt:`📰 ${cN('journo')}`,text:'<p>Elle enquête sur une banque concurrente qui maltraiterait ses clients, et pense que tu sais des choses.</p>',choices:[
  {l:'🗂️ Balancer ce que tu sais',f:()=>{mod({heat:4,rep:-1});cRel('journo',12);cMem('journo','Tu as été sa source anonyme','source');return 'L’article fait trembler ton concurrent. Personne ne sait que c’est toi. Pour l’instant.'}},
  {l:'🤐 Refuser poliment',f:()=>{cRel('journo',-4);mod({rep:1});return '« Je respecte. Mais je reviendrai. »'}},
  {l:'🎣 Lui donner une fausse piste',f:()=>{if(Math.random()<0.4){cRel('journo',-20);cMem('journo','Tu l’as manipulée','manip');return 'Elle a vérifié. Elle sait que tu as menti. Mauvaise ennemie à se faire.'}return 'Elle part sur une fausse piste. Tu t’en sors… cette fois.'}}]})},
 {k:'journo',id:'j_rode',c:()=>cR('journo')<35&&(netWorth()>=1e6||!!S.bank),m:()=>({title:`📰 ${cN('journo')} rôde autour de toi`,rt:`📰 ${cN('journo')}`,text:'<p>On l’a vue questionner ton ancienne assistante et ton coiffeur. Elle prépare quelque chose.</p>',choices:[
  {l:'🍽️ L’inviter à déjeuner pour apaiser les choses',f:()=>{S.cash-=300;if(Math.random()<0.5){cRel('journo',10);return 'Le déjeuner détend l’atmosphère. Elle range son carnet… pour l’instant.'}cRel('journo',-5);return 'Elle note tout ce que tu dis. Même le choix du vin.'}},
  {l:'⚖️ Menacer de porter plainte',f:()=>{cRel('journo',-10);mod({heat:2});return 'Elle sourit : « Merci, ça fera une excellente citation. »'}},
  {l:'🙈 Laisser faire',f:()=>{ST().hintS=1;return 'Tu fais semblant de rien. Ça finira forcément en article.'}}]})},
 // 👮 Garnier, la brigade financière
 {k:'cop',id:'c_cafe',c:()=>cMet('cop')&&cR('cop')>=50&&S.heat>=30,m:()=>({title:`👮 ${cN('cop')} au comptoir`,rt:`👮 ${cN('cop')}`,text:`<p>${cN('cop')} boit un café au comptoir de ta brasserie préférée. Sans te regarder : « Ton nom circule chez nous. Fais gaffe. »</p>`,choices:[
  {l:'🙏 Le remercier discrètement',f:()=>{mod({heat:-6});cRel('cop',4);return 'Il pose deux euros sur le comptoir et s’en va.'}},
  {l:'💶 Glisser une enveloppe',sub:'Très risqué',f:()=>{if(Math.random()<0.3){mod({heat:-15});cRel('cop',-10);cMem('cop','Il a accepté ton enveloppe','enveloppe');return 'Il prend l’enveloppe sans un mot. Ton dossier s’égare. Tu as acheté un flic.'}mod({heat:20});cRel('cop',-35);cMem('cop','Tu as tenté de le corrompre','corruption');return '« Vous venez d’aggraver votre cas. » Corruption de fonctionnaire : il ne lâchera plus.'}},
  {l:'😶 Faire comme si de rien n’était',f:()=>'Tu finis ton croissant. Il finit son café. Le silence en dit long.'}]})},
 {k:'cop',id:'c_surv',c:()=>S.heat>=60,m:()=>({title:'👮 Une voiture banalisée en bas de chez toi',rt:`👮 ${cN('cop')}`,text:'<p>Depuis trois jours, la même voiture grise est garée en bas de chez toi. Deux types mangent des sandwichs en regardant tes fenêtres.</p>',choices:[
  {l:'🧹 Faire profil bas un moment',f:()=>{mod({heat:-8,happy:-3});return 'Tu vis comme un moine. Ils finissent par partir.'}},
  {l:'🫖 Leur apporter du thé',f:()=>{cRel('cop',6);mod({happy:2});return 'Ils acceptent. La surveillance continue, mais poliment.'}},
  {l:'🏎️ Les semer pour le fun',f:()=>{mod({heat:6,happy:5});return 'Course-poursuite digne d’un film. Ils notent tout dans leur rapport.'}}]})},
 // 🏦 Maximilien Vogt, le banquier genevois
 {k:'vogt',id:'v_meet',once:1,c:()=>netWorth()>=2e6||S.heat>=25,m:()=>({title:'🏦 Un banquier genevois veut te rencontrer',rt:'🏦 Maximilien Vogt',text:'<p>Maximilien Vogt, costume trois-pièces et montre extra-plate, te reçoit au bord du lac Léman. « Discrétion, efficacité, fondue. C’est notre devise. »</p>',choices:[
  {l:'🤝 Ouvrir un compte chez lui',f:()=>{S.offshore=true;mod({heat:5});cRel('vogt',10);cMem('vogt','Tu as ouvert un compte chez lui','compte');return 'Un numéro, pas de nom. Bienvenue dans la vraie finance.'}},
  {l:'🧀 Juste la fondue, merci',f:()=>{mod({happy:3});cRel('vogt',2);cMem('vogt','Vous avez partagé une fondue','fondue');return 'Excellente fondue. Il te laisse sa carte, « au cas où ».'}},
  {l:'🚪 Décliner fermement',f:()=>{mod({heat:-2});cRel('vogt',-10);cMem('vogt','Tu as refusé ses services','refus');return 'Il sourit. « Tout le monde finit par revenir. »'}}]})},
 {k:'vogt',id:'v_deal',c:()=>cHas('vogt','compte')&&cR('vogt')>=40,m:()=>({title:'🏦 Vogt a une « opportunité »',rt:'🏦 Maximilien Vogt',text:'<p>« Une société au Panama, un montage parfaitement légal. Enfin, presque. Ticket d’entrée : 300 000 €. Vous doublez en six mois. »</p>',choices:[
  {l:'💼 Investir 300 000 €',sub:'Zone grise · 6 chances sur 10',dis:S.cash<300000,f:()=>{S.cash-=300000;if(Math.random()<0.6){S.cash+=900000;mod({heat:10});cRel('vogt',8);return 'Six mois plus tard : 900 000 € sur ton compte genevois. Vogt t’envoie une boîte de chocolats.'}mod({heat:15});return 'La société panaméenne a disparu. Vogt ne répond plus. −300 000 €.'}},
  {l:'🙅 Refuser',f:()=>{cRel('vogt',-5);return '« Dommage. » Il raccroche avant que tu aies dit au revoir.'}}]})},
 {k:'vogt',id:'v_lache',once:1,c:()=>cHas('vogt','compte')&&S.heat>=60,m:()=>({title:'🏦 Vogt ne te connaît plus',rt:'🏦 Maximilien Vogt',text:'<p>Ton nom apparaît dans une enquête internationale. L’avocat de Vogt t’écrit : son client « ne vous a jamais rencontré ».</p>',choices:[
  {l:'😤 Menacer de tout révéler',f:()=>{cRel('vogt',-30);mod({heat:5});if(Math.random()<0.5){S.cash+=100000;return 'Il achète ton silence : 100 000 €. Charmant personnage.'}return 'Il ne bouge pas. « Personne ne vous croira. » Il a peut-être raison.'}},
  {l:'🧹 Fermer le compte en catastrophe',f:()=>{S.offshore=false;S.cash-=50000;mod({heat:-10});cMem('vogt','Tu as fermé ton compte genevois','ferme');return 'Frais de clôture : 50 000 €. Mais tu dors mieux.'}}]})},
 // 🏛️ Hélène Marchal, la députée
 {k:'marchal',id:'h_meet',once:1,c:()=>netWorth()>=1e6||!!S.bank||(!!S.pol&&S.pol.inf>0),m:()=>({title:'🏛️ Une députée veut te rencontrer',rt:'🏛️ Hélène Marchal',text:'<p>Hélène Marchal, députée et étoile montante, veut « échanger sur l’avenir de la finance ». En clair : sa campagne a besoin de fonds.</p>',choices:[
  {l:'💶 Financer sa campagne',sub:'100 000 €',dis:S.cash<100000,f:()=>{S.cash-=100000;cRel('marchal',20);if(S.pol)S.pol.inf=(S.pol.inf||0)+8;cMem('marchal','Tu as financé sa campagne','don');return 'Elle te serre la main longuement. « Je n’oublie jamais mes amis. »'}},
  {l:'☕ Juste un café',f:()=>{cRel('marchal',5);cMem('marchal','Vous avez pris un café','cafe');return 'Elle parle 45 minutes de « réformes structurelles ». Tu hoches la tête.'}},
  {l:'🙅 Refuser',f:()=>{cRel('marchal',-10);return 'Elle note ton nom dans un petit carnet. Inquiétant.'}}]})},
 {k:'marchal',id:'h_ascenseur',once:1,c:()=>cHas('marchal','don')&&cR('marchal')>=55,m:()=>({title:'🏛️ Hélène Marchal te renvoie l’ascenseur',rt:'🏛️ Hélène Marchal',text:'<p>« Un amendement passe en commission la semaine prochaine. Il pourrait… vous arranger. »</p>',choices:[
  {l:'👍 Accepter le coup de pouce',sub:'Zone grise',f:()=>{if(S.bank&&typeof addMod==='function')addMod('🏛️ Amendement favorable',{rev:0.04},26);else S.cash+=50000;mod({heat:5});cRel('marchal',5);cMem('marchal','Elle t’a fait voter un amendement sur mesure','amendement');return 'L’amendement passe à 3 h du matin, dans l’indifférence générale. Merci Hélène.'}},
  {l:'🙅 Rester réglo',f:()=>{mod({rep:2});cRel('marchal',-5);return '« Comme vous voudrez. » Elle a l’air presque vexée.'}}]})},
 {k:'marchal',id:'h_tourmente',once:1,c:()=>cHas('marchal','don')&&S.heat>=35,m:()=>({title:'🏛️ Hélène Marchal dans la tourmente',rt:'🏛️ Hélène Marchal',text:'<p>Une enquête vise le financement de sa campagne… et ton nom apparaît dans les documents.</p>',choices:[
  {l:'🤝 La soutenir publiquement',f:()=>{cRel('marchal',15);mod({rep:-4,heat:6});cMem('marchal','Tu l’as soutenue dans la tempête','soutien');return 'Elle ne l’oubliera jamais. Les juges non plus.'}},
  {l:'🚪 La lâcher',f:()=>{cRel('marchal',-30);mod({heat:-4});cMem('marchal','Tu l’as lâchée','lachage');return 'Tu déclares « à peine la connaître ». Elle encaisse. Elle se vengera.'}},
  {l:'⚖️ Appeler ton avocat',sub:'40 000 €',f:()=>{S.cash-=40000;mod({heat:-2});return 'Ton avocat verrouille tout. Rien ne remonte jusqu’à toi.'}}]})},
 // 🧙 Gaston Lebrun, l'Oracle
 {k:'oracle',id:'o_tip',rep:52,c:()=>portValue()>=5000||netWorth()>=5e5,m:()=>{const L=S.market.stocks.filter(s=>MK[s.tk]&&MK[s.tk].cat==='action');const st=pick(L);return {title:'🧙 L’Oracle de Neuilly a parlé',rt:'🧙 Gaston Lebrun',text:`<p>Gaston Lebrun, 82 ans, te reçoit dans sa bibliothèque. Il fixe la cheminée et murmure : « ${esc(MK[st.tk].n)}… Les gens ont peur. C’est le moment. »</p><p class="muted">Il se trompe rarement. Rarement.</p>`,choices:[
  {l:'📝 Noter le conseil',f:()=>{S.tip={tk:st.tk,mag:R(0.15,0.3),used:false,fake:Math.random()<0.25};cRel('oracle',3);cMem('oracle','Il t’a soufflé un tuyau','tip');return `Tu notes « ${esc(MK[st.tk].n)} » au dos d’un ticket de métro. Reste à acheter… ou pas.`}},
  {l:'🙄 « Avec tout le respect… »',f:()=>{cRel('oracle',-5);return 'Il sourit tristement. « Les jeunes croient toujours tout savoir. »'}}]}}},
 {k:'oracle',id:'o_dej',c:()=>cMet('oracle')&&cR('oracle')>=40,m:()=>({title:'🧙 Déjeuner avec l’Oracle',rt:'🧙 Gaston Lebrun',text:'<p>Il commande une sole meunière et te parle de 1987, de patience et de son poisson rouge, Warren.</p>',choices:[
  {l:'👂 Écouter religieusement',f:()=>{mod({skill:3,stress:-4});cRel('oracle',5);return '« Le marché transfère l’argent des impatients vers les patients. » Tu notes tout. +3 de compétence.'}},
  {l:'📱 Regarder ton téléphone',f:()=>{cRel('oracle',-10);return 'Il s’en aperçoit. « La jeunesse… » Il demande l’addition.'}}]})},
 {k:'oracle',id:'o_carnet',once:1,c:()=>cR('oracle')>=70&&S.week>=200,m:()=>({title:'🧙 L’Oracle te confie son carnet',rt:'🧙 Gaston Lebrun',text:'<p>Gaston te tend un vieux carnet en cuir : 60 ans de notes d’investissement. « Je n’ai pas d’enfant. Tu en feras meilleur usage que moi. »</p>',choices:[
  {l:'📒 L’accepter avec émotion',f:()=>{mod({skill:6,happy:5});cRel('oracle',10);cMem('oracle','Il t’a légué son carnet','carnet');return 'Tu passes la nuit à le lire. +6 de compétence.'}}]})},
 // 🧢 Rachid, le pote d'enfance
 {k:'rachid',id:'ra_foot',rep:26,c:()=>S.week>=8,m:()=>({title:'🧢 Rachid t’appelle',rt:'🧢 Rachid',text:'<p>« Frérot ! Un foot comme avant, dimanche ? Les gars du quartier seront là, même Steeve et son genou en mousse. »</p>',choices:[
  {l:'⚽ Y aller',f:()=>{mod({happy:8,stress:-8,health:3});cRel('rachid',6);cMem('rachid','Vous avez rejoué au foot comme avant','foot');return 'Tu marques un but de raccroc. Tu en parleras pendant dix ans.'}},
  {l:'🍕 Proposer une pizza plutôt',f:()=>{mod({happy:4});cRel('rachid',3);return 'Pizza, souvenirs, fous rires. Ça fait du bien.'}},
  {l:'📅 « Pas le temps, désolé »',f:()=>{cRel('rachid',-8);if(cR('rachid')<35){cMem('rachid','Tu n’as plus jamais le temps pour lui','lache');return '« T’as changé, frère. » Ça pique.'}return '« Une prochaine fois, alors. » Il n’insiste pas.'}}]})},
 {k:'rachid',id:'ra_aide',once:1,c:()=>S.week>=30,m:()=>({title:'🧢 Rachid a besoin d’aide',rt:'🧢 Rachid',text:'<p>Rachid, gêné : « Ma mère doit se faire opérer, l’assurance ne couvre pas tout. Il me manque 8 000 €. Je te demanderais pas si… »</p>',choices:[
  {l:'❤️ Lui donner 8 000 €',dis:S.cash<8000,f:()=>{S.cash-=8000;cRel('rachid',25);cMem('rachid','Tu as payé l’opération de sa mère','aide');mod({happy:4});return 'Il te prend dans ses bras. Sa mère t’envoie un couscous par mois depuis.'}},
  {l:'🤝 Lui prêter 8 000 €',dis:S.cash<8000,f:()=>{S.cash-=8000;cRel('rachid',12);cMem('rachid','Tu lui as prêté 8 000 €','pret');return '« Je te rembourse vite, promis. »'}},
  {l:'😔 « Je peux pas en ce moment »',f:()=>{cRel('rachid',-20);cMem('rachid','Tu ne l’as pas aidé','refus');return 'Il dit qu’il comprend. Sa voix dit le contraire.'}}]})},
 {k:'rachid',id:'ra_rendu',once:1,c:()=>cHas('rachid','pret'),m:()=>({title:'🧢 Rachid te rembourse',rt:'🧢 Rachid',text:'<p>Rachid te rend les 8 000 € jusqu’au dernier centime, avec un tajine de sa mère en bonus.</p>',choices:[
  {l:'🤗 Merci frérot',f:()=>{S.cash+=8000;cRel('rachid',5);cMem('rachid','Il t’a remboursé avec un tajine','rendu');return 'Des gens comme Rachid, il n’y en a pas beaucoup.'}}]})},
 {k:'rachid',id:'ra_mariage',once:1,c:()=>S.week>=150,m:()=>cR('rachid')>=55?{title:'🧢 Rachid se marie… et tu es son témoin',rt:'🧢 Rachid',text:'<p>Rachid t’a choisi comme témoin. Tu dois faire un discours devant 300 invités et sa tante très intimidante.</p>',choices:[
  {l:'🎤 Faire le discours',sub:'Selon ta compétence',f:()=>{if(Math.random()<stOdds(0.45)){mod({happy:10});cRel('rachid',10);cMem('rachid','Ton discours de témoin a fait pleurer tout le monde','temoin');return 'Toute la salle pleure. Même la tante. Surtout la tante.'}mod({happy:-2});cRel('rachid',3);return 'Tu as raconté l’histoire du camping de 2009. Il ne fallait pas.'}},
  {l:'🎁 Offrir le voyage de noces',sub:'6 000 €',dis:S.cash<6000,f:()=>{S.cash-=6000;mod({happy:6});cRel('rachid',15);cMem('rachid','Tu as offert son voyage de noces','noces');return 'Bali pour les mariés. Rachid t’appelle en pleurant depuis l’aéroport.'}}]}:{title:'🧢 Rachid se marie… sans toi',rt:'🧢 Rachid',text:'<p>Tu apprends sur les réseaux que Rachid s’est marié. Tu n’étais pas invité.</p>',choices:[
  {l:'💬 Lui envoyer un message',f:()=>{mod({happy:-6});cRel('rachid',8);return '« Merci frère. On se rattrape. » Il est temps de rattraper le temps perdu.'}}]}},
 {k:'rachid',id:'ra_terre',c:()=>netWorth()>=5e6&&cR('rachid')>=40,m:()=>({title:'🧢 Rachid te remet les pieds sur terre',rt:'🧢 Rachid',text:'<p>« Tu te souviens quand on volait des Carambar chez Mme Lopez ? T’as pas besoin d’un yacht pour être heureux, frère. »</p>',choices:[
  {l:'😂 Rigoler comme avant',f:()=>{mod({happy:6,stress:-8});cRel('rachid',4);return 'Une soirée simple, comme avant. La meilleure du mois.'}},
  {l:'🛥️ « Si, j’ai besoin d’un yacht »',f:()=>{mod({happy:2});cRel('rachid',-5);return 'Il rigole quand même. Un peu.'}}]})},
 // 🤡 Dylan, le cousin
 {k:'dylan',id:'dy_idee',rep:39,c:()=>S.week>=4&&!(ST().dyWin===1),m:()=>{const idea=pick(['des NFT de kebabs','une appli de rencontres pour chiens','un food truck de raclette ouvert uniquement en août','un abonnement mensuel de cailloux décoratifs','une crypto adossée au saucisson','des cours de yoga pour poules','un escape game dans un camping-car']);return {title:'🤡 Dylan a une idée de génie',rt:'🤡 Dylan',text:`<p>« Cousin ! J’ai LA idée : <b>${idea}</b>. Il me manque juste 5 000 € pour lancer. Je te rends le double, juré. »</p>`,choices:[
  {l:'💸 Investir 5 000 €',sub:'Une petite chance de jackpot',dis:S.cash<5000,f:()=>{S.cash-=5000;cRel('dylan',8);cMem('dylan','Tu as investi dans '+idea,'invest');if(Math.random()<0.1){const T=ST();T.dyWin=1;T.dyIdea=idea}return 'Il t’envoie un business plan sur une serviette en papier. Il y a des dessins.'}},
  {l:'🧠 Lui donner des conseils',f:()=>{cRel('dylan',4);mod({skill:1});return 'Il t’écoute 4 minutes avant de regarder son téléphone. C’est un record.'}},
  {l:'🙅 « Non, Dylan. »',f:()=>{cRel('dylan',-5);return '« T’es comme les autres. » Il te rappellera la semaine prochaine.'}}]}}},
 {k:'dylan',id:'dy_succes',once:1,c:()=>ST().dyWin===1,m:()=>({title:'🤡 Dylan a réussi !',rt:'🤡 Dylan',text:`<p>Incroyable mais vrai : ${esc(ST().dyIdea||'son idée')} cartonne. Dylan passe à la télé et te rend ta mise… multipliée par 12.</p>`,choices:[
  {l:'🤯 Ne rien comprendre, mais encaisser',f:()=>{S.cash+=60000;mod({happy:6});cRel('dylan',15);cMem('dylan','Son idée a cartonné grâce à toi','succes');ST().dyWin=2;return '+60 000 €. Le monde est fou.'}}]})},
 {k:'dylan',id:'dy_gav',once:1,c:()=>S.week>=40,m:()=>({title:'🤡 Dylan est en garde à vue',rt:'🤡 Dylan',text:'<p>Il a revendu des trottinettes électriques… qui n’étaient pas à lui. Il t’appelle depuis le commissariat : « Cousin, c’est un malentendu. »</p>',choices:[
  {l:'⚖️ Lui payer un avocat',sub:'3 000 €',dis:S.cash<3000,f:()=>{S.cash-=3000;cRel('dylan',15);cMem('dylan','Tu lui as payé un avocat','avocat');return 'Il s’en tire avec des travaux d’intérêt général. Il te jure que c’est fini. Bien sûr.'}},
  {l:'📵 Laisser sonner',f:()=>{cRel('dylan',-20);mod({happy:-2});cMem('dylan','Tu l’as laissé tomber en garde à vue','lache');return 'Toute la famille l’apprend au repas de Noël. Ambiance.'}},
  {l:'📹 Le filmer à sa sortie pour TikTok',f:()=>{cRel('dylan',-5);mod({happy:3});if(S.soc)S.soc.f=Math.round(S.soc.f*1.1);return 'La vidéo fait un carton. Dylan aussi, finalement : il signe un contrat de pub.'}}]})},
 // 💔 L'ex
 {k:'ex',id:'ex_retour',once:1,c:()=>S.week>=26,m:()=>({title:`💔 ${cN('ex')} refait surface`,rt:`💔 ${cN('ex')}`,text:'<p>Un message à 23 h 47 : « Tu me manques… On se voit ? »</p>',choices:[
  {l:'💬 Répondre, par nostalgie',f:()=>{cRel('ex',8);cMem('ex','Vous vous êtes revus en souvenir du bon vieux temps','nostalgie');if(S.partner&&Math.random()<0.35){S.partner.rel=clamp((S.partner.rel||50)-20);mod({happy:-6});return `${esc(S.partner.n)} tombe sur la conversation. Soirée très, très froide.`}mod({happy:4});return 'Un verre, des souvenirs, et la sage décision d’en rester là.'}},
  {l:'🙈 Laisser en vu',f:()=>{cRel('ex',-5);return 'Le silence est aussi une réponse.'}},
  {l:'🚫 Bloquer',f:()=>{cRel('ex',-15);cMem('ex','Tu l’as bloqué(e)','bloque');return 'Chapitre clos. Enfin, c’est ce que tu crois.'}}]})},
 {k:'ex',id:'ex_mariage',once:1,c:()=>S.week>=100&&cMet('ex'),m:()=>({title:`💔 ${cN('ex')} se marie`,rt:`💔 ${cN('ex')}`,text:'<p>Un faire-part doré dans ta boîte aux lettres. Tu es invité(e). Le plan de table te place à côté de la grand-mère sourde.</p>',choices:[
  {l:'🥂 Y aller, la tête haute',f:()=>{if(Math.random()<0.5){mod({happy:5});cRel('ex',8);return 'Ambiance cordiale, belle fête. Tu danses même avec la grand-mère.'}mod({happy:-5});return 'Tu finis seul(e) au bar à raconter ta vie au barman.'}},
  {l:'💐 Envoyer des fleurs',f:()=>{S.cash-=200;cRel('ex',5);return 'Un geste élégant. On te le rend bien.'}},
  {l:'🍷 Noyer ça au bar du coin',f:()=>{mod({happy:-3,health:-2});return 'Le lendemain est difficile.'}}]})},
 {k:'ex',id:'ex_balance',once:1,c:()=>cMet('ex')&&cR('ex')<25&&(netWorth()>=1e6||S.rep>=55),m:()=>({title:`💔 ${cN('ex')} balance tout`,rt:`💔 ${cN('ex')}`,text:`<p>${cN('ex')} donne une interview à un magazine people : « Sa vraie personnalité ? Un tyran avec ses chaussettes. »</p>`,choices:[
  {l:'⚖️ Attaquer en diffamation',sub:'20 000 €',f:()=>{S.cash-=20000;if(Math.random()<0.5){mod({rep:3});return 'Tu gagnes. Le magazine publie un démenti en page 47.'}mod({rep:-2});return 'Tu perds, et le procès fait encore plus parler de tes chaussettes.'}},
  {l:'😂 Répondre avec humour',f:()=>{mod({rep:2,happy:2});return '« Je confirme pour les chaussettes. » Les réseaux t’adorent.'}},
  {l:'🤐 Ne rien dire',f:()=>{mod({rep:-3});return 'Qui ne dit mot consent, disent les commentaires.'}}]})},
 // 🗂️ Le bras droit (si tu diriges une banque)
 {k:'bras',id:'b_meet',once:1,c:()=>!!S.bank&&!S.bank.ceo,m:()=>({title:`🗂️ ${cN('bras')}, ton nouveau bras droit`,rt:`🗂️ ${cN('bras')}`,text:`<p>${cN('bras')} rejoint ${stBk()} comme bras droit : brillant, ambitieux, toujours là avant toi le matin. Peut-être un peu trop ambitieux ?</p>`,choices:[
  {l:'🤝 Lui faire confiance',f:()=>{cRel('bras',10);cMem('bras','Tu lui as donné ta confiance','confiance');return 'Le duo fonctionne. Les dossiers avancent deux fois plus vite.'}},
  {l:'🧐 Le garder à l’œil',f:()=>{cRel('bras',-3);cMem('bras','Tu te méfies de lui','mefiance');return 'Tu vérifies tout derrière lui. Il le sent.'}}]})},
 {k:'bras',id:'b_augm',once:1,c:()=>!!S.bank&&!S.bank.ceo&&cMet('bras')&&S.week>=40,m:()=>({title:`🗂️ ${cN('bras')} veut une augmentation`,rt:`🗂️ ${cN('bras')}`,text:'<p>« J’ai trois offres sur la table, dont une de ton pire concurrent. Je préfère rester… si tu fais un effort. »</p>',choices:[
  {l:'✅ Accepter',sub:'60 000 €/an pour la banque',f:()=>{stBC(-60000);cRel('bras',12);cMem('bras','Tu lui as accordé son augmentation','augm');return 'Il reste. Et il bosse encore plus.'}},
  {l:'❌ Refuser',f:()=>{cRel('bras',-15);cMem('bras','Tu as refusé son augmentation','refus');return '« Très bien. » Son sourire est un peu crispé.'}},
  {l:'🎁 Lui offrir des actions',sub:'0,2 % de ta banque',dis:!(S.bank&&S.bank.own>0.05),f:()=>{S.bank.own-=0.002;if(typeof normHolders==='function')normHolders();cRel('bras',18);cMem('bras','Tu l’as fait actionnaire','actions');return 'Le voilà associé. Il défendra la maison comme la sienne.'}}]})},
 {k:'bras',id:'b_idee',rep:52,c:()=>!!S.bank&&!S.bank.ceo&&cMet('bras')&&cR('bras')>=45,m:()=>({title:`🗂️ ${cN('bras')} a une idée`,rt:`🗂️ ${cN('bras')}`,text:'<p>Il pose un dossier sur ton bureau : « Automatiser le back-office. On gagne en efficacité, tu verras. »</p>',choices:[
  {l:'🚀 Lancer le projet',sub:'100 000 € · rentabilité +3 % pendant 1 an',f:()=>{stBC(-100000);if(typeof addMod==='function')addMod('🗂️ Back-office automatisé',{rev:0.03},52);cRel('bras',6);return 'Six mois plus tard, la banque tourne comme une horloge suisse.'}},
  {l:'🗄️ Ranger le dossier',f:()=>{cRel('bras',-6);return 'Il range le dossier. Il ne l’oubliera pas.'}}]})},
 {k:'bras',id:'b_demotiv',c:()=>!!S.bank&&!S.bank.ceo&&cMet('bras')&&cR('bras')<30,m:()=>({title:`🗂️ ${cN('bras')} décroche`,rt:`🗂️ ${cN('bras')}`,text:'<p>Ton bras droit arrive à 10 h, part à 16 h et soupire bruyamment en réunion.</p>',choices:[
  {l:'🗣️ Avoir une discussion franche',f:()=>{if(Math.random()<0.5){cRel('bras',15);return 'Tout est mis à plat. Il repart motivé.'}cRel('bras',-5);return 'La discussion tourne au règlement de comptes.'}},
  {l:'🚪 Le remplacer',sub:'30 000 € d’indemnités',f:()=>{stBC(-30000);const T=ST();const old=T.cast.bras&&T.cast.bras.n;T.cast.bras={n:personName('fr'),rel:55,met:true,mem:[{y:stY(),t:'Tu l’as recruté pour remplacer '+old,tag:'recrue'}],last:S.week};if(old)stEnemy(old,'ton ancien bras droit, licencié',55);return 'Nouveau bras droit, nouvelle énergie. L’ancien part en claquant la porte.'}},
  {l:'🤷 Laisser faire',f:()=>{if(S.bank&&S.bank.emp)S.bank.emp.moral=clamp(S.bank.emp.moral-5);return 'Son humeur déteint sur toute l’équipe.'}}]})}
];
function castVisit(){const T=ST();const ok=VISITS.filter(v=>{const c=cS(v.k);if(!c)return false;if(T.vis[v.id]!=null&&(v.once||S.week-T.vis[v.id]<(v.rep||78)))return false;if(c.last!=null&&S.week-c.last<20)return false;try{return v.c()}catch(e){return false}});
 if(!ok.length)return null;const v=pick(ok);const c=cS(v.k);T.vis[v.id]=S.week;c.last=S.week;c.met=true;let m=null;try{m=v.m()}catch(e){console.error(e);return null}return m}
// ---------- ARCS D'HISTOIRE ----------
const ARCS={enquete:{n:'Enquête & justice',e:'🔎'},scandale:{n:'Scandale médiatique',e:'📰'},kevin:{n:'Guerre contre Kevin',e:'⚔️'},heritage:{n:'L’héritage empoisonné',e:'💔'},corbeau:{n:'L’ennemi caché',e:'🕵️'}};
function stArc(k){const A=ST().arcs[k];return !!A&&!A.end}
function arcM(A,i,title,body,choices){const D=ARCS[A.k];return {title:`📖 ${title}`,rt:`${D.e} ${D.n}`,text:`<p class="muted">${D.e} ${D.n} · épisode ${i+1}/4</p>${body}`,choices}}
function arcNext(A,wk){A.st++;A.w=S.week+wk}
function arcEnd(A,res,good){A.end=1;A.endW=S.week;A.res=res;const T=ST();T.cool=S.week+RI(13,26);T.hist.unshift({k:A.k,y:stY(),res,good:!!good});if(T.hist.length>30)T.hist.length=30;stat('arcs');const D=ARCS[A.k];addLog(`${D.e} ${D.n} : ${res}`);if(typeof chron==='function')chron(`${D.e} ${D.n} — ${res}`)}
const stFine=()=>[0,20000,80000,300000,1500000,6000000][stP()];
const ARC_DEF={
 // 🔎 ENQUÊTE & JUSTICE
 enquete:{can:()=>S.heat>=20||netWorth()>=3e5||!!S.bank,w:()=>1+S.heat/30,
  start:()=>({who:(!!S.bank||S.heat>=40||Math.random()<0.5)?'amf':'fisc',real:S.heat>=35,prep:0,law:0,ev:0,obst:0}),
  ep:[A=>{const d=A.d,cop=cN('cop');return arcM(A,0,'Une lettre recommandée',`<p>${d.who==='amf'?'L’Autorité des marchés financiers':'Le fisc'} ouvre une enquête sur toi. ${d.real?'Quelqu’un a remarqué des mouvements d’argent… intéressants.':'Un signalement anonyme t’accuse de fraude. Tu ne vois pas de quoi il s’agit.'}</p><p>Le dossier est confié au ${cop}, de la brigade financière. Il a la réputation de ne jamais lâcher.</p>`,[
    {l:'⚖️ Engager un ténor du barreau',sub:'150 000 € · tes chances grimpent',dis:S.cash<150000,f:()=>{S.cash-=150000;d.law=2;mod({stress:3});cMem('cop','Il enquête sur toi','enquete');arcNext(A,RI(5,9));return 'Maître Delacroix, 40 ans de barreau, ne perd jamais. Il facture même ses silences.'}},
    {l:'🤝 Coopérer en toute transparence',f:()=>{if(d.real)d.ev+=1;d.prep+=2;cRel('cop',10);cMem('cop','Tu as coopéré à son enquête','coop');arcNext(A,RI(5,9));return 'Tu ouvres tes livres de comptes. Garnier apprécie… et note tout.'}},
    {l:'🔥 Faire disparaître des documents',sub:'Zone grise',f:()=>{mod({heat:8});cMem('cop','Il enquête sur toi','enquete');arcNext(A,RI(5,9));if(Math.random()<0.5){d.ev=Math.max(0,d.ev-1);return 'La broyeuse a tourné toute la nuit. Il ne reste rien. Normalement.'}d.obst=1;return 'Ta broyeuse s’est enrayée au pire moment. Et ton assistante a tout vu.'}},
    {l:'📞 Appeler un ami bien placé',sub:'Il te faut des relations',dis:!((S.pol&&S.pol.inf>=10)||(S.allies||[]).length||cHas('marchal','don')),f:()=>{cMem('cop','Il enquête sur toi','enquete');arcNext(A,RI(5,9));if(Math.random()<0.6){d.prep+=2;return 'Un coup de fil, et le dossier passe soudain en bas de la pile.'}d.ev+=1;mod({heat:5});return 'Ton « ami » a raccroché. Et il a parlé. Mauvais calcul.'}}])},
   A=>{const d=A.d,cop=cN('cop');const pre=()=>{if(d.obst&&!d.obstF){d.ev+=2;d.obstF=1}if(d.real&&!d.realF){d.ev+=1;d.realF=1}};return arcM(A,1,'Perquisition à l’aube',`<p>6 h du matin. On sonne. ${cop} et quatre enquêteurs embarquent ordinateurs, téléphones et classeurs. Ta voisine filme tout depuis son balcon.</p>${d.obst?'<p class="warn">Ils retrouvent les documents que tu croyais avoir détruits…</p>':''}`,[
    {l:'😇 Rester calme et coopérant',f:()=>{pre();cRel('cop',8);d.prep+=1;mod({rep:-2});arcNext(A,RI(4,8));return 'Tu offres même des croissants. Garnier hoche la tête : « Ça change. »'}},
    {l:'📸 Crier à l’injustice devant les caméras',f:()=>{pre();if(!d.real){mod({rep:5});arcNext(A,RI(4,8));return 'Comme tu n’as rien à te reprocher, ça passe bien : tu fais la une en victime.'}mod({rep:-4});d.prep-=1;arcNext(A,RI(4,8));return 'Tu cries au complot en peignoir. La vidéo fait deux millions de vues.'}},
    {l:'☕ Proposer un café aux enquêteurs',f:()=>{pre();cRel('cop',12);d.prep+=1;cMem('cop','Tu lui as offert un café pendant la perquisition','cafe');arcNext(A,RI(4,8));return 'Garnier accepte. En partant, il glisse : « Rien de personnel. »'}}])},
   A=>{const d=A.d,cop=cN('cop'),p=clamp(0.3+S.skill/150+d.law*0.1,0.2,0.9);return arcM(A,2,'L’interrogatoire',`<p>Salle grise, néons qui grésillent. ${cop} pose un dossier épais devant toi. « Expliquez-moi ces virements. »</p>${d.law?'<p>Ton avocat te souffle : « Pas un mot de trop. »</p>':''}`,[
    {l:'🧠 Tout expliquer, chiffres à l’appui',sub:`${Math.round(p*100)} % de chances (selon ta compétence)`,f:()=>{arcNext(A,RI(6,10));if(Math.random()<p){d.prep+=2;return 'Tu déroules chaque virement avec précision. Garnier range son stylo.'}d.ev+=1;return 'Tu t’emmêles dans tes propres chiffres. Garnier sourit pour la première fois.'}},
    {l:'🤐 Garder le silence',f:()=>{d.prep+=d.law?1:0;arcNext(A,RI(6,10));return 'C’est ton droit. Garnier soupire et referme le dossier.'}},
    {l:'🎭 Jouer l’innocent outré',f:()=>{arcNext(A,RI(6,10));if(Math.random()<0.5){d.prep+=1;return 'Ton indignation sonne juste. Le doute s’installe.'}d.ev+=1;return 'Personne ne s’indigne aussi bien sans avoir répété.'}},
    {l:'🐍 Charger quelqu’un d’autre',sub:'Zone grise',f:()=>{d.prep+=2;mod({heat:5});const n=personName('fr');stEnemy(n,'tu l’as accusé pendant ton interrogatoire',70);arcNext(A,RI(6,10));return `Tu charges ${n}, ton ancien associé. Ça marche… mais il le saura.`}}])},
   A=>{const d=A.d;if(d.sc==null)d.sc=d.prep+d.law-d.ev-(d.real?2:0)+RI(-1,1);const fine=stFine(),cop=cN('cop');
    if(d.sc>=3)return arcM(A,3,'Le verdict',`<p><b>Non-lieu.</b> Le dossier est classé sans suite. ${cop} te serre la main : « Bonne continuation. »</p>`,[{l:'🍾 Fêter ça',f:()=>{mod({heat:-25,rep:3,happy:6});cRel('cop',5);arcEnd(A,'Non-lieu',true);if(!d.real){ST().hint=1;return 'Mais une question te trotte dans la tête : qui a envoyé ce signalement anonyme ? Quelqu’un t’en veut.'}return 'Tu as eu chaud. Très chaud.'}}]);
    if(d.sc>=0)return arcM(A,3,'Le verdict',`<p><b>Amende de ${fmt(fine)}.</b> Pas de prison, mais une tache sur ton CV.</p>`,[
     {l:'💸 Payer et tourner la page',f:()=>{S.cash-=fine;mod({rep:-5,heat:-10});arcEnd(A,`Amende de ${fmt(fine)}`,false);return 'Tu paies. Le juge n’a même pas levé les yeux.'}},
     {l:'⚖️ Faire appel',sub:'50 000 € · une chance sur deux',f:()=>{S.cash-=50000;if(Math.random()<0.5){mod({heat:-10,rep:2});arcEnd(A,'Relaxé en appel',true);return 'La cour d’appel te relaxe. Victoire totale.'}S.cash-=Math.round(fine*1.5);mod({rep:-6});arcEnd(A,'Amende alourdie en appel',false);return 'La cour d’appel alourdit l’amende. Aïe.'}}]);
    return arcM(A,3,'Le verdict',`<p><b>Condamnation avec sursis</b> et ${fmt(fine*3)} d’amende. Les journaux s’en donnent à cœur joie.</p>${S.bank?'<p class="warn">Ton conseil d’administration est furieux.</p>':''}`,[
     {l:'😔 Encaisser',f:()=>{S.cash-=fine*3;mod({rep:-15,heat:-5});stBrd(-25);arcEnd(A,'Condamnation avec sursis',false);return 'Tu fais profil bas. Il faudra des années pour redorer ton image.'}},
     {l:'⚖️ Faire appel',sub:'100 000 €',f:()=>{S.cash-=100000;if(Math.random()<0.45){S.cash-=fine;mod({rep:-5});arcEnd(A,'Peine réduite en appel',false);return 'En appel, la peine est réduite à une simple amende.'}S.cash-=fine*3;mod({rep:-18});stBrd(-25);arcEnd(A,'Condamnation confirmée',false);return 'Condamnation confirmée. Rien ne va plus.'}}])}]},
 // 📰 SCANDALE MÉDIATIQUE
 scandale:{can:()=>S.rep>=45||netWorth()>=1e6||!!S.bank,w:()=>1+S.rep/60+(ST().hintS?1.5:0),
  start:()=>{const L=[];if(S.bank)L.push('frais','salarie');if((S.assets||[]).length||netWorth()>=5e6)L.push('vie');if(S.heat>=20)L.push('passe');if(!L.length)L.push('vie');ST().hintS=0;return {topic:pick(L),res:0,buzz:0,bribe:0,win:0}},
  ep:[A=>{const d=A.d,j=cN('journo');const lab={frais:`les frais cachés de ${stBk()}`,salarie:`le management chez ${stBk()}`,vie:'ton train de vie',passe:'ton passé'}[d.topic];return arcM(A,0,`${j} a des questions`,`<p>${j}, journaliste d’investigation à L’Écho libre, prépare une enquête sur <b>${lab}</b>. Elle veut ton interview avant jeudi.</p><p class="muted">Elle a déjà fait tomber un ministre et deux patrons du CAC 40.</p>`,[
    {l:'🎙️ Accepter l’interview',sub:`${Math.round(stOdds(0.35)*100)} % de chances de bien t’en sortir`,f:()=>{cMem('journo','Elle a enquêté sur toi','enquete');arcNext(A,RI(4,7));if(Math.random()<stOdds(0.35)){d.res+=2;return 'Calme, précis, charmant : elle est obligée de citer tes arguments.'}d.buzz+=1;return 'Tu t’es énervé sur une question. Elle a tout enregistré.'}},
    {l:'🚪 Refuser de répondre',f:()=>{d.buzz+=1;cMem('journo','Tu as refusé son interview','refus');arcNext(A,RI(4,7));return '« Contacté, il n’a pas souhaité répondre. » La phrase qui tue.'}},
    {l:'💶 Lui proposer une exclu… contre un angle plus doux',sub:'Zone grise',f:()=>{arcNext(A,RI(4,7));if(Math.random()<0.3){d.res+=3;cRel('journo',-5);return 'Elle accepte de « nuancer ». Tu ne sais pas si tu dois être soulagé.'}d.buzz+=3;d.bribe=1;mod({heat:6});cRel('journo',-20);cMem('journo','Tu as tenté de l’acheter','achat');return 'Elle a tout enregistré. Nouveau titre en préparation : « Il a tenté d’acheter notre silence ».'}},
    {l:'⚖️ Menacer d’un procès en diffamation',sub:'50 000 € d’avocats',f:()=>{S.cash-=50000;cMem('journo','Tu l’as menacée d’un procès','menace');if(Math.random()<0.5){d.res+=1;arcNext(A,RI(10,14));return 'L’article est repoussé : son rédacteur en chef veut tout revérifier.'}d.buzz+=1;arcNext(A,RI(4,7));return '« Procédure bâillon » : ta menace devient elle-même un article.'}}])},
   A=>{const d=A.d,nm=esc(S.name||'Toi');const head=d.bribe?`« ${nm} a tenté d’acheter notre silence »`:{frais:`« ${stBk()} : ces frais qui plument les clients »`,salarie:`« Burn-out et humiliations : bienvenue chez ${stBk()} »`,vie:`« Jet privé, yacht et caviar : la folle vie de ${nm} »`,passe:`« Les zones d’ombre de ${nm} »`}[d.topic];
    const hit=clamp(4+3*d.buzz-2*d.res,0,18);const pre=()=>{mod({rep:-hit});stBrd(-Math.round(hit/2));if(d.topic==='frais')stCl(-0.02)};
    return arcM(A,1,'L’article tombe',`<p>L’article tombe à 6 h du matin : <b>${head}</b></p><p>${hit>=10?'C’est un carton : repris partout, en une des sites d’info.':hit>=5?'Ça circule pas mal sur les réseaux.':'Finalement, l’article est plutôt équilibré.'}</p>`,[
    {l:'✍️ Exiger un droit de réponse',f:()=>{pre();mod({rep:3});d.res+=1;arcNext(A,RI(3,6));return 'Ta réponse est publiée en bas de page. Petite police, mais publiée.'}},
    {l:'📱 Contre-attaquer sur les réseaux',sub:'Une chance sur deux',f:()=>{pre();arcNext(A,RI(3,6));if(Math.random()<0.5){mod({rep:4});d.buzz=Math.max(0,d.buzz-1);if(S.soc)S.soc.f=Math.round(S.soc.f*1.2);return 'Ton thread devient viral. Le vent tourne.'}mod({rep:-4});d.buzz+=1;return 'Effet Streisand : tout le monde va lire l’article grâce à toi.'}},
    {l:'🐢 Faire le dos rond',f:()=>{pre();arcNext(A,RI(3,6));return 'Tu ne dis rien. Ça finira bien par passer… non ?'}}])},
   A=>{const d=A.d,j=cN('journo'),p=clamp(0.3+S.skill/200+d.res*0.08-d.buzz*0.08,0.1,0.85);return arcM(A,2,'Invité sur le plateau',`<p>« Le Grand Plateau », l’émission la plus regardée du dimanche soir, t’invite à débattre en direct face à ${j}.</p>`,[
    {l:'🎤 Accepter le débat',sub:`${Math.round(p*100)} % de chances de t’en sortir`,f:()=>{arcNext(A,RI(4,8));if(Math.random()<p){mod({rep:10});d.win=1;return 'Tu retournes le plateau : chiffres, humour, humilité. Même Élise sourit.'}mod({rep:-10});d.win=-1;return 'Tu t’emportes en direct. La séquence tourne en boucle pendant une semaine.'}},
    {l:'🙅 Décliner',f:()=>{mod({rep:-2});arcNext(A,RI(4,8));return 'Le plateau débat sans toi. Une chaise vide avec ton nom dessus. Classe.'}},
    {l:'👔 Envoyer ton avocat à ta place',sub:'20 000 €',f:()=>{S.cash-=20000;mod({rep:-1});arcNext(A,RI(4,8));return 'Ton avocat parle 40 minutes de jurisprudence. Le public zappe.'}}])},
   A=>{const d=A.d,j=cN('journo'),good=d.win===1||(d.res>=3&&d.buzz<=1),bad=d.win===-1||d.buzz>=3;
    return arcM(A,3,'Épilogue',good?`<p>L’affaire se dégonfle. ${j} t’envoie un message : « Respect. On se reverra. »</p>`:bad?'<p>L’affaire te colle à la peau. Des mois plus tard, on t’en parle encore dans les dîners.</p>':`<p>L’affaire retombe doucement. Tu as appris à te méfier des journalistes… et ${j} a appris des choses sur toi.</p>`,[
    {l:good?'😌 Tourner la page':bad?'😔 Encaisser':'🤷 Passer à autre chose',f:()=>{if(good){mod({rep:5});cRel('journo',15);cMem('journo','Tu lui as tenu tête avec classe','respect');arcEnd(A,'Tu t’en sors grandi',true);return 'Ta cote remonte. Ce qui ne tue pas…'}if(bad){mod({rep:-5});cRel('journo',-10);cMem('journo','Elle t’a fait tomber','scoop');arcEnd(A,'Réputation abîmée',false);return 'Il va falloir du temps pour faire oublier tout ça.'}cRel('journo',3);arcEnd(A,'Affaire classée',true);return 'On passe à autre chose.'}}])}]},
 // ⚔️ GUERRE CONTRE KEVIN
 kevin:{can:()=>!!S.chars.rival&&(!!S.bank||stJobLvl()>=3||netWorth()>=5e5)&&S.week>=52,w:()=>1.2,
  start:()=>({firm:`${String(S.chars.rival.n).split(' ').slice(-1)[0]} Capital`,power:1,won:0,intel:0,def:0,truce:0}),
  ep:[A=>{const d=A.d,k=cN('rival');return arcM(A,0,`Le retour de ${k}`,`<p>${k} a lancé <b>${esc(d.firm)}</b>, une néobanque qui vient de lever 200 millions. Dans la presse éco, il fanfaronne : « ${esc(stFirst())} ? Un dinosaure. Je vais le détrôner. »</p>`,[
    {l:'😏 L’ignorer royalement',f:()=>{d.power+=1;mod({happy:-2});cMem('rival','Il t’a déclaré la guerre','guerre');arcNext(A,RI(5,9));return 'Tu fais comme si de rien n’était. Lui continue de parler de toi. Beaucoup.'}},
    {l:'📣 Lui répondre publiquement',sub:'Une chance sur deux',f:()=>{cMem('rival','Il t’a déclaré la guerre','guerre');arcNext(A,RI(5,9));if(Math.random()<0.5){mod({rep:4});d.power=Math.max(0,d.power-1);return 'Ta réponse est parfaite : « Les dinosaures ont régné 165 millions d’années. »'}mod({rep:-3});return 'Ta réponse sent la jalousie. Les commentaires sont cruels.'}},
    {l:'🍷 L’inviter à dîner pour une trêve',f:()=>{cRel('rival',10);cMem('rival','Tu as tenté une trêve autour d’un dîner','diner');arcNext(A,RI(5,9));if(Math.random()<0.35){d.truce=1;return 'Étonnamment, le dîner se passe bien. Il te propose une « trêve des confiseurs ».'}return 'Il vient, commande le vin le plus cher… et part sans payer.'}}])},
   A=>{const d=A.d,k=cN('rival'),cost=S.bank?200000:15000;return arcM(A,1,'Le débauchage',S.bank?`<p>${k} débauche ton meilleur directeur de ${stBk()} avec un salaire doublé et une trottinette de fonction.</p>`:`<p>${k} te pique ton plus gros client en lui promettant « une expérience bancaire disruptive ».</p>`,[
    {l:'💰 Faire une contre-offre',sub:fmt(cost),dis:S.cash<cost,f:()=>{S.cash-=cost;arcNext(A,RI(5,8));if(Math.random()<0.8){d.def+=1;d.intel+=1;return 'Il reste. Et il te raconte tout ce que Kevin lui a promis.'}d.power+=1;return 'Il prend ton argent… et part quand même.'}},
    {l:'👋 Laisser partir',f:()=>{d.power+=1;if(S.bank)stCl(-0.02);else mod({perf:-8});arcNext(A,RI(5,8));return `Ça fait mal. ${k} poste une photo avec ta recrue, tout sourire.`}},
    {l:`🕶️ Espionner ${esc(d.firm)}`,sub:'Zone grise',f:()=>{mod({heat:8});d.intel+=2;arcNext(A,RI(5,8));return `Ton « stagiaire » infiltré chez ${esc(d.firm)} te transmet leurs plans. Tu sais tout.`}}])},
   A=>{const d=A.d,k=cN('rival');return arcM(A,2,'Le coup bas',`<p>Une rumeur court : ${S.bank?stBk()+' serait au bord de la faillite':'tu serais ruiné'}. La source ? Un compte anonyme… qui aime tous les posts de ${k}.</p>`,[
    {l:'⚖️ Porter plainte',sub:'50 000 €',f:()=>{S.cash-=50000;arcNext(A,RI(5,9));if(Math.random()<0.45+d.intel*0.15){d.won+=1;return `L’enquête remonte jusqu’à lui. ${esc(d.firm)} doit publier un démenti humiliant.`}return 'Plainte classée. Il te nargue avec un émoji clown.'}},
    {l:'🔥 Rendre coup pour coup',sub:'Zone grise',f:()=>{mod({heat:6});arcNext(A,RI(5,9));if(Math.random()<0.55+d.intel*0.1){d.won+=1;return 'Tu fais fuiter le bug géant de son appli. Ses clients fuient en masse.'}mod({rep:-6});return 'Ta riposte est tracée jusqu’à toi. Tu passes pour le méchant.'}},
    {l:'🛡️ Rassurer tout le monde',f:()=>{mod({rep:3});d.def+=1;stBC(-100000);arcNext(A,RI(5,9));return 'Communication de crise impeccable. Personne ne bouge.'}},
    {l:`💸 Racheter ${esc(d.firm)}`,sub:'25 M€',dis:S.cash<25e6,f:()=>{S.cash-=25e6;mod({rep:6});cRel('rival',-20);cMem('rival','Tu as racheté sa boîte : il fait les photocopies','ecrase');stKevinHate(30);arcEnd(A,'Tu as racheté la boîte de Kevin',true);return 'Tu rachètes sa boîte. Kevin devient… ton employé. Il fait les photocopies.'}}])},
   A=>{const d=A.d,k=cN('rival');if(d.sc==null)d.sc=d.won*2+d.intel+d.def-d.power+(d.truce?1:0)+RI(-1,1);return arcM(A,3,'Le face-à-face',`<p>${k} t’attend sur un rooftop, verre à la main. « Bon. On arrête de se battre, ou on finit le travail ? »</p>`,[
    {l:'⚔️ Finir le travail',f:()=>{if(d.sc>=2){mod({rep:8});cRel('rival',-20);cMem('rival','Tu l’as écrasé','ecrase');stKevinHate(30);arcEnd(A,'Kevin écrasé',true);return `Tu sors ton dossier. Il pâlit. Une semaine plus tard, ${esc(d.firm)} dépose le bilan et Kevin part élever des chèvres dans le Larzac.`}mod({rep:-8});if(S.bank)stCl(-0.03);else mod({perf:-10});cMem('rival','Il t’a battu','battu');stKevinHate(70);arcEnd(A,'Défaite face à Kevin',false);return 'Il avait un coup d’avance. Tu repars humilié, et il le raconte à tout le monde.'}},
    {l:'🤝 Proposer une alliance',f:()=>{if(cR('rival')>=45||d.truce||d.sc>=1){if(!(S.allies||[]).some(a=>a.n===S.chars.rival.n))S.allies.push({n:S.chars.rival.n,why:'ton ancien rival, devenu allié'});cRel('rival',25);cMem('rival','Vous avez fait alliance','allie');stKevinHate(0);arcEnd(A,'Alliance avec Kevin',true);return 'Poignée de main historique. Les médias titrent « La paix des braves ».'}cRel('rival',-5);stKevinHate(70);arcEnd(A,'Kevin refuse la paix',false);return '« Une alliance ? Avec toi ? » Il éclate de rire. La guerre continuera, à petit feu.'}},
    {l:'🏳️ Enterrer la hache de guerre',f:()=>{cRel('rival',8);stKevinHate(35);arcEnd(A,'Paix fragile avec Kevin',true);return 'Vous trinquez sans conviction. Chacun retourne à ses affaires. Pour l’instant.'}}])}]},
 // 💔 L'HÉRITAGE EMPOISONNÉ (trahison & famille)
 heritage:{can:()=>S.week>=52&&!!S.family,w:()=>0.9,
  start:()=>({pot:[0,300000,600000,1500000,3000000,6000000][stP()],twist:pick(['perroquet','veuve','dylan']),claim:0,fair:0,clue:0,conf:0}),
  ep:[A=>{const d=A.d;return arcM(A,0,'Tonton Gérard nous a quittés',`<p>Ton grand-oncle Gérard ${esc(stSur())}, l’excentrique de la famille, est mort à 94 ans… en faisant du jet-ski en Corse.</p><p>Le notaire convoque toute la famille : il y a <b>${fmt(d.pot)}</b>, une maison en Bretagne et un perroquet qui parle.</p>`,[
    {l:'🕊️ Y aller avec respect',f:()=>{d.fair+=1;mod({happy:-3});arcNext(A,RI(3,6));return 'Tu poses une main sur l’épaule de ta tante. Elle s’en souviendra.'}},
    {l:'🦈 Venir avec ton avocat',sub:'30 000 €',f:()=>{S.cash-=30000;d.claim+=1;d.conf+=1;arcNext(A,RI(3,6));return 'Ta famille te regarde arriver avec ton avocat. Ambiance glaciale.'}},
    {l:'📧 Envoyer un mail au notaire',f:()=>{arcNext(A,RI(3,6));return 'Le notaire te répond « bien noté ». Il a l’air vexé.'}}])},
   A=>{const d=A.d;const heir={perroquet:'à Bijou, son perroquet',veuve:'à Svetlana, sa jeune épouse de 26 ans rencontrée il y a trois mois',dylan:`à ton cousin ${cN('dylan')}`}[d.twist];return arcM(A,1,'La lecture du testament',`<p>Coup de théâtre chez le notaire : Gérard lègue <b>tout</b> ${heir}. Ta famille hurle, ta tante s’évanouit, le perroquet crie « ESCROCS ! ».</p>`,[
    {l:'⚖️ Contester le testament',sub:'80 000 €',dis:S.cash<80000,f:()=>{S.cash-=80000;d.claim+=2;d.conf+=1;arcNext(A,RI(5,8));return 'Ton avocat flaire l’affaire : « Ce testament sent le faux à plein nez. »'}},
    {l:'🤝 Proposer un partage à l’amiable',f:()=>{d.claim+=1;d.fair+=1;arcNext(A,RI(5,8));return 'Tu proposes de tout partager équitablement. Ta tante t’embrasse.'}},
    {l:'🕵️ Enquêter discrètement',sub:'15 000 € de détective',f:()=>{S.cash-=15000;d.clue=1;arcNext(A,RI(5,8));return 'Ton détective note un détail : la signature de Gérard est… bizarrement penchée.'}},
    {l:'🙏 Respecter ses dernières volontés',f:()=>{mod({rep:2,happy:3});if(d.twist==='dylan'){cRel('dylan',10);cMem('dylan','Tu l’as laissé hériter de tonton Gérard','heritier')}arcEnd(A,'Tu as respecté le testament',true);return d.twist==='perroquet'?'Tu repars avec le perroquet. Il s’appelle Bijou et il insulte les invités. Tu l’adores.':'Tu laisses filer l’héritage. Ta famille te trouve fou. Toi, tu te sens bien.'}}])},
   A=>{const d=A.d;const forger={perroquet:'la gouvernante',veuve:'Svetlana',dylan:cN('dylan')}[d.twist];return arcM(A,2,'Le second testament',`<p>En vidant le grenier, ta tante tombe sur une enveloppe jaunie : « Mon VRAI testament ». Datée d’une semaine avant sa mort.</p>${d.clue?`<p class="good">Ton détective confirme : le premier testament était un faux, fabriqué par ${forger}.</p>`:''}`,[
    {l:'📜 Le faire authentifier',f:()=>{arcNext(A,RI(4,8));if(d.clue||Math.random()<0.7){d.claim+=2;return 'Expertise formelle : c’est bien l’écriture de Gérard. Le premier testament est un faux !'}d.claim=Math.max(0,d.claim-1);return 'Rebondissement : ce « vrai » testament est AUSSI un faux. Cette famille est incroyable.'}},
    {l:'📢 Le lire devant toute la famille',f:()=>{arcNext(A,RI(4,8));if(Math.random()<0.5){d.fair+=1;d.claim+=1;return 'Émotion générale : Gérard demande que « personne ne se dispute ». C’est raté, mais l’intention y est.'}d.conf+=2;return 'La lecture tourne au pugilat. Ton cousin lance une bûche de Noël sur ton oncle.'}},
    {l:'🔥 Le brûler en douce',sub:'Si jamais il ne t’arrange pas…',f:()=>{mod({heat:4});d.claim+=1;d.conf+=1;arcNext(A,RI(4,8));return 'Tu le lis en cachette… puis le jettes au feu. Personne ne saura. Sauf le perroquet, qui t’a vu.'}}])},
   A=>{const d=A.d;if(d.gain==null){const share=clamp(d.claim*0.18+d.fair*0.08,0,0.75);d.gain=Math.round(d.pot*share)}const g=d.gain;
    return arcM(A,3,'L’héritage',`<p>Après des mois de bataille, le notaire tranche : ta part s’élève à <b>${fmt(g)}</b>${g>0?', plus la maison de Bretagne en indivision avec quatre cousins':''}.</p>${d.conf>=2?'<p class="warn">La famille est à couteaux tirés. Le prochain Noël s’annonce tendu.</p>':''}`,[
    {l:'📬 Récupérer ta part',f:()=>{S.cash+=g;if(d.conf>=2)mod({happy:-6});else mod({happy:4});if(d.twist==='dylan'&&(d.clue||d.claim>=2)){cRel('dylan',-30);cMem('dylan','Il a falsifié le testament de tonton Gérard','faussaire')}arcEnd(A,`Héritage : ${fmt(g)}`,g>0);return g>0?`+${fmt(g)}. Repose en paix, tonton Gérard. Et merci pour le jet-ski.`:'Tu repars les mains vides. Mais avec de sacrées anecdotes.'}}])}]},
 // 🕵️ L'ENNEMI CACHÉ : LE CORBEAU
 corbeau:{can:()=>S.week>=78&&(!!S.bank||netWorth()>=1e6||!!ST().hint),w:()=>ST().hint?3:1,
  start:()=>{const P=['rival','dylan','ex'];if(S.bank&&cMet('bras'))P.push('bras');if(cMet('vogt'))P.push('vogt');if(cMet('marchal'))P.push('marchal');if(S.chars.mentor&&S.chars.mentor.alive!==false)P.push('mentor');
   const sus=[];while(sus.length<4&&P.length){const i=Math.floor(Math.random()*P.length);sus.push(P.splice(i,1)[0])}sus.forEach(k=>cS(k));ST().hint=0;return {sus,cul:pick(sus),out:[],det:0,trap:0,ign:0}},
  ep:[A=>{const d=A.d;const sab=S.bank?'les données de milliers de clients de '+stBk()+' fuitent sur Internet':'une rumeur odieuse sur toi circule dans tout ton milieu';
    const pre=()=>{if(S.bank){stCl(-0.01);stBrd(-4)}else mod({rep:-3})};
    return arcM(A,0,'Le Corbeau',`<p>Une lettre anonyme, en lettres découpées dans des magazines : <b>« JE SAIS TOUT. TU VAS TOUT PERDRE. — LE CORBEAU »</b>.</p><p>Le lendemain, ${sab}.</p><p>Quatre personnes avaient les moyens et une raison de t’en vouloir :</p>${stSusList(d)}`,[
    {l:'🕵️ Engager un détective privé',sub:'80 000 € · l’enquête ira deux fois plus vite',dis:S.cash<80000,f:()=>{pre();S.cash-=80000;d.det=1;arcNext(A,RI(4,7));return 'Le détective Lucien Pichon, ex-agent secret, accepte. « Je trouve toujours. Parfois trop. »'}},
    {l:'🔍 Mener l’enquête toi-même',f:()=>{pre();mod({stress:8});arcNext(A,RI(4,7));return 'Tu ressors tes vieux romans policiers et tu achètes un tableau en liège avec de la ficelle rouge.'}},
    {l:'🙈 Ignorer les menaces',f:()=>{pre();d.ign=1;arcNext(A,RI(4,7));return 'Tu jettes la lettre. Le Corbeau, lui, ne t’oubliera pas.'}}])},
   A=>{const d=A.d;if(!d.c1)d.c1=stClue(d,d.det?2:1);const mult=d.ign?2:1;const pre=()=>{if(S.bank)stBC(-150000*mult);else S.cash-=10000*mult;mod({stress:4})};
    return arcM(A,1,'Le Corbeau frappe encore',`<p>${S.bank?`Un faux ordre de virement vide ${fmt(150000*mult)} des caisses de ${stBk()}.`:`Tes comptes sont piratés : ${fmt(10000*mult)} envolés.`} Une nouvelle lettre : « CE N’EST QUE LE DÉBUT. »</p><p class="good">${d.c1}</p>${stSusList(d)}`,[
    {l:'🪤 Tendre un piège',f:()=>{pre();d.trap=1;arcNext(A,RI(4,7));return 'Tu glisses une fausse info différente à chaque suspect. Il n’y a plus qu’à attendre qu’elle fuite.'}},
    {l:'💶 Payer le détective pour creuser',sub:'40 000 €',dis:!d.det||S.cash<40000,f:()=>{pre();S.cash-=40000;d.det=2;arcNext(A,RI(4,7));return 'Il promet un nom d’ici le mois prochain. « Ou deux. »'}},
    {l:'📋 Continuer l’enquête',f:()=>{pre();arcNext(A,RI(4,7));return 'Tu épingles une nouvelle photo sur ton tableau en liège.'}}])},
   A=>{const d=A.d;if(!d.c2){d.c2=stClue(d,d.det>=2?2:1);d.trapHit=d.trap&&Math.random()<0.7?1:0}
    return arcM(A,2,'Un indice décisif',`<p class="good">${d.c2}</p>${d.trap?(d.trapHit?`<p class="good">🪤 Ton piège a fonctionné : la fausse info que tu avais donnée à ${cH(d.cul)} vient de fuiter dans la presse !</p>`:'<p class="muted">🪤 Ton piège n’a rien donné. Le Corbeau est prudent.</p>'):''}${stSusList(d)}`,[
    {l:'➡️ Préparer l’accusation',f:()=>{arcNext(A,RI(3,5));return 'Tu relis tes notes jusqu’à 3 h du matin.'}}])},
   A=>{const d=A.d,rem=d.sus.filter(k=>!d.out.includes(k));return arcM(A,3,'L’accusation',`<p>Tout est prêt. Il reste ${rem.length} suspect${rem.length>1?'s':''}. Qui est le Corbeau ?</p>${d.trapHit?`<p class="muted">Rappel : ton piège désigne ${cH(d.cul)}.</p>`:''}`,rem.map(k=>({l:`👉 Accuser ${cE(k)} ${cN(k)}`,f:()=>stAccuse(A,k)})))}]}
};
const STMOT={rival:'Jaloux depuis toujours, il voulait te voir tomber',dylan:'Vexé que tu ne crois jamais en ses idées, il a voulu te prouver qu’il était le plus malin',ex:'Jamais remis de votre rupture',bras:'Il voulait ta place, et il était prêt à tout',vogt:'Tu en savais trop sur ses montages',marchal:'Elle avait besoin d’un bouc émissaire pour ses propres affaires',mentor:'Déçu de ce que tu es devenu, il voulait te « remettre dans le droit chemin »'};
function stSusList(d){return d.sus.map(k=>`<div class="log">${d.out.includes(k)?'✖️':'❓'} ${cE(k)} ${cN(k)} <span class="muted">· ${CAST[k].r}</span>${d.out.includes(k)?' <span class="muted">(innocenté)</span>':''}</div>`).join('')}
function stClue(d,n){const inn=d.sus.filter(k=>k!==d.cul&&!d.out.includes(k));const al=['était à un mariage à Biarritz','était en garde à vue pour excès de vitesse','passait en direct à la télé','était en croisière aux Baléares','était à l’hôpital pour une appendicite','dînait avec trois témoins'];const L=[];
 for(let i=0;i<n&&inn.length;i++){const k=inn.splice(Math.floor(Math.random()*inn.length),1)[0];d.out.push(k);L.push(`🔎 ${cH(k)} ${pick(al)} le jour du sabotage : alibi en béton.`)}return L.join('<br>')||'🔎 Aucun nouvel indice ce mois-ci.'}
function stAccuse(A,k){const d=A.d;if(k===d.cul){mod({rep:8,heat:-10,happy:10});stat('corbeau');cRel(k,-50);cMem(k,'C’était le Corbeau','corbeau');stEnemy(cS(k).n,'démasqué en Corbeau',85);arcEnd(A,`Corbeau démasqué : ${cS(k).n}`,true);
  return `C’était bien ${cH(k)} ! ${STMOT[k]||''}. ${cN('cop')} l’embarque devant tout le monde.${k==='mentor'?' Tu n’en reviens pas. Ton propre mentor.':''}`}
 S.cash-=stFine();mod({rep:-8});cRel(k,-30);cMem(k,'Tu l’as accusé à tort d’être le Corbeau','accuse');arcEnd(A,'Mauvaise accusation',false);
 return `${cH(k)} est innocent… Humiliation publique et ${fmt(stFine())} de dommages et intérêts. Le vrai Corbeau, ${cH(d.cul)}, frappe une dernière fois avant de disparaître.`}
// ---------- LE RÉALISATEUR : un épisode, un nouvel arc ou une visite (dans le créneau du gros événement du mois) ----------
function storyBeat(){if(!S||S.over||S.prison>0)return null;const T=ST();
 const due=Object.values(T.arcs).filter(a=>!a.end&&a.w<=S.week).sort((a,b)=>a.w-b.w)[0];
 if(due){try{const m=ARC_DEF[due.k].ep[due.st](due);if(m)return m}catch(e){console.error(e);due.end=1}}
 const active=Object.values(T.arcs).some(a=>!a.end);
 if(!active&&S.week>=26&&S.week>=T.cool&&Math.random()<0.3){const C=Object.keys(ARC_DEF).filter(k=>{const A=T.arcs[k];if(A&&A.end&&(k==='heritage'||S.week-A.endW<156))return false;try{return ARC_DEF[k].can()}catch(e){return false}});
  if(C.length){let tot=0;const W=C.map(k=>{const w=Math.max(0.1,ARC_DEF[k].w());tot+=w;return w});let r=Math.random()*tot,k=C[0];for(let i=0;i<C.length;i++){r-=W[i];if(r<=0){k=C[i];break}}
   const A={k,st:0,w:S.week,d:ARC_DEF[k].start(),t0:S.week};T.arcs[k]=A;stat('arcStart');return ARC_DEF[k].ep[0](A)}}
 if(Math.random()<0.4)return castVisit();return null}
// ---------- MISSIONS DU MOIS ----------
const MIS=[
 {k:'nw',e:'📈',c:()=>netWorth()>=10000,l:()=>'Faire grimper ton patrimoine de 2 %',ok:s=>netWorth()>=s.nw*1.02,p:s=>`${pc(netWorth()/s.nw-1,1)} sur 2 %`},
 {k:'clients',e:'🏦',c:()=>!!S.bank&&!S.bank.ceo,goal:()=>Math.max(100,Math.round(S.bank.clients*0.03)),l:g=>`Gagner ${nb(g)} nouveaux clients`,ok:(s,g)=>!!S.bank&&S.bank.clients-s.clients>=g,p:(s,g)=>S.bank?`${nb(Math.max(0,S.bank.clients-s.clients))} / ${nb(g)}`:''},
 {k:'units',e:'🏢',c:()=>!!S.bank&&!S.bank.ceo,l:()=>'Ouvrir 3 nouvelles unités dans ta banque',ok:s=>stUnits()>=s.units+3,p:s=>`${Math.max(0,stUnits()-s.units)} / 3`},
 {k:'zen',e:'😌',c:()=>S.stress>=30,l:()=>'Faire baisser ton stress de 10 points',ok:s=>S.stress<=s.stress-10,p:s=>`${Math.round(s.stress-S.stress)} / 10`},
 {k:'rep',e:'⭐',c:()=>true,l:()=>'Gagner 4 points de réputation',ok:s=>S.rep>=s.rep+4,p:s=>`${Math.max(0,Math.round(S.rep-s.rep))} / 4`},
 {k:'clean',e:'🧼',c:()=>S.heat>=15,l:()=>'Faire baisser tes soupçons de 8 points',ok:s=>S.heat<=s.heat-8,p:s=>`${Math.max(0,Math.round(s.heat-S.heat))} / 8`},
 {k:'sport',e:'🏃',c:()=>!S.prison,l:()=>'Faire du sport 2 fois',ok:s=>misU(s,['sport','muscu','course','coach'])>=2,p:s=>`${misU(s,['sport','muscu','course','coach'])} / 2`},
 {k:'love',e:'❤️',c:()=>!!S.partner,l:()=>`Passer 2 soirées avec ${esc(S.partner.n)}`,ok:s=>misU(s,['couple'])>=2,p:s=>`${misU(s,['couple'])} / 2`},
 {k:'date',e:'💘',c:()=>!S.partner&&!S.prison,l:()=>'Aller à un rendez-vous galant',ok:s=>misU(s,['dating'])>=1,p:s=>`${misU(s,['dating'])} / 1`},
 {k:'net',e:'🤝',c:()=>!!S.job,l:()=>'Réseauter 2 fois',ok:s=>misU(s,['network','contacts'])>=2,p:s=>`${misU(s,['network','contacts'])} / 2`},
 {k:'learn',e:'🧠',c:()=>true,l:()=>'Gagner 2 points de compétence',ok:s=>S.skill>=s.skill+2,p:s=>`${Math.max(0,Math.round(S.skill-s.skill))} / 2`},
 {k:'perf',e:'📊',c:()=>!!S.job&&S.perf<88,goal:()=>Math.min(95,Math.round(S.perf+8)),l:g=>`Monter ta perf au travail à ${g}`,ok:(s,g)=>S.perf>=g,p:(s,g)=>`${Math.round(S.perf)} / ${g}`},
 {k:'board',e:'🏛️',c:()=>!!S.bank&&!!S.bank.brd&&!S.bank.ceo&&S.bank.brd.conf<95,l:()=>'Gagner 5 points de confiance du conseil',ok:s=>!!(S.bank&&S.bank.brd)&&S.bank.brd.conf>=s.conf+5,p:s=>S.bank&&S.bank.brd?`${Math.max(0,Math.round(S.bank.brd.conf-s.conf))} / 5`:''},
 {k:'immo',e:'🏠',c:()=>S.cash>=60000&&stUnl('v_immo'),l:()=>'Acheter un bien immobilier',ok:s=>(S.props||[]).length>s.props,p:s=>`${Math.max(0,(S.props||[]).length-s.props)} / 1`},
 {k:'give',e:'🎁',c:()=>!!S.phil&&S.cash>=5000&&stUnl('e_phil'),l:()=>'Faire un don à une bonne cause',ok:s=>!!S.phil&&S.phil.given>s.given,p:s=>S.phil&&S.phil.given>s.given?'1 / 1':'0 / 1'},
 {k:'debt',e:'🧾',c:()=>stDebt()>0&&S.cash>0,l:()=>'Rembourser une partie de tes dettes',ok:s=>stDebt()<s.debt-1,p:s=>`${fmt(Math.max(0,s.debt-stDebt()))} remboursés`},
 {k:'health',e:'🩺',c:()=>S.health<80,l:()=>'Remonter ta santé de 5 points',ok:s=>S.health>=s.health+5,p:s=>`${Math.max(0,Math.round(S.health-s.health))} / 5`},
 {k:'happy',e:'😊',c:()=>S.happy<75,l:()=>'Remonter ton humeur de 8 points',ok:s=>S.happy>=s.happy+8,p:s=>`${Math.max(0,Math.round(S.happy-s.happy))} / 8`},
 {k:'buzz',e:'📱',c:()=>!!S.soc&&S.soc.f>=100&&stUnl('e_soc'),l:()=>'Gagner 10 % d’abonnés',ok:s=>!!S.soc&&S.soc.f>=s.f*1.1,p:s=>S.soc?`${pc(S.soc.f/Math.max(1,s.f)-1,0)} / 10 %`:''}];
const MISK=Object.fromEntries(MIS.map(m=>[m.k,m]));
function misU(s,ids){const T=ST();return ids.reduce((n,id)=>n+((T.mu[id]||0)-((s.mu||{})[id]||0)),0)}
function misSnap(){const T=ST();return {nw:Math.max(1,netWorth()),clients:S.bank?S.bank.clients:0,units:stUnits(),stress:S.stress,rep:S.rep,heat:S.heat,skill:S.skill,perf:S.perf,health:S.health,happy:S.happy,props:(S.props||[]).length,debt:stDebt(),given:S.phil?S.phil.given:0,f:S.soc?S.soc.f:0,conf:S.bank&&S.bank.brd?S.bank.brd.conf:0,mu:{...T.mu}}}
function misRw(){const L=['cash','rep','skill','zen','hours'];if(S.bank&&S.bank.brd&&!S.bank.ceo)L.push('conf');return pick(L)}
function misRwL(r){return {cash:`+${fmt(stTier())}`,rep:'+3 réputation',skill:'+2 compétence',zen:'−10 stress, +5 humeur',hours:'+15 h le mois prochain',conf:'+5 confiance du conseil'}[r]||''}
function misGive(r){const T=ST();if(r==='cash'){S.cash+=stTier();S.inc=(S.inc||0)+stTier()}else if(r==='rep')mod({rep:3});else if(r==='skill')mod({skill:2});else if(r==='zen')mod({stress:-10,happy:5});else if(r==='hours')T.hb=15;else if(r==='conf')stBrd(5)}
function misNew(){const av=MIS.filter(m=>{try{return m.c()}catch(e){return false}}),out=[],used=[];while(out.length<3&&av.length){const m=av.splice(Math.floor(Math.random()*av.length),1)[0];let rw=misRw();for(let t=0;t<6&&used.includes(rw);t++)rw=misRw();used.push(rw);out.push({k:m.k,goal:m.goal?m.goal():null,rw})}return {w:S.week,offers:out,pick:null}}
function misEnsure(){const T=ST();if(!T.mis&&!S.over&&!(S.prison>0))T.mis=misNew();return T.mis}
function storyMonth(imp){const T=ST();T.hb=0;const M=T.mis;
 if(M&&M.pick!=null){const o=M.offers[M.pick],D=MISK[o.k];if(D){let ok=false;try{ok=D.ok(M.s0,o.goal)}catch(e){}
  if(ok){misGive(o.rw);stat('misOk');imp.push(`🎯 Mission réussie : ${D.e} ${D.l(o.goal)} → ${misRwL(o.rw)}`)}else imp.push(`🎯 Mission ratée : ${D.e} ${D.l(o.goal)}`)}}
 T.mu={};T.mis=S.prison>0?null:misNew()}
function misCard(){if(!S||S.over||S.prison>0)return '';const M=misEnsure();if(!M||!M.offers.length)return '';let h='<div class="card stc"><h3>🎯 Mission du mois</h3>';
 if(M.pick!=null){const o=M.offers[M.pick],D=MISK[o.k];if(!D)return '';let pr='';try{pr=D.p?D.p(M.s0,o.goal):''}catch(e){}
  h+=`<div class="log">⏳ ${D.e} <b>${D.l(o.goal)}</b><br><span class="muted">🎁 ${misRwL(o.rw)}${pr?` · ${pr}`:''} · résultat à la fin du mois</span></div>`}
 else h+='<p class="muted">Choisis ta mission pour ce mois-ci :</p>'+M.offers.map((o,i)=>{const D=MISK[o.k];return D?`<button class="stmis" onclick="doAct('misPick',${i})">${D.e} ${D.l(o.goal)}<small>🎁 ${misRwL(o.rw)}</small></button>`:''}).join('');
 return h+'</div>'}
function arcCard(){const T=ST();const a=Object.values(T.arcs).find(x=>!x.end);if(!a)return '';const D=ARCS[a.k];return `<div class="log">📖 Histoire en cours : <b>${D.e} ${D.n}</b> · épisode ${Math.min(4,a.st+1)}/4 bientôt</div>`}
function storyHome(){const a=arcCard();let h=misCard();if(a)h=h?h.replace(/<\/div>$/,a+'</div>'):`<div class="card stc">${a}</div>`;return h}
// ---------- RUBRIQUE « TON ENTOURAGE » (onglet Vie) ----------
function castSection(){const T=ST();const met=Object.keys(CAST).filter(k=>{const c=cS(k);return !!c&&!!c.met&&!(k==='mentor'&&c.alive===false)});const act=Object.values(T.arcs).filter(a=>!a.end);
 if(!met.length&&!act.length&&!T.hist.length)return '';
 return sec('v_cast','🎭 Ton entourage & tes histoires',()=>{let h='';
  act.forEach(a=>{const D=ARCS[a.k];h+=`<div class="log">📖 <b>${D.e} ${D.n}</b> · épisode ${Math.min(4,a.st+1)}/4 bientôt</div>`});
  h+=met.map(k=>{const c=cS(k),D=CAST[k],m=(c.mem||[])[0];return `<div class="stock">${faceP(c,44)}<div class="nm"><b>${D.e} ${esc(c.n)} ${relE(c.rel??50)}</b><small>${D.r}${m?` · ${m.y} : ${esc(m.t)}`:''}</small></div></div>`}).join('');
  if(T.hist.length)h+='<p class="muted" style="margin-top:8px">📚 Tes histoires passées</p>'+T.hist.slice(0,8).map(x=>`<div class="log">${x.good?'✅':'❌'} ${ARCS[x.k].e} ${ARCS[x.k].n} (${x.y}) : ${esc(x.res)}</div>`).join('');
  return h})}
const _vpStory=viePanel;viePanel=function(){return _vpStory()+castSection()};
// ---------- ANTI-RÉPÉTITION ----------
randomEvent=function(){const inP=S.prison>0;let el=EVENTS.filter(e=>{try{return (e.c.toString().includes('S.prison>0'))===inP&&e.c()}catch(x){return false}});if(!el.length)return;
 const seen=S.evSeen||{};const fresh=el.filter(e=>typeof e.t!=='string'||!(seen[stKey(e.t)]!=null&&S.week-seen[stKey(e.t)]<52));if(fresh.length)el=fresh;
 let tot=el.reduce((s,e)=>s+(e.w||1),0),r=Math.random()*tot,e=el[0];for(const x of el){r-=(x.w||1);if(r<=0){e=x;break}}
 const t=typeof e.t==='function'?e.t():e.t,x=typeof e.x==='function'?e.x():e.x;openModal({title:t,text:`<p>${x}</p>`,choices:e.ch.map(c=>({...c}))})};
const _bdStory=bankDecision;bankDecision=function(){let m=null;for(let i=0;i<6;i++){m=_bdStory();if(!m)return m;const w=(S.evSeen||{})[stKey(m.title)];if(w==null||S.week-w>=40)return m}return m};
// ---------- Compteurs d'actions du mois et heures bonus ----------
const _doActStory=doAct;doAct=function(id,arg){if(S&&!S.over){const T=ST();T.mu[id]=(T.mu[id]||0)+1}return _doActStory(id,arg)};
const _fhStory=freeHours;freeHours=function(){return _fhStory()+((S&&S.story&&S.story.hb)||0)};
// ---------- Styles ----------
(function(){const st=document.createElement('style');st.textContent=`
.stmis{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#2c3b31);background:var(--card2,rgba(255,255,255,.04));color:inherit;font:inherit;cursor:pointer}
.stmis small{display:block;opacity:.75;margin-top:2px}
.stc .log{margin-top:6px}`;document.head.appendChild(st)})();
function registerStoryActs(){
 ACT.misPick=function(i){const T=ST(),M=misEnsure();if(!M||M.pick!=null||!M.offers[i])return;M.pick=+i;M.s0=misSnap();const D=MISK[M.offers[i].k];return `🎯 Mission choisie : ${D.e} ${D.l(M.offers[i].goal)}`};FREE_ACTS.add('misPick');
 if(typeof ACH!=='undefined'&&!ACH.some(a=>a[0]==='arc1'))ACH.push(['arc1','📖 Feuilleton','Termine ton premier arc d’histoire',()=>S.stats.arcs>=1],['arc5','📚 Saga','Termine 5 arcs d’histoire',()=>S.stats.arcs>=5],['corbeau','🕵️ Démasqué !','Démasque le Corbeau',()=>S.stats.corbeau],['mis10','🎯 Mercenaire','Réussis 10 missions du mois',()=>S.stats.misOk>=10],['cast8','🎭 Carnet d’adresses','Rencontre 8 personnages récurrents',()=>Object.keys(CAST).filter(k=>cMet(k)).length>=8])}
