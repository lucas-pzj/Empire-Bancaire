// ================= GRAND MONDE BANCAIRE : 350+ banques réelles, noms uniques, morts définitives =================
const BTYPE={univ:'🏛️ Universelle',mutu:'🤝 Mutualiste',reg:'📍 Régionale',priv:'💎 Banque privée',aff:'🎩 Banque d’affaires',neo:'📱 Néobanque',cred:'💳 Crédit conso',pub:'🏢 Publique',isl:'☪️ Islamique',inv:'📈 Investissement'};
// France : nom|type|valeur (M€, échelle du jeu)|L = arrive plus tard
const FR_DB=`LCL|univ|3000;CIC|univ|2600;Crédit Mutuel Alliance Fédérale|mutu|18000;HSBC Continental Europe|univ|1800;Natixis|aff|4000;BRED Banque Populaire|mutu|900;Banque Palatine|univ|180;Crédit Coopératif|mutu|160;Bpifrance|pub|6000;Caisse des Dépôts|pub|9000;BforBank|neo|90;Revolut|neo|900;BoursoBank|neo|700;Qonto|neo|450;N26|neo|350;Hello bank!|neo|200;Shine|neo|60;Sumeria|neo|120;Ma French Bank|neo|40;Trade Republic|neo|500;bunq|neo|150;Fortuneo|neo|180;Monabanq|neo|60
CA Île-de-France|reg|900;CA Nord de France|reg|520;CA Brie Picardie|reg|480;CA Normandie-Seine|reg|380;CA Atlantique Vendée|reg|420;CA Aquitaine|reg|450;CA Pyrénées Gascogne|reg|300;CA Toulouse 31|reg|260;CA Languedoc|reg|420;CA Provence Côte d’Azur|reg|400;CA Alpes Provence|reg|340;CA des Savoie|reg|360;CA Centre-Est|reg|480;CA Sud Rhône Alpes|reg|380;CA Loire Haute-Loire|reg|200;CA Centre Loire|reg|330;CA Touraine Poitou|reg|280;CA Charente-Maritime Deux-Sèvres|reg|260;CA Finistère|reg|270;CA Morbihan|reg|220;CA Côtes d’Armor|reg|200;CA Ille-et-Vilaine|reg|240;CA Lorraine|reg|250;CA Alsace Vosges|reg|300;CA Champagne-Bourgogne|reg|300;CA Franche-Comté|reg|230;CA Centre France|reg|380;CA Sud Méditerranée|reg|200;CA Corse|reg|90;CA Normandie|reg|330;CA Anjou Maine|reg|360;CA Val de France|reg|260;CA Nord Midi-Pyrénées|reg|330;CA Charente-Périgord|reg|200;CA Martinique-Guyane|reg|80;CA de La Réunion|reg|120
BP Rives de Paris|mutu|420;BP Val de France|mutu|300;BP Grand Ouest|mutu|380;BP Aquitaine Centre Atlantique|mutu|360;BP Occitane|mutu|340;BP Méditerranée|mutu|260;BP Auvergne Rhône Alpes|mutu|520;BP Alsace Lorraine Champagne|mutu|420;BP Bourgogne Franche-Comté|mutu|300;BP du Nord|mutu|220;BP du Sud|mutu|260
CE Île-de-France|mutu|600;CE Hauts de France|mutu|400;CE Normandie|mutu|280;CE Bretagne Pays de Loire|mutu|420;CE Aquitaine Poitou-Charentes|mutu|400;CE Midi-Pyrénées|mutu|300;CE Languedoc-Roussillon|mutu|260;CE Provence-Alpes-Corse|mutu|380;CE Côte d’Azur|mutu|240;CE Rhône Alpes|mutu|500;CE Loire Drôme Ardèche|mutu|220;CE Auvergne Limousin|mutu|220;CE Bourgogne Franche-Comté|mutu|250;CE Grand Est Europe|mutu|380;CE Loire-Centre|mutu|240
Crédit Mutuel de Bretagne|mutu|500;Crédit Mutuel du Sud-Ouest|mutu|160;Crédit Mutuel Maine-Anjou Basse-Normandie|mutu|300;Crédit Mutuel Océan|mutu|240;Crédit Mutuel Nord Europe|mutu|420;Crédit Mutuel Centre Est Europe|mutu|600;Crédit Mutuel Massif Central|mutu|150;Crédit Mutuel Antilles-Guyane|mutu|70
CIC Ouest|reg|300;CIC Nord Ouest|reg|260;CIC Est|reg|360;CIC Lyonnaise de Banque|reg|380;CIC Sud Ouest|reg|280;Banque Kolb|reg|60;Banque Laydernier|reg|70;Banque Nuger|reg|50;Banque Rhône-Alpes|reg|90;Banque Tarneaud|reg|80;Société Marseillaise de Crédit|reg|140;Banque de Savoie|reg|60;Banque Chaix|reg|50;Banque Dupuy de Parseval|reg|45;Banque Courtois|reg|80;Banque Marze|reg|30;Banque Populaire de l’Ouest|mutu|200
Rothschild & Co|aff|3200;Lazard Frères Banque|aff|1400;Edmond de Rothschild|priv|900;Oddo BHF|priv|700;Banque Transatlantique|priv|260;Neuflize OBC|priv|400;Banque Hottinguer|priv|80;Banque Richelieu|priv|120;Indosuez Wealth Management|priv|600;Swiss Life Banque Privée|priv|150;Mirabaud France|priv|90;Messier & Associés|aff|60;Banque Wormser Frères|priv|40;Banque Delubac & Cie|priv|70;Banque BCP|univ|160;Banque Degroof Petercam France|priv|110;Banque de Baecque Beau|priv|50;Banque Martin Maurel|priv|200;CFCAL|cred|80;My Money Bank|cred|250
Cofidis|cred|900;Floa|cred|220;Younited|cred|300;Carrefour Banque|cred|400;Oney|cred|350;Franfinance|cred|300;Allianz Banque|univ|180;Banque BIA|univ|60
Helios|neo|25|L;Green-Got|neo|20|L;Memo Bank|neo|60|L;Swan|neo|80|L;Vivid Money|neo|70|L;Pixpay|neo|20|L;Kard|neo|15|L;Manager.one|neo|20|L;Xaalys|neo|10|L;Wise|neo|300|L;Lunar|neo|60|L;Monese|neo|40|L;Mansa|neo|15|L`;
// Monde : pays -> nom|type|valeur (M€)|L
const WR_DB={
us:`JPMorgan Chase|univ|550000;Bank of America|univ|280000;Wells Fargo|univ|180000;Goldman Sachs|aff|130000;Citigroup|univ|110000;Morgan Stanley|aff|160000;U.S. Bancorp|univ|65000;PNC Financial|univ|65000;Truist|univ|50000;Capital One|cred|60000;Charles Schwab|inv|120000;BNY Mellon|inv|50000;State Street|inv|25000;American Express|cred|160000;Citizens Financial|reg|18000;Fifth Third|reg|25000;KeyCorp|reg|15000;M&T Bank|reg|28000;Huntington|reg|20000;Regions|reg|20000;Ally Financial|neo|11000;Chime|neo|12000|L;SoFi|neo|9000|L;Silvergate Capital|reg|800|L`,
ca:`Royal Bank of Canada|univ|150000;TD Bank|univ|100000;Scotiabank|univ|55000;BMO|univ|60000;CIBC|univ|45000;Banque Nationale du Canada|univ|30000;Desjardins|mutu|25000;Laurentian Bank|reg|1000;EQ Bank|neo|2500|L`,
mx:`BBVA México|univ|40000;Banorte|univ|25000;Santander México|univ|12000;Banamex|univ|15000;Inbursa|univ|14000;Banco Azteca|reg|5000;Nu México|neo|2000|L`,
br:`Itaú Unibanco|univ|50000;Banco do Brasil|pub|30000;Bradesco|univ|28000;Caixa Econômica Federal|pub|25000;BTG Pactual|aff|28000;Santander Brasil|univ|18000;Nubank|neo|45000|L;Banco Inter|neo|3000;C6 Bank|neo|3500|L;XP Inc|inv|9000`,
gb:`HSBC|univ|160000;Barclays|univ|40000;Lloyds Banking Group|univ|42000;NatWest|univ|38000;Standard Chartered|univ|28000;Santander UK|univ|15000;Nationwide|mutu|20000;Monzo|neo|5000|L;Starling Bank|neo|3000|L;Metro Bank|reg|900;Coutts|priv|4000;Close Brothers|aff|1500;OakNorth|neo|3000|L`,
de:`Deutsche Bank|univ|30000;Commerzbank|univ|20000;DZ Bank|mutu|18000;KfW|pub|30000;LBBW|reg|9000;BayernLB|reg|8000;Helaba|reg|7000;Hamburger Sparkasse|mutu|4000;Sparkasse KölnBonn|mutu|2500;DKB|neo|5000;Berenberg|priv|2000;Metzler|priv|1200;Solaris|neo|600|L`,
es:`Santander|univ|80000;BBVA|univ|60000;CaixaBank|univ|40000;Sabadell|univ|12000;Bankinter|univ|7000;Unicaja|reg|3500;Kutxabank|reg|4000;Abanca|reg|4500;Ibercaja|reg|3000;Openbank|neo|2000|L`,
it:`Intesa Sanpaolo|univ|70000;UniCredit|univ|60000;Banco BPM|univ|10000;Monte dei Paschi|univ|8000;BPER Banca|univ|9000;Mediobanca|aff|11000;Banca Mediolanum|priv|8000;Credem|reg|3500;Fineco|neo|9000;Banca Generali|priv|5500`,
be:`KBC|univ|28000;Belfius|univ|10000;BNP Paribas Fortis|univ|22000;ING Belgique|univ|9000;Argenta|reg|3000;Degroof Petercam|priv|1500;Crelan|mutu|2000`,
ch:`UBS|univ|90000;Pictet|priv|9000;Julius Baer|priv|12000;Lombard Odier|priv|6000;Raiffeisen Suisse|mutu|15000;Zürcher Kantonalbank|reg|14000;Vontobel|priv|3500;EFG International|priv|4000;Banque Cantonale Vaudoise|reg|8000;PostFinance|pub|6000;Mirabaud|priv|1500;Neon|neo|150|L;Yuh|neo|200|L`,
lu:`BGL BNP Paribas|univ|7000;Spuerkeess|pub|6000;Banque Internationale à Luxembourg|univ|3000;Banque Raiffeisen Luxembourg|mutu|900;Banque de Luxembourg|priv|1500;Quintet Private Bank|priv|1800`,
ky:`Butterfield|priv|1800;Cayman National Bank|reg|500`,
ma:`Attijariwafa Bank|univ|12000;Bank of Africa|univ|4000;Banque Centrale Populaire|mutu|5500;CIH Bank|reg|1200;Crédit du Maroc|univ|900;Saham Bank|univ|1500;Al Barid Bank|pub|500;CDG Capital|aff|400`,
ng:`Zenith Bank|univ|2000;Access Bank|univ|1500;Guaranty Trust Bank|univ|2200;First Bank of Nigeria|univ|1200;UBA|univ|1600;Stanbic IBTC|univ|1000;Fidelity Bank|reg|500;Opay|neo|2000|L;Moniepoint|neo|1000|L;Kuda|neo|500|L`,
za:`Standard Bank|univ|20000;FirstRand|univ|22000;Absa|univ|8000;Nedbank|univ|7000;Capitec|neo|18000;Investec|aff|6000;Discovery Bank|neo|1000|L;TymeBank|neo|1300|L`,
ae:`First Abu Dhabi Bank|univ|40000;Emirates NBD|univ|35000;Abu Dhabi Commercial Bank|univ|17000;Dubai Islamic Bank|isl|12000;Mashreq|univ|11000;Abu Dhabi Islamic Bank|isl|11000;Wio Bank|neo|1500|L`,
sa:`Al Rajhi Bank|isl|90000;Saudi National Bank|univ|55000;Riyad Bank|univ|21000;SAB|univ|19000;Alinma Bank|isl|18000;Banque Saudi Fransi|univ|11000;Arab National Bank|univ|10000;STC Bank|neo|1500|L`,
ru:`Sberbank|univ|25000;VTB|pub|6000;Gazprombank|univ|5000;Alfa-Bank|univ|4000;T-Bank|neo|6000;Sovcombank|reg|2500`,
in:`HDFC Bank|univ|140000;State Bank of India|pub|80000;ICICI Bank|univ|100000;Axis Bank|univ|38000;Kotak Mahindra|univ|42000;IndusInd Bank|univ|9000;Bank of Baroda|pub|13000;Punjab National Bank|pub|12000;Yes Bank|reg|7000`,
cn:`ICBC|pub|250000;China Construction Bank|pub|200000;Agricultural Bank of China|pub|190000;Bank of China|pub|160000;Bank of Communications|pub|60000;China Merchants Bank|univ|110000;Industrial Bank|univ|45000;Ping An Bank|univ|25000;WeBank|neo|25000|L;MYbank|neo|10000|L;Ant Group|neo|70000|L`,
jp:`Mitsubishi UFJ|univ|120000;Sumitomo Mitsui|univ|85000;Mizuho|univ|55000;Resona|reg|17000;Japan Post Bank|pub|35000;Nomura|aff|17000;SBI Shinsei Bank|reg|4000;Rakuten Bank|neo|6000;Sony Bank|neo|2500`,
sg:`DBS|univ|80000;OCBC|univ|50000;UOB|univ|40000;GXS Bank|neo|800|L;Trust Bank|neo|900|L;MariBank|neo|500|L`,
hk:`Hang Seng Bank|univ|22000;BOC Hong Kong|univ|35000;Bank of East Asia|univ|3000;Dah Sing Bank|reg|1200;ZA Bank|neo|1500|L;Mox Bank|neo|900|L`,
au:`Commonwealth Bank|univ|150000;Westpac|univ|65000;ANZ|univ|55000;NAB|univ|70000;Macquarie|aff|50000;Bendigo and Adelaide|reg|4500;Bank of Queensland|reg|2800;Judo Bank|neo|900|L`};
function parseDB(s){return s.split(/[;\n]/).map(x=>x.trim()).filter(Boolean).map(x=>{const [n,t,v,l]=x.split('|');return {n,t,v:+v*1e6,late:l==='L'}})}
const FRB=parseDB(FR_DB),WRB=Object.entries(WR_DB).flatMap(([c,s])=>parseDB(s).map(o=>({...o,home:c})));
// ---- Noms inventés crédibles par pays ----
const GENB={fr:[['Banque ','Crédit ','Caisse ','Société Générale de ','Compagnie Financière de '],['Lyonnaise','du Rhône','de Provence','Atlantique','du Val de Loire','de Gascogne','Alpine','du Léman','Normande','Picarde','Bretonne','de l’Hexagone','Méridionale','Vendéenne','des Flandres','Champenoise','Occitane','du Dauphiné','Savoyarde','Lorraine'],['néo',['Kliq','Fluo','Nova','Pépite','Hublo','Vélo','Lumo','Ciel','Plume','Okto','Zéphyr','Brio','Alto','Lucie']]],
 gb:[['','Royal ','First '],['Thames','Mercia','Wessex','Northumbria','Albion','Pennine','Cotswold','Clydesdale','Severn','Kensington'],[' Bank',' Building Society',' & Co',' Capital']],
 us:[['First ','Great ','Pacific ','Liberty ','Union ','Frontier '],['Ohio','Texas','Hudson','Sierra','Prairie','Golden Gate','Cascade','Bayou','Rocky Mountain','Lakeshore'],[' Bancorp',' Bank',' Financial',' Trust']],
 de:[['','Volksbank ','Sparkasse ','Bankhaus '],['Rhein','Main','Elbe','Schwaben','Franken','Breisgau','Westfalen','Ostsee','Harz','Allgäu'],['bank','-Bank',' AG','']],
 es:[['Banco ','Caja ','Banca '],['de Levante','Castellano','Andaluz','del Cantábrico','de Aragón','Atlántico','de Navarra','Mediterráneo','de Galicia','Ibérico'],['']],
 it:[['Banca ','Banco ','Cassa di Risparmio '],['di Romagna','del Piemonte','Lombarda','di Sicilia','Toscana','Veneta','dell’Adriatico','di Liguria','Etrusca','del Salento'],['']],
 ch:[['Banque ','Bank ','Privatbank '],['du Léman','Alpina','Helvetia','Rigi','Jura','Engadin','Lugano','Aare','Valais','Gotthard'],['',' SA',' AG']],
 be:[['Banque ','Bank '],['Brabant','Ardenne','Flandria','Meuse','Escaut','Hainaut','Liège','Gand'],['',' Belgium']],
 lu:[['Banque ','Bank '],['Moselle','Kirchberg','Ardennes','Alzette','Luxor'],[' Luxembourg',' SA']],
 ca:[['Banque ','','First '],['Laurentienne','Maple','Yukon','Prairie','Saint-Laurent','Okanagan','Acadia','Fraser'],['',' Bank',' Financière']],
 mx:[['Banco ','Banca '],['del Bajío','Azteca','Maya','Jalisco','del Pacífico','Sonora','Yucatán','Oaxaca'],['']],
 br:[['Banco ','Banco '],['Paulista','Carioca','Mineiro','Gaúcho','Amazônia','Nordeste','Cerrado','Bahia'],['',' Digital']],
 ma:[['Banque ','Crédit '],['de l’Atlas','du Souss','Marocaine','du Rif','Saharienne','Chérifienne','de Tanger','du Maghreb'],['']],
 ng:[['','First ','Union '],['Lagos','Niger Delta','Sahel','Abuja','Benue','Kano','Ibadan','Calabar'],[' Bank',' Microfinance Bank',' Trust']],
 za:[['','First '],['Cape','Highveld','Karoo','Zulu','Limpopo','Drakensberg','Kalahari','Garden Route'],[' Bank',' Capital',' Mutual']],
 ae:[['','Bank of '],['Sharjah','Ajman','Fujairah','Al Ain','Ras Al Khaimah','Jumeirah','Umm Al Quwain','Gulf'],[' Bank',' Islamic Bank','']],
 sa:[['','Bank '],['Al Bilad','Najd','Hejaz','Tabuk','Asir','Qassim','Jeddah','Dammam'],[' Bank',' Islamic','']],
 ru:[['','Bank '],['Ural','Volga','Sibir','Neva','Baikal','Kama','Don','Kuban'],['bank','prombank','sib','']],
 in:[['','Bank of '],['Mumbai','Deccan','Kerala','Punjab','Bengal','Gujarat','Rajasthan','Madras'],[' Bank',' Finance',' Co-operative Bank']],
 cn:[['Bank of ','','China '],['Shenzhen','Hangzhou','Chengdu','Suzhou','Nanjing','Xiamen','Qingdao','Wuhan'],[' Bank',' Rural Commercial Bank',' City Commercial Bank']],
 jp:[['','Bank of '],['Kansai','Hokkaido','Kyushu','Chiba','Shizuoka','Tohoku','Hiroshima','Okinawa'],[' Bank',' Shinkin','']],
 sg:[['','Lion ','Merlion '],['Straits','Marina','Orchard','Raffles','Sentosa','Temasek'],[' Bank',' Digital Bank',' Capital']],
 hk:[['','Kowloon ','Victoria '],['Harbour','Peak','Lantau','Wan Chai','Aberdeen','Pearl'],[' Bank',' Finance',' Savings Bank']],
 au:[['','Great Southern ','First '],['Murray','Tasman','Kimberley','Coral','Outback','Gippsland','Adelaide Hills','Hunter'],[' Bank',' Mutual',' Credit Union']],
 ky:[['','Grand '],['Cayman','Seven Mile','Bodden','Rum Point'],[' Bank',' Trust']]};
