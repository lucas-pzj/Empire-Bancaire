// ================= ÉVÉNEMENTS =================
// Suites programmées (S.pend : {w, f, d})
const CHAIN={
 birth(){if(!S.partner&&!S.pregnant)return null;S.pregnant=false;const k=newKid(S,0,(S.looks+(S.partner?S.partner.looks:50))/2);S.kids.push(k);mod({happy:12,stress:6});stat('kids');addLog(`Naissance de ${k.n}.`);
  return {title:'👶 Naissance !',text:`<p>${k.n} est né(e) ! ${S.partner?`${S.partner.n} et toi êtes aux anges.`:''} Adieu les grasses matinées.</p>`,choices:[{l:'Trop mignon'}]}},
 detox(){S.addict={alcool:Math.max(0,S.addict.alcool-60),jeu:Math.max(0,S.addict.jeu-60),fete:Math.max(0,S.addict.fete-60)};mod({stress:-20,health:6,happy:5});stat('detox');
  return {title:'🏨 Fin de la cure',text:'<p>Six semaines de sevrage, de thérapie de groupe et de jus de céleri. Tu ressors transformé.</p>',choices:[{l:'Nouvelle vie'}]}},
 repay(d){if(Math.random()<0.7){S.cash+=d.a;return {title:'💶 Remboursement',text:`<p>${d.n} te rembourse les ${fmt(d.a)} prêtés. Comme promis !</p>`,choices:[{l:'Parfait'}]}}return {title:'💸 Toujours rien',text:`<p>${d.n} « a eu des imprévus ». Tu peux faire une croix sur tes ${fmt(d.a)}.</p>`,choices:[{l:'Soupir'}]}},
 startup(d){if(Math.random()<0.15){S.cash+=d.a*15;stat('startupWin');return {title:'🚀 Jackpot !',text:`<p>La startup de ${d.n} est rachetée par un géant américain ! Tes ${fmt(d.a)} deviennent <b>${fmt(d.a*15)}</b>.</p>`,choices:[{l:'Champagne !'}]}}
  return {title:'📉 Fin de l’aventure',text:`<p>La startup de ${d.n} coule. Tes ${fmt(d.a)} partent en fumée.</p>`,choices:[{l:'Dommage'}]}},
 article(){const J=S.chars.journo;if(J.handled){J.handled=false;return null}J.interest=Math.max(0,J.interest-30);mod({rep:-10,heat:8});pushNews(`Le Canard Financier publie une enquête explosive sur ${S.name}.`,'big');
  return {title:'📰 L’article est sorti',text:`<p>${J.n} publie son enquête dans <i>Le Canard Financier</i> : « ${S.name}, la face cachée d’un banquier ». Ton téléphone n’arrête pas de sonner.</p>`,choices:[{l:'Aïe'}]}},
 garnier(){const C=S.chars.cop;C.met=true;if(S.heat<30)return {title:'🕵️ Convocation annulée',text:`<p>Le ${C.n} annule ta convocation : « Pour l’instant, rien de concret. Pour l’instant. »</p>`,choices:[{l:'Ouf'}]};
  return {title:`🕵️ Garde à vue`,rt:'Garde à vue',text:`<p>Le ${C.n} t’interroge pendant 24 heures dans les locaux de la brigade financière. Il a un épais dossier sur toi.</p>`,choices:[
   {l:'Garder le silence',f:()=>{if(Math.random()<0.6){mod({stress:10});return 'Tu ne dis rien. Il te relâche, frustré : « On se reverra. »'}mod({heat:10,stress:15});return 'Ton silence l’agace. Il accélère l’enquête.'}},
   {l:'Balancer quelqu’un d’autre',f:()=>{mod({heat:-15,rep:-6});const r=rivalPick();r.cap*=0.97;pushNews(`Perquisition chez ${r.n} après des révélations anonymes.`);return `Tu lui donnes de quoi s’occuper chez ${r.n}. Il te laisse tranquille… pour l’instant.`}},
   {l:'Tenter de l’acheter',f:()=>{if(Math.random()<0.15){S.cash-=50000;mod({heat:-20});return 'Contre toute attente, il accepte 50 000 €. Même les incorruptibles ont des crédits à rembourser.'}mod({heat:25});return 'Erreur fatale : il ajoute « tentative de corruption » à ton dossier.'}}]}},
 opaOnYou(){const b=S.bank;if(!b||!b.listed)return null;const r=rivalPick();const price=b.own*bankValue()*1.5;
  return {title:'⚔️ OPA hostile !',rt:'OPA hostile',text:`<p>${r.n} lance une OPA hostile sur ${esc(b.name)} ! Ils proposent <b>${fmt(price)}</b> pour tes parts.</p>`,choices:[
   {l:'Accepter et encaisser',f:()=>{S.cash+=price;addLog(`${b.name} rachetée par ${r.n}.`);stat('soldBank');S.bank=null;r.cap+=price;mod({happy:5});return `Tu cèdes ta banque pour ${fmt(price)}. Fin d’une époque.`}},
   {l:'Résister (racheter des actions)',sub:`Coûte ${fmt(price*0.15)}`,dis:S.cash<price*0.15,f:()=>{S.cash-=price*0.15;b.own=Math.min(0.75,b.own+0.15);mod({rep:4});return `Tu rachètes massivement des actions. Ta part monte à ${Math.round(b.own*100)} %. L’OPA échoue !`}},
   {l:'Chercher un chevalier blanc',f:()=>{if(Math.random()<0.5){b.cash+=bankValue()*0.1;b.own*=0.85;return 'Un fonds ami entre au capital et bloque l’OPA. Ta part baisse un peu.'}b.own*=0.6;mod({rep:-5});return 'Le chevalier blanc te lâche. Tu gardes la banque mais perds beaucoup de parts.'}}]}}
};
function runPending(){const due=S.pend.filter(p=>p.w<=S.week);S.pend=S.pend.filter(p=>p.w>S.week);due.forEach(p=>{const m=CHAIN[p.f]&&CHAIN[p.f](p.d||{});if(m)openModal(m)})}

