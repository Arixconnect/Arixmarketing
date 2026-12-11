// Public commercial source for every static page and interactive price view.
export const booking = 'https://arixmarketing.setmore.com/book?products=613bc603-1376-41c3-ae9b-48cd07e302b8&staff=r1463acb8c28b75a1c5e4ae93264e46619e63db38-d&staffSelected=true&step=time-slot&type=service';
export const pricing = {
  year:2027, promotion:{months:3, minimumMonths:6, capacity:8},
  social:[
    {id:'basic',name:'Basic',month:149,year:1490,items:['2 posts per maand','1 platform','Aangeleverd beeldmateriaal','Copywriting en publicatie']},
    {id:'essential',name:'Essential',month:295,year:2950,items:['4 posts per maand','1 platform','Aangeleverd beeldmateriaal','Contentplanning, copywriting, bewerking en publicatie','Eén gebundelde correctieronde'],shoot:true},
    {id:'starter',name:'Starter',month:850,year:8500,promo:425,items:['10 posts + stories per maand','2 platformen','1 contentshoot per maand'],bonus:['Gratis kickstart-strategie']},
    {id:'groei',name:'Groei',month:1899,year:18990,promo:949,recommended:true,items:['15 posts + stories per maand','Tot 4 platformen','2 contentshoots per maand','Actief socialmediabeheer en strategie'],bonus:['Gratis kickstart-strategie','Gratis Google Bedrijfsprofiel Setup']},
    {id:'expert',name:'Expert',month:3499,year:34990,promo:1749,items:['23 posts + stories per maand','Tot 5 platformen','4 contentshoots per maand','Volledige contentregie en beheer'],bonus:['Gratis kickstart-strategie','Gratis Google Bedrijfsprofiel Setup','Gratis Content Funnel Setup']}
  ],
  websites:[
    {id:'starter',name:'Website Starter',nl:399,cw:1500,items:['One-page website','Maximaal 5 secties','Responsive design','WhatsApp- en contactknop','Basis-SEO','Eén correctieronde']},
    {id:'business',name:'Website Business',nl:599,cw:2250,items:['Uitgebreide one-page website','Ontwerp afgestemd op de huisstijl','Diensten en tarieven','Externe boekingsintegratie, bijvoorbeeld Setmore','Basis-SEO','Twee correctierondes']},
    {id:'advanced',name:'Website Advanced',nl:1200,cw:3500,from:true,items:['Maximaal 5 pagina’s binnen de basisscope','Ontwerp afgestemd op de huisstijl','Contactformulier met passende formulierdienst','SEO-inrichting','Twee correctierondes']},
    {id:'maatwerk',name:'Maatwerk & e-commerce',nl:null,cw:null,items:['Webshops','CRM-systemen','Dashboards','Klantportalen','Complexe integraties']}
  ],
  care:[
    {name:'Basic',month:25,items:['Hosting en SSL','Technisch basisonderhoud','Uptimebewaking']},
    {name:'Plus',month:50,items:['Alles uit Basic','Maximaal 30 minuten kleine inhoudelijke wijzigingen per maand','Standaard technische ondersteuning']},
    {name:'Premium',month:75,items:['Alles uit Plus','In totaal maximaal 60 minuten kleine inhoudelijke wijzigingen per maand','Prioritaire ondersteuning','Maandelijkse technische controle']}
  ],
  content:[{id:'video',name:'Losse short-form video',price:229},{id:'shoot',name:'Contentshoot',price:829,from:true},{id:'platform',name:'Extra socialmediaplatform',price:250,monthly:true}],
  campaigns:[{id:'ugc',name:'UGC-campagne',price:3000},{id:'brand',name:'Brandactivatiecampagne',price:3000},{id:'street',name:'Straatinterviewcampagne',price:3000},{id:'recruitment',name:'Wervingscampagne',price:1200}],
  strategy:[
    {id:'local',name:'Lokale Autoriteit & Review Blueprint',price:347,items:['Google Bedrijfsprofiel optimaliseren','NFC-reviewkaart en QR-standaard','Concurrentie- en zichtbaarheidsscan','Strategisch vervolgadvies']},
    {id:'content',name:'Content & Conversie Blueprint',price:297,items:['3 E’s Content & Funnel Playbook','30-dagencontentkalender','30 hooks, scripts en templates','Persoonlijke strategiesessie van 60 minuten']}
  ]
};
export const money = (value,country='nl') => value === null ? 'Op aanvraag' : (country==='cw'?'Cg ':'€')+new Intl.NumberFormat('nl-NL',{maximumFractionDigits:2}).format(value);
export const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