function used(n){return S.bnUsed.includes(n)||(typeof groupAll==='function'&&S.bank&&groupAll().some(b=>b.name===n))}
function genBankName(c){const G=GENB[c]||GENB.fr;for(let k=0;k<40;k++){let n;if(c==='fr'&&Math.random()<0.35){n=pick(G[2][1])+pick(['',' Bank',' Banque','']);}else{const suf=c==='fr'?'':pick(G[2]);n=(pick(G[0])+pick(G[1])+suf).replace(/\s+/g,' ').trim()}if(!used(n)&&!(S.bank&&S.bank.name===n))return n}return null}
function mkDom(o){const v=o.v*R(0.85,1.15),t=o.t;const cpc={reg:R(250,450),mutu:R(250,450),univ:R(250,500),priv:R(6000,20000),aff:R(30000,60000),neo:R(40,140),cred:R(120,220),pub:R(2000,5000)}[t]||300;
 return {id:uid(),n:o.n,t,cap:v,clients:Math.round(v/cpc),rate:R(0.012,0.025),branches:['reg','mutu','univ'].includes(t)?Math.round(v/R(1.2e6,2e6)):t==='priv'?RI(3,30):0,ceo:ceoFor('fr'),h:[],ev:o.ev||'',born:o.born??0}}
