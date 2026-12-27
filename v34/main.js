// ================= BOUCLE DE JEU, SUCCÈS, RENDU =================
const ACH=[
 ['week1','Premiers pas','Termine ton premier mois',()=>S.week>=4],
 ['k100','Cent mille','Atteins 100 k€ de patrimoine',()=>netWorth()>=1e5],
 ['m1','Millionnaire','Atteins 1 M€ de patrimoine',()=>netWorth()>=1e6],
 ['m10','Multimillionnaire','Atteins 10 M€ de patrimoine',()=>netWorth()>=1e7],
 ['m100','Magnat','Atteins 100 M€ de patrimoine',()=>netWorth()>=1e8],
 ['md1','Milliardaire','Atteins 1 Md€ de patrimoine',()=>netWorth()>=1e9],
 ['bank','Fondateur','Fonde ta propre banque',()=>S.stats.banks],
 ['ipo','Ding ding ding','Introduis ta banque en bourse',()=>S.stats.ipo],
 ['opa','Prédateur','Rachète un concurrent',()=>S.stats.opa],
 ['leader','Numéro 1','Deviens la première banque du pays',()=>S.bank&&S.rivals.every(r=>r.clients<S.bank.clients)],
 ['world','Banquier du monde','Ouvre 5 filiales à l’étranger',()=>S.bank&&S.bank.subs.length>=5],
 ['team','Dream team','Pourvois les 6 postes de directeurs de ta banque',()=>S.bank&&Object.keys(ROLES).every(r=>S.bank.keys[r])],
 ['dg','Le patron','Deviens DG d’une grande banque',()=>S.stats.job_dg],
 ['hedge','Loup de la finance','Gère un hedge fund',()=>S.stats.job_hedge],
 ['gouv','Maître des taux','Deviens gouverneur de la Banque de France',()=>S.stats.job_gouverneur],
 ['ministre','Bercy','Deviens ministre de l’Économie',()=>S.stats.job_ministre],
 ['prison','Case prison','Prends de la prison ferme',()=>S.stats.prison],
 ['acquit','Téflon','Sois relaxé au tribunal',()=>S.stats.acquitted],
 ['exil','Cavale','Fuis à Dubaï',()=>S.ending&&S.ending.type==='exil'],
 ['dirty','Lessiveuse','Blanchis de l’argent 10 fois',()=>(S.stats.laundry||0)>=10],
 ['initie','Initié','Profite d’un tuyau confidentiel',()=>S.stats.initie],
 ['bigshort','The Big Short','Gagne 1 M€ en vente à découvert',()=>(S.stats.shortGain||0)>=1e6],
 ['liquid','Margin call','Fais-toi liquider une position',()=>S.stats.liquidations],
 ['jackpot','Jackpot','Gagne 1 M€ d’un coup au casino',()=>S.stats.jackpot],
 ['rentier','Rentier','Touche 20 000 €/mois de loyers',()=>S.props.reduce((s,p)=>s+(p.occ?p.rent:0),0)>=20000],
 ['art','Collectionneur','Possède 5 œuvres d’art',()=>S.art.length>=5],
 ['arc','Arc de Triomphe','Gagne le Prix de l’Arc',()=>S.stats.arc],
 ['married','Oui je le veux','Marie-toi',()=>S.stats.married],
 ['kids3','Famille nombreuse','Aie 3 enfants',()=>S.kids.length>=3],
 ['dyn2','Dynastie','Continue la partie avec ton enfant',()=>S.gen>=2],
 ['dyn3','Lignée','Atteins la 3e génération',()=>S.gen>=3],
 ['jet','Jet-setteur','Possède un jet privé',()=>S.assets.some(a=>a.k==='jet')],
 ['detox','Renaissance','Termine une cure de désintox',()=>S.stats.detox],
 ['cancer','Miraculé','Guéris d’un cancer',()=>S.stats.cancerCured],
 ['hero','Héros national','Arrête un braquage',()=>S.stats.hero],
 ['old','Centenaire','Vis jusqu’à 100 ans',()=>S.age>=100],
 ['clean','Incorruptible','Atteins 50 ans sans jamais dépasser 10 de soupçons',()=>S.age>=50&&S.maxHeat<=10],
 ['bankrupt','Crash','Fais couler ta banque',()=>S.stats.bankrupt]
];
Object.entries(TYPES).forEach(([t,T])=>ACH.push(['goal_'+t,`${T.e} ${T.goal.n}`,T.goal.txt,()=>S.bank&&S.bank.lines.some(l=>l.t===t&&l.clients>=T.goal.v)]));
ACH.push(['holding5','🏛️ Magnat','Possède 5 entreprises dans ta holding',()=>S.stats.holding5],['champion','🏆 Champion de France','Ton club de foot gagne le championnat',()=>S.stats.champion],['maire','🏛️ Monsieur le maire','Sois élu maire',()=>S.stats.elu_maire],['depute','🎗️ Député','Sois élu député',()=>S.stats.elu_depute],['president','🇫🇷 Président de la République','Sois élu président',()=>S.stats.elu_president],['grace','🖋️ Au-dessus des lois','Accorde-toi une grâce présidentielle',()=>S.stats.grace],['followers1m','📱 Star des réseaux','Atteins 1 million d’abonnés',()=>S.soc.f>=1e6],['viral','🚀 Viral','Fais un post viral',()=>S.stats.viral],['mecene','🤝 Grand mécène','Donne 100 M€',()=>S.phil.given>=1e8],['crushed','⚔️ Impitoyable','Écrase un ennemi',()=>S.stats.crushed],['allies','🤝 Diplomate','Transforme un ennemi en allié',()=>S.stats.allies],['monaco','🇲🇨 Résident monégasque','Installe-toi à Monaco',()=>S.stats.monaco],['crisis','🌪️ Survivant','Traverse une crise mondiale en t’enrichissant',()=>S.stats.crisisWin],['pokerbig','🃏 Requin du poker','Gagne 1 M€ en une main de poker',()=>S.stats.pokerBig],['auction','🔨 Adjugé !','Remporte une vente aux enchères',()=>S.stats.auction],['revoked','💥 Putsch','Fais-toi révoquer par tes actionnaires',()=>S.stats.revoked],['options','🎁 Stock-options','Reçois des actions gratuites',()=>S.stats.options],['dividendes','💶 Rentier du capital','Touche 10 M€ de dividendes',()=>(S.stats.divs||0)>=1e7]);
ACH.push(['tier1','🎯 Toujours plus haut','Franchis un palier au-delà de l’objectif d’un type de banque',()=>(S.stats.maxTier||0)>=2],['tier3','🚀 Démesure','Atteins le palier 4 d’un type de banque (objectif ×1 000)',()=>(S.stats.maxTier||0)>=4],['rep200','⭐ Célébrité internationale','Atteins 200 de réputation',()=>S.rep>=200],['skill200','🧠 Génie de la finance','Atteins 200 de compétence',()=>S.skill>=200],['own100','👑 Seul maître à bord','Détiens 100 % de ta banque cotée',()=>S.bank&&S.bank.listed&&S.bank.own>=0.999]);
ACH.push(['vip1','👑 Carnet d’or','Attire ton premier client VIP',()=>S.stats.vips],['vip10','💎 Banquier des stars','Aie 10 clients VIP en même temps',()=>S.stats.vip10],['aaa','🏅 Triple A','Obtiens la note AAA',()=>S.stats.aaa],['stressA','🏛️ Élève modèle','Réussis un stress test BCE avec la note A',()=>S.stats.stressA],['bankrun','🏃 Panique !','Affronte une panique bancaire',()=>S.stats.bankrun],['rogue','💣 Trader fou','Découvre un trader fou dans ta salle des marchés',()=>S.stats.rogue],['funds3','💼 Gestionnaire d’actifs','Lance 3 fonds d’investissement',()=>(S.stats.funds||0)>=3],['ib10','🤝 Faiseur de deals','Réussis 10 mandats de banque d’investissement',()=>(S.stats.ibDeals||0)>=10],['insurance','🛡️ Bancassureur','Lance une assurance',()=>S.stats.insurance],['bestEmployer','🏆 Great Place to Work','Ta banque est élue meilleure entreprise où travailler',()=>S.stats.bestEmployer],['cover','🗺️ Toute la France','Atteins 90 % de couverture du territoire',()=>S.bank&&S.bank.geo&&geoCov()>=0.9]);
ACH.push(['world1','🌍 Maître du monde','Deviens la 1re banque du monde',()=>S.stats.world1],['countries5','✈️ Banque internationale','Sois présent dans 5 pays',()=>S.bank&&S.bank.world&&Object.keys(S.bank.world).length>=5],['countries15','🌐 Partout sur Terre','Sois présent dans 15 pays',()=>S.bank&&S.bank.world&&Object.keys(S.bank.world).length>=15],['haven','🏝️ Au soleil','Ouvre une filiale dans un paradis fiscal',()=>S.stats.haven],['leak','📰 Offshore Leaks','Fais-toi prendre dans un scandale de paradis fiscaux',()=>S.stats.leak],['davos','🏔️ Davos','Fais un discours au Forum de Davos',()=>S.stats.davos],['buyGiant','🦈 Mangeur de géants','Rachète une banque géante étrangère',()=>S.stats.buyGiant],['coup','🪖 Survivant des putschs','Affronte un coup d’État dans un pays où tu es présent',()=>S.stats.coup],['ifi','🏛️ Contribuable modèle','Paie 1 M€ d’impôt sur la fortune',()=>(S.stats.ifi||0)>=1e6]);
ACH.push(['ceoExisting','👔 Parachuté','Deviens PDG d’une banque qui existe déjà',()=>S.stats.ceoExisting],['ceoBig','🏛️ Patron du CAC 40','Dirige une banque de plus de 5 Md€',()=>S.stats.ceoBig],['blocking','🛡️ Minorité de blocage','Détiens 33 % de la banque que tu diriges',()=>S.stats.blocking],['ceoControl','👑 Du salarié au patron','Prends la majorité de la banque qu’on t’a confiée',()=>S.stats.ceoControl],['lbo','🏦 LBO','Rachète un bloc d’actions par emprunt',()=>S.stats.lbo],['objOk','🎯 Bon élève','Atteins les objectifs du conseil',()=>S.stats.objOk],['rescue','🛟 Repreneur','Reprends les clients d’une banque en faillite',()=>S.stats.rescue],['stakes','📊 Actionnaire bancaire','Achète des actions d’une autre banque',()=>S.stats.stakes]);
ACH.push(['legend1','🔥 Phénix','Ressuscite une banque de légende',()=>(S.stats.legends||0)>=1],['legend5','🏛️ Conservateur','Ressuscite 5 banques de légende',()=>(S.stats.legends||0)>=5],['legend15','📜 Musée vivant','Ressuscite 15 banques de légende',()=>(S.stats.legends||0)>=15],['histAll','🔎 Historien de la finance','Découvre toutes les banques disparues',()=>S.hist&&Object.keys(S.hist).length>=HIST.length],['lehman','💀 Le retour de Lehman','Ressuscite Lehman Brothers',()=>S.stats.lehman],['rescueFull','🛟 Sauveur','Reprends entièrement une banque en faillite',()=>S.stats.rescueFull],['auctionWin','🔨 Plus offrant','Remporte les enchères pour une banque en faillite',()=>S.stats.auctionWin],['stateAid','🏛️ Sous perfusion','Reprends une banque avec l’aide de l’État',()=>S.stats.stateAid]);
ACH.push(['stake50','📊 Actionnaire majoritaire','Détiens plus de 50 % d’une autre banque',()=>S.stats.stake50],['stake100','🏦 Collectionneur de banques','Détiens 100 % d’une autre banque',()=>S.stats.stake100],['mergeOwn','🔗 Fusion maison','Fusionne une banque rachetée à 100 % avec la tienne',()=>S.stats.mergeOwn]);
ACH.push(['bankSub','🏢 Maison mère','Possède une filiale bancaire',()=>S.stats.bankSub]);
ACH.push(['rich25','💎 Dans le gotha','Entre dans le classement des 25 plus grandes fortunes',()=>S.stats.rich25],['rich1','👑 L’homme le plus riche du monde','Deviens la 1re fortune mondiale',()=>S.stats.rich1],['swans','🦢 Cygne noir','Vis un événement mondial imprévisible',()=>S.stats.swans],['swanWin','🎲 Parieur de l’apocalypse','Gagne ton pari pendant un cygne noir',()=>S.stats.swanWin],['legion','🎖️ Légion d’honneur','Sois décoré par le Président',()=>S.stats.legion],['lobbyWin','🤝 Faiseur de lois','Fais voter ou abroger une loi grâce à un lobbyiste',()=>S.stats.lobbyWin]);
ACH.push(['groupBanks','🏛️ Maison mère','Possède au moins deux banques',()=>S.stats.groupBanks],['group3','🌐 Conglomérat bancaire','Possède trois banques ou plus',()=>S.stats.group3]);
ACH.push(['ceoHired','👔 Chef d’orchestre','Nomme un PDG à la tête d’une de tes banques',()=>S.stats.ceoHired],['ceoFraud','💼 Trahison','Fais-toi voler par un de tes PDG',()=>S.stats.ceoFraud]);
ACH.push(['diploma1','🎓 Diplômé','Obtiens un diplôme du supérieur',()=>S.stats.diplomas],['topSchool','🏆 Major de promo','Intègre HEC ou Polytechnique',()=>S.stats.topSchool],['mba','🎩 MBA','Obtiens un MBA ou un master à l’étranger',()=>S.stats.mba],['cfa3','📘 Charterholder','Obtiens les 3 niveaux du CFA',()=>S.stats.cfa3],['exchange','✈️ Erasmus','Pars en échange à l’étranger',()=>S.stats.exchange],['alumHelp','🤝 Réseau d’anciens','Obtiens un service d’un ancien camarade',()=>S.stats.alumHelp],['kidDip','👨‍🎓 Parent fier','Un de tes enfants obtient son diplôme',()=>S.stats.kidDip]);
ACH.push(['headBank','👑 Banque mère','Fais d’une de tes banques la tête de ton groupe',()=>S.stats.headBank]);
ACH.push(['holding10','🏛️ Conglomérat géant','Possède 10 entreprises dans ta holding',()=>S.stats.holding10],['cl','⭐ Roi d’Europe','Gagne la Ligue des champions avec ton club',()=>S.stats.cl],['galactique','🌟 Galactique','Recrute un joueur noté 90 ou plus',()=>S.stats.galactique],['hostile','⚔️ Raider','Réussis une OPA hostile',()=>S.stats.hostile],['coIpo','🔔 Faiseur de licornes','Introduis une de tes entreprises en bourse',()=>S.stats.coIpo],['syn3','🔗 Synergies','Active 3 synergies dans ta holding',()=>S.stats.syn3||activeSyns().length>=3]);
ACH.push(['vfirst','🚀 Entrepreneur','Fonde ta première entreprise',()=>S.stats.ventures],['vtv','📺 Qui veut être mon associé ?','Convaincs les investisseurs à la télé',()=>S.stats.vTV],['vlicorne','🦄 Licorne','Fais valoir une de tes entreprises plus de 1 milliard',()=>(S.ventures||[]).some(v=>vVal(v)>=1e9)],['vmulti','🌍 Multinationale','Fais de ton entreprise une multinationale',()=>S.stats.vPhase4],['vexit','💰 Belle sortie','Revends une de tes entreprises plus de 100 M€',()=>S.stats.vBigExit],['vfail','💥 Échec formateur','Fais faillite avec une de tes entreprises',()=>S.stats.vFail]);
ACH.push(['bigloan','💳 Endetté de luxe','Emprunte plus de 1 M€',()=>S.stats.bigLoan],['lombard','💎 Astuce de milliardaire','Prends un crédit lombard',()=>S.stats.lombard],['angel10','😇 Business angel','Investis dans 10 startups',()=>(S.stats.angelInv||0)>=10],['angelx10','🦄 Flair de génie','Fais ×10 sur un investissement',()=>S.stats.angelX10],['jury','📺 Juré télé','Sois juré de « Qui veut être mon associé ? »',()=>S.stats.jury],['board3','🪑 Cumulard','Détiens 3 mandats d’administrateur',()=>S.stats.board3],['phenix','🐦‍🔥 Phénix','Atteins 10 M€ après une faillite personnelle',()=>S.stats.phenix],['fail','⚖️ Tout perdre','Déclare une faillite personnelle',()=>S.stats.faillitePerso],['pdgcac','👔 Patron du CAC 40','Deviens PDG salarié d’un groupe du CAC 40',()=>S.stats.job_pdg_cac],['pnf','⚖️ Procureur national financier','Deviens procureur national financier',()=>S.stats.job_pnf],['fusion','🔗 Fusion géante','Fusionne ta banque avec un concurrent',()=>S.stats.fusion],['cession','✂️ Découpeur','Cède une activité, une filiale ou une branche',()=>S.stats.cession]);
ACH.push(['conglo','🧩 Conglomérat','Gère 5 activités bancaires différentes',()=>S.bank&&S.bank.lines.length>=5]);
function checkAch(){if(!S)return;let any=false;ACH.forEach(([id,n,d,f])=>{if(META.ach[id])return;let ok=false;try{ok=!!f()}catch(e){}if(ok){META.ach[id]=dateStr();any=true;toast(`🏆 Succès débloqué : <b>${n}</b>`);addLog(`Succès : ${n}.`)}});if(any)saveMeta()}