// Enquête judiciaire
function enqueteModal(){const h=S.heat,lawyer=Math.round(30000+Math.max(0,S.cash)*0.03);S.chars.cop.met=true;
 const verdict=(prot)=>{const pg=clamp(0.35+h/200-prot,0.05,0.95);
  if(Math.random()<pg){let fine=Math.max(0,S.cash)*0.3*(S.offshore?0.5:1)+h*2000;S.cash-=fine;const jail=h>=70?RI(8,20):h>=45?RI(2,8):0;
   mod({rep:-25,happy:-20});S.heat=10;stat('convicted');let t=`Coupable. Amende : <b>${fmt(fine)}</b>.`;
   if(jail){S.prison=jail*13;S.tab='work';if(S.job){S.job=null;S.loansBook=[]}if(S.bank){const p=S.bank.own*bankValue()*0.3;S.cash+=p;t+=` Ta banque t’est retirée (tu récupères ${fmt(p)}).`;S.bank=null}t+=` Et <b>${jail*3} mois de prison ferme</b>. 🔒`;stat('prison');addLog(`Condamné à ${jail*3} mois de prison.`)}
   else{if(S.job&&Math.random()<0.7){fire('Licencié suite à la condamnation.');t+=' Ton employeur te licencie.'}t+=' Pas de prison, ouf.'}
   return t}
  S.heat=Math.round(h*0.4);mod({rep:-5});stat('acquitted');return 'Relaxé faute de preuves ! Tu sors du tribunal sous les flashs, sourire aux lèvres.'};
 return {title:'⚖️ Procès au tribunal correctionnel',rt:'Verdict',text:`<p>Après des mois d’enquête du ${S.chars.cop.n}, tu es renvoyé devant le tribunal. Niveau de soupçons : <b>${Math.round(h)}</b>.</p>`,choices:[
  {l:`Prendre un ténor du barreau (${fmt(lawyer)})`,dis:S.cash<lawyer,f:()=>{S.cash-=lawyer;return verdict(0.3+(S.friends.some(f=>f.type==='Avocat')?0.1:0))}},
  {l:'Coopérer et balancer tes complices',sub:'Réduit le risque, détruit ta réputation',f:()=>{mod({rep:-12});return verdict(0.18)}},
  {l:'Nier en bloc',f:()=>verdict(0)},
  {l:'Fuir à Dubaï ✈️',sub:S.offshore||S.cash>500000?'Fin de partie : exil':'Il faut un compte offshore ou 500 k€',dis:!(S.offshore||S.cash>500000),f:()=>{endGame('exil');return null}}]}}