function mkWorld(o){return {id:uid(),n:o.n,t:o.t,f:CTRY[o.home]?CTRY[o.home].f:'🌍',home:o.home,v:o.v*R(0.85,1.15),ceo:ceoFor(o.home),h:[],ev:o.ev||'',born:o.born??0}}
function bankTarget(){return {dom:FRB.filter(x=>!x.late).length+6,wr:WRB.filter(x=>!x.late).length+8}}
function ensureBanks(o){o.bnUsed??=null;o.bnDead??=[];if(o.bnUsed){netMigrate(o);return}
 const mine=new Set([o.bank&&o.bank.name,...(o.banks||[]).map(b=>b.name)].filter(Boolean));
 const dead=new Set();(o.wnews||[]).forEach(w=>{const m=/FAILLITE : (.+?) s’effondre/.exec(w.t);if(m)dead.add(m[1])});(o.failing||[]).forEach(F=>dead.add(F.n));(o.log||[]).forEach(x=>{const m=/Rachat de (.+?)\./.exec(x.m||'');if(m)dead.add(m[1])});
 o.bnDead=[...dead];const have=new Set([...(o.rivals||[]).map(r=>r.n),...(o.wr||[]).map(r=>r.n)]);
 const S0=S;S=o;
 // nettoyer les doublons existants
 const seen=new Set();o.rivals=(o.rivals||[]).filter(r=>!seen.has(r.n)&&seen.add(r.n));o.wr=(o.wr||[]).filter(r=>!seen.has(r.n)&&seen.add(r.n));
 o.rivals.forEach(r=>{const d=FRB.find(x=>x.n===r.n);r.t??=d?d.t:(r.cap>1e10?'univ':'neo')});o.wr.forEach(r=>{const d=WRB.find(x=>x.n===r.n);r.t??=d?d.t:'univ';if(d&&r.home!==d.home){r.home=d.home;r.f=CTRY[d.home].f}});
 FRB.filter(x=>!x.late&&!have.has(x.n)&&!dead.has(x.n)&&!mine.has(x.n)).forEach(x=>o.rivals.push(mkDom(x)));
 WRB.filter(x=>!x.late&&!have.has(x.n)&&!dead.has(x.n)&&!mine.has(x.n)&&!seen.has(x.n)).forEach(x=>o.wr.push(mkWorld(x)));
 netMigrate(o);
 o.bnUsed=[...new Set([...o.rivals.map(r=>r.n),...o.wr.map(r=>r.n),...dead,...mine,...RIVALS0.map(r=>r.n)])];
 S=S0}