// ---- Simulation : le jeu avance mois par mois (calcul interne semaine par semaine) ----
function simWeek(ctx){const lines=ctx.lines,imp=ctx.imp;
 const d0=curDate();S.week++;const d1=curDate();
 const newY=d1.getUTCFullYear()!==d0.getUTCFullYear(),newQ=newY||quarterOf(d1)!==quarterOf(d0);
 if(newQ)ctx.newQ=true;const j=job();
 if(S.prison>0){S.prison--;S.prisonTotal++;if(S.prison===0){imp.push('🔓 Tu sors de prison. L’air libre a un goût étrange.');mod({rep:-10,happy:10})}}
 else if(j){const sw=j.sal/52*(typeof eduSalMult==='function'?eduSalMult():1);S.cash+=sw;S.inc+=sw}
 else if(S.chomage>0){S.cash+=S.chomageAmt;S.inc+=S.chomageAmt;S.chomage--;if(!S.chomage)imp.push('Fin de tes droits au chômage. Il faut retrouver un travail.')}
 const upkeep=S.assets.reduce((s,a)=>s+assetDef(a.k).up,0),kidsCost=S.kids.filter(k=>ageOf(k.bornW)<23).length*1800;
 S.cash-=S.prison>0?0:((window.MEGA?0:2400)+upkeep+kidsCost+(S.partner&&!window.MEGA?600:0))/13;
 const nws=weeklyNews();nws.big.forEach(t=>imp.push(t));
 marketUpdate(nws).forEach(l=>imp.push(l));portfolioWeek(imp,newQ);
 S.assets.forEach(a=>{const d=assetDef(a.k).dep;a.v*=Math.pow(d==='immo'?(S.market.regime==='krach'?0.97:S.market.regime==='bulle'?1.02:1.006):d,1/13)});
 if(S.loansBook.length&&free()){let def=0,done=0;S.loansBook=S.loansBook.filter(l=>{const p=(1-Math.pow(1-l.risk,1/l.durW))*(S.market.regime==='krach'?1.8:1);if(Math.random()<p){def++;return false}l.leftW--;if(l.leftW<=0){done++;return false}return true});
  if(def){mod({perf:-4*def,rep:-1*def});imp.push(`💸 ${def} client(s) à qui tu as accordé un prêt ne rembourse(nt) plus. Ton boss est furieux (−perf).`)}if(done)mod({perf:done})}
 rivalsWeek(imp);
 if(S.bank||(S.banks&&S.banks.length)){eachBank(()=>{bankWeek(imp,newQ);if(S.bank&&S.bank.last){const L=S.bank.last,M=(S.bank._bm=S.bank._bm||{});for(const k in L)M[k]=(M[k]||0)+L[k]}})}
 propsWeek(imp);artWeek();horsesWeek();healthWeek(imp);familyWeek(imp);
 let dh=0;if(S.age>=45)dh-=1;if(S.age>=60)dh-=2;if(S.stress>70)dh-=3;if(S.stress<30)dh+=1;S.health=clamp(S.health+dh/13);
 const js=S.prison>0?2:S.bank?7:j?2+j.lvl*1.3:-4;S.stress=clamp(S.stress+(js-5)/13);
 const happyBase=clamp(45+Math.min(25,S.assets.reduce((s,a)=>s+assetDef(a.k).h,0)+S.art.length+S.horses.length*2)+(S.partner?(S.married?12:8):0)+Math.min(9,S.kids.length*3)+Math.min(6,S.friends.length*1.5)-S.stress/4-(S.cash<0?10:0)-(S.prison>0?25:0)+(j?0:S.bank?5:-5));
 S.happy=clamp(S.happy+(happyBase-S.happy)*0.035);
 if(S.partner)S.partner.rel=clamp(S.partner.rel-(S.stress>60?8:4)/13);
 if(S.cash<0)mod({stress:0.3});
 S.heat=clamp(S.heat-(j&&(j.path==='regul'||j.path==='etat')?0.4:0.25));
 if(free()&&j)S.perf=clamp(S.perf+(50-S.perf)*0.004);
 if(newY){S.age++;annual(lines)}
 runPending();
 if(nws.bce)openModal(bceModal());
 if(S.health<=0){endGame('mort','Ton corps a lâché.');return false}
 const le=lifeExp();if(S.age>=45&&Math.random()<Math.pow(Math.max(0,S.age-le+12),2)*0.00005){endGame('mort',pick(['Tu t’éteins paisiblement… pendant un appel d’offres.','Ton cœur s’arrête en plein conseil d’administration.','Tu pars dans ton sommeil, un sourire aux lèvres.']));return false}
 if(S.cash<-150000&&!S.bank&&S.assets.length===0&&portValue()<1000&&propsEquity()<1000){S.negQ++;if(S.negQ>=52){endGame('ruine');return false}}else S.negQ=0;
 return true}
