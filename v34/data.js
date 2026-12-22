// ================= DONNÉES DU JEU =================
const MAXAP=5, KEY='empire-bancaire-v1', META_KEY='empire-bancaire-meta';
const START=Date.UTC(2026,0,5);

const JOBS={
 stagiaire:{t:'Conseiller stagiaire',sal:22000,path:'detail',lvl:0,req:{}},
 conseiller:{t:'Conseiller clientèle',sal:32000,path:'detail',lvl:1,req:{skill:15}},
 patrimonial:{t:'Conseiller en gestion de patrimoine',sal:48000,path:'detail',lvl:2,req:{skill:28,rep:45}},
 directeur_agence:{t:'Directeur d’agence',sal:72000,path:'detail',lvl:3,req:{skill:40,rep:55},bonus:0.1},
 directeur_regional:{t:'Directeur régional',sal:130000,path:'detail',lvl:4,req:{skill:55,rep:65},bonus:0.25},
 analyste:{t:'Analyste M&A junior',sal:60000,path:'affaires',lvl:2,req:{skill:35},bonus:0.4},
 associate:{t:'Associate M&A',sal:110000,path:'affaires',lvl:3,req:{skill:48,rep:50},bonus:0.6},
 trader:{t:'Trader',sal:140000,path:'affaires',lvl:3,req:{skill:50},bonus:1.2},
 vp:{t:'Vice-Président',sal:220000,path:'affaires',lvl:4,req:{skill:62,rep:60},bonus:0.9},
 md:{t:'Managing Director',sal:420000,path:'affaires',lvl:5,req:{skill:72,rep:70},bonus:1.3},
 dg:{t:'Directeur général d’une grande banque',sal:1200000,path:'top',lvl:6,req:{skill:80,rep:82},bonus:1},
 gerant:{t:'Gérant de fonds',sal:120000,path:'fonds',lvl:3,req:{skill:50},bonus:1},
 hedge:{t:'Gérant de hedge fund',sal:300000,path:'fonds',lvl:5,req:{skill:70,rep:60},bonus:2.5},
 amf:{t:'Inspecteur de l’AMF',sal:52000,path:'regul',lvl:2,req:{skill:30,rep:40}},
 amf_chef:{t:'Chef de service à l’AMF',sal:95000,path:'regul',lvl:4,req:{skill:55,rep:60}},
 gouverneur:{t:'Gouverneur de la Banque de France',sal:280000,path:'regul',lvl:6,req:{skill:75,rep:85}},
 conseiller_min:{t:'Conseiller du ministre de l’Économie',sal:90000,path:'politique',lvl:3,req:{skill:40,rep:60}},
 dircab:{t:'Directeur de cabinet du ministre',sal:140000,path:'politique',lvl:5,req:{skill:60,rep:70}},
 ministre:{t:'Ministre de l’Économie',sal:180000,path:'politique',lvl:6,req:{skill:65,rep:85}},
 consultant:{t:'Consultant en stratégie',sal:55000,path:'conseil',lvl:2,req:{skill:30}},
 manager_cons:{t:'Manager en cabinet de conseil',sal:95000,path:'conseil',lvl:3,req:{skill:45,rep:45},bonus:0.3},
 associe_cons:{t:'Associé d’un grand cabinet de conseil',sal:400000,path:'conseil',lvl:5,req:{skill:65,rep:60},bonus:1},
 pdg_cac:{t:'PDG salarié d’un groupe du CAC 40',sal:2500000,path:'conseil',lvl:6,req:{skill:78,rep:80},bonus:1.5},
 inspecteur_fisc:{t:'Inspecteur des finances publiques',sal:42000,path:'etat',lvl:2,req:{skill:25}},
 juge:{t:'Juge d’instruction financier',sal:75000,path:'etat',lvl:4,req:{skill:50,rep:50}},
 pnf:{t:'Procureur national financier',sal:150000,path:'etat',lvl:6,req:{skill:70,rep:75}}
};
const LADDER={stagiaire:'conseiller',conseiller:'patrimonial',patrimonial:'directeur_agence',directeur_agence:'directeur_regional',directeur_regional:'dg',analyste:'associate',associate:'vp',trader:'vp',vp:'md',md:'dg',dg:null,gerant:'hedge',hedge:null,amf:'amf_chef',amf_chef:'gouverneur',gouverneur:null,conseiller_min:'dircab',dircab:'ministre',ministre:null,consultant:'manager_cons',manager_cons:'associe_cons',associe_cons:'pdg_cac',pdg_cac:null,inspecteur_fisc:'juge',juge:'pnf',pnf:null};
const PATHS={detail:'🏦 Banque de détail',affaires:'💼 Banque d’affaires',top:'👑 Direction générale',fonds:'📊 Gestion de fonds',regul:'⚖️ Régulation',politique:'🏛️ Politique',conseil:'🧠 Conseil & direction',etat:'🔎 Contrôle de l’État'};