// ---- Naissances : vraies banques en réserve d'abord, puis banques inventées ----
function bankBirth(imp){const T=bankTarget();
 const pd=0.05+Math.max(0,T.dom-S.rivals.length)*0.01-(S.rivals.length>T.dom*1.15?0.04:0);
 if(Math.random()<pd){const res=FRB.filter(x=>x.late&&!used(x.n));let o=res.length&&Math.random()<0.7?{...pick(res)}:null;
  if(!o){const n=genBankName('fr');if(n){const t=pick(['neo','neo','neo','reg','priv','cred','aff']);o={n,t,v:{neo:R(8,60),reg:R(40,150),priv:R(20,90),cred:R(30,120),aff:R(15,60)}[t]*1e6}}}
  if(o){o.born=S.week;o.ev='Lancement';const r=mkDom(o);S.rivals.push(r);S.bnUsed.push(r.n);wnews(`Nouvelle banque en France : ${r.n} se lance`);imp.push(`🆕 ${BTYPE[r.t]||'Banque'} : <b>${esc(r.n)}</b> se lance en France.`)}}
 const pw=0.07+Math.max(0,T.wr-S.wr.length)*0.01-(S.wr.length>T.wr*1.15?0.05:0);
 if(Math.random()<pw){const res=WRB.filter(x=>x.late&&!used(x.n));let o=res.length&&Math.random()<0.6?{...pick(res)}:null;
  if(!o){const home=pick(Object.keys(CTRY).filter(c=>c!=='ky'||Math.random()<0.2)),n=genBankName(home);if(n){const t=pick(['neo','neo','univ','reg','priv','isl'].filter(x=>x!=='isl'||['ae','sa','ma'].includes(home)));o={n,t,home,v:R(3e8,6e9)}}}
  if(o){o.born=S.week;o.ev='Nouvelle venue';const r=mkWorld(o);S.wr.push(r);S.bnUsed.push(r.n);wnews(`${r.f} ${r.n} débarque sur la scène bancaire mondiale`)}}}