function trimState(){try{const cap=(a,n)=>{if(Array.isArray(a)&&a.length>n)a.splice(0,a.length-n)};cap(S.chron,100);cap(S.news,40);cap(S.wnews,30);cap(S.nwHist,120);cap(S.eraLog,30);cap(S.log,80);(typeof groupAll==='function'?groupAll():(S.bank?[S.bank]:[])).forEach(b=>{if(b){cap(b.ceoLog,8);cap(b.ph,80);cap(b.mhist,40)}});(S.rivals||[]).concat(S.wr||[]).forEach(r=>{if(r&&r.h)cap(r.h,24)})}catch(e){}}
function nextMonth(){if(queue.length||S.over)return;trimState();if(typeof grisOn==='function'&&!S._gris&&grisOn()){S._gris=1;if(typeof toast==='function')toast('🔓 Zone grise débloquée : gains rapides… mais risqués.')}
 const m0=curDate().getUTCMonth(),cash0=S.cash,ctx={lines:[],imp:[],bm:{},newQ:false};
 S.market.stocks.forEach(s=>s.m0=s.p);if(S.bank)S.bank.mods.forEach(()=>{});
 let n=0;do{if(!simWeek(ctx))return;n++}while(curDate().getUTCMonth()===m0&&n<6);
 eachBank(b=>{if(b._bm&&b._bm.profit!=null)b.lm=b._bm;b._bm={}});
 extraMonth(ctx.imp);eachBank(()=>{bankMonth();if(!S.bank)return;bank2Month(ctx.imp);if(!S.bank)return;regMonth(ctx.imp);havenMonth(ctx.imp);holdersMonth();if(S.bank&&S.bank.ceo){ceoMonth();if(S.bank&&S.bank.ceo&&S.bank.ceoLog&&S.bank.ceoLog.length)ctx.imp.push(`👔 ${esc(S.bank.ceo.n)} (${esc(S.bank.name)}) : ${S.bank.ceoLog.length} décision(s) ce mois-ci — voir le rapport des PDG`)}if(S.bank&&S.bank.stateAid>S.week)S.bank.pdgSal=Math.min(S.bank.pdgSal,450000);const ht=legend('heat');if(ht)mod({heat:ht})});if(S.ceoAlerts&&S.ceoAlerts.length){openModal({title:'⚠️ Alerte dans tes banques',text:S.ceoAlerts.map(t=>`<p>${esc(t)}</p>`).join(''),choices:[{l:'📋 Voir le rapport des PDG',f:()=>ceoReportModal()},{l:'Compris'}]});S.ceoAlerts=[]}intlMonth(ctx.imp);dynMonth(ctx.imp);histMonth();subsMonth(ctx.imp);worldMonth(ctx.imp);eduMonth(ctx.imp);if(S.bank&&S.bank.stateAid>S.week)S.bank.pdgSal=Math.min(S.bank.pdgSal,450000);
 crimeMonth(ctx.imp);if(typeof crime2Month==='function')crime2Month(ctx.imp);if(typeof crime3Month==='function')crime3Month(ctx.imp);if(typeof holdcoMonth==='function')holdcoMonth(ctx.imp);if(typeof eraMonth==='function')eraMonth(ctx.imp);if(typeof philMonth==='function')philMonth(ctx.imp);if(typeof bourse2Month==='function')bourse2Month(ctx.imp);if(typeof boardMonth==='function')boardMonth(ctx.imp);if(typeof storyMonth==='function')storyMonth(ctx.imp);if(typeof ceo2Month==='function')ceo2Month(ctx.imp);realtyMonth(ctx.imp);if(typeof scenMonth==='function')scenMonth(ctx.imp);
 S.hours=freeHours();S.uses={};const j=job(),{lines,imp}=ctx;const dm=S.cash-cash0;
 if(ctx.newQ){const dq=S.cash-(S.qCash0??cash0);S.qCash0=S.cash;
  openModal({title:`📅 Bilan du trimestre — ${qlabel()}`,text:`<p>Variation de ton cash sur le trimestre : <b class="${dq>=0?'up':'down'}">${dq>=0?'+':''}${fmt(dq)}</b> · patrimoine ${fmt(netWorth())}</p>${j?`<p>Salaire : ${fmt(j.sal/12)}/mois</p>`:''}<p>Marché : ${regimeTxt()} · BCE ${pc(S.macro.rate,2)} · inflation ${pc(S.macro.infl)}${portValue()>0?` · portefeuille ${fmt(portValue())}`:''}</p>${lines.concat(imp).map(l=>`<p>${l}</p>`).join('')}`,choices:[{l:'Continuer'}]})}
 else if(imp.length)openModal({title:`🗓️ ${MOIS[curDate().getUTCMonth()]} ${curDate().getUTCFullYear()}`,text:`<p>Ce mois-ci : cash <b class="${dm>=0?'up':'down'}">${dm>=0?'+':''}${fmt(dm)}</b></p>`+imp.map(l=>`<p>${l}</p>`).join(''),choices:[{l:'Continuer'}]});
 else toast(`🗓️ ${MOIS[curDate().getUTCMonth()]} ${curDate().getUTCFullYear()} · cash ${dm>=0?'+':''}${fmt(dm)}`);
 // un seul gros événement par mois
 if(false){}
 else if(S.stress>=85&&free()&&Math.random()<0.15)openModal(burnoutModal());
 else if(S.partner&&S.partner.rel<=10)openModal(breakupModal());
 else if(S.bank&&curDate().getUTCMonth()===5&&!S.agY||S.bank&&curDate().getUTCMonth()===5&&S.agY!==curDate().getUTCFullYear()){S.agY=curDate().getUTCFullYear();openModal(agModal())}
 else if(S.enemies.some(e=>e.hate>=60)&&Math.random()<0.35&&enemyPlot())openModal(enemyPlot());
 else if(typeof storyBeat==='function'&&(window._sbM=storyBeat()))openModal(window._sbM);
 else if(S.bank&&free()&&Math.random()<0.5)openModal(bankDecision());
 else if(Math.random()<(S.bank?0.5:0.55))randomEvent();
 checkLimits();checkAch();save();render()}
