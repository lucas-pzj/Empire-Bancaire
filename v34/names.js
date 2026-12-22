// ================= NOMS ALÉATOIRES : BANQUES, ENTREPRISES, HOLDING, CLUB =================
const NG={
 region:['du Rhône','de Provence','Atlantique','du Nord','de l’Ouest','d’Alsace','de Bretagne','du Midi','de Normandie','des Alpes','de Gascogne','du Littoral','de Bourgogne','du Val de Loire','Méditerranée','de Savoie'],
 city:['Lyon','Bordeaux','Nantes','Toulouse','Lille','Marseille','Rennes','Grenoble','Nice','Dijon','Brest','Rouen','Tours','Metz','Pau','Nîmes','Annecy','Biarritz'],
 word:['Horizon','Orion','Atlas','Zénith','Phénix','Héritage','Boréal','Azur','Opale','Saphir','Cristal','Sequoia','Vertigo','Aurore','Comète','Odyssée'],
 neo:['Nüma','Swiftly','Kraken','Zélo','Lumo','Okto','Vybe','Nova','Bliss','Moneo','Kashy','Flouz','Pulse','Yuzu','Hopla','Zest','Pixo','Tilt'],
 funny:['Banque Pognon','Crédit Moutarde','Fric & Frac','La Tirelire','Banque Grisbi','Caisse à Sous','Crédit Croissant','Banque du Bas de Laine','Le Coffre-Fort Joyeux','Crédit Camembert','Banque Oseille','Crédit Radin']};
const BANK_GEN={
 detail:[()=>`Banque ${pick(NG.region)}`,()=>`Crédit ${pick(NG.region)}`,()=>`Banque ${pick(SUR_X)}`,()=>`Société Bancaire ${pick(NG.word)}`],
 neo:[()=>pick(NG.neo),()=>`${pick(NG.neo)} Bank`,()=>`${pick(NG.neo)} Money`,()=>`Hey${pick(NG.neo).toLowerCase()}`],
 privee:[()=>`${pick(SUR_X)} & Cie`,()=>`Banque privée ${pick(SUR_X)}`,()=>`Maison ${pick(SUR_X)}`,()=>`${pick(SUR_X)} Frères Gestion`],
 affaires:[()=>`${pick(SUR_X)} ${pick(SUR_X)} & Co`,()=>`${pick(NG.word)} Partners`,()=>`${pick(SUR_X)} Capital`,()=>`${pick(NG.word)} Corporate Finance`],
 mutualiste:[()=>`Caisse rurale ${pick(NG.region)}`,()=>`Crédit paysan ${pick(NG.region)}`,()=>`Mutuelle du Terroir`,()=>`Caisse des Moissons`],
 verte:[()=>`Banque Colibri`,()=>`Racines`,()=>`Graine de Banque`,()=>`Éco${pick(NG.word)}`,()=>`Banque des Forêts`],
 pro:[()=>`Crédit des Artisans`,()=>`Banque des Entrepreneurs ${pick(NG.region)}`,()=>`Pro${pick(NG.word)}`,()=>`Comptoir des PME`],
 immo:[()=>`Crédit Foncier ${pick(NG.region)}`,()=>`Banque de la Pierre`,()=>`Toit & Crédit`,()=>`Clé d’Or Immobilier`],
 offshore:[()=>`Coral Bay Bank`,()=>`Island Trust`,()=>`Banque des Palmiers`,()=>`${pick(NG.word)} Offshore Ltd`],
 crypto:[()=>`Blockbanque`,()=>`SatoshiBank`,()=>`CryptoCoq`,()=>`HODL Bank`,()=>`${pick(NG.neo)}Chain`],
 discrete:[()=>`Banque Discrète`,()=>`Ombre & Cie`,()=>`Le Coffre`,()=>`Banque Murmure`,()=>`${pick(SUR_X)} Confidentiel`],
 influ:[()=>`LikeBank`,()=>`Banque Swipe`,()=>`Followers & Co`,()=>`Story Bank`,()=>`${pick(NG.neo)} Influence`],
 foot:[()=>`Banque du Vestiaire`,()=>`Golden Goal Bank`,()=>`Crédit Mercato`,()=>`Banque des Crampons`],
 luxe:[()=>`Banque Diamant`,()=>`Maison ${pick(NG.word)}`,()=>`Velours Banque Privée`,()=>`Banque Champagne`]};