function markDead(n){if(!S.bnDead.includes(n))S.bnDead.push(n);if(!used(n))S.bnUsed.push(n)}
// ---- Petites banques : croissance des jeunes, faillites plus probables chez les fragiles ----
function smallBanksMonth(imp){const krach=S.market.regime==='krach';
 S.wr.forEach(r=>{if(r.born&&S.week-r.born<520&&r.v<1e10)r.v*=1+R(-0.005,0.025)});
 S.rivals.concat(S.wr).forEach(r=>{if(!r.h)return;if(r.h.length>24)r.h.splice(0,r.h.length-24);const L=r.h.length-1;if(L>=0)r.h[L]=+(+r.h[L]).toPrecision(3)});
 // une jeune pousse sur 3 meurt dans ses 5 premières années
 if(Math.random()<(krach?0.05:0.012)){const young=allBanks().filter(x=>x.r.born&&S.week-x.r.born<260&&x.v<2e9);if(young.length){const B=pick(young),r=B.r;
  if(B.dom)S.rivals=S.rivals.filter(x=>x!==r);else S.wr=S.wr.filter(x=>x!==r);if(S.stakes[r.id]){delete S.stakes[r.id];imp.push(`💀 Tu perds ta participation dans ${r.n}.`)}markDead(r.n);wnews(`FAILLITE : ${r.n} s’effondre`);imp.push(`💀 La jeune ${B.dom?'banque':'banque étrangère'} <b>${esc(r.n)}</b> met la clé sous la porte.`);addFailing(r,B.dom)}}}