const nextWeek=nextMonth,nextQuarter=nextMonth;
function annual(lines){
 lines.push(`🎆 Bonne année ${curDate().getUTCFullYear()} ! Tu as maintenant ${S.age} ans.`);
 if(S.job&&free()){const j=job();let bonus=0;
  if(j.bonus)bonus=j.sal*j.bonus*clamp((S.perf-40)/60,0,1.5);else if(S.perf>65)bonus=j.sal*0.06;
  if(bonus>500){S.cash+=bonus;S.inc+=bonus;lines.push(`💰 Bonus annuel : <b>${fmt(bonus)}</b>`)}
  mod({skill:1});
  const nx=LADDER[S.job];
  if(S.perf>=65&&nx&&meetsReq(nx)){setJob(nx);mod({rep:4,happy:10});lines.push(`🎉 <b>Promotion !</b> Tu deviens ${JOBS[nx].t}.`);addLog(`Promotion : ${JOBS[nx].t}.`)}
  else if(S.perf>=65&&nx)lines.push(`Belle année, mais pour devenir ${JOBS[nx].t} il te manque${reqTxt(nx)}`);
  else if(S.perf<30){if(Math.random()<0.6){lines.push('📦 Entretien annuel catastrophique : tu es licencié.');fire('Licencié pour performance insuffisante.')}else lines.push('⚠️ Entretien annuel : ton manager te met sous surveillance.')}
  else if(nx)lines.push(`Entretien annuel : performance ${Math.round(S.perf)}/100. Il faut 65 pour une promotion.`);
  if(S.job)S.perf=Math.round(50+(S.perf-50)*0.3)}
 eachBank(()=>stockOptions(lines));
 const tax=(Math.max(0,S.inc-11000)*0.25+Math.max(0,S.inc-180000)*0.15)*RESID[S.res].tax;if(tax>100){S.cash-=tax;lines.push(`🧾 Impôt sur le revenu : −${fmt(tax)}`)}S.inc=0;wealthTax(lines);eachBank(()=>govYear(lines));careerCEO(lines)}

