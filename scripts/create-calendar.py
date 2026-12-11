"""Create the 2027 lead magnet from original editorial ideas and verified holiday dates."""
from pathlib import Path
from datetime import date, timedelta
import calendar
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.lib.utils import ImageReader
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'downloads/arix-social-media-jaarkalender-2027.pdf'
OUT.parent.mkdir(exist_ok=True)
W,H=595.28,841.89
INK=HexColor('#140015'); GOLD=HexColor('#f5b914'); SOFT=HexColor('#f4f2f4'); MUTED=HexColor('#675d68')
months=['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December']
themes=['Frisse richting','Verbinding','Laat je vak zien','Lokaal en herkenbaar','Mensen maken het merk','Halverwege bijsturen','Zomers en praktisch','Achter de schermen','Een nieuw ritme','Kennis delen','Bewust kiezen','Afronden en vooruitkijken']
events={
 1:[(1,'Nieuwjaarsdag','feestdag')],
 2:[(14,'Valentijnsdag','inhaker')],
 3:[(8,'Internationale Vrouwendag','inhaker'),(26,'Goede Vrijdag','feestdag'),(28,'Eerste paasdag','feestdag'),(29,'Tweede paasdag','feestdag')],
 4:[(1,'1 april: houd humor vriendelijk','inhaker'),(27,'Koningsdag','feestdag')],
 5:[(4,'Dodenherdenking: geen verkoophaak','herdenking'),(5,'Bevrijdingsdag','feestdag'),(6,'Hemelvaartsdag','feestdag'),(9,'Moederdag','inhaker'),(16,'Eerste pinksterdag','feestdag'),(17,'Tweede pinksterdag','feestdag')],
 6:[(20,'Vaderdag','inhaker')],
 7:[(1,'Keti Koti: deel alleen passende verhalen','herdenking')],
 8:[(19,'Wereldfotografiedag','inhaker')],
 9:[(27,'Wereldtoerismedag','inhaker')],
 10:[(4,'Dierendag','inhaker'),(31,'Halloween','inhaker')],
 11:[(26,'Black Friday: alleen eerlijke aanbiedingen','inhaker')],
 12:[(5,'Sinterklaas','inhaker'),(25,'Eerste kerstdag','feestdag'),(26,'Tweede kerstdag','feestdag'),(31,'Oudejaarsavond','inhaker')]
}
# Each entry is one distinct week: a concrete format, subject and next step.
ideas=[
 ('Jouw belofte','Vertel in een reel wie je helpt en met welk probleem. Nodig uit om een vraag te stellen.'),
 ('De eerste vraag','Maak een carrousel met drie vragen die nieuwe klanten stellen. Eindig met een helder antwoord.'),
 ('Een werkdag','Laat in stories drie echte momenten uit je werkdag zien. Vraag welk moment mensen herkennen.'),
 ('Wat je leerde','Deel één les uit het afgelopen jaar in een korte video. Leg uit wat je nu anders doet.'),
 ('Een persoonlijke keuze','Vertel in een reel waarom je voor dit vak koos. Houd het bij één concreet moment.'),
 ('Aandacht voor klanten','Toon met toestemming een bedankje of ervaring. Vraag niet om een positieve review als tegenprestatie.'),
 ('Denk mee','Gebruik een storypoll over twee onderwerpen. Werk de winnende vraag volgende week uit.'),
 ('Een misverstand','Ontkracht in een carrousel één misverstand over je dienst. Geef een controleerbaar voorbeeld.'),
 ('Van begin tot eind','Film drie stappen in je werkproces. Benoem wat de klant aan iedere stap heeft.'),
 ('De mensen in je team','Stel een collega voor met één vakinhoudelijke tip. Vraag vooraf toestemming voor publicatie.'),
 ('Een detail dat telt','Laat een klein kwaliteitsdetail zien in een close-upvideo. Leg uit waarom het belangrijk is.'),
 ('Praktische openingstijden','Maak een duidelijke post over bereikbaarheid rond Pasen. Bewaar de informatie ook in je profiel.'),
 ('Voorbereid aankomen','Maak een carrousel: zo bereid je je voor op een bezoek of afspraak. Laat een link naar contact zien.'),
 ('Jouw buurt','Laat in een reel jouw omgeving zien. Vertel welke lokale vraag je vaak krijgt.'),
 ('Een product in gebruik','Demonstreer een echte toepassing zonder overdreven claims. Vraag waar mensen het voor zouden gebruiken.'),
 ('Een herkenbare routine','Deel in stories een terugkerend ritueel in je bedrijf. Vraag naar de routine van je publiek.'),
 ('Lokaal samenwerken','Introduceer een echte lokale samenwerking rond Koningsdag. Deel alleen bevestigde informatie.'),
 ('Even stilstaan','Kies bewust of je iets deelt rond 4 en 5 mei. Vermijd een commerciële koppeling aan herdenken.'),
 ('Een helpende tip','Maak een carrousel met een tip die klanten zelfstandig kunnen toepassen. Nodig uit om hem te bewaren.'),
 ('Waarom we dit doen','Laat een collega in een reel een betekenisvol werkmoment vertellen. Geen ingestudeerde succesclaim.'),
 ('De vraag van de week','Beantwoord in stories een echte vraag uit reacties. Maak persoonsgegevens onherkenbaar.'),
 ('Een zichtbaar resultaat','Toon een echt opgeleverd werk met toestemming. Scheid wat je maakte van wat je daadwerkelijk hebt gemeten.'),
 ('De tussenstand','Kijk in een carrousel terug op wat aansloeg. Deel één inzicht zonder onvergelijkbare cijfers.'),
 ('Zo kies je','Vergelijk twee passende opties met duidelijke voor- en nadelen. Maak kiezen makkelijker.'),
 ('Een maker aan het woord','Film kort hoe iemand zijn vak uitvoert. Houd de uitleg menselijk en concreet.'),
 ('Je volgende onderwerp','Vraag in een story welk onderwerp jouw publiek mist. Gebruik de antwoorden voor juli.'),
 ('Zomerse voorbereiding','Deel wat klanten in de zomer moeten weten: planning, voorraad of bereikbaarheid. Controleer alle data.'),
 ('Eén snelle demonstratie','Maak een reel met één handeling die je aanbod begrijpelijk maakt. Houd de achtergrond rustig.'),
 ('Buiten de gebaande paden','Deel in stories een minder bekend onderdeel van je werk. Vraag of je daar vaker over moet vertellen.'),
 ('Een handige checklist','Maak een carrousel die klanten kunnen bewaren voor hun volgende bezoek, aankoop of afspraak.'),
 ('Voor het eindresultaat','Laat in een reel zien wat er voorafgaat aan het eindproduct. Benoem de keuzes die je maakt.'),
 ('Een materiaal of hulpmiddel','Leg in een korte post uit waarom je een specifiek hulpmiddel gebruikt. Maak geen onbewezen vergelijking.'),
 ('Het verhaal van een foto','Deel rond Wereldfotografiedag een eigen beeld en de context erachter. Respecteer toestemming.'),
 ('Een kleine verbetering','Toon een aanpassing in je proces. Leg uit welk praktisch voordeel de klant merkt.'),
 ('Samen terug in het ritme','Vraag in stories welke vraag je in september moet beantwoorden. Bundel de antwoorden.'),
 ('Eén heldere start','Maak een reel: dit kun je van je eerste afspraak verwachten. Eindig met de boekingsroute.'),
 ('Dit zit erbij','Maak een carrousel die de scope van één dienst verduidelijkt. Benoem ook wat niet inbegrepen is.'),
 ('Tijd voor een gezicht','Laat een collega zichzelf voorstellen en één tip geven. Voeg ondertitels toe.'),
 ('Een lokale aanrader','Deel een relevante plek of samenwerking met duidelijke context. Vermijd een willekeurige tagginglijst.'),
 ('De vraag die niemand stelt','Beantwoord in een carrousel een praktische vraag die mensen soms niet durven stellen.'),
 ('Een korte uitleg','Maak een reel waarin je één vakterm vertaalt naar gewone taal. Gebruik een zichtbaar voorbeeld.'),
 ('Een kijkje in de planning','Laat in stories zien hoe je werk voorbereidt. Deel geen klantnamen of vertrouwelijke afspraken.'),
 ('Speels maar herkenbaar','Maak een luchtige post die past bij jouw bedrijf. Laat de grap niet ten koste gaan van klanten.'),
 ('Wat maakt kiezen lastig?','Vraag in een story welke twijfel mensen hebben voordat ze contact opnemen. Beantwoord de hoofdvraag.'),
 ('Een eerlijke vergelijking','Vergelijk in een carrousel twee routes op basis van behoefte, tijd en scope. Geen verzonnen besparing.'),
 ('De waarde van je werk','Laat in een reel de voorbereiding achter een product of dienst zien. Benoem wat daarvoor nodig is.'),
 ('Een helder aanbod','Deel alleen een echte Black Friday-aanbieding als die bij je past. Zet prijs, looptijd en voorwaarden erbij.'),
 ('Geen aanbieding nodig','Deel een nuttige tip of klantvraag. Laat zien dat je waarde kunt bieden zonder korting.'),
 ('De laatste weken plannen','Maak een praktische decemberpost over afspraken, bestellen of bereikbaarheid. Gebruik concrete deadlines alleen als ze vaststaan.'),
 ('Dank voor de samenwerking','Bedank klanten en partners met toestemming. Benoem één menselijk moment, geen verzonnen totaalresultaat.'),
 ('Een rustig feestmoment','Deel je kerstgroet en openingstijden. Laat commerciële druk achterwege als dat beter past bij je publiek.'),
 ('Wat nemen we mee?','Maak een carrousel met drie lessen uit 2027 en één voornemen voor 2028. Vraag wat jouw publiek wil zien.')
]
assert len(ideas)==52
styles={
 'body':ParagraphStyle('body',fontName='Helvetica',fontSize=9.5,leading=13,textColor=INK),
 'small':ParagraphStyle('small',fontName='Helvetica',fontSize=8,leading=10.5,textColor=MUTED),
 'white':ParagraphStyle('white',fontName='Helvetica',fontSize=14,leading=20,textColor=white),
 'week':ParagraphStyle('week',fontName='Helvetica',fontSize=9,leading=12,textColor=INK)
}
c=canvas.Canvas(str(OUT),pagesize=(W,H),pageCompression=1,invariant=1)
c.setTitle('Social media jaarkalender 2027 | Arix Marketing');c.setAuthor('Arix Marketing');c.setSubject('12 maanden en 52 weken contentinspiratie')
def text(value,x,y,width=505,style='body',max_height=None):
 p=Paragraph(value,styles[style]);_,height=p.wrap(width,H)
 if max_height and height>max_height: raise ValueError(f'Text overflow: {value[:50]}')
 p.drawOn(c,x,y-height);return height