// ---- Liste filtrable du monde bancaire ----
const WBF={q:'',c:'all',t:'all',n:25};
function wbSet(k,v){WBF[k]=v;if(k!=='n')WBF.n=25;render()}
function worldBankSection(){return sec('e_wbank',`🏦 Le monde bancaire (${S.rivals.length+S.wr.length} banques)`,()=>{
 let rows=allBanks().map(x=>({...x,me:false})).concat(S.bank?[{r:{n:S.bank.name,id:'me',t:'univ'},v:bankValue(),me:true,dom:true}]:[]).sort((a,c)=>c.v-a.v);rows.forEach((x,i)=>x.rk=i+1);
 let h=`<p class="muted">Les banques vivent leur vie : créations, faillites, fusions, scandales. Une banque morte ne revient jamais d’elle-même. Touche une banque pour voir sa fiche.</p>`;
 const st=Object.entries(S.stakes);if(st.length)h+=`<p><b>📊 Tes participations</b> (${fmt(stakeValue())})</p>`+st.map(([id,s])=>{const B=findBank(id);return B?`<div class="stock" onclick="if(!queue.length)openModal(bankFile('${id}'))"><div class="nm"><b>${esc(B.r.n)}</b><small>${pc(s.pct,1)} · payé ${fmt(s.cost)}</small></div><div class="px ${B.v*s.pct>=s.cost?'up':'down'}">${fmt(B.v*s.pct)}</div></div>`:''}).join('');
 if(S.wnews.length)h+=`<p style="margin-top:8px"><b>📰 Actualité bancaire</b></p>`+S.wnews.slice(0,6).map(n=>`<div class="log"><span>${n.d}</span>${esc(n.t)}</div>`).join('');
 h+=failSection();
 const ctr=[...new Set(S.wr.map(r=>r.home))].sort((a,c)=>(CTRY[a]?.n||a).localeCompare(CTRY[c]?.n||c));
 h+=`<p style="margin-top:8px"><b>🏆 Classement</b></p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0"><input id="wbq" placeholder="🔎 Rechercher une banque" value="${esc(WBF.q)}" onchange="wbSet('q',this.value)" style="flex:1 1 100%;padding:8px;border-radius:8px"><select onchange="wbSet('c',this.value)" style="flex:1;padding:6px;border-radius:8px"><option value="all">🌍 Tous pays</option><option value="fr" ${WBF.c==='fr'?'selected':''}>🇫🇷 France</option>${ctr.map(c=>`<option value="${c}" ${WBF.c===c?'selected':''}>${CTRY[c]?CTRY[c].f+' '+CTRY[c].n:c}</option>`).join('')}</select><select onchange="wbSet('t',this.value)" style="flex:1;padding:6px;border-radius:8px"><option value="all">Tous types</option>${Object.entries(BTYPE).map(([k,l])=>`<option value="${k}" ${WBF.t===k?'selected':''}>${l}</option>`).join('')}</select></div>`;
 const q=WBF.q.trim().toLowerCase();rows=rows.filter(x=>(x.me||WBF.c==='all'||(WBF.c==='fr'?x.dom:x.r.home===WBF.c))&&(WBF.t==='all'||x.r.t===WBF.t)&&(!q||x.r.n.toLowerCase().includes(q)));
 h+=`<p class="muted">${rows.length} banque(s)</p>`+rows.slice(0,WBF.n).map(x=>`<div class="stock" ${x.me?'':`onclick="if(!queue.length)openModal(bankFile('${x.r.id}'))"`}><div class="nm"><b>${x.rk}. ${x.dom?'🇫🇷':x.r.f} ${esc(x.r.n)}${x.me?' (toi)':''}</b><small>${x.me?'Ta banque':`${BTYPE[x.r.t]||''} · PDG : ${esc(x.r.ceo||'?')}${S.stakes[x.r.id]?` · tu as ${pc(S.stakes[x.r.id].pct,0)}`:''}`}</small></div><div class="px">${fmt(x.v)}${x.r.h&&x.r.h.length>2?'<br>'+spark(x.r.h):''}</div></div>`).join('');
 if(rows.length>WBF.n)h+=`<button class="btn" onclick="wbSet('n',${WBF.n+50})">Voir 50 de plus (${rows.length-WBF.n} restantes)</button>`;
 if(S.bnDead.length)h+=`<details style="margin-top:8px"><summary class="muted">⚰️ Cimetière bancaire (${S.bnDead.length})</summary><p class="muted">${S.bnDead.slice(-60).map(esc).join(' · ')}</p></details>`;
 return h})}
