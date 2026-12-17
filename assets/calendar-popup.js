import {leadConfig, publicHttps} from './lead-config.js';

const storageKey = 'arix-calendar-popup-2027-shown';
const cookiePanel = '.cookie-consent-root:not([hidden])';
const form = publicHttps(leadConfig.calendarFormUrl);

function showCalendar() {
  const frameUrl = new URL(form);
  frameUrl.pathname = frameUrl.pathname.replace(/^\/serve\//, '/v2/serve/');
  const dialog = document.createElement('dialog');
  dialog.className = 'calendar-popup';
  dialog.setAttribute('aria-labelledby', 'calendar-popup-title');
  dialog.innerHTML = `
    <button class="calendar-popup-close" type="button" aria-label="Sluiten" autofocus>&times;</button>
    <div class="calendar-popup-intro">
      <img src="/assets/calendar-cover-2027.jpg" width="595" height="842" alt="">
      <div>
        <p>Gratis PDF &middot; 52 weekidee&euml;n</p>
        <h2 id="calendar-popup-title">Jouw contentkalender voor 2027</h2>
      </div>
    </div>
    <iframe title="Vraag de jaarkalender aan bij Brevo" referrerpolicy="no-referrer"></iframe>
    <p class="calendar-popup-fallback"><a>Open het aanvraagformulier apart</a></p>`;
  dialog.querySelector('iframe').src = frameUrl.href;
  dialog.querySelector('a').href = form;
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  document.body.append(dialog);
  dialog.showModal();
  try { sessionStorage.setItem(storageKey, '1'); } catch { /* Storage is optional. */ }
}

if (form && typeof HTMLDialogElement !== 'undefined') {
  let seen = false;
  try { seen = sessionStorage.getItem(storageKey) === '1'; } catch { /* Storage is optional. */ }
  if (!seen && !location.hash) {
    let timer;
    const observer = new MutationObserver(schedule);
    function schedule() {
      if (document.querySelector(cookiePanel)) {
        clearTimeout(timer);
        timer = undefined;
      } else if (timer === undefined) {
        timer = setTimeout(() => {
          observer.disconnect();
          if (!document.querySelector(cookiePanel) && !document.querySelector('dialog[open]')) showCalendar();
        }, 3000);
      }
    }
    observer.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden']});
    schedule();
  }
}
