// ================= NOMS DE PERSONNES SELON LE PAYS =================
const PPL={
 fr:{m:['Lucas','Hugo','Louis','Arthur','Jules','Raphaël','Paul','Antoine','Mathieu','Julien','Thomas','Nicolas','Pierre','Olivier'],f:['Emma','Louise','Alice','Chloé','Léa','Camille','Manon','Juliette','Claire','Sophie','Margaux','Charlotte'],s:['Martin','Bernard','Dubois','Moreau','Lefebvre','Roux','Fournier','Girard','Mercier','Blanc','Lambert','Fontaine','Chevalier','Garnier','Dumont','Rousseau']},
 us:{m:['James','Michael','Robert','John','David','William','Ryan','Tyler','Brandon','Jack'],f:['Jennifer','Emily','Ashley','Jessica','Sarah','Madison','Taylor','Olivia','Hannah','Megan'],s:['Smith','Johnson','Williams','Brown','Miller','Davis','Wilson','Anderson','Taylor','Carter','Mitchell','Parker']},
 gb:{m:['Oliver','Harry','George','William','Charles','Edward','Henry','James'],f:['Amelia','Olivia','Charlotte','Emily','Sophie','Victoria','Eleanor','Grace'],s:['Smith','Jones','Taylor','Brown','Wright','Walker','Thompson','Hughes','Spencer','Ashford']},
 ar:{m:['Mohammed','Abdullah','Khalid','Faisal','Sultan','Hamad','Rashid','Saud','Tariq','Nasser'],f:['Fatima','Noura','Mariam','Aisha','Layla','Hessa','Reem','Latifa'],s:['Al-Saud','Al-Maktoum','Al-Nahyan','Al-Thani','Al-Rashid','Al-Faisal','Bin Zayed','Al-Sabah','Al-Mansour','Al-Qassimi']},
 ru:{m:['Dmitri','Sergueï','Vladimir','Alexeï','Igor','Oleg','Mikhaïl','Nikolaï','Boris','Roman'],f:['Natalia','Svetlana','Olga','Irina','Anastasia','Ekaterina','Tatiana','Ksenia'],s:['Ivanov','Petrov','Volkov','Sokolov','Orlov','Abramov','Deripaska','Morozov','Kuznetsov','Romanov']},
 cn:{m:['Wei','Jun','Hao','Lei','Ming','Jian','Tao','Yong'],f:['Li','Mei','Xiu','Fang','Jing','Ying','Lan','Hui'],s:['Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhao','Wu','Zhou']},
 jp:{m:['Haruto','Kenji','Takeshi','Hiroshi','Yuki','Daiki','Ren','Sota'],f:['Yui','Aiko','Sakura','Hana','Yuna','Mei','Rin','Akari'],s:['Sato','Suzuki','Takahashi','Tanaka','Watanabe','Ito','Yamamoto','Nakamura','Kobayashi']},
 in:{m:['Arjun','Rahul','Vikram','Rohan','Aditya','Sanjay','Raj','Anil'],f:['Priya','Ananya','Kavya','Neha','Pooja','Aisha','Divya','Meera'],s:['Sharma','Patel','Gupta','Mehta','Reddy','Singh','Kapoor','Agarwal','Ambani','Tata']},
 br:{m:['João','Pedro','Gabriel','Lucas','Rafael','Thiago','Bruno','Felipe','Neymar'],f:['Ana','Beatriz','Juliana','Larissa','Camila','Fernanda','Gabriela'],s:['Silva','Santos','Oliveira','Souza','Costa','Pereira','Ferreira','Almeida','Lima']},
 es:{m:['Alejandro','Javier','Carlos','Pablo','Diego','Sergio','Álvaro','Miguel'],f:['Lucía','Sofía','María','Carmen','Paula','Elena','Marta','Isabel'],s:['García','Fernández','López','Martínez','Sánchez','Pérez','Gómez','Navarro','Ortega','Ruiz']},
 it:{m:['Marco','Luca','Giovanni','Alessandro','Matteo','Lorenzo','Francesco','Riccardo'],f:['Giulia','Francesca','Chiara','Sofia','Alessia','Martina','Valentina','Isabella'],s:['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Conti','Agnelli']},
 de:{m:['Lukas','Felix','Maximilian','Jonas','Leon','Klaus','Stefan','Matthias'],f:['Anna','Lena','Hannah','Sophie','Laura','Marie','Katrin','Julia'],s:['Müller','Schmidt','Schneider','Fischer','Weber','Becker','Wagner','Hoffmann','Krupp']},
 ng:{m:['Chinedu','Emeka','Oluwaseun','Tunde','Ifeanyi','Babajide','Kelechi'],f:['Ngozi','Adaeze','Funmilayo','Chiamaka','Yetunde','Amaka'],s:['Okafor','Adeyemi','Okonkwo','Eze','Balogun','Dangote','Adebayo']},
 ch:{m:['Lukas','Noah','Jan','Reto','Urs','Beat'],f:['Mia','Lea','Nina','Sara','Ursula'],s:['Keller','Meier','Brunner','Baumann','Graf','Huber','Schmid']},
 kr:{m:['Min-jun','Ji-hoon','Seo-jun'],f:['Ji-woo','Seo-yeon','Ha-eun'],s:['Kim','Lee','Park','Choi','Jung']}};