const ORIGINS={
 heritier:{t:'🎩 Héritier d’une famille de banquiers',d:'80 k€ de départ, parents riches, bon réseau. Papa t’a pistonné comme conseiller.',set:{cash:80000,rep:55,skill:16,happy:65},job:'conseiller',pw:[3e6,12e6]},
 ecole:{t:'🎓 Diplômé d’école de commerce',d:'Compétent, embauché en banque d’affaires… mais 25 k€ de prêt étudiant à rembourser.',set:{cash:-25000,rep:42,skill:36,happy:55},job:'analyste',pw:[150000,600000]},
 pdg:{t:'👔 Parachuté PDG',d:'40 ans, ex-haut fonctionnaire : on te confie la direction d’une vraie banque (Nickel, Société Générale…), mais tu n’en possèdes presque rien.',set:{cash:300000,rep:68,skill:60,happy:55,age:40},job:null,pw:[1e6,3e6]},
 debrouillard:{t:'🧢 Débrouillard de quartier',d:'1 500 € en poche, la tchatche. Les soupçons montent 30 % moins vite sur toi.',set:{cash:1500,rep:30,skill:8,happy:70},job:'stagiaire',pw:[5000,40000]}
};

// ---- Marchés ----
const MKT=[
 {tk:'LUXE',n:'LVMH',cat:'action',sec:'luxe',p:640,vol:0.08,drift:0.016,beta:1,div:0.02},
 {tk:'TTF',n:'TotalEnergies',cat:'action',sec:'energie',p:58,vol:0.07,drift:0.011,beta:0.8,div:0.05},
 {tk:'NVAI',n:'Nvidia',cat:'action',sec:'tech',p:160,vol:0.17,drift:0.03,beta:1.6,div:0},
 {tk:'BAGT',n:'Danone',cat:'action',sec:'agro',p:70,vol:0.05,drift:0.008,beta:0.5,div:0.03},
 {tk:'AIRB',n:'Airbus',cat:'action',sec:'transport',p:180,vol:0.1,drift:0.012,beta:1.2,div:0.01},
 {tk:'BETON',n:'Unibail-Rodamco-Westfield',cat:'action',sec:'immo',p:40,vol:0.05,drift:0.007,beta:0.9,div:0.045},
 {tk:'PHAR',n:'Sanofi',cat:'action',sec:'sante',p:72,vol:0.06,drift:0.01,beta:0.6,div:0.03},
 {tk:'ARSN',n:'Thales',cat:'action',sec:'defense',p:250,vol:0.07,drift:0.012,beta:0.7,div:0.02},
 {tk:'GAUL',n:'Société Générale',cat:'action',sec:'banque',p:33,vol:0.09,drift:0.01,beta:1.3,div:0.06},
 {tk:'COCO',n:'Eutelsat',cat:'action',sec:'tech',p:4,vol:0.2,drift:0.025,beta:1.5,div:0},
 {tk:'BTB',n:'Bitcoin',cat:'crypto',sec:'crypto',p:90000,vol:0.42,drift:0.035,beta:2.2,div:0},
 {tk:'CAMB',n:'Ethereum',cat:'crypto',sec:'crypto',p:3200,vol:0.35,drift:0.03,beta:2,div:0},
 {tk:'DOGQ',n:'Dogecoin',cat:'crypto',sec:'crypto',p:0.2,vol:0.6,drift:0.02,beta:2.5,div:0},
 {tk:'OR',n:'Or (l’once)',cat:'matiere',sec:'or',p:2300,vol:0.05,drift:0.008,beta:-0.5,div:0},
 {tk:'PETR',n:'Pétrole (le baril)',cat:'matiere',sec:'petrole',p:80,vol:0.12,drift:0.005,beta:0.6,div:0},
 {tk:'BLE',n:'Blé (la tonne)',cat:'matiere',sec:'ble',p:230,vol:0.09,drift:0.004,beta:0.3,div:0},
 {tk:'OAT',n:'Obligation d’État 10 ans',cat:'oblig',sec:'oblig',p:100,vol:0.012,drift:0,beta:-0.1,div:0}
];
const MK=Object.fromEntries(MKT.map(d=>[d.tk,d]));
const CATS={action:'🏢 Actions',crypto:'🪙 Cryptos',matiere:'🛢️ Or & matières premières',oblig:'📜 Obligations'};
const STOCK_EV=[{t:'scandale comptable',m:-0.4},{t:'rachat surprise',m:0.35},{t:'résultats record',m:0.22},{t:'PDG en garde à vue',m:-0.3},{t:'nouveau produit qui cartonne',m:0.25},{t:'avertissement sur résultats',m:-0.18}];