// ---- Fin de partie et héritage ----
function endGame(type,txt){S.over=true;S.ending={type,txt:txt||'',nw:netWorth(),age:S.age};addLog('Fin de partie.');
 META.best.push({id:uid(),name:S.name,fam:S.family.sur,nw:S.ending.nw,age:S.age,gen:S.gen,ending:type,date:dateStr()});mergeMeta({});checkAch();saveMeta();save();queue=[];showTop();render()}
function heirModal(){return {title:'👑 Passer le flambeau',text:'<p>Avec quel enfant continues-tu la dynastie ? Il hérite de ta fortune (moins les droits de succession) et de ta banque.</p>',choices:S.kids.map(k=>({l:`${k.n} — ${ageOf(k.bornW)} ans`,sub:`Intelligence ${k.smart} · apparence ${Math.round(k.looks)} · relation ${Math.round(k.rel)}`,f:()=>{inherit(k);return null}})).concat([{l:'Annuler'}])}}
function inherit(k){const parent=S.name,sibs=S.kids.filter(x=>x!==k),keep=1-0.2-Math.min(0.3,sibs.length*0.1),ka=ageOf(k.bornW);
 if(S.cash>0)S.cash*=keep;Object.keys(S.port).forEach(t=>S.port[t]*=keep);Object.keys(S.cost).forEach(t=>S.cost[t]*=keep);S.cfd.forEach(c=>{S.cash+=cfdValue(c)});S.cfd=[];S.cash+=k.money||0;
 if(ka<18){S.week+=(18-ka)*52}
 const partner=S.partner;
 Object.assign(S,{look:null,sex:k.sex||'M',orient:Math.random()<0.8?'hetero':pick(['homo','bi']),name:k.n,age:Math.max(18,ka),health:85,happy:55,stress:20,rep:clamp(30+S.rep*0.3),skill:clamp(k.smart*0.4),looks:k.looks,heat:0,maxHeat:0,perf:50,job:null,best:null,loansBook:[],partner:null,married:false,pregnant:false,kids:[],friends:[],addict:{alcool:0,jeu:0,fete:0},conditions:[],prison:0,prisonTotal:0,chomage:0,hours:200,uses:{},tip:null,pend:[],inc:0,over:false,ending:null,negQ:0,lowHappyW:0,lastSport:S.week,qCash0:S.cash});
 S.gen++;S.edu={status:null,degrees:k.dip?[k.dip]:[],certs:{},alumni:[],cur:null};if(k.dip)S.skill=clamp(S.skill+k.dip.p/5);
 S.family={sur:S.family.sur,parents:[{id:uid(),n:parent,role:'Parent',bornW:S.week-(S.age+30)*52,alive:false,rel:k.rel,wealth:0}].concat(partner?[{id:uid(),n:partner.n,role:'Parent',bornW:S.week-(S.age+29)*52,alive:true,rel:k.rel,wealth:0}]:[]),sibs:sibs.map(x=>({id:x.id,n:x.n,role:x.sex==='F'?'Sœur':'Frère',bornW:x.bornW,alive:true,rel:clamp(x.rel),money:x.money||0}))};
 S.chars.rival={n:'Kevin Moreau Jr',rel:30,met:true,lvl:1,pos:'fils du rival de ton parent'};S.pol={inf:S.pol.inf*0.3,party:S.pol.party,mandat:null,end:0,cand:null};S.soc={f:Math.round(S.soc.f*0.2)+300};S.enemies=[{id:'kevin',n:'Kevin Moreau Jr',why:'le fils du rival de ton parent',hate:35,power:20}];S.allies=[];if(S.chars.mentor.alive){S.chars.mentor.rel=30}
 if(S.phil&&S.phil.legacy>0){const lb=Math.min(25,S.phil.legacy/8);S.rep=clamp(S.rep+lb);S.phil.gaveHot=0;S.phil.gaveCold=0;if(lb>=5)addLog(`🏛️ Le prestige de la famille ${S.family.sur} (legs ${Math.round(S.phil.legacy)}) ouvre déjà bien des portes à ${k.n}.`)}
 addLog(`👑 Génération ${S.gen} : ${k.n} reprend le flambeau de ${parent}.`);
 if(S.bank)addLog(`${k.n} devient PDG de ${S.bank.name}.`);
 checkAch();save();render();
 openModal({title:`👑 Génération ${S.gen}`,text:`<p>Tu incarnes désormais <b>${esc(k.n)}</b>, ${S.age} ans, enfant de ${esc(parent)}.</p><p>Tu hérites de ${fmt(netWorth())} de patrimoine${S.bank?` et tu prends la tête de <b>${esc(S.bank.name)}</b>`:''}. À toi d’écrire la suite de la dynastie ${esc(S.family.sur)} !</p>`,choices:[{l:'C’est parti'}]})}

