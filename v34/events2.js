// ================= 40 NOUVEAUX ÉVÉNEMENTS : banque, vie perso, monde & actu, trash & absurde =================
// Ajoutés au tirage des événements aléatoires (EVENTS). Montants fixes : ils ne grossissent pas avec ta fortune.
function ev2Bank(){return !!S.bank&&!S.bank.ceo&&!S.prison}
function ev2Free(){return !S.prison}
function ev2BC(d){if(S.bank)S.bank.cash+=d}
function ev2Cl(p){if(S.bank)S.bank.lines.forEach(l=>l.clients=Math.max(0,Math.round(l.clients*(1+p))))}
function ev2Brd(d){if(S.bank&&S.bank.brd)S.bank.brd.conf=clamp(S.bank.brd.conf+d)}
function ev2Moral(d){if(S.bank&&S.bank.emp)S.bank.emp.moral=clamp(S.bank.emp.moral+d)}
function ev2Mod(t,o,w){if(S.bank&&typeof addMod==='function')addMod(t,o,w)}
function ev2Crypto(f){S.market.stocks.forEach(s=>{if(MK[s.tk]&&MK[s.tk].cat==='crypto')s.p=Math.max(0.01,s.p*f)})}
function ev2Cat(cat,f){S.market.stocks.forEach(s=>{if(MK[s.tk]&&MK[s.tk].cat===cat)s.p=Math.max(0.01,s.p*f)})}
function ev2Held(cat){return Object.keys(S.port||{}).some(tk=>S.port[tk]>0&&MK[tk]&&MK[tk].cat===cat)}
function ev2Bk(){return S.bank?esc(S.bank.name):'ta banque'}
const EVENTS2=[
 // ---------- 🏦 TA BANQUE AU QUOTIDIEN ----------
 {cat:'bank',c:ev2Bank,t:'🏧 Le distributeur devenu fou',x:()=>`Un distributeur de ${ev2Bk()} à Romorantin crache des billets en continu depuis 6 h du matin. La file d’attente fait le tour du pâté de maisons et quelqu’un a ramené des chaises de camping.`,ch:[
  {l:'🚨 Tout récupérer (huissier + communiqué)',f:()=>{ev2BC(-20000);mod({rep:2});return 'Les huissiers font du porte-à-porte. Tu récupères presque tout. −20 000 € pour la banque.'}},
  {l:'🎁 « Joyeux Noël ! » : laisser filer',sub:'Coûteux, mais quelle pub',f:()=>{ev2BC(-80000);mod({rep:6});ev2Mod('🎁 Buzz du distributeur',{inflow:0.05},26);return 'Les médias adorent. « La banque au grand cœur » : les nouveaux clients affluent. −80 000 €.'}},
  {l:'🙄 Accuser un bug du fournisseur',f:()=>{mod({rep:-3});return 'Personne n’y croit. Le fournisseur te répond par voie de presse.'}}]},
 {cat:'bank',c:ev2Bank,t:'👵 La cliente centenaire',x:()=>`Mme Raymonde, 103 ans, cliente de ${ev2Bk()} depuis 1946, veut fermer son compte : « Votre application, c’est de la sorcellerie. »`,ch:[
  {l:'🚗 Lui envoyer un conseiller à domicile',sub:'5 000 €',f:()=>{ev2BC(-5000);mod({rep:3,happy:3});return 'Elle lui sert du café et des madeleines. Elle reste… et parraine toute sa résidence.'}},
  {l:'👴 Créer une offre « seniors sans écran »',sub:'150 000 € · plus de clients pendant 6 mois',f:()=>{ev2BC(-150000);ev2Mod('👴 Offre seniors',{inflow:0.04},26);mod({rep:4});return 'Une ligne téléphonique avec de vrais humains. Les seniors adorent.'}},
  {l:'👋 La laisser partir',f:()=>{mod({rep:-2});return 'Elle part à la concurrence en déambulateur. Ça fait un article dans le journal local.'}}]},
 {cat:'bank',c:ev2Bank,t:'📧 Le stagiaire et le mail à tous les clients',x:()=>`Ton stagiaire voulait écrire « Salut les nazes, ce soir c’est bowling » à ses potes. Il l’a envoyé aux 200 000 clients de ${ev2Bk()}.`,ch:[
  {l:'🔥 Le virer sur-le-champ',f:()=>{ev2Moral(-5);mod({rep:-1});return 'Il part en pleurant. Les autres stagiaires ont peur de toi maintenant.'}},
  {l:'😎 En faire une campagne de pub',sub:'Une chance sur deux que ça cartonne',f:()=>{if(Math.random()<0.5){mod({rep:5});ev2Mod('📧 Campagne « Salut les nazes »',{inflow:0.06},20);return '« Chez nous, même les stagiaires sont francs. » Énorme succès, le stagiaire est embauché.'}mod({rep:-4});return 'Le public ne rit pas du tout. Le hashtag #boycott tourne deux jours.'}},
  {l:'🙏 Excuses officielles',f:()=>{mod({rep:-1});return 'Communiqué sobre. Trois clients répondent « bowling où ? ».'}}]},
 {cat:'bank',c:ev2Bank,t:'🔫 Braquage en agence',x:()=>`Deux braqueurs en masques de canard ont dévalisé une agence de ${ev2Bk()}. Personne n’est blessé, mais le caissier est en état de choc.`,ch:[
  {l:'🛡️ Sécurité renforcée dans tout le réseau',sub:'250 000 €',f:()=>{ev2BC(-250000);ev2Moral(6);return 'Sas, caméras, vigiles. Tes employés respirent.'}},
  {l:'🦸 Faire du caissier un héros',f:()=>{mod({rep:4});ev2Moral(3);return 'Il passe au 20 h. Tes ventes de cartes premium grimpent, allez savoir pourquoi.'}},
  {l:'🤷 Laisser l’assurance gérer',f:()=>{ev2Moral(-8);return 'Le message aux équipes est clair : débrouillez-vous.'}}]},
 {cat:'bank',c:ev2Bank,t:'🪧 Grève des conseillers',x:()=>`Les conseillers de ${ev2Bk()} sont en grève : ils réclament une prime et le retour des tickets-resto à 9 €.`,ch:[
  {l:'💶 Accorder la prime',sub:'150 000 €',f:()=>{ev2BC(-150000);ev2Moral(12);return 'Les équipes reprennent avec le sourire. Le syndicat t’envoie même une carte.'}},
  {l:'🤝 Négocier',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.35+S.skill/200){ev2BC(-50000);ev2Moral(6);return 'Accord trouvé : demi-prime et machine à café neuve. Tout le monde est content.'}ev2Moral(-6);ev2Cl(-0.01);return 'La négo capote. Trois jours de grève de plus, des clients agacés.'}},
  {l:'🧱 Tenir bon',f:()=>{ev2Moral(-15);ev2Cl(-0.01);ev2Brd(2);return 'Les grévistes finissent par céder. Ils ne l’oublieront pas.'}}]},
 {cat:'bank',c:ev2Bank,t:'📱 L’appli affiche 0 € à tout le monde',x:()=>`Une mise à jour de l’appli de ${ev2Bk()} affiche un solde de 0 € sur tous les comptes. Panique sur les réseaux : « ILS ONT VOLÉ NOTRE ARGENT ».`,ch:[
  {l:'📢 Communiqué immédiat',f:()=>{mod({rep:-2});return 'Bug corrigé en 3 heures. Quelques mèmes, rien de grave.'}},
  {l:'🎁 Geste commercial pour tout le monde',sub:'200 000 €',f:()=>{ev2BC(-200000);mod({rep:3});return 'Un mois de frais offert. Les clients pardonnent.'}},
  {l:'🕶️ Parler d’une cyberattaque',sub:'Ça couvre le développeur…',f:()=>{mod({heat:4,rep:-1});return 'La CNIL demande des détails sur cette « cyberattaque ». Oups.'}}]},
 {cat:'bank',c:ev2Bank,t:'🐈 Le chat de l’agence de Pantin',x:'Un chat errant s’est installé dans l’agence de Pantin. Les clients l’adorent, il dort sur le photocopieur et a déjà sa page Instagram.',ch:[
  {l:'🐾 L’adopter officiellement',f:()=>{mod({rep:3,happy:3});return 'Le chat a désormais un badge « Directeur de l’ambiance ».'}},
  {l:'📸 En faire la mascotte de la banque',sub:'Risqué : c’est un chat',f:()=>{if(Math.random()<0.6){mod({rep:5});ev2Mod('🐈 Mascotte chat',{inflow:0.03},26);return 'Ton chat devient une star. Les ventes de comptes jeunes explosent.'}mod({rep:-3});return 'Le chat griffe un client influent pendant le shooting. Procès en vue.'}},
  {l:'📞 Appeler la SPA',f:()=>{mod({rep:-2,happy:-2});return 'Les employés te regardent comme un monstre pendant une semaine.'}}]},
 {cat:'bank',c:ev2Bank,t:'💼 Deux millions en liquide',x:'Un client arrive avec deux sacs Ikea remplis de billets de 500 €. « C’est l’héritage de ma tante. » Il insiste pour tout déposer aujourd’hui.',ch:[
  {l:'🧾 Refuser et signaler à Tracfin',f:()=>{mod({rep:2,heat:-3});ev2Brd(2);return 'Tracfin te remercie. Le client repart en traînant ses sacs.'}},
  {l:'✅ Accepter en suivant les règles',f:()=>{mod({heat:6});return 'Déclaration faite, mais ton nom apparaît dans un dossier. À surveiller.'}},
  {l:'🙈 Accepter et « oublier » de déclarer',sub:'Zone grise',f:()=>{ev2BC(40000);mod({heat:18});stat('blanchir');return 'Commission juteuse de 40 000 €. Ton responsable conformité a le regard fuyant.'}}]},
 {cat:'bank',c:ev2Bank,t:'🎙️ Ton directeur com’ en roue libre',x:'Interviewé à la radio, ton directeur de la communication a déclaré : « Nos clients ? Des vaches à lait, mais des vaches qu’on aime. » Ça tourne en boucle.',ch:[
  {l:'🔥 Le virer publiquement',f:()=>{mod({rep:1});ev2Moral(-4);return 'Sanction exemplaire. Il signe chez un concurrent la semaine suivante.'}},
  {l:'🐄 Assumer avec humour',sub:'Une chance sur deux',f:()=>{if(Math.random()<0.5){mod({rep:4});return 'Campagne « Nos clients, on les chouchoute » avec une vache. Les gens rigolent, c’est gagné.'}mod({rep:-5});return 'Les associations de consommateurs ne rigolent pas. Pas du tout.'}},
  {l:'🙏 Présenter des excuses',f:()=>{mod({rep:-2});return 'Excuses acceptées du bout des lèvres.'}}]},
 {cat:'bank',c:ev2Bank,t:'🏆 Le prix de la « Banque de l’année »',x:'Un magazine veut décerner à ta banque le prix de la « Banque de l’année »… à condition d’acheter une page de pub et 500 abonnements.',ch:[
  {l:'💳 Payer et afficher le trophée',sub:'30 000 €',f:()=>{ev2BC(-30000);mod({rep:3});return 'Le trophée trône à l’accueil. Personne ne sait que tu l’as acheté. Presque personne.'}},
  {l:'📣 Dénoncer le racket',f:()=>{if(Math.random()<0.6){mod({rep:4});return 'Ton post fait du bruit : d’autres banques avouent avoir payé. Tu passes pour le seul honnête.'}mod({rep:-1});return 'Le magazine publie un article sur « les mauvais perdants ». Mesquin.'}},
  {l:'🗑️ Ignorer',f:()=>'Le prix va à un concurrent. Il paraît qu’il a payé le double.'}]},
 // ---------- 🏡 TA VIE PERSO ----------
 {cat:'vie',c:ev2Free,t:'🍗 Repas de famille houleux',x:'Repas du dimanche : ton oncle lance un débat politique entre le fromage et le dessert. Ta mère te fait les gros yeux.',ch:[
  {l:'😤 Répondre du tac au tac',f:()=>{mod({happy:-4,stress:4});return 'Ton oncle quitte la table. Ta mère ne te parle plus jusqu’à mardi.'}},
  {l:'🍰 Changer de sujet : « Qui veut du dessert ? »',f:()=>{mod({stress:2,happy:2});return 'Diplomatie au point. Ta grand-mère te glisse un clin d’œil.'}},
  {l:'💳 Inviter tout le monde au resto la prochaine fois',sub:'500 €',f:()=>{S.cash-=500;mod({happy:4});return 'Ambiance réconciliée autour d’un plateau de fruits de mer.'}}]},
 {cat:'vie',c:ev2Free,t:'🚗 La voiture rend l’âme',x:'Ta voiture fait un bruit de moissonneuse-batteuse puis s’arrête définitivement sur la rocade.',ch:[
  {l:'🔧 La faire réparer',sub:'2 500 €',f:()=>{S.cash-=2500;mod({stress:2});return 'Le garagiste siffle en ouvrant le capot. 2 500 € plus tard, elle roule. Pour combien de temps ?'}},
  {l:'🚘 En acheter une neuve',sub:'30 000 €',f:()=>{S.cash-=30000;mod({happy:5});return 'L’odeur du neuf. Tu fais trois fois le tour du parking pour rien.'}},
  {l:'🚲 Passer au vélo',f:()=>{mod({health:4,stress:3});return 'Mollets d’acier, mais tu arrives trempé quand il pleut.'}}]},
 {cat:'vie',c:ev2Free,t:'🔊 Le voisin et sa perceuse',x:'Chaque dimanche à 8 h, ton voisin perce. Personne ne sait ce qu’il perce. Il perce, c’est tout.',ch:[
  {l:'🚪 Aller lui parler',f:()=>{if(Math.random()<0.5){mod({happy:3});return 'Il s’excuse : il construit une maquette géante de la tour Eiffel. Il t’invite à l’inauguration.'}mod({stress:4});return 'Il perce encore plus fort. C’est la guerre.'}},
  {l:'🎸 Riposter avec du hard rock',f:()=>{mod({happy:3,stress:-2});return 'Équilibre de la terreur. Le dimanche suivant, silence total.'}},
  {l:'🎧 Acheter un casque antibruit',sub:'350 €',f:()=>{S.cash-=350;mod({stress:-3});return 'Le silence. Le vrai. Meilleur achat de ta vie.'}}]},
 {cat:'vie',c:ev2Free,t:'🩺 Bilan de santé',x:'Ton médecin fronce les sourcils devant tes analyses : « On va parler de votre cholestérol… et de votre sommeil. »',ch:[
  {l:'🥗 Régime strict',f:()=>{mod({health:5,happy:-3});return 'Adieu le saucisson. Ta santé te remercie, ton moral un peu moins.'}},
  {l:'🏋️ Prendre un coach sportif',sub:'3 000 €',f:()=>{S.cash-=3000;mod({health:6,stress:-3});return 'Il s’appelle Brandon, il crie beaucoup, mais ça marche.'}},
  {l:'🙉 Ignorer',f:()=>{mod({health:-3});return 'Tu fêtes ça avec une raclette. Ton cœur soupire.'}}]},
 {cat:'vie',c:ev2Free,t:'💍 Le mariage du collègue',x:'Un collègue que tu connais à peine t’invite à son mariage. Et te demande de faire un discours. Il n’a « personne d’autre ».',ch:[
  {l:'🎤 Faire le discours',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.4+S.skill/200){mod({rep:3,happy:5});return 'Tout le monde pleure de rire puis d’émotion. Tu deviens l’invité-star.'}mod({rep:-2,happy:-3});return 'Tu as confondu le prénom de la mariée. Deux fois.'}},
  {l:'🥂 Y aller, sans discours',sub:'300 € de cadeau',f:()=>{S.cash-=300;mod({happy:4});return 'Bonne soirée. Tu finis en chenille sur « Les Lacs du Connemara ».'}},
  {l:'🙅 Décliner poliment',f:()=>{mod({happy:-1});return 'Il comprend. Enfin, il dit qu’il comprend.'}}]},
 {cat:'vie',c:ev2Free,t:'🏠 Cambriolage',x:'En rentrant, ta porte est ouverte. Les cambrioleurs ont pris la télé, les bijoux… et le jambon dans le frigo.',ch:[
  {l:'👮 Porter plainte',f:()=>{mod({stress:4});return 'Le policier note « jambon » avec un sérieux admirable. Aucune nouvelle depuis.'}},
  {l:'🔐 Alarme et porte blindée',sub:'4 000 €',f:()=>{S.cash-=4000;mod({stress:-2,happy:2});return 'Ta maison est un coffre-fort. Tu as même une caméra pour surveiller le jambon.'}},
  {l:'🧘 Relativiser',f:()=>{mod({happy:-3});return 'Ce ne sont que des objets. Mais le jambon, quand même.'}}]},
 {cat:'vie',c:ev2Free,t:'🐶 Un chien abandonné',x:'Un chien abandonné te suit depuis la boulangerie. Il a une oreille qui tombe et un regard qui te fait fondre.',ch:[
  {l:'❤️ L’adopter',sub:'800 € de vétérinaire',f:()=>{S.cash-=800;mod({happy:8,stress:-5,health:2});stat('pet');return 'Tu l’appelles Dividende. Il mange tes chaussettes et tu l’adores.'}},
  {l:'🏡 L’amener au refuge',f:()=>{mod({happy:1});return 'Les bénévoles te remercient. Il trouve une famille deux semaines plus tard.'}},
  {l:'🚶 Continuer ta route',f:()=>{mod({happy:-3});return 'Tu y repenses toute la soirée.'}}]},
 {cat:'vie',c:ev2Free,t:'✈️ Vacances catastrophe',x:'Tes vacances au soleil : vol annulé, valise perdue, hôtel en travaux. Tu dors dans une chambre qui donne sur un chantier.',ch:[
  {l:'😤 Exiger un remboursement',f:()=>{if(Math.random()<0.5){S.cash+=1500;return 'Après 14 mails et 2 heures d’attente au téléphone : 1 500 € remboursés. Victoire.'}mod({stress:4});return 'Le service client t’a raccroché au nez. Trois fois.'}},
  {l:'🏝️ Payer un vrai palace',sub:'6 000 €',f:()=>{S.cash-=6000;mod({happy:8,stress:-8});return 'Piscine à débordement et cocktails. Les vacances commencent enfin.'}},
  {l:'😂 En rire',f:()=>{mod({happy:3,stress:-2});return 'Ça fait de super anecdotes pour les dîners.'}}]},
 {cat:'vie',c:ev2Free,t:'🎂 L’anniversaire surprise',x:'Tes proches t’ont organisé un anniversaire surprise. Problème : tu as tout découvert il y a deux semaines en voyant la conversation de groupe.',ch:[
  {l:'😲 Jouer la surprise à fond',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.6){mod({happy:6});return 'Oscar du meilleur rôle. Tout le monde est ravi.'}mod({happy:-2});return 'Ton « Oh nonnn ! » sonnait aussi faux qu’un billet de 7 €.'}},
  {l:'😅 Avouer que tu savais',f:()=>{mod({happy:3});return 'Fou rire général. Ils te traitent de fouineur toute la soirée.'}}]},
 {cat:'vie',c:ev2Free,t:'📓 Ton journal intime de lycéen',x:'En rangeant un carton, tu retrouves ton journal de lycée. « Dans 10 ans, je serai milliardaire et j’aurai un dauphin. »',ch:[
  {l:'😌 Le relire en entier',f:()=>{mod({happy:4,stress:-3});return 'Tu pleures de rire. Le dauphin, c’est pas encore fait.'}},
  {l:'📸 Publier les pires passages',f:()=>{if(S.soc)S.soc.f=Math.round(S.soc.f*1.15);mod({rep:2,happy:3});return 'Tes abonnés adorent ta vulnérabilité. +15 % d’abonnés.'}},
  {l:'🔥 Le brûler',f:()=>{mod({stress:-2});return 'Certains secrets doivent le rester.'}}]},
 // ---------- 🌍 LE MONDE & L'ACTU ----------
 {cat:'monde',c:ev2Free,t:'🗳️ La campagne qui veut taxer les grandes fortunes',x:'Un candidat en tête des sondages promet une taxe exceptionnelle sur les grandes fortunes. Tes amis riches paniquent dans les dîners.',ch:[
  {l:'🧾 Ne rien changer',f:()=>{mod({stress:2});return 'Tu restes zen. Les sondages bougent encore beaucoup, de toute façon.'}},
  {l:'🧳 Préparer un plan B fiscal',sub:'15 000 € d’avocats',f:()=>{S.cash-=15000;mod({stress:-2});return 'Tes avocats préparent trois scénarios. Tu dors mieux, ton portefeuille un peu moins.'}},
  {l:'🎙️ Prendre la parole dans le débat',f:()=>{mod({rep:Math.random()<0.5?4:-4});return 'Ta tribune fait réagir. Pour le meilleur ou pour le pire, on parle de toi.'}}]},
 {cat:'monde',c:ev2Free,t:'🛢️ Le pétrole s’envole',x:'Tensions au Moyen-Orient : le baril bondit de 30 %. L’essence à la pompe fait la une de tous les journaux.',ch:[
  {l:'📈 Parier sur les matières premières',f:()=>{ev2Cat('matiere',1.08);return 'Bien vu : l’or et les matières premières grimpent.'}},
  {l:'🚲 Ça ne change rien pour moi',f:()=>{mod({happy:1});return 'Tu regardes tout ça de loin.'}}]},
 {cat:'monde',c:()=>ev2Free()&&ev2Held('crypto'),t:'₿ Les cryptos s’effondrent',x:'Une plateforme d’échange géante fait faillite en une nuit. Le bitcoin perd 30 % avant le petit-déjeuner.',w:1.5,ch:[
  {l:'💎 Tenir bon (HODL)',f:()=>{ev2Crypto(0.7);mod({stress:5});return 'Tes cryptos plongent de 30 %. Tu répètes « long terme » comme un mantra.'}},
  {l:'🛒 Racheter la baisse',f:()=>{ev2Crypto(0.75);mod({stress:3});return 'Tu achètes le creux… ou ce que tu crois être le creux. On verra.'}},
  {l:'🏃 Tout vendre avant que ça empire',f:()=>{ev2Crypto(0.7);let got=0;Object.keys(S.port).forEach(tk=>{if(MK[tk]&&MK[tk].cat==='crypto'&&S.port[tk]>0){const st=stockBy(tk);const v=S.port[tk]*st.p*0.995;got+=v;S.cash+=v;S.port[tk]=0;S.cost[tk]=0}});mod({stress:-2});return `Tu sors du marché après la chute : ${fmt(got)} récupérés. Au moins, tu dors.`}}]},
 {cat:'monde',c:ev2Free,t:'🤖 L’IA arrive dans la finance',x:'Une IA bat les meilleurs gérants de fonds trois mois d’affilée. Les journaux titrent : « Les financiers bientôt remplacés ? »',ch:[
  {l:'🧠 Te former à l’IA',sub:'2 000 € · +3 de compétence',f:()=>{S.cash-=2000;mod({skill:3});return 'Tu sais maintenant parler de « prompts » en réunion. Effet garanti.'}},
  {l:'🙄 Une mode qui passera',f:()=>{mod({stress:-1});return 'Comme le Minitel, tu te dis. Comme le Minitel.'}}]},
 {cat:'monde',c:ev2Free,t:'🌡️ Canicule historique',x:'45 °C à Paris. Les bureaux sont des fours, la clim est en rupture partout et les pigeons font la sieste.',ch:[
  {l:'❄️ Clim pour toi et tes proches',sub:'2 000 €',f:()=>{S.cash-=2000;mod({health:2,happy:2});return 'Ton salon devient l’endroit le plus couru de la famille.'}},
  {l:'🏖️ Télétravail au bord de la mer',f:()=>{mod({happy:4,perf:-2});return 'Réunions en maillot de bain, caméra coupée. Personne n’a rien vu.'}},
  {l:'🥵 Serrer les dents',f:()=>{mod({health:-3,stress:3});return 'Tu dors avec les pieds dans une bassine.'}}]},
 {cat:'monde',c:ev2Free,t:'🚢 Guerre commerciale',x:'Deux grandes puissances s’imposent des droits de douane géants. Les marchés tremblent, les ports débordent de conteneurs bloqués.',ch:[
  {l:'🛡️ Passer en mode prudent',f:()=>{mod({stress:-2});return 'Tu réduis la voilure et tu attends que l’orage passe.'}},
  {l:'🎯 Chercher les gagnants cachés',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.4+S.skill/200){S.cash+=8000;return 'Tu repères une boîte de logistique sous-cotée. +8 000 € de plus-value.'}S.cash-=5000;return 'Les « gagnants cachés » étaient surtout cachés. −5 000 €.'}}]},
 {cat:'monde',c:ev2Free,t:'🦠 Une nouvelle épidémie',x:'Un nouveau virus circule. Rien de dramatique pour l’instant, mais tout le monde ressort ses masques et le télétravail revient.',ch:[
  {l:'💉 Te faire vacciner et continuer',f:()=>{mod({health:2});return 'Bras douloureux, conscience tranquille.'}},
  {l:'🏠 Télétravail intégral',f:()=>{mod({stress:-3,happy:-2});return 'Tu redécouvres le pyjama de bureau.'}},
  {l:'🧻 Acheter 200 rouleaux de papier toilette',f:()=>{S.cash-=300;mod({happy:2});return 'On ne sait jamais.'}}]},
 {cat:'monde',c:ev2Free,t:'⚽ La France en finale',x:'L’équipe de France est en finale de la Coupe du monde. Tout le pays retient son souffle et ton bureau organise un pronostic à 50 €.',ch:[
  {l:'🇫🇷 Parier sur la France',sub:'50 €',f:()=>{if(Math.random()<0.5){S.cash+=400;mod({happy:10});return 'VICTOIRE ! Tu cries dans la rue avec des inconnus. Tu gagnes le pronostic : +400 €.'}S.cash-=50;mod({happy:-5});return 'Défaite aux tirs au but. Le pays entier est en deuil.'}},
  {l:'📺 Juste profiter du match',f:()=>{mod({happy:5,stress:-3});return 'Quel match ! Tu as perdu ta voix.'}}]},
 {cat:'monde',c:ev2Free,t:'🏦 Faillite d’une banque américaine',x:'Une grosse banque américaine s’effondre en 48 heures. Les épargnants du monde entier regardent leurs comptes avec inquiétude.',ch:[
  {l:'🛡️ Rassurer publiquement',f:()=>{if(S.bank){ev2Brd(2);mod({rep:3});return 'Ton message rassure : tes clients restent fidèles et le conseil apprécie.'}mod({rep:1});return 'Tes proches te demandent conseil. Tu joues l’expert.'}},
  {l:'🦅 Saisir l’opportunité',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.4+S.skill/250){if(S.bank)ev2Mod('🦅 Clients en fuite des concurrents',{inflow:0.06},13);else S.cash+=5000;mod({rep:1});return 'Pendant que les autres paniquent, tu ramasses la mise.'}mod({stress:5});return 'Le marché te punit d’avoir voulu jouer les vautours.'}},
  {l:'😰 Paniquer un peu',f:()=>{mod({stress:6});return 'Tu vérifies tes comptes 40 fois par jour.'}}]},
 {cat:'monde',c:ev2Free,t:'💶 La grande panne des paiements',x:'Une panne géante bloque les paiements par carte dans toute l’Europe pendant une journée. Retour au liquide et aux chèques.',ch:[
  {l:'💵 Avoir du liquide sur toi',f:()=>{mod({happy:2});return 'Tu es la seule personne de ton bureau à pouvoir acheter un sandwich. Tu deviens très populaire.'}},
  {l:'📈 En profiter pour vanter les cryptos',f:()=>{mod({rep:Math.random()<0.5?2:-2});return 'Tes collègues lèvent les yeux au ciel. Un stagiaire te demande un tuto.'}}]},
 // ---------- 🤪 TRASH & ABSURDE ----------
 {cat:'trash',c:ev2Free,t:'🐦 Un pigeon dans la salle des marchés',x:'Un pigeon est entré dans la salle des marchés. Il a marché sur un clavier et passé un ordre d’achat de 4 000 tonnes de soja.',ch:[
  {l:'🧑‍💼 Annuler l’ordre en urgence',f:()=>{mod({stress:3});return 'Ordre annulé à 3 secondes près. Le pigeon, lui, reste introuvable.'}},
  {l:'🐦 Laisser faire : il a peut-être du flair',sub:'Une chance sur deux',f:()=>{if(Math.random()<0.5){S.cash+=12000;mod({happy:5});return 'Le soja grimpe de 12 %. Le pigeon est promu analyste senior. +12 000 €.'}S.cash-=8000;return 'Le soja s’effondre. Le pigeon est licencié. −8 000 €.'}}]},
 {cat:'trash',c:ev2Free,t:'🩲 Ton sosie fait des pubs pour des slips',x:'Un homme qui te ressemble trait pour trait pose en slip sur les abribus de toute la ville. Tes collègues ont déjà affiché la pub dans la cuisine.',ch:[
  {l:'⚖️ Attaquer la marque',sub:'Une chance sur deux',f:()=>{if(Math.random()<0.5){S.cash+=20000;return 'Le juge reconnaît « une ressemblance troublante ». 20 000 € de dommages. Et des slips gratuits à vie.'}mod({rep:-2});return 'Débouté. Le juge a ri pendant toute l’audience.'}},
  {l:'😎 Assumer : « Eh oui, c’est moi »',f:()=>{mod({rep:Math.random()<0.5?3:-3,happy:3});if(S.soc)S.soc.f=Math.round(S.soc.f*1.2);return 'Ta légende grandit. +20 % d’abonnés.'}},
  {l:'🙈 Se faire pousser la moustache',f:()=>{mod({looks:-2,happy:-1});return 'Ça ne te va pas du tout. Mais plus personne ne te confond.'}}]},
 {cat:'trash',c:ev2Free,t:'📹 Un influenceur te clashe en live',x:'Un influenceur à 3 millions d’abonnés te traite de « boomer de la finance » en direct, avec un filtre de chien sur ton visage.',ch:[
  {l:'🎮 L’affronter dans son live',sub:'Selon ta compétence',f:()=>{if(Math.random()<0.45+S.skill/250){mod({rep:5});if(S.soc)S.soc.f=Math.round(S.soc.f*1.4);return 'Tu le détruis en 3 punchlines. Le chat explose. +40 % d’abonnés.'}mod({rep:-4});return 'Tu as dit « LOL » à voix haute. C’est fini pour toi.'}},
  {l:'🐶 Reprendre le filtre de chien',f:()=>{mod({happy:4,rep:2});return 'Autodérision parfaite. Il finit par t’inviter dans son podcast.'}},
  {l:'🧘 Ignorer',f:()=>'Le buzz retombe en 48 heures. Internet a une mémoire de poisson rouge.'}]},
 {cat:'trash',c:ev2Free,t:'🕯️ La secte et son trésor',x:'Les « Enfants de la Lumière Fiscale » veulent te confier la gestion de leur trésor : 3 millions en lingots et un tableau de leur gourou en toge dorée.',ch:[
  {l:'🙅 Refuser poliment',f:()=>{mod({happy:1});return 'Ils te bénissent quand même. Ça ne fait pas de mal.'}},
  {l:'🤑 Accepter le mandat',sub:'Zone grise',f:()=>{S.cash+=25000;mod({heat:12,rep:-3});return '25 000 € de frais de gestion… et un dossier qui s’ouvre à la Miviludes.'}},
  {l:'📰 Prévenir la presse',f:()=>{mod({rep:4});if(S.chars&&S.chars.journo){S.chars.journo.met=true;S.chars.journo.rel=Math.min(100,(S.chars.journo.rel??50)+8)}return 'Élise Navarro adore l’histoire. Elle te cite comme « source courageuse ».'}}]},
 {cat:'trash',c:ev2Free,t:'🐌 Les escargots connectés',x:'Un start-upper en trottinette te présente « SnailTech » : des escargots équipés de puces GPS. « La logistique du futur, mais lente. »',ch:[
  {l:'💸 Investir 10 000 €',sub:'1 chance sur 10 de jackpot',f:()=>{if(Math.random()<0.1){S.cash+=150000;mod({happy:10});return 'Contre toute logique, Amazon rachète SnailTech. +150 000 €. Tu ne comprends toujours pas pourquoi.'}S.cash-=10000;return 'Les escargots se sont échappés. Lentement. −10 000 €.'}},
  {l:'😂 Refuser en riant',f:()=>{mod({happy:2});return 'Il repart, vexé, sur sa trottinette.'}}]},
 {cat:'trash',c:ev2Free,t:'🎭 Réveil en mascotte sur un rond-point',x:'Tu te réveilles sur un rond-point, déguisé en mascotte de poulet géant. Ton téléphone affiche 47 appels manqués. Aucun souvenir de la veille.',ch:[
  {l:'📱 Rappeler tout le monde',f:()=>{mod({stress:6,rep:-2});return 'Apparemment, tu as fait un discours sur la politique monétaire à un mariage auquel tu n’étais pas invité.'}},
  {l:'🐔 Assumer et rentrer en costume',f:()=>{mod({happy:5,rep:-1});return 'Les automobilistes klaxonnent pour t’encourager. Tu fais coucou.'}}]},
 {cat:'trash',c:ev2Free,t:'🧀 Payé en meules de comté',x:'Un client fromager règle sa facture en meules de comté AOP. 42 meules. Elles sont devant ta porte.',ch:[
  {l:'🧀 Les revendre',f:()=>{S.cash+=9000;return 'Un fromager t’en donne 9 000 €. Ton appartement sent le comté pour toujours.'}},
  {l:'🎉 Organiser une raclette géante',f:()=>{mod({happy:8,health:-2,rep:2});return 'Tout le quartier vient. Tu deviens une légende locale.'}},
  {l:'⚖️ Exiger des euros',f:()=>{mod({stress:3});return 'Il te paie… en pièces de 2 €. Trois sacs. Il a de l’humour.'}}]},
 {cat:'trash',c:ev2Free,t:'👽 Ton fils venu du futur',x:'Un homme en combinaison argentée débarque : « Papa, je viens de 2077. Il faut absolument vendre tes actions avant mardi. »',ch:[
  {l:'🏃 Tout vendre avant mardi',f:()=>{mod({stress:3});if(Math.random()<0.3){S.cash+=10000;return 'Mardi, le marché chute vraiment. Tu ne dors plus de la nuit. +10 000 € évités, en quelque sorte.'}S.cash-=3000;return 'Mardi, il ne se passe rien. L’homme était un acteur de théâtre de rue. −3 000 € de frais.'}},
  {l:'☕ Lui offrir un café',f:()=>{mod({happy:4});return 'Il te raconte le futur pendant 2 heures. Les voitures volent, mais il y a toujours des bouchons.'}},
  {l:'📞 Appeler un psy',f:()=>{mod({happy:-1});return 'Pour lui ou pour toi ? Bonne question.'}}]},
 {cat:'trash',c:ev2Free,t:'🦆 Le canard du siège',x:'Un canard vit dans le bassin devant tes bureaux. Il attaque systématiquement les gens en costume. Les employés l’appellent « le DRH ».',ch:[
  {l:'🦆 Le nommer mascotte officielle',f:()=>{mod({happy:4,rep:2});return 'Il a son badge. Il continue d’attaquer les gens en costume, mais avec un badge.'}},
  {l:'🧑‍🌾 Le faire déménager à la campagne',f:()=>{mod({happy:-2});return 'Les employés organisent une collecte pour lui rendre visite.'}}]},
 {cat:'trash',c:ev2Free,t:'👵 Ta grand-mère influenceuse',x:'Ta grand-mère a lancé une chaîne de conseils financiers : « Mamie Placement ». Elle a déjà plus d’abonnés que toi et te cite… en mal.',ch:[
  {l:'🤝 Faire un live ensemble',f:()=>{if(S.soc)S.soc.f=Math.round(S.soc.f*1.5);mod({happy:6,rep:3});return 'Duo culte. +50 % d’abonnés. Elle exige 60 % des revenus.'}},
  {l:'😤 Lui demander d’arrêter',f:()=>{mod({happy:-3});return 'Elle te bloque. Sur tous les réseaux. Ta propre grand-mère.'}},
  {l:'😂 La laisser faire',f:()=>{mod({happy:3});return 'Elle conseille de « tout mettre sur le Livret A et les bonbons ». Pas si bête.'}}]}
];
EVENTS2.forEach(e=>EVENTS.push(e));