// ---- Classements courts dans les autres onglets ----
function trimRows(rows,top=10,k=2){const me=rows.findIndex(r=>r.me);const keep=new Set();for(let i=0;i<Math.min(top,rows.length);i++)keep.add(i);if(me>=0)for(let i=Math.max(0,me-k);i<=Math.min(rows.length-1,me+k);i++)keep.add(i);return [...keep].sort((a,c)=>a-c).map(i=>[rows[i],i])}
function trimNote(rows){return rows.length>12?`<p class="muted">… ${rows.length} banques au total : la liste complète (avec recherche) est dans 👑 Empire › Le monde bancaire.</p>`:''}
function pickStartBank(){const L=S.rivals.slice().sort((a,c)=>a.cap-c.cap),n=L.length,idx=[...new Set(Array.from({length:Math.min(16,n)},(_,i)=>Math.round(i*(n-1)/Math.max(1,Math.min(16,n)-1))))];
 return {title:'👔 Quelle banque vas-tu diriger ?',text:'<p>Le conseil d’administration t’a choisi. Plus la banque est grosse, plus les attentes sont élevées… et plus il sera long d’en devenir propriétaire.</p>',choices:idx.map(i=>L[i]).map(r=>({l:`${r.n}`,sub:`${BTYPE[r.t]||''} · valeur ${fmt(r.cap)} · ${nb(r.clients)} clients`,f:()=>becomeCEO(r.id,0.003,'nomination')}))}}