// ---- Démarrage ----
function newGame(name,origin){const o=ORIGINS[origin];S=blankState(name,origin);S.diff=startDiff;Object.assign(S,o.set);ensure(S);S.qCash0=S.cash;applyIdent();if(startStudy){S.age=18;S.edu={status:'orient',degrees:[],certs:{},alumni:[],cur:null,lvl:clamp(S.skill*1.2+RI(35,65))};if(typeof applyScen==='function')applyScen();S.hours=freeHours();save();render();openModal({title:'🎓 Bienvenue dans la vie étudiante',text:`<p>Tu as 18 ans et ton bac en poche. Famille ${esc(S.family.sur)}. Avant la finance, place aux études : écoles, prépas, concours, partiels, stages, échanges à l’étranger…</p><p>Le jeu avance <b>mois par mois</b>. Les menus se déplient : touche un titre pour l’ouvrir.</p>`,choices:[{l:'Choisir mes études',f:()=>orientModal()}]});return}if(o.job)setJob(o.job);S.hours=freeHours();
 if(typeof applyScen==='function')applyScen();addLog(o.job?`Début de carrière : ${JOBS[o.job].t}.`:'Début de carrière : parachuté PDG.');save();render();
 if(!o.job){openModal({title:'Bienvenue dans la finance',text:`<p>Tu as ${S.age} ans. Après une carrière de haut fonctionnaire, un conseil d’administration te confie les clés d’une vraie banque… dont tu ne possèdes presque rien.</p><p>Atteins les objectifs du conseil, rachète des actions et des blocs d’actionnaires (10 %, 33 %, 50 %, 100 %) pour en devenir le vrai propriétaire.</p><p>Le jeu avance <b>mois par mois</b>. Les menus se déplient : touche un titre pour l’ouvrir.</p>`,choices:[{l:'Choisir ma banque',f:()=>pickStartBank()}]});return}
 openModal({title:'Bienvenue dans la finance',text:`<p>Tu as 22 ans et tu commences comme <b>${JOBS[o.job].t}</b>. Famille ${esc(S.family.sur)} : ${S.family.parents.map(p=>p.n).join(' et ')}${S.family.sibs.length?`, ${S.family.sibs.map(s=>s.n).join(', ')}`:''}.</p><p>Le jeu avance <b>mois par mois</b>. Tu as environ <b>${freeHours()} heures de temps libre</b> par mois : chaque activité prend du temps, et tu peux faire chacune jusqu’à 3 fois par mois. Gérer ta banque et ta holding ne prend pas de temps. Les menus se déplient : touche un titre pour l’ouvrir.</p><p>Grimpe les échelons (banque, fonds, régulation, politique…), joue en bourse, investis dans la pierre, fonde ta banque… et transmets ta fortune à tes enfants.</p><p class="muted">Attention : plus tes soupçons montent, plus la brigade financière s’intéresse à toi.</p>`,choices:[{l:'C’est parti 💸'}]})}

