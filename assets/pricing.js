import {socialCards,socialTerms,websiteCards,careCards} from './pricing-render.js';
document.querySelectorAll('[data-social-pricing]').forEach(root=>{
  root.querySelectorAll('[data-period]').forEach(button=>button.addEventListener('click',()=>{
    root.querySelectorAll('[data-period]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    root.querySelector('[data-social-cards]').innerHTML=socialCards(button.dataset.period,root.dataset.packageIds?.split(',')||[]);
    root.querySelector('[data-social-terms]').textContent=socialTerms(button.dataset.period);
    root.querySelector('[data-price-status]').textContent=`Prijzen gewijzigd naar ${button.textContent}.`;
  }));
});
document.querySelectorAll('[data-website-pricing]').forEach(root=>{
  root.querySelectorAll('[data-country]').forEach(button=>button.addEventListener('click',()=>{
    const country=button.dataset.country;
    root.querySelectorAll('[data-country]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    root.querySelector('[data-website-cards]').innerHTML=websiteCards(country,root.dataset.websiteIds?.split(',')||[]);
    if(root.querySelector('[data-care-cards]'))root.querySelector('[data-care-cards]').innerHTML=careCards(country);
    root.querySelector('[data-country-note]').textContent=country==='nl'?'Nederlandse website- en Care-prijzen zijn exclusief btw.':'Curaçao: bedragen in Caribische gulden (Cg). De lokale belastingbehandeling wordt in de offerte bevestigd. Website Care op aanvraag. Overige categorieën tonen Nederlandse EUR-tarieven, excl. btw.';
    root.querySelector('[data-country-status]').textContent=`Websiteprijzen voor ${button.textContent}.`;
  }));
});