def line(y):
 c.setStrokeColor(HexColor('#d9d4db'));c.setLineWidth(.6);c.line(44,y,W-44,y)
def page(title,kicker='ARIX MARKETING / CONTENTPLANNING 2027'):
 c.setFillColor(white);c.rect(0,0,W,H,fill=1,stroke=0)
 c.setFillColor(GOLD);c.rect(0,H-10,W,10,fill=1,stroke=0)
 c.setFillColor(MUTED);c.setFont('Helvetica-Bold',9);c.drawString(44,H-44,kicker)
 c.setFillColor(INK);c.setFont('Helvetica-Bold',27);c.drawString(44,H-82,title)
def footer():
 line(34);c.setFillColor(MUTED);c.setFont('Helvetica',8);c.drawString(44,20,'ARIX MARKETING  |  Online zichtbaarheid met karakter')
 c.drawRightString(W-44,20,str(c.getPageNumber()));c.showPage()
page('Jouw contentjaar begint hier.')
c.setFillColor(INK);c.rect(0,315,W,420,fill=1,stroke=0)
c.setFillColor(GOLD);c.setFont('Helvetica-Bold',66);c.drawString(44,670,'2027')
text('Niet elke week opnieuw bedenken.<br/>Wel elke week iets eigens vertellen.',44,640,500,'white')
c.drawImage(str(ROOT/'assets/arix-marketing-social-20261006.jpg'),44,325,width=507,height=266,preserveAspectRatio=True,anchor='c',mask='auto')
text('<b>12 maanden. 52 weekideeën. Eén herkenbaar verhaal.</b><br/><br/>Gebruik deze kalender als werkboek: kies een doel, pas de ideeën aan je branche aan en plan haalbare maakmomenten. Reels, carrousels en stories vullen elkaar aan.',44,306)
text('We don\'t run out of content!',44,204)
text('Gratis editie van Arix Marketing. www.arixmarketing.nl<br/>Eigen contentideeën; officiële Nederlandse feestdagen gecontroleerd via Rijksoverheid. Inhakers zijn inspiratie, geen verplichting.',44,146,505,'small')
footer()
page('Maak van ideeën een ritme.')
y=720
for title,body in [
 ('01 / Begin bij één doel','Kies herkenning, aanvragen, community of werving. Bepaal welke signalen daarbij passen. Meet geen succes alleen aan likes.'),
 ('02 / Hero, Hub en Hygiene','Hero: een groter verhaal, campagne of mijlpaal. Hub: een terugkerende rubriek die herkenning opbouwt. Hygiene: blijvend nuttige antwoorden over aanbod, kosten, locatie en werkwijze.'),
 ('03 / De drie E’s','Entertainment: maak het plezierig en herkenbaar. Educatie: help iemand iets begrijpen of doen. Emotie: laat echte mensen, keuzes en ervaringen zien. Combineer ze zonder geforceerde emoties.'),
 ('04 / Kies je vorm','Reel: één zichtbaar verhaal in korte shots, met ondertitels. Carrousel: één vraag stap voor stap beantwoorden. Stories: een kijkje in de dag, een poll of een gesprek.'),
 ('05 / Eén idee, meerdere toepassingen','Maak eerst het hoofdverhaal. Haal er daarna een losse tip, foto of storyvraag uit. Gebruik bestaand eigen materiaal opnieuw als de inhoud nog klopt.'),
 ('06 / Plan en kijk terug','Plan per maand één doel, vaste maakmomenten en een evaluatie. Deze kalender volgt de 52 ISO-weken met maandag in 2027. 1–3 januari hoort bij week 53 van 2026: gebruik die dagen als rustige aftrap.')]:
  text(f'<b>{title}</b>',44,y);text(body,44,y-23);y-=100