// ---- Rendu ----
function sec(id,title,fn,defOpen){if(OPEN[id]===undefined)OPEN[id]=!!defOpen;const open=OPEN[id];return `<details class="sec" ${open?'open':''} ontoggle="if(OPEN['${id}']!==this.open){OPEN['${id}']=this.open;render()}"><summary>${title}</summary><div class="secb">${open?fn():''}</div></details>`}
function bar(lbl,v,col,inv,title){const c=inv?(v>70?'var(--red)':v>40?'#f0a22e':'var(--green)'):(v<30?'var(--red)':v<60?'#f0a22e':col);const over=v>100;return `<div class="stat"><div class="row">${lbl}<b>${Math.round(v)}${over?' ✨':''}</b></div><div class="bar"><i style="width:${Math.min(100,v)}%;background:${over?'linear-gradient(90deg,var(--or),#fff1b8)':c}"></i></div>${title?`<small style="color:var(--gold)">${title}</small>`:''}</div>`}
function abtn(id,label,desc,dis,arg){const d=dis||!canDo(id);return `<button class="act" ${d?'disabled':''} onclick="doAct('${id}'${arg?`,'${arg}'`:''})"><b>${label}</b><small>${desc||''}${costTxt(id)}</small></button>`}
function fbtn(id,label,desc,dis){return `<button class="act" ${dis?'disabled':''} onclick="doAct('${id}')"><b>${label}</b><small>${desc||''}</small></button>`}
function render(){const app=$('#app');
 if(!S){renderStart();return}
 if(S.over){renderEnd();return}
 const j=job();const title=S.edu&&S.edu.status==='etudes'&&S.edu.cur&&SCH[S.edu.cur.k]&&!(S.prison>0)?`🎓 Étudiant · ${SCH[S.edu.cur.k].n}`:S.edu&&S.edu.status==='orient'?'🎓 Jeune bachelier':S.prison>0?`🔒 En prison (encore ${Math.ceil(S.prison/4.33)} mois)`:S.bank?`PDG · ${esc(S.bank.name)}`:j?j.t:S.ventures&&S.ventures.length?`Entrepreneur · ${esc(S.ventures[0].name)}`:'Sans emploi';
 const tabs=[['work',S.prison>0?'🔒 Prison':S.bank?'🏦 Ma banque':'💼 Carrière'],['bourse','📈 Marchés'],['vie','🏠 Vie'],['empire','👑 Empire'],['gris','🕶️ Zone grise'],['plus','🏆 Plus']];
 if(S.prison>0&&!['work','plus'].includes(S.tab))S.tab='work';
 const panel={work:()=>S.edu&&S.edu.status&&!(S.prison>0)?eduPanel():workPanel()+eduSection(),bourse:()=>paperSection()+ecoSection()+boursePanel(),vie:()=>viePanel()+alumniSection(),empire:()=>peopleSection()+richSection()+empirePanel(),gris:grisPanel,plus:()=>chronSection()+plusPanel()}[S.tab]||workPanel;
 app.innerHTML=`<header><div class="name">${esc(S.name)} ${esc(S.family.sur||'')}${S.gen>1?` <span class="pill">Génération ${S.gen}</span>`:''}</div><div class="sub">${S.age} ans · ${qlabel()} · ${title}</div><div class="cash ${S.cash<0?'neg':''}">${fmt(S.cash)}</div><div class="nw">Patrimoine net : ${fmt(netWorth())}${S.partner?` · ${S.married?'💍':'💘'} ${esc(S.partner.n)}`:''}${S.kids.length?` · 👶×${S.kids.length}`:''}</div></header>
 <div class="stats">${bar('❤️ Santé',S.health,'var(--green)')}${bar('😊 Bonheur',S.happy,'var(--green)')}${bar('😰 Stress',S.stress,'',true)}${bar('⭐ Réputation',S.rep,'var(--or)',false,statTitle('rep'))}${bar('🧠 Compétence',S.skill,'#6ab0e8',false,statTitle('skill'))}${S.job?bar('📊 Performance',S.perf,'#6ab0e8'):bar('🕵️ Soupçons',S.heat,'',true)}${S.job?bar('🕵️ Soupçons',S.heat,'',true):''}</div>
 <nav class="tabs">${tabs.map(([k,l])=>`<button class="${S.tab===k?'on':''}" ${S.prison>0&&!['work','plus'].includes(k)?'disabled style="opacity:.35"':''} onclick="S.tab='${k}';render();window.scrollTo(0,0)">${l}</button>`).join('')}</nav>
 <main>${panel()}</main>
 <footer class="bottom"><div class="ap"><span style="font-size:20px;color:var(--gold);margin:0">⏱️ ${Math.round(S.hours)} h</span><span>libres ce mois-ci</span></div><button class="next" onclick="nextMonth()">Mois suivant ▶</button></footer>`}
function plusPanel(){let h='';const n=Object.keys(META.ach).length;if(typeof trophySection==='function')h+=trophySection()+leaderboardSection();
 h+=sec('p_ach',`🏆 Succès (${n}/${ACH.length})`,()=>ACH.map(([id,nm,d])=>`<div class="stock"><div class="nm"><b>${META.ach[id]?'🏆':'🔒'} ${nm}</b><small>${d}${META.ach[id]?` · ${META.ach[id]}`:''}</small></div></div>`).join(''),true);
 h+=sec('p_best','🥇 Classement de tes meilleures parties',()=>META.best.length?META.best.map((b,i)=>`<div class="stock"><div class="nm"><b>${i+1}. ${esc(b.name)} ${esc(b.fam||'')}</b><small>${b.age} ans · génération ${b.gen} · ${{mort:'⚰️ décès',exil:'✈️ exil',retraite:'🏖️ retraite',ruine:'📉 ruine'}[b.ending]||''} · ${b.date}</small></div><div class="px">${fmt(b.nw)}</div></div>`).join(''):'<p class="muted">Termine une partie pour entrer au classement.</p>');
 h+=sec('p_diff',`🎚️ Difficulté : ${DIF().t}`,()=>`<p class="muted">${DIF().d}</p><button class="act" onclick="if(!queue.length)openModal(diffModal())"><b>Changer la difficulté</b><small>S’applique tout de suite</small></button>`);
 h+=sec('p_log','📜 Journal',()=>S.log.slice(0,60).map(l=>`<div class="log"><span>${l.t}</span>${esc(l.m)}</div>`).join('')||'<p class="muted">Vide.</p>');
 h+=slotsSection();
 h+=sec('p_save','💾 Sauvegarde',()=>`<p class="muted" id="cloudb" style="margin:4px 0 8px">${cloudTxt()}</p><button class="act" onclick="exportCode()"><b>💾 Code de sauvegarde</b><small>Une copie de secours de ta partie</small></button><button class="act" onclick="confirmReset()"><b>🔄 Nouvelle partie</b><small>Efface la partie en cours (les succès restent)</small></button>`);
 return h}