// Actualité : sec = chocs immédiats par secteur, ev = événement durable (dérive hebdo par secteur pendant d semaines)
const NEWS=[
 {t:'La BCE relève ses taux directeurs de 0,25 point.',big:1,macro:{rate:0.0025},sec:{oblig:-0.02,immo:-0.03,banque:0.03,tech:-0.03}},
 {t:'La BCE baisse ses taux pour soutenir la croissance.',big:1,macro:{rate:-0.0025},sec:{oblig:0.02,immo:0.04,tech:0.04,banque:-0.02}},
 {t:'L’inflation grimpe à son plus haut depuis deux ans.',macro:{infl:0.008},sec:{or:0.04,oblig:-0.02,luxe:-0.02}},
 {t:'L’inflation ralentit nettement en zone euro.',macro:{infl:-0.006},sec:{oblig:0.01,conso:0.02}},
 {t:'Élection présidentielle : les sondages affolent les marchés.',big:1,sec:{banque:-0.06,immo:-0.03,or:0.03},ev:{n:'Incertitude électorale',d:8,sec:{banque:-0.004,luxe:-0.003}}},
 {t:'Guerre commerciale : de nouveaux droits de douane sur le luxe européen.',big:1,sec:{luxe:-0.08,agro:-0.03},ev:{n:'Guerre commerciale',d:20,sec:{luxe:-0.005,transport:-0.003}}},
 {t:'Tensions au Moyen-Orient : le pétrole s’envole.',big:1,sec:{petrole:0.15,energie:0.08,transport:-0.07,defense:0.06},ev:{n:'Crise pétrolière',d:12,sec:{petrole:0.01,transport:-0.004}}},
 {t:'Nouvelle pandémie : les frontières se ferment.',big:1,sec:{transport:-0.2,sante:0.12,tech:0.06,luxe:-0.1,petrole:-0.15},ev:{n:'Pandémie',d:26,sec:{transport:-0.006,sante:0.004,tech:0.003}}},
 {t:'Canicule historique : les récoltes de blé s’effondrent.',sec:{ble:0.18,agro:-0.04}},
 {t:'Accord climatique mondial signé à Genève.',sec:{energie:-0.06,petrole:-0.08,tech:0.03}},
 {t:'Une banque régionale américaine fait faillite. Panique sur le secteur.',big:1,sec:{banque:-0.12,or:0.05,crypto:0.08}},
 {t:'Bulle de l’IA : les géants de la tech battent des records.',sec:{tech:0.1},ev:{n:'Ruée vers l’IA',d:16,sec:{tech:0.006}}},
 {t:'Introduction en bourse géante d’une licorne française.',sec:{tech:0.04,banque:0.02}},
 {t:'Grève générale : le pays tourne au ralenti.',sec:{transport:-0.06,luxe:-0.02,energie:-0.03}},
 {t:'Rumeurs de « Frexit » : l’euro chute.',big:1,sec:{banque:-0.08,oblig:-0.04,or:0.06}},
 {t:'Le gouvernement annonce un grand plan de relance.',sec:{immo:0.05,transport:0.04,banque:0.03,defense:0.02}},
 {t:'Hausse record des budgets de défense en Europe.',sec:{defense:0.12}},
 {t:'Le marché immobilier français se retourne.',sec:{immo:-0.08,banque:-0.03},ev:{n:'Crise immobilière',d:26,sec:{immo:-0.004}}},
 {t:'Un régulateur menace d’interdire les cryptomonnaies.',sec:{crypto:-0.25}},
 {t:'Un grand fonds de pension se met à acheter du Bitcoin.',sec:{crypto:0.3}},
 {t:'Découverte d’un énorme gisement de pétrole au large de la Bretagne.',sec:{petrole:-0.1,energie:0.06}},
 {t:'Eutelsat réussit l’atterrissage de sa fusée réutilisable.',tk:{COCO:0.35}},
 {t:'Fuite de données géante chez Nvidia.',tk:{NVAI:-0.15}},
 {t:'Sanofi obtient l’autorisation d’un médicament contre la calvitie.',tk:{PHAR:0.25}},
 // absurde
 {t:'Invasion de pigeons à La Défense : les traders travaillent depuis chez eux.',fun:1,sec:{banque:-0.01}},
 {t:'Le PDG de Danone arrêté… pour vol de baguettes dans une boulangerie concurrente.',fun:1,tk:{BAGT:-0.12}},
 {t:'Un chat nommé Moustache bat tous les gérants de fonds en choisissant ses actions au hasard.',fun:1,sec:{}},
 {t:'Pénurie mondiale de camembert : l’Ethereum s’envole par solidarité.',fun:1,tk:{CAMB:0.4}},
 {t:'Un influenceur promet de payer son loyer en Dogecoin. Le cours fait ×3.',fun:1,tk:{DOGQ:2}},
 {t:'Airbus lance des vols Paris–Marseille… en montgolfière.',fun:1,tk:{AIRB:-0.06}},
 {t:'Un ministre confond le CAC 40 et un numéro de bus en direct à la télé.',fun:1,sec:{banque:-0.01}},
 {t:'La Société Générale remplace ses conseillers par des perroquets dressés. Les clients adorent.',fun:1,tk:{GAUL:0.08}},
 {t:'Un trader gagne 3 millions en éternuant sur son clavier.',fun:1,sec:{}},
 {t:'Thales livre par erreur 400 tanks… à un club de paintball.',fun:1,tk:{ARSN:-0.1}}
];