footer()
weeks=[date(2027,1,4)+timedelta(weeks=i) for i in range(52)]
for m in range(1,13):
 page(f'{months[m-1]} / {themes[m-1]}')
 # Compact real month grid; gold cells identify the listed holidays and hooks.
 left=44;top=721;cellw=507/7;cellh=22
 c.setFont('Helvetica-Bold',9)
 for col,label in enumerate(['MA','DI','WO','DO','VR','ZA','ZO']):
  c.setFillColor(INK);c.drawString(left+col*cellw+6,top,label)
 grid=calendar.monthcalendar(2027,m)
 for row,days in enumerate(grid):
  for col,day in enumerate(days):
   x=left+col*cellw;y=top-9-(row+1)*cellh
   c.setFillColor(GOLD if day in [d for d,_,_ in events[m]] else SOFT);c.rect(x,y,cellw-2,cellh-2,fill=1,stroke=0)
   if day:c.setFillColor(INK);c.setFont('Helvetica',9);c.drawString(x+6,y+6,str(day))
 hooks=' · '.join(f'{d} {name}'+(' *' if kind=='feestdag' else '') for d,name,kind in events[m])
 text(hooks,44,556,507,'small',70)
 c.setFillColor(MUTED);c.setFont('Helvetica',7);c.drawString(44,481,'* Officiële feestdag. Overige vermeldingen: inhakers of herdenkingen.')
 monthweeks=[(i,d) for i,d in enumerate(weeks) if d.month==m]
 y=461
 for i,d in monthweeks:
  title,idea=ideas[i];kind=['Hub','Hygiene','Hub','Hero'][i%4];e=['Educatie','Entertainment','Emotie'][i%3]
  text(f'<b>WEEK {i+1:02d} / {d.day} {months[d.month-1].lower()} · {kind} · {e}</b>',44,y,507,'small')
  text(f'<b>{title}.</b> {idea}',44,y-15,507,'week',38)
  y-=62
 text('<b>Mijn maanddoel:</b> ______________________________________________________',44,123)
 text('<b>Maakmomenten / publicaties:</b> _____________________________________________',44,99)
 text('<b>Dit werkte / volgende stap:</b> ______________________________________________',44,75)
 footer()
