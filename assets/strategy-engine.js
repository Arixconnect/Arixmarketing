const branches = {
  horeca:['De smaak en het maakproces','De mensen achter de zaak','Praktische tips voor een bezoek'],
  beauty:['Vakmanschap en verzorging','Persoonlijke aandacht','Antwoorden voor een afspraak'],
  retail:['Producten in dagelijks gebruik','De mensen en keuzes achter de winkel','Koophulp en veelgestelde vragen'],
  zakelijk:['Praktische vakkennis','Werkwijze en controleerbare cases','Antwoorden voor een samenwerking'],
  sport:['Beweging en haalbare routines','Het team en de community','Drempels voor de eerste les'],
  creatief:['Het creatieve proces','De mensen en inspiratie','Uitleg over aanbod en deelname'],
  overig:['Jouw vak in de praktijk','De mensen achter het bedrijf','Antwoorden op klantvragen']
};
const examples = {
  horeca:['Film hoe je een gerecht opbouwt; laat in drie shots de bereiding zien.','Maak een carrousel met drie antwoorden over reserveren, dieetwensen en bereikbaarheid.','Vraag in een story welk seizoensgerecht mensen willen zien.'],
  beauty:['Laat in een korte reel een behandeling of techniek zien, met toestemming van de klant.','Leg in een carrousel uit hoe iemand zich voorbereidt op een afspraak.','Vraag in een story welke verzorgingsvraag je volgende week moet beantwoorden.'],
  retail:['Film een product in gebruik en toon welk dagelijks probleem het oplost.','Vergelijk in een carrousel twee opties zonder ongefundeerde kwaliteitsclaims.','Laat je volgers via een story stemmen op hun favoriete toepassing.'],
  zakelijk:['Leg in een korte video één veelgemaakte fout uit en laat een bruikbare verbetering zien.','Werk een echte klantvraag uit in een carrousel: situatie, aanpak en inzicht.','Vraag welke stap in jouw dienstverlening nog onduidelijk is.'],
  sport:['Demonstreer in een reel een eenvoudige oefening met aandacht voor een veilige uitvoering.','Maak een carrousel over wat iemand kan verwachten tijdens de eerste les.','Vraag in een story welke drempel mensen ervaren om te beginnen.'],
  creatief:['Laat in een reel een werk van eerste schets tot detail ontstaan.','Maak een carrousel met materialen, keuzes en jouw werkwijze.','Laat volgers in een story kiezen welk detail je verder toelicht.'],
  overig:['Film in drie korte shots hoe jouw werk tot stand komt.','Beantwoord in een carrousel drie vragen die klanten vaak stellen.','Vraag in een story welk onderwerp jouw publiek als volgende wil zien.']
};
const goals = {
  zichtbaar:{cta:'Vraag bezoekers je profiel te volgen voor het volgende deel.',metric:'profielbezoeken en bereik',task:'Maak naam, aanbod en regio herkenbaar in je profiel en eerste posts.'},
  leads:{cta:'Nodig uit om een concrete vraag te stellen of een afspraak te plannen.',metric:'relevante aanvragen en klikken naar je contactpagina',task:'Controleer of je aanbod en de route naar contact of boeken duidelijk zijn.'},
  community:{cta:'Stel één oprechte vraag en reageer persoonlijk op antwoorden.',metric:'inhoudelijke reacties en terugkerende gesprekken',task:'Kies een vaste rubriek waarin jouw publiek zelf iets kan bijdragen.'},
  werving:{cta:'Laat geïnteresseerden de vacature bekijken en laagdrempelig reageren.',metric:'geldige reacties op de vacature, niet alleen weergaven',task:'Beschrijf functie, werkplek en arbeidsvoorwaarden helder. Laat echt werk zien.'}
};
export function createPlan(answers) {
  const allowed={branche:Object.keys(branches),doelgroep:['lokaal','jong','professionals','breed'],doel:Object.keys(goals),platformen:['instagram','facebook','linkedin','tiktok','geen'],tijd:['1','3','5','8'],ritme:['1','2','3','5']};
  for(const [key,values] of Object.entries(allowed)) if(!values.includes(answers[key]))throw new Error('Beantwoord alle zes vragen met een beschikbare optie.');
  const a=answers;
  const primary=a.doelgroep==='professionals'?'LinkedIn':a.doelgroep==='jong'?'TikTok':'Instagram';
  const secondary=a.doelgroep==='lokaal'||a.doelgroep==='breed'?'Facebook':'Instagram';
  const names={instagram:'Instagram',facebook:'Facebook',linkedin:'LinkedIn',tiktok:'TikTok',geen:'Nog nergens'};
  const cap={'1':1,'3':2,'5':3,'8':5}[a.tijd];
  const posts=Math.min(Number(a.ritme),cap);
  const goal=goals[a.doel];
  const pillars=a.doel==='werving'?['Het echte werk en de werkplek','Collega’s en teamcultuur','Functie, voorwaarden en reageren']:branches[a.branche];
  const platforms=[primary];
  if(cap>=3&&secondary!==primary)platforms.push(secondary);
  const current=a.platformen==='geen'?'Je begint zonder bestaand hoofdkanaal. Richt eerst één profiel goed in.':`Je huidige hoofdkanaal is ${names[a.platformen]}. ${platforms.includes(names[a.platformen])?'Bouw daarop voort.':'Behoud het zolang je daar relevante reacties krijgt; test het aanbevolen kanaal eerst klein.'}`;
  const ideas=a.doel==='werving'?['Film een normale werkdag in jouw branche: drie taken, zonder opgepoetste beloftes.','Maak een carrousel met functie, uren, locatie en arbeidsvoorwaarden.','Laat een collega met toestemming een vraag over het team beantwoorden.']:examples[a.branche];
  return {
    title:'Jouw social media startplan',platforms,
    context:`Voor ${a.doelgroep==='professionals'?'een zakelijke doelgroep':a.doelgroep==='jong'?'jongvolwassenen':a.doelgroep==='lokaal'?'mensen in jouw omgeving':'een breed consumentenpubliek'} adviseren we te starten met ${primary}. ${current}`,
    pillars,posts,
    rhythm:`${posts} ${posts===1?'publicatie':'publicaties'} per week, plus ${primary==='LinkedIn'?'een moment om op relevante berichten en reacties te reageren':cap===1?'één korte story wanneer er iets relevants te delen is':'twee korte storymomenten'}. ${Number(a.ritme)>cap?'Je gewenste frequentie is teruggebracht tot een ritme dat beter past bij je beschikbare tijd.':'Plan één vast maakmoment en hergebruik eigen materiaal.'}`,
    ideas:primary==='LinkedIn'?ideas.map(idea=>idea.replace(/in een story/g,'in een korte update')):ideas,cta:goal.cta,metric:goal.metric,
    actions:[
      {days:'Dag 1–7',title:'Kies je richting',text:`${goal.task} Kies één onderwerp per contentpijler en verzamel eigen beelden. Plan ${posts} ${posts===1?'publicatie':'publicaties'}.`},
      {days:'Dag 8–14',title:'Maak en publiceer',text:`Werk de eerste ideeën uit. Wissel Educatie (uitleg), Entertainment (plezier) en Emotie (mensen en verhalen) af. ${goal.cta}`},
      {days:'Dag 15–21',title:'Luister en verbeter',text:'Beantwoord reacties. Maak van een echte vraag een nieuwe post. Wissel een terugkerende rubriek (Hub) af met een blijvend nuttig antwoord (Hygiene).'},
      {days:'Dag 22–30',title:'Kies wat je voortzet',text:`Bekijk ${goal.metric}. Vergelijk met je beginpunt, zonder groei te veronderstellen. Werk één sterker verhaal (Hero) uit en plan de volgende maand.`}
    ],
    disclaimer:'Dit is een praktisch startadvies op basis van zes keuzes, geen garantie op bereik, leads of omzet. Gebruik alleen beeld en resultaten waarvoor je toestemming en onderbouwing hebt.'
  };
}
export function planText(plan) {
  return ['ARIX MARKETING | PERSOONLIJK STARTPLAN',plan.title,'',`Platformen: ${plan.platforms.join(' + ')}`,plan.context,'','CONTENTPIJLERS',...plan.pillars.map((p,i)=>`${i+1}. ${p}`),'','PUBLICATIERITME',plan.rhythm,'','CONTENTIDEEËN',...plan.ideas.map((p,i)=>`${i+1}. ${p}`),'',`Volgende stap voor je publiek: ${plan.cta}`,`Meet: ${plan.metric}`,'','JOUW EERSTE 30 DAGEN',...plan.actions.flatMap(a=>[`${a.days} | ${a.title}`,a.text,'']),plan.disclaimer,'','www.arixmarketing.nl'].join('\n');
}