function confirmReset(){openModal({title:'Nouvelle partie ?',text:'<p>Ta partie actuelle sera perdue. Tes succès et ton classement sont conservés.</p>',choices:[{l:'Oui, recommencer',f:()=>{wipe();S=null;queue=[];render();return null}},{l:'Annuler'}]})}
function renderStart(){const sv=load();
 $('#app').innerHTML=`<div class="hero">${sceneHero()}<h1 class="title">Empire Bancaire</h1></div><p class="tag">Du guichet au conseil d’administration… ou à la case prison.</p>
 <div class="card"><h3>💾 Tes parties</h3><p class="muted">Touche une partie pour la reprendre, ou un emplacement libre pour en commencer une nouvelle.</p>${slotsHtml()}</div><p class="muted" id="cloudb" style="text-align:center;margin-bottom:10px">${cloudTxt()}</p>
 <div class="card"><div class="subtabs"><button class="${startMode==='libre'?'on':''}" onclick="startMode='libre';startScen=null;renderStart()">🎮 Partie libre</button><button class="${startMode==='defis'?'on':''}" onclick="startMode='defis';renderStart()">🎯 Défis & scénarios</button></div>${startMode==='libre'?`<p class="muted">Tu choisis ton identité, ton origine et la difficulté. Idéal pour jouer à ton rythme.</p>`:`<p class="muted">Chaque défi impose sa configuration (origine, difficulté) et un objectif à atteindre pour décrocher une médaille.</p>`}</div>
 ${startMode==='libre'?`${identCard()}
 <div class="card"><h3>Point de départ</h3><button class="origin ${!startStudy?'on':''}" onclick="startStudy=false;renderStart()"><b>💼 Commencer à 22 ans, diplôme en poche</b><small>Direct dans le monde du travail</small></button><button class="origin ${startStudy?'on':''}" onclick="startStudy=true;renderStart()"><b>🎓 Commencer à 18 ans par les études</b><small>Prépa, grandes écoles, université, concours, échanges… mois par mois</small></button></div>
 <div class="card"><h3>Tes origines</h3>${Object.entries(ORIGINS).map(([k,o])=>`<button class="origin og ${startOrigin===k?'on':''}" onclick="startOrigin='${k}';document.querySelectorAll('.og').forEach(e=>e.classList.remove('on'));this.classList.add('on')"><b>${o.t}</b><small>${o.d}</small></button>`).join('')}</div>
 <div class="card"><h3>Difficulté</h3>${Object.entries(DIFFS).map(([k,d])=>`<button class="origin dif ${startDiff===k?'on':''}" onclick="startDiff='${k}';document.querySelectorAll('.dif').forEach(e=>e.classList.remove('on'));this.classList.add('on')"><b>${d.t}</b><small>${d.d}</small></button>`).join('')}</div>`:scenCards()}
 ${startMode==='libre'?`<button class="next big" onclick="startScen=null;newGameSlotCheck()">Commencer ma carrière 💼 (emplacement ${SLOT})</button>`:(startScen?`<div class="card" style="border-color:var(--or)"><h3>${scenAll()[startScen].e} ${scenAll()[startScen].t}</h3><p class="muted">⚙️ Configuration imposée : <b>${scenCfgLabel(startScen)}</b><br>🎯 ${esc(scenAll()[startScen].txt||scenAll()[startScen].d)}</p></div><button class="next big" onclick="newGameSlotCheck()">Lancer le défi 🎯 (emplacement ${SLOT})</button>`:`<button class="next big" disabled style="opacity:.4">Choisis un défi ci-dessus</button>`)}
 <div class="card" style="margin-top:14px"><h3>🏆 Succès : ${Object.keys(META.ach).length}/${ACH.length}</h3>${META.best.length?`<p class="muted">Record : ${esc(META.best[0].name)} — ${fmt(META.best[0].nw)}</p>`:''}</div>
 <div class="card"><h3>Récupérer une partie</h3><p class="muted">Colle ton code de sauvegarde :</p><input type="text" id="codein" placeholder="Code de sauvegarde"><button class="act" onclick="importCode()"><b>📥 Importer</b><small>Reprendre la partie depuis le code</small></button></div>`}
function renderEnd(){const e=S.ending,nw=e.nw;
 const T={mort:'⚰️ Fin d’une vie',exil:'✈️ En cavale à Dubaï',retraite:'🏖️ Une retraite bien méritée',ruine:'📉 Faillite personnelle'}[e.type];
 const ep=nw<0?'Mort couvert de dettes. Ta banque te relance encore.':nw<100000?'Une vie modeste. Tu as surtout enrichi les autres.':nw<1e6?'Confortable. Un bel appartement, quelques regrets.':nw<1e7?'Millionnaire. Ta famille te remercie.':nw<1e8?'Une fortune. Ton nom est sur un amphi d’école de commerce.':'Un empire. On parlera de toi dans les manuels d’économie… ou de droit pénal.';
 const extra={exil:'Tu sirotes un cocktail sur un rooftop de Dubaï. La justice française t’attend toujours.',ruine:'Huissiers, dettes, plus rien à saisir.',retraite:'Golf le matin, sieste l’après-midi.'}[e.type]||e.txt;
 $('#app').innerHTML=`<h1 class="title">${T}</h1><p class="tag">${esc(S.name)} ${esc(S.family.sur||'')} · ${e.age} ans${S.gen>1?` · génération ${S.gen}`:''}</p>
 <div class="card"><p>${extra}</p><p style="margin-top:8px"><i>« ${ep} »</i></p></div>
 <div class="card"><div class="grid2"><div><span>Patrimoine final</span><br><b>${fmt(nw)}</b></div><div><span>Plus haut poste</span><br><b>${S.best?JOBS[S.best].t:'—'}</b></div>
 <div><span>Banque</span><br><b>${S.bank?esc(S.bank.name):S.stats.banks?'Fondée puis perdue':'Non'}</b></div><div><span>Prison</span><br><b>${Math.round(S.prisonTotal/52*10)/10} an(s)</b></div>
 <div><span>Réputation</span><br><b>${Math.round(S.rep)}</b></div><div><span>Famille</span><br><b>${S.married?'Marié(e)':S.partner?'En couple':'Seul(e)'}${S.kids.length?`, ${S.kids.length} enfant(s)`:''}</b></div></div></div>
 ${S.kids.length?`<button class="next big" onclick="openModal(heirModal())">👑 Continuer avec un de mes enfants</button>`:''}
 <button class="act big" style="margin-top:10px" onclick="wipe();S=null;render()"><b>🔄 Nouvelle partie</b><small>Recommencer une nouvelle dynastie</small></button>`}

// ---- Lancement ----
registerBankActs();registerBank2Acts();registerIntlActs();registerDynActs();registerHistActs();registerIdentActs();registerNameActs();registerWorldActs();registerEduActs();registerCrimeActs();if(typeof registerCrime2Acts==='function')registerCrime2Acts();if(typeof registerCrime3Acts==='function')registerCrime3Acts();if(typeof registerHoldcoActs==='function')registerHoldcoActs();if(typeof registerPhilActs==='function')registerPhilActs();if(typeof registerBourse2Acts==='function')registerBourse2Acts();if(typeof registerBoardActs==='function')registerBoardActs();if(typeof registerStoryActs==='function')registerStoryActs();registerRealtyActs();if(typeof registerScenActs==='function')registerScenActs();if(typeof registerGroupActs==='function')registerGroupActs();loadMetaLocal();migrateSlots();
S=localLoad();if(S&&S.over&&!S.kids.length)S=null;
render();initCloud();