// ---- Biens de luxe ----
const ASSETS=[
 {k:'clio',l:'🚗 Clio d’occasion',p:8000,up:300,h:2,r:0,dep:0.97},
 {k:'rolex',l:'⌚ Rolex',p:15000,up:0,h:3,r:3,dep:1.01},
 {k:'tesla',l:'🚙 Tesla',p:55000,up:1000,h:4,r:2,dep:0.97},
 {k:'studio',l:'🏢 Studio à Paris (résidence principale)',p:280000,up:1500,h:5,r:3,dep:'immo'},
 {k:'porsche',l:'🏎️ Porsche 911',p:180000,up:3500,h:7,r:6,dep:0.97},
 {k:'maison',l:'🏡 Maison avec jardin',p:600000,up:3000,h:9,r:4,dep:'immo'},
 {k:'lambo',l:'🐂 Lamborghini',p:350000,up:8000,h:9,r:8,dep:0.96},
 {k:'villa',l:'🌴 Villa à Saint-Tropez',p:3500000,up:15000,h:14,r:12,dep:'immo'},
 {k:'yacht',l:'🛥️ Yacht',p:8000000,up:120000,h:16,r:15,dep:0.97},
 {k:'chateau',l:'🏰 Château dans le Bordelais',p:12000000,up:50000,h:18,r:18,dep:'immo'},
 {k:'jet',l:'✈️ Jet privé',p:25000000,up:350000,h:20,r:20,dep:0.97}
];