const VEN_GEN={
 resto:[()=>`Chez ${pick(MALE_X.concat(FEMALE_X))}`,()=>`Le ${pick(['Petit','Grand','Bon','Joyeux'])} ${pick(['Creux','Burger','Wok','Comptoir','Bistrot'])}`,()=>`${pick(['Burger','Pizza','Poke','Tacos'])} ${pick(NG.city)}`],
 tech:[()=>pick(NG.neo),()=>`${pick(NG.neo)}AI`,()=>`${pick(NG.word)} Labs`,()=>`${pick(NG.neo)}.io`],
 mode:[()=>`Maison ${pick(FEMALE_X)}`,()=>`Atelier ${pick(NG.word)}`,()=>`${pick(['Urban','Studio','Paris'])} ${pick(NG.word)}`],
 media:[()=>`Studio ${pick(['Bavard','Écho','Cactus','Néon'])}`,()=>`Le ${pick(['Mégaphone','Crieur','Phare','Grand Écran'])}`,()=>`${pick(NG.word)} Média`],
 sante:[()=>`${pick(['Vita','Zen','Bio','Medi'])}${pick(['Plus','Care','Santé','Lab'])}`,()=>`Doc & ${pick(['Moi','Toi','Vous'])}`],
 ecom:[()=>`${pick(['Colis','Box','Panier','Pépite'])} ${pick(['Malin','France','Shop','Express'])}`,()=>`${pick(NG.neo)} Shop`],
 energie:[()=>`${pick(['Sol','Volt','Brise','Watt'])}${pick(['Art','Vert','Énergie','Max'])}`,()=>`${pick(NG.word)} Énergie`],
 jeux:[()=>`${pick(['Pixel','Manette','Boss','Respawn'])} ${pick(['Studio','d’Or','Games','Factory'])}`,()=>`${pick(NG.word)} Games`],
 libre:[()=>`${pick(SUR_X)} & Fils`,()=>`${pick(NG.word)} Entreprise`,()=>`Ma Super Boîte`]};
const FUNNY_CO=['Pognon Industries','Les Ateliers du Flouz','Moutarde Corp','Baguette Magique SAS','Camembert Tech','Croissant Capital','Startup de Génie'];
function genName(kind){const r=Math.random();
 if(kind.startsWith('bank_')){const t=kind.slice(5);if(r<0.15)return pick(NG.funny);return pick(r<0.85&&BANK_GEN[t]?BANK_GEN[t]:BANK_GEN.detail)()}
 if(kind.startsWith('v_')){const k=kind.slice(2);if(r<0.15)return pick(FUNNY_CO);const L=(VEN_GEN[k]||VEN_GEN.libre).concat(VSEC[k]&&VSEC[k].names?[()=>pick(VSEC[k].names)]:[]);return pick(L)()}
 if(kind==='holding'){const sur=(S&&S.family&&S.family.sur)||pick(SUR_X);return r<0.15?pick(FUNNY_CO):pick([`${sur} Holding`,`Groupe ${sur}`,`${sur} & Fils Investissements`,`${pick(NG.word)} Capital`,`${pick(NG.word)} Participations`,`Financière ${sur}`])}
 if(kind==='club'){const c=pick(NG.city);return r<0.15?pick(['Real Moutarde','Sporting Pognon','Olympique Camembert','Dynamo Croissant','AS Saint-Fric']):pick([`FC ${c}`,`Olympique de ${c}`,`AS ${c}`,`Racing Club de ${c}`,`Stade de ${c}`,`Union sportive ${c}`])}
 return pick(NG.word)}
function diceBtn(id,kind){return `<button class="mini" onclick="document.getElementById('${id}').value=genName('${kind}')" title="Nom au hasard">🎲</button>`}
function withDice(inputHtml,id,kind){return `<div style="display:flex;gap:6px;align-items:center">${inputHtml.replace('<input ','<input style="flex:1" ')}${diceBtn(id,kind)}</div>`}
function bankRenameModal(){const b=S.bank;const blocked=b.appointed&&b.own<0.5;
 return {title:'🏷️ Renommer ta banque',text:blocked?'<p>Il te faut la majorité du capital (50 %) pour changer le nom de la banque.</p>':withDice(`<input type="text" id="bname2" value="${esc(b.name)}" maxlength="30">`,'bname2','bank_'+b.lines[0].t)+'<p class="muted">Changer de nom fait baisser un peu la notoriété (les clients doivent s’habituer).</p>',choices:[{l:'Valider',dis:blocked,f:()=>{const v=(($('#bname2')||{}).value||'').trim().slice(0,30);if(!v||v===b.name)return null;const old=b.name;b.name=v;b.brand.notor=Math.max(5,b.brand.notor*0.8);addLog(`${old} devient ${v}.`);if(typeof wnews==='function')wnews(`${old} change de nom et devient ${v}`);return `🏷️ ${esc(old)} s’appelle désormais <b>${esc(v)}</b> !`}},{l:'Annuler'}]}}
function holdRenameModal(){const H=S.holding;return {title:'✏️ Renommer ta holding',text:withDice(`<input type="text" id="hname" value="${esc(H.name)}" maxlength="30">`,'hname','holding'),choices:[{l:'Valider',f:()=>{const v=(($('#hname')||{}).value||'').trim().slice(0,30);if(v)H.name=v;return null}},{l:'Annuler'}]}}
function registerNameActs(){Object.assign(ACT,{bankRename(){openModal(bankRenameModal())},holdRename(){openModal(holdRenameModal())}});FREE_ACTS.add('bankRename');FREE_ACTS.add('holdRename')}