// ===== Caisses régionales rattachées à leur banque nationale =====
const NETDEF=[
 {parent:'Crédit Agricole',test:n=>/^CA /.test(n)},
 {parent:'Banque Populaire',test:n=>/^BP /.test(n),create:{t:'mutu',v:1.2e10}},
 {parent:'Caisse d’Épargne',test:n=>/^CE /.test(n),create:{t:'mutu',v:1.1e10}},
 {parent:'CIC',test:n=>/^CIC /.test(n)||['Banque Kolb','Banque Laydernier','Banque Nuger','Banque Rhône-Alpes','Banque Tarneaud','Société Marseillaise de Crédit','Banque de Savoie','Banque Chaix','Banque Dupuy de Parseval','Banque Courtois','Banque Marze'].includes(n)},
 {parent:'Crédit Mutuel Alliance Fédérale',test:n=>/^Crédit Mutuel (de |du |Nord|Centre|Massif|Antilles|Océan|Maine)/.test(n)}];
function netMigrate(o){if(o.netMig)return;const S0=S;S=o;o.rivals=o.rivals||[];
 NETDEF.forEach(d=>{const kids=o.rivals.filter(r=>d.test(r.n));if(!kids.length)return;
  let par=o.rivals.find(r=>r.n===d.parent);if(!par){par=mkDom({n:d.parent,t:d.create?d.create.t:'mutu',v:d.create?d.create.v:5e9});o.rivals.push(par);if(o.bnUsed&&!o.bnUsed.includes(par.n))o.bnUsed.push(par.n)}
  par.caisses=(par.caisses||[]).concat(kids.map(k=>({n:k.n,v:Math.round(rVal(k)),cl:k.clients||rClients(k)})));
  par.cap=(par.cap||0)+kids.reduce((s,k)=>s+rVal(k),0);par.clients=(par.clients||0)+kids.reduce((s,k)=>s+(k.clients||rClients(k)),0);
  o.rivals=o.rivals.filter(r=>!kids.includes(r))});
 o.netMig=1;S=S0}
function caisseSection(b){if(!b||!b.caisses||!b.caisses.length)return '';return sec('b_caisses',`🏦 Caisses régionales (${b.caisses.length})`,()=>`<p class="muted">Réseau mutualiste : ${b.caisses.length} caisses régionales, incluses dans la valeur et les résultats de ${esc(b.name)}.</p>`+b.caisses.slice().sort((a,c)=>c.v-a.v).map(c=>`<div class="stock"><div class="nm"><b>${esc(c.n)}</b><small>${nb(c.cl)} clients</small></div><div class="px">${fmt(c.v)}</div></div>`).join(''))}
function caisseLine(r){return r&&r.caisses&&r.caisses.length?`<p class="muted">🏦 Comprend ${r.caisses.length} caisses régionales (${r.caisses.slice(0,3).map(c=>esc(c.n)).join(', ')}${r.caisses.length>3?'…':''}).</p>`:''}