// ---- Immobilier locatif (loyer mensuel) ----
const PROPS=[
 {k:'studio_lille',l:'Studio étudiant à Lille',p:120000,rent:550},
 {k:'t2_lyon',l:'T2 à Lyon',p:220000,rent:850},
 {k:'maison_bdx',l:'Maison à Bordeaux',p:380000,rent:1300},
 {k:'local',l:'Local commercial',p:450000,rent:2600},
 {k:'t3_paris',l:'T3 à Paris',p:620000,rent:1950},
 {k:'immeuble',l:'Immeuble de 8 appartements à Marseille',p:2200000,rent:11000},
 {k:'residence',l:'Résidence étudiante',p:4000000,rent:24000},
 {k:'hotel',l:'Hôtel particulier à Paris',p:9000000,rent:32000},
 {k:'tour',l:'Tour de bureaux à La Défense',p:45000000,rent:280000}
];

// ---- Banque : rôles clés, effectifs, produits, filiales, concurrents ----
const TRAITS={
 'Loyal':{d:'Ne te trahira jamais (ou presque)',loy:25,sal:1},
 'Ambitieux':{d:'Bosse dur, mais lorgne ta place',comp:5,loy:-15,sal:1.1},
 'Génie':{d:'Exceptionnel, et le sait',comp:15,sal:1.5},
 'Véreux':{d:'Pas très net… mais efficace',comp:5,loy:-10,sal:0.9},
 'Fêtard':{d:'Génial en soirée client, ingérable le reste du temps',comp:0,sal:1},
 'Prudent':{d:'Limite les risques',comp:0,sal:1},
 'Requin':{d:'Agressif, gros résultats, gros risques',comp:10,sal:1.3}
};
const RIVALS0=[
 {id:'zap',n:'Nickel',cap:25e6,clients:400000,rate:0.025,branches:0},
 {id:'terr',n:'Crédit Mutuel Arkéa',cap:3e8,clients:1.5e6,rate:0.018,branches:120},
 {id:'hex',n:'La Banque Postale',cap:2e9,clients:6e6,rate:0.015,branches:900},
 {id:'gaul',n:'Société Générale',cap:5e9,clients:1.2e7,rate:0.012,branches:2100},
 {id:'ca',n:'Crédit Agricole',cap:4e10,clients:2.4e7,rate:0.012,branches:7000},
 {id:'bnp',n:'BNP Paribas',cap:7e10,clients:2.5e7,rate:0.011,branches:1700}
];
const NEW_RIVALS=['Revolut','BoursoBank','Qonto','N26','Hello bank!'];