const CTRY2PPL={fr:'fr',be:'fr',lu:'fr',ma:'ar',us:'us',ca:'us',ky:'gb',gb:'gb',au:'gb',sg:'cn',hk:'cn',cn:'cn',jp:'jp',in:'in',br:'br',mx:'es',es:'es',it:'it',de:'de',ch:'ch',ng:'ng',za:'gb',ae:'ar',sa:'ar',ru:'ru'};
function personName(o,sex){const P=PPL[o]||PPL.fr;const m=sex?sex==='M':Math.random()<0.55;return `${pick(m?P.m:P.f)} ${pick(P.s)}`}
function ceoFor(home){return personName(CTRY2PPL[home]||'fr')}
const VIP_ORIG={'🎬 Star de cinéma':['fr','fr','us','us','gb','it'],'⚽ Footballeur':['fr','fr','br','es','ng','it','de','gb'],'👔 PDG du CAC 40':['fr'],'👸 Héritière':['fr','fr','it','us','ch'],'🛢️ Oligarque':['ru'],'🕌 Cheikh':['ar'],'🤳 Influenceuse':['fr','fr','fr','us'],'🏛️ Ministre':['fr'],'🎤 Rappeur':['fr','fr','us'],'🧑‍💻 Fondateur de licorne':['fr','us','in','cn','gb']};
const VIP_SEX={'⚽ Footballeur':'M','👸 Héritière':'F','🤳 Influenceuse':'F','🕌 Cheikh':'M','🛢️ Oligarque':'M'};
function vipName(t){const o=pick(VIP_ORIG[t]||['fr']);return {n:personName(o,VIP_SEX[t]),o}}
const OFLAG={fr:'🇫🇷',us:'🇺🇸',gb:'🇬🇧',ar:'🇸🇦',ru:'🇷🇺',cn:'🇨🇳',jp:'🇯🇵',in:'🇮🇳',br:'🇧🇷',es:'🇪🇸',it:'🇮🇹',de:'🇩🇪',ng:'🇳🇬',ch:'🇨🇭',kr:'🇰🇷'};
const FLAG2PPL={'🇺🇸':'us','🇫🇷':'fr','🇨🇳':'cn','🇧🇷':'br','🇷🇺':'ru','🇯🇵':'jp','🇸🇦':'ar','🇩🇪':'de','🇮🇳':'in','🇪🇸':'es','🇳🇬':'ng','🇨🇭':'ch','🇮🇹':'it','🇦🇪':'ar','🇬🇧':'gb'};
function ensurePpl(o){if(o.pplFix)return;o.pplFix=1;
 (o.wr||[]).forEach(r=>{r.ceo=ceoFor(r.home)});
 if(o.bank&&o.bank.vip)o.bank.vip.forEach(v=>{if(v.o)return;const L=VIP_ORIG[v.t]||['fr'];if(L.includes('fr'))v.o='fr';else{const x=vipName(v.t);v.n=x.n;v.o=x.o}});
}