function burnoutModal(){stat('burnout');return {title:'🔥 Burn-out',text:'<p>Un matin, impossible de te lever. Ton corps dit stop.</p>',choices:[
 {l:'Prendre un arrêt maladie',f:()=>{mod({stress:-45,perf:-15,happy:5,health:5});return 'Trois mois de repos. Tu revis, mais ta carrière a pris un coup.'}},
 {l:'Serrer les dents et continuer',f:()=>{mod({health:-20,stress:-5});return 'Tu tiens à coups de Red Bull. Ton cœur fait des bruits bizarres.'}}]}}
function breakupModal(){const p=S.partner;return {title:'💔 Rupture',text:`<p>${p.n} en a marre de passer après ta carrière.</p>`,choices:[{l:'Encaisser',f:()=>{if(S.married)addEnemy(p.n,'ton ex, qui ne t’a jamais pardonné',55,25);let t=`${p.n} fait ses valises.`;if(S.married&&S.cash>0){const c=S.cash*0.4;S.cash-=c;t+=` Le divorce te coûte ${fmt(c)}.`}S.partner=null;S.married=false;S.pregnant=false;S.pend=S.pend.filter(x=>x.f!=='birth');mod({happy:-20,stress:10});return t}}]}}

// Vieillissement de la famille (appelé chaque semaine)
function familyWeek(imp){const fam=S.family;
 fam.parents.concat(fam.sibs).forEach(p=>{if(!p.alive)return;const a=ageOf(p.bornW);p.rel=clamp(p.rel-0.05);
  if(a>=70&&Math.random()<Math.pow((a-65)/30,2)*0.01){p.alive=false;let t=`⚰️ ${p.role==='Père'?'Ton père':p.role==='Mère'?'Ta mère':'Ton '+p.role.toLowerCase()} ${p.n} est décédé(e) à ${a} ans.`;mod({happy:-15,stress:8});
   if(p.wealth>0){const alive=fam.parents.filter(x=>x.alive);const share=alive.length?p.wealth*0.3:p.wealth*(1/(1+fam.sibs.length))*0.8;if(alive.length){alive[0].wealth+=p.wealth*0.7}S.cash+=share;S.inc+=0;t+=` Tu hérites de <b>${fmt(share)}</b>.`;stat('heritage')}
   if(p.money){S.cash+=p.money*0.5;}imp.push(t);addLog(t.replace(/<[^>]+>/g,''))}});
 S.kids.forEach(k=>{k.rel=clamp(k.rel-0.04);const a=ageOf(k.bornW);if(((S.week-k.bornW)%52)===0&&a>0&&[3,6,11,15,18,25].includes(a)){const msg={3:`${k.n} fête ses 3 ans et dit son premier gros mot : « dividende ».`,6:`${k.n} entre au CP.`,11:`${k.n} entre au collège.`,15:`${k.n} a 15 ans et te demande un scooter.`,18:`🎓 ${k.n} a 18 ans et décroche son bac${k.smart>70?' avec mention très bien':''} !`,25:`${k.n} a 25 ans et ${k.smart>65?'réussit brillamment dans la vie':'se cherche encore un peu'}.`}[a];imp.push('👪 '+msg)}});
 S.friends.forEach(f=>f.rel=clamp(f.rel-0.08));S.friends=S.friends.filter(f=>f.rel>3);
 const M=S.chars.mentor;if(M.met&&M.alive&&Math.random()<0.0015){M.alive=false;const g=Math.round(R(50000,400000));S.cash+=g;mod({happy:-8});imp.push(`⚰️ Ton mentor ${M.n} s’est éteint. Il te lègue sa montre… et ${fmt(g)}.`)}}