// ---- Personnes ----
const PRENOMS=['Kevin','Nathalie','Jean-Pierre','Inès','Mohamed','Chloé','Patrick','Sofia','Thierry','Léa','Bruno','Aïcha','Gérard','Manon','Yanis','Sandrine'];
const NOMS=['Martin','Bernard','Dubois','Moreau','Lefebvre','Garcia','Roux','Fournier','Morel','Benali','Lambert','Fontaine','Girard','Mercier','Blanc','Chevalier'];
const MALE=['Lucas','Hugo','Louis','Gabriel','Arthur','Jules','Adam','Raphaël','Léo','Noah','Nathan','Ethan','Sacha','Malo','Yanis','Rayan'];
const FEMALE=['Emma','Jade','Louise','Alice','Chloé','Lina','Léa','Rose','Anna','Mila','Inès','Ambre','Julia','Mia','Zoé','Lou'];
const PARTNERS=['Camille','Alex','Sarah','Julien','Yasmine','Thomas','Emma','Lucas','Nora','Hugo','Inès','Maxime'];
const FRIEND_TYPES=[['Ami d’enfance','toujours là pour toi'],['Collègue','connaît tous les ragots'],['Fêtard','connaît les meilleures soirées'],['Héritier','très riche, un peu perdu'],['Startuppeur','a toujours une idée de génie'],['Avocat','utile en cas de pépin']];
const METIERS=[['fonctionnaire',-0.05],['infirmière',-0.03],['chauffeur VTC',0.06],['intermittent du spectacle',0.1],['ingénieur',-0.04],['influenceur',0.15],['plombier',-0.02],['retraité',-0.03],['auto-entrepreneur',0.08]];
const BOITES=['Boulangerie Dupain','Garage du Centre','Kebab Le Royal','BTP Martin & Fils','Vélos Électriques Lyonnais','Pizzeria Mamma Mia','Salle de sport IronFit','Fromagerie du Terroir'];
const STARTUPS=['Uber pour chiens','des NFT de baguettes','une IA qui écrit des poèmes pour chats','une appli de rencontre pour traders','la blockchain du fromage','des trottinettes volantes','un métavers pour retraités'];
const LOUCHES=['M. Smith, holding au Panama','Société Écran SARL (Chypre)','Tonton Gégé, “dans l’import-export”','Un prince très généreux (Liechtenstein)'];
const LTYPES=[
 {l:'Crédit immobilier',who:'p',amt:[120,380],rate:[0.03,0.045],risk:[0.02,0.14],dur:20,w:4},
 {l:'Crédit conso',who:'p',amt:[5,35],rate:[0.06,0.13],risk:[0.06,0.35],dur:8,w:3,why:['pour un écran 85 pouces','pour un mariage','pour une voiture','pour “investir en crypto”','pour partir à Ibiza']},
 {l:'Prêt professionnel',who:'c',amt:[60,600],rate:[0.04,0.075],risk:[0.04,0.3],dur:12,w:3},
 {l:'Prêt startup',who:'s',amt:[150,900],rate:[0.08,0.13],risk:[0.25,0.6],dur:12,w:2},
 {l:'Financement “import-export”',who:'x',amt:[200,1200],rate:[0.12,0.2],risk:[0.15,0.45],dur:8,w:1,shady:true}
];

// ---- Loisirs ----
const ARTISTS=[['Lucien Ombre',0.04],['Mira Kandel',0.08],['Collectif Néon',0.12],['Hugo Vasseur',0.02],['Yuna Sato',0.1],['Le Peintre Masqué',0.15],['Odette Marchal',0.03]];
const ART_TITLES=['Rêverie d’un banquier','Krach n°5','Le Coffre Vide','Portrait d’un trader triste','Composition en euros','La Baguette Bleue','Nuit sur la Défense','Liquidités','Le Dernier Bonus','Solitude du Golden Boy'];
const HORSE_NAMES=['Éclair de Deauville','Petit Trader','Bonus Annuel','Krach Boum','Royal Livret','Taux Zéro','Prince du CAC','Dividende Express','Belle Liquidité','Mister Subprime'];

// ---- Santé ----
const CONDS={
 grippe:{n:'Grippe',hp:-0.6,treat:'Consultation médecin',cost:25,ch:0.9,auto:0.3},
 hyper:{n:'Hypertension',hp:-0.08,treat:'Traitement + suivi cardio',cost:150,ch:0.35},
 ulcere:{n:'Ulcère à l’estomac',hp:-0.05,hap:-0.05,treat:'Gastro-entérologue',cost:300,ch:0.7},
 dos:{n:'Hernie discale',hp:-0.04,hap:-0.08,treat:'Opération du dos',cost:6000,ch:0.85},
 depr:{n:'Dépression',hp:-0.03,hap:-0.3,treat:'Séances de thérapie',cost:600,ch:0.3},
 diab:{n:'Diabète',hp:-0.06,treat:'Suivi diabétologue',cost:100,ch:0.2},
 foie:{n:'Cirrhose du foie',hp:-0.25,treat:'Hépatologue + sevrage',cost:2000,ch:0.2},
 cancer:{n:'Cancer',hp:-0.45,treat:'Chimiothérapie',cost:0,ch:0.3}
};
const SURGERY=[{l:'Implants capillaires',cost:8000,g:[4,9]},{l:'Rhinoplastie',cost:12000,g:[5,12]},{l:'Lifting complet',cost:25000,g:[6,15]},{l:'Transformation totale (clinique suisse)',cost:80000,g:[10,22]}];