page('Maak het eigen. Houd het haalbaar.')
text('<b>Voordat je publiceert</b><br/><br/>Klopt het aanbod en zijn prijzen en data actueel? Heb je toestemming voor mensen, klantwerk en muziek? Is de tekst leesbaar en de video ondertiteld? Is er één duidelijke vervolgstap? Kun je resultaatclaims onderbouwen?',44,718)
text('<b>Na iedere maand</b><br/><br/>Welke vragen kwamen terug? Wat werd opgeslagen of gedeeld? Welke relevante gesprekken of aanvragen ontstonden? Wat kostte te veel tijd? Kies één verbetering voor de volgende maand.',44,570)
text('<b>Persoonlijk verder</b><br/><br/>Maak je gratis startplan op www.arixmarketing.nl/social-media-strategie/ of plan een kennismaking via de website. Dit werkboek geeft inspiratie, geen garantie op bereik, leads of omzet.',44,440)
text('<b>Bronnen en kalendernotities</b><br/><br/>Officiële Nederlandse feestdagen: Rijksoverheid, “Wanneer zijn de officiële feestdagen in Nederland?”. Geraadpleegd voor deze editie op 8 december 2026. Een feestdag is niet automatisch een vrije dag voor iedereen.<br/><br/>Overige inhakers: vaste kalenderdata; Moederdag tweede zondag in mei, Vaderdag derde zondag in juni, Black Friday vrijdag na de vierde donderdag in november. Controleer lokale relevantie voordat je publiceert.<br/><br/>Week 52 loopt door tot 2 januari 2028. De weekideeën zijn eigen redactionele suggesties van Arix Marketing.',44,305,507,'small')
c.linkURL('https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/arbeidsovereenkomst-en-cao/officiele-feestdagen',(44,185,550,305),relative=0)
footer();c.save()
print(f'Created {OUT}: 15 pages, 12 months, {len(ideas)} week ideas.')