// Événements aléatoires (c = condition, w = poids)
const EVENTS=[
 {c:()=>isDetail(),t:'La mamie et le produit miracle',x:'Mme Germaine, 84 ans, veut placer ses 60 000 € d’économies. Ta direction pousse un produit structuré très risqué… avec une belle commission pour toi.',ch:[
  {l:'Lui vendre le produit structuré',f:()=>{mod({perf:10,heat:6,happy:-5});S.cash+=2500;return 'Elle signe sans lire. +2 500 € de commission, mais tu dors mal.'}},
  {l:'Lui conseiller un bon vieux Livret A',f:()=>{mod({rep:4,perf:-3,happy:3});return 'Elle t’apporte une tarte aux pommes. Ton manager, lui, fait la tête.'}}]},
 {c:()=>isDetail(),t:'Braquage à l’agence !',x:'Deux types cagoulés débarquent avec des pistolets (en plastique ?).',ch:[
  {l:'Jouer les héros',f:()=>{if(Math.random()<0.5){mod({rep:15,perf:10,happy:10});stat('hero');return 'Tu les désarmes avec une agrafeuse. BFM TV t’interviewe. Héros national !'}mod({health:-30,stress:15});return 'C’étaient de vrais pistolets. Trois semaines d’hôpital.'}},
  {l:'Ouvrir le coffre calmement',f:()=>{mod({stress:12});return 'Ils repartent avec 40 000 €. Personne n’est blessé, procédure respectée.'}}]},
 {c:()=>!!S.job&&S.chars.rival.lvl<=JOBS[S.job].lvl+1,t:()=>`${S.chars.rival.n} frappe encore`,x:()=>`${S.chars.rival.n}, ton éternel rival, présente TON dossier au directeur comme le sien.`,ch:[
  {l:'Le dénoncer au boss',f:()=>{if(Math.random()<0.6){mod({perf:8});S.chars.rival.rel-=10;return `Le boss te croit. ${S.chars.rival.n} est muté à Guéret.`}mod({perf:-5,rep:-3});return `Le boss croit ${S.chars.rival.n}. Tu passes pour un jaloux.`}},
  {l:'Saboter son ordi',f:()=>{mod({perf:5,heat:4,happy:4});S.chars.rival.rel-=15;return 'Son PowerPoint plante en pleine réunion. Vengeance savoureuse.'}},
  {l:'Laisser couler',f:()=>{mod({perf:-4,happy:-4});S.chars.rival.lvl++;return `${S.chars.rival.n} récolte les lauriers… et une promotion.`}}]},
 {c:()=>Math.random()<0.4,t:()=>`Des nouvelles de ${S.chars.rival.n}`,x:()=>{const R0=S.chars.rival;R0.lvl++;R0.pos=pick(['directeur d’agence','trader star','associé dans un fonds','conseiller du ministre','PDG d’une néobanque']);return `Ton vieux rival ${R0.n} vient d’être nommé ${R0.pos}. Il poste sa promotion sur LinkedIn avec 14 emojis.`},ch:[
  {l:'Le féliciter (hypocritement)',f:()=>{S.chars.rival.rel+=5;mod({happy:-2});return 'Il te répond « Merci champion 💪 ». Tu as envie de jeter ton téléphone.'}},
  {l:'Liker et commenter « Bravo ! » puis bloquer',f:()=>{mod({happy:2});return 'Petite victoire mesquine.'}}]},
 {c:()=>S.cash>2000,t:'L’influenceur crypto',x:'Un influenceur en Lambo jure que le Dogecoin va faire ×10. Il te propose d’entrer “avant tout le monde”.',ch:[
  {l:'Miser 10 % de ton cash',f:()=>{const a=Math.round(S.cash*0.1);buyRaw('DOGQ',a);S.tip={tk:'DOGQ',mag:Math.random()<0.4?R(0.5,1.5):-R(0.4,0.7),used:true};return `Tu achètes ${fmt(a)} de Dogecoin. Verdict la semaine prochaine…`}},
  {l:'Ignorer ce clown',f:()=>'Tu le bloques. Sage décision… ou pas.'}]},
 {c:()=>true,w:0.4,t:'Héritage inattendu',x:'Un grand-oncle dont tu ignorais l’existence te lègue sa fortune.',ch:[{l:'Ouvrir l’enveloppe',f:()=>{const a=Math.round(R(20000,250000));S.cash+=a;mod({happy:8});return `Tu hérites de ${fmt(a)} ! RIP tonton.`}}]},
 {c:()=>!!S.job||!!S.bank,t:'Le footballeur star',x:'Un attaquant de Ligue 1 veut confier sa fortune à ta banque.',ch:[
  {l:'Le chouchouter',f:()=>{mod({perf:8,rep:5});if(S.bank)S.bank.cash+=100000;return 'Il signe et poste une story avec toi. Ta cote explose.'}},
  {l:'Lui proposer un montage fiscal “créatif”',f:()=>{S.cash+=20000;mod({heat:12,perf:6});return 'Il adore. Tu touches 20 000 € de “frais de conseil”. Le fisc, lui, adorera moins.'}}]},
 {c:()=>!!S.job||!!S.bank,t:'La valise de billets',x:'Un homme en costume brillant pose une valise pleine de cash sur ton bureau. “Je veux ouvrir un compte. Sans questions.”',ch:[
  {l:'Accepter (avec commission)',f:()=>{const a=Math.round(30000*(1+(job()?job().lvl:4)));S.cash+=a;mod({heat:20});stat('laundry');return `Il te laisse ${fmt(a)} “pour ta discrétion”. Tu as un mauvais pressentiment.`}},
  {l:'Refuser poliment',f:()=>{mod({stress:5});return 'Il remballe sa valise en te fixant longuement.'}},
  {l:'Le signaler à Tracfin',f:()=>{mod({rep:6});if(Math.random()<0.25){mod({health:-15});return 'Tracfin te remercie. Le lendemain, tes pneus sont crevés et tu te fais tabasser dans le parking.'}return 'Tracfin te remercie. Tu dors tranquille.'}}]},
 {c:()=>free(),t:'Tuyau au golf',x:'Au 18e trou, un PDG un peu éméché parle trop fort d’un rachat secret.',ch:[{l:'Tendre l’oreille',f:()=>{giveTip(true);return '🤫 Tu as un tuyau. Va voir l’onglet Marchés… si tu oses.'}},{l:'Changer de trou',f:()=>'Tu restes honnête. Ta conscience te remercie.'}]},
 {c:()=>S.cash>300000,t:'Contrôle fiscal',x:'Le fisc s’intéresse à tes revenus.',ch:[
  {l:'Payer le redressement',f:()=>{const a=S.cash*(S.stats.fraude?0.15:0.06);S.cash-=a;return `Tu paies ${fmt(a)}. Dossier clos.`}},
  {l:'Contester avec un avocat',f:()=>{S.cash-=15000;if(Math.random()<(S.stats.fraude?0.25:0.55))return 'Gagné ! Le fisc abandonne. (15 000 € d’avocat quand même)';const a=S.cash*0.15;S.cash-=a;if(S.stats.fraude)mod({heat:10});return `Perdu : redressement majoré de ${fmt(a)}.`}}]},
 {c:()=>!!S.job&&!!LADDER[S.job]&&meetsReq(LADDER[S.job])&&free()&&JOBS[LADDER[S.job]].lvl<6,t:'Chasseur de têtes',x:'Un chasseur de têtes t’appelle : une maison concurrente te veut, un cran au-dessus de ton poste.',ch:[
  {l:'Accepter l’offre',f:()=>{const k=LADDER[S.job];setJob(k);mod({happy:8,rep:3});return `Tu deviens ${JOBS[k].t} !`}},
  {l:'Refuser par loyauté',f:()=>{mod({perf:5});return 'Ton boss l’apprend et apprécie ta loyauté.'}}]},
 {c:()=>S.heat>=30&&free()&&!S.pend.find(p=>p.f==='article'),t:()=>`${S.chars.journo.n} enquête sur toi`,x:()=>{S.chars.journo.met=true;S.chars.journo.interest+=20;return `${S.chars.journo.n}, journaliste au Canard Financier, prépare un article sur tes pratiques. Il sort dans 4 semaines.`},ch:[
  {l:'Lui proposer 50 000 €',dis:()=>S.cash<50000,f:()=>{S.cash-=50000;if(Math.random()<0.4){S.chars.journo.handled=true;S.pend.push({w:S.week+4,f:'article'});mod({heat:-6});return 'Elle prend l’argent. L’article ne sortira jamais.'}S.pend.push({w:S.week+4,f:'article'});mod({heat:12});return 'Elle enregistrait la conversation. Ça va faire un paragraphe de plus.'}},
  {l:'Lui livrer un scoop sur un concurrent',f:()=>{const r=rivalPick();if(Math.random()<0.6){S.chars.journo.handled=true;S.pend.push({w:S.week+4,f:'article'});r.cap*=0.95;r.clients*=0.97;pushNews(`Le Canard Financier révèle un scandale chez ${r.n}.`,'big');return `Elle préfère ton scoop sur ${r.n}. Ton article passe à la trappe.`}S.pend.push({w:S.week+4,f:'article'});return 'Elle prend le scoop… et garde ton article.'}},
  {l:'Accepter une interview',f:()=>{S.pend.push({w:S.week+4,f:'article'});if(Math.random()<0.5){S.chars.journo.handled=true;mod({rep:2});return 'Ton charme opère : elle adoucit franchement son papier. Pas d’article à charge.'}mod({rep:-3});return 'Tu bafouilles. L’article sortira quand même.'}},
  {l:'Ignorer',f:()=>{S.pend.push({w:S.week+4,f:'article'});return 'Tu fais le mort. Rendez-vous dans 4 semaines…'}}]},
 {c:()=>S.heat>=45&&free()&&!S.pend.find(p=>p.f==='garnier'),t:()=>`Convocation du ${S.chars.cop.n}`,x:()=>{S.chars.cop.met=true;return `Une lettre recommandée : le ${S.chars.cop.n}, de la brigade financière, te convoque dans 2 semaines pour « audition libre ».`},ch:[{l:'Préparer ma défense',f:()=>{S.pend.push({w:S.week+2,f:'garnier'});mod({stress:10});return 'Tu révises ta version des faits devant le miroir.'}}]},
 {c:()=>!!S.job&&free(),t:'Le bouc émissaire',x:'Ton boss a fait une énorme bourde. Il te demande d’en porter le chapeau, contre une “promotion future”.',ch:[
  {l:'Accepter',f:()=>{mod({rep:-8,perf:15});return 'Tu encaisses publiquement. Le boss te doit une fière chandelle.'}},
  {l:'Refuser',f:()=>{mod({perf:-8,rep:3});return 'Le boss te le fera payer. Mais tu gardes ta dignité.'}}]},
 {c:()=>S.cash>=20000,t:'La startup d’un pote',x:()=>`${S.friends.length?S.friends[0].n:'Ton ami d’enfance'} lance une startup qui fait ${pick(STARTUPS)} et te demande 20 000 €.`,ch:[
  {l:'Investir 20 000 €',f:()=>{S.cash-=20000;S.pend.push({w:S.week+RI(26,52),f:'startup',d:{n:S.friends.length?S.friends[0].n:'ton pote',a:20000}});return 'Tu signes le chèque. Verdict dans quelques mois…'}},
  {l:'Refuser',f:()=>'Il le prend mal mais s’en remettra.'}]},
 {c:()=>true,w:0.4,t:'Ticket de loto',x:'Tu trouves un ticket de loto dans ta poche.',ch:[{l:'Gratter',f:()=>{if(Math.random()<0.05){S.cash+=1e6;mod({happy:20});stat('loto');return '🎰 JACKPOT ! 1 000 000 € !!!'}return 'Perdu. Évidemment.'}}]},
 {c:()=>canTrade()&&free(),t:'Fat finger',x:'Tu tapes 10 milliards au lieu de 10 millions sur un ordre. Il part.',ch:[
  {l:'Avouer tout de suite',f:()=>{mod({perf:-10,rep:-3});return 'Tout est annulé à temps. Tes collègues t’appellent “Gros Doigt” désormais.'}},
  {l:'Tenter de rattraper en douce',f:()=>{if(Math.random()<0.5){mod({perf:12});return 'Le marché monte, tu revends avec profit. Personne n’a rien vu !'}mod({perf:-30,heat:10});return 'Catastrophe. La conformité découvre tout.'}}]},
 {c:()=>S.age>=40&&S.age<=52&&S.cash>200000,t:'Crise de la quarantaine',x:'Tu te regardes dans le miroir. Il est temps de changer quelque chose.',ch:[
  {l:'Acheter une Porsche',f:()=>{buyAsset('porsche');return 'Vroum. Tu te sens 25 ans.'}},
  {l:'Te faire tatouer',f:()=>{mod({happy:6});return 'Un tatouage “Carpe Diem” sur l’avant-bras. Classique.'}},
  {l:'Faire de la méditation',f:()=>{mod({stress:-15});return 'Retraite silencieuse de 10 jours. Révélation.'}}]},
 {c:()=>S.age>=45&&S.stress>=55&&free(),t:'Douleur dans la poitrine',x:'Une douleur sourde dans la poitrine pendant une réunion.',ch:[
  {l:'Aller chez le cardiologue',f:()=>{S.cash-=500;mod({stress:-10,health:5});if(!S.conditions.find(c=>c.k==='hyper'))S.conditions.push({k:'hyper',dx:true,since:S.week});return 'Diagnostic : hypertension. Tu lèves le pied.'}},
  {l:'Ignorer',f:()=>{if(Math.random()<0.35){mod({health:-40});stat('infarctus');return 'Infarctus. Tu t’en sors de justesse.'}return 'Ça passe. Pour cette fois.'}}]},
 {c:()=>!!S.partner&&free(),t:'Ton couple',x:()=>`${S.partner.n} veut partir en week-end en amoureux… pile pendant un gros dossier.`,ch:[
  {l:'Partir en week-end',f:()=>{S.cash-=1500;S.partner.rel=clamp(S.partner.rel+20);mod({stress:-10,perf:-5});return 'Week-end magique. Ton couple va mieux.'}},
  {l:'Bosser',f:()=>{S.partner.rel=clamp(S.partner.rel-20);mod({perf:6});return `${S.partner.n} part seul(e). L’ambiance est glaciale.`}}]},
 {c:()=>S.kids.some(k=>ageOf(k.bornW)>=17&&ageOf(k.bornW)<=19),t:'Les études',x:()=>{const k=S.kids.find(k=>ageOf(k.bornW)>=17&&ageOf(k.bornW)<=19);return `${k.n} veut faire une école de commerce privée à 60 000 €.`},ch:[
  {l:'Payer',dis:()=>S.cash<60000,f:()=>{const k=S.kids.find(k=>ageOf(k.bornW)>=17);S.cash-=60000;k.smart=clamp(k.smart+12);k.rel=clamp(k.rel+15);return `${k.n} deviendra banquier, comme toi.`}},
  {l:'« Va à la fac »',f:()=>{const k=S.kids.find(k=>ageOf(k.bornW)>=17);k.rel=clamp(k.rel-10);return `${k.n} boude trois mois puis s’éclate en socio.`}}]},
 {c:()=>S.kids.some(k=>ageOf(k.bornW)>=13&&ageOf(k.bornW)<=17),w:0.6,t:'Ado en crise',x:()=>`${S.kids.find(k=>ageOf(k.bornW)>=13).n} a été convoqué(e) chez le principal pour avoir vendu des « NFT de devoirs » à toute la classe.`,ch:[
  {l:'Le/la punir',f:()=>{const k=S.kids.find(k=>ageOf(k.bornW)>=13);k.rel=clamp(k.rel-10);return 'Privé(e) de téléphone. Ambiance tendue à la maison.'}},
  {l:'Le/la féliciter discrètement',f:()=>{const k=S.kids.find(k=>ageOf(k.bornW)>=13);k.rel=clamp(k.rel+10);k.smart=clamp(k.smart+3);return 'Le sens des affaires, c’est génétique.'}}]},
 {c:()=>S.family.parents.some(p=>p.alive&&ageOf(p.bornW)>=65),w:0.6,t:'Tes parents vieillissent',x:()=>{const p=S.family.parents.find(p=>p.alive&&ageOf(p.bornW)>=65);return `${p.n}, ${p.role==='Père'?'ton père':'ta mère'}, a du mal à vivre seul(e) et aimerait te voir plus souvent.`},ch:[
  {l:'Payer une aide à domicile (2 000 €/mois)',f:()=>{const p=S.family.parents.find(p=>p.alive&&ageOf(p.bornW)>=65);S.cash-=24000;p.rel=clamp(p.rel+20);return 'Tu règles un an d’aide à domicile. Il/elle est très ému(e).'}},
  {l:'Passer plus de temps avec lui/elle',f:()=>{const p=S.family.parents.find(p=>p.alive&&ageOf(p.bornW)>=65);p.rel=clamp(p.rel+15);mod({perf:-3,happy:3});return 'Des dimanches en famille. Ça fait du bien.'}},
  {l:'« Je suis débordé »',f:()=>{const p=S.family.parents.find(p=>p.alive&&ageOf(p.bornW)>=65);p.rel=clamp(p.rel-15);return 'Silence au bout du fil.'}}]},
 {c:()=>S.friends.length>0,t:()=>`${S.friends[0].n} a besoin de toi`,x:()=>`${S.friends[0].n} traverse une passe difficile et te demande 15 000 €.`,ch:[
  {l:'Prêter l’argent',dis:()=>S.cash<15000,f:()=>{const f=S.friends[0];S.cash-=15000;f.rel=clamp(f.rel+20);S.pend.push({w:S.week+RI(12,40),f:'repay',d:{n:f.n,a:15000}});return `${f.n} te serre dans ses bras.`}},
  {l:'Refuser',f:()=>{const f=S.friends[0];f.rel=clamp(f.rel-20);return `${f.n} est déçu(e).`}}]},
 {c:()=>S.addict.alcool>=50,t:'Soirée de trop',x:'Tu te réveilles sur un banc, sans ta veste ni ton téléphone. Ça commence à devenir une habitude.',ch:[
  {l:'Prendre rendez-vous en addictologie',f:()=>{S.addict.alcool=clamp(S.addict.alcool-20);mod({happy:2});return 'Premier pas. Tu réduis vraiment.'}},
  {l:'Racheter un téléphone et oublier',f:()=>{S.cash-=1200;S.addict.alcool+=5;return 'Nouveau téléphone, mêmes habitudes.'}}]},
 {c:()=>S.looks>=75&&free(),w:0.5,t:'Une agence de mannequins',x:'Une agence te repère dans la rue : « Avec cette tête, tu perds ton temps dans la finance ! »',ch:[
  {l:'Faire une campagne de pub',f:()=>{S.cash+=15000;mod({rep:3,happy:5});return 'Ton visage s’affiche dans le métro. 15 000 € et beaucoup de selfies.'}},
  {l:'Décliner',f:()=>'« La finance, c’est ma vie. »'}]},
 {c:()=>S.chars.mentor.met&&S.chars.mentor.alive,w:0.7,t:()=>`${S.chars.mentor.n} t’appelle`,x:()=>`${S.chars.mentor.n} a besoin d’un service : défendre son neveu dans un dossier un peu délicat.`,ch:[
  {l:'Rendre service',f:()=>{S.chars.mentor.rel=clamp(S.chars.mentor.rel+20);mod({heat:4,rep:2});return `${S.chars.mentor.n} : « Je n’oublierai pas. » Les bons réseaux, ça se cultive.`}},
  {l:'Refuser',f:()=>{S.chars.mentor.rel=clamp(S.chars.mentor.rel-20);return 'Il raccroche sèchement.'}}]},
 // carrières spéciales
 {c:()=>S.job==='ministre',w:1,t:'Une banque au bord du gouffre',x:()=>`${rivalPick().n} est au bord de la faillite. Le pays retient son souffle.`,ch:[
  {l:'Sauver la banque avec l’argent public',f:()=>{mod({rep:-5,perf:6});return 'Sauvetage réussi. Les contribuables grincent des dents.'}},
  {l:'La laisser tomber',f:()=>{mod({rep:3});S.market.stocks.forEach(s=>{if(MK[s.tk]&&MK[s.tk].sec==='banque')s.p*=0.85});return 'Faillite retentissante. Les marchés plongent.'}}]},
 {c:()=>['gerant','hedge'].includes(S.job),t:'Un investisseur nerveux',x:'Ton plus gros investisseur veut retirer 200 M€ du fonds.',ch:[
  {l:'Le convaincre de rester',f:()=>{if(Math.random()<0.5+S.rep/300){mod({perf:5});return 'Ton pitch fonctionne. Il double même sa mise.'}mod({perf:-8});return 'Il part. Le fonds fond.'}},
  {l:'Le laisser partir',f:()=>{mod({perf:-4});return 'Ça fait mal mais tu restes serein.'}}]},
 // prison
 {c:()=>S.prison>0,t:'Proposition en cellule',x:'Ton codétenu te propose de gérer « discrètement » l’argent de son gang à ta sortie.',ch:[
  {l:'Accepter',f:()=>{S.cash+=50000;mod({heat:20});return 'Un mystérieux virement de 50 000 € arrive sur ton compte.'}},
  {l:'Refuser',f:()=>{mod({stress:6});return 'Il n’apprécie pas. Tu dors avec un œil ouvert.'}}]},
 {c:()=>S.prison>0,t:'Bagarre à la cantine',x:'Quelqu’un te pique ton yaourt.',ch:[
  {l:'Se battre',f:()=>{if(S.health>70){mod({rep:3});return 'Tu gagnes. Plus personne ne touche à ton yaourt.'}mod({health:-15});return 'Tu perds. Et ton yaourt aussi.'}},
  {l:'Laisser tomber',f:()=>'Ce n’est qu’un yaourt.'}]}
];
function randomEvent(){const inP=S.prison>0;const el=EVENTS.filter(e=>{try{return (e.c.toString().includes('S.prison>0'))===inP&&e.c()}catch(x){return false}});if(!el.length)return;
 let tot=el.reduce((s,e)=>s+(e.w||1),0),r=Math.random()*tot,e=el[0];for(const x of el){r-=(x.w||1);if(r<=0){e=x;break}}
 const t=typeof e.t==='function'?e.t():e.t,x=typeof e.x==='function'?e.x():e.x;
 openModal({title:t,text:`<p>${x}</p>`,choices:e.ch.map(c=>({...c}))})}
