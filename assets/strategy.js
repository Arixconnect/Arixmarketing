import {createPlan,planText} from './strategy-engine.js';
const form=document.querySelector('#strategy-form');
if(form){
  const steps=[...form.querySelectorAll('[data-step]')];
  const result=document.querySelector('#strategy-result');
  const body=result.querySelector('[data-plan-body]');
  let step=0, plan;
  form.hidden=false;
  form.noValidate=true;
  const showStep=(index,focus=true)=>{
    step=index;
    steps.forEach((f,i)=>{f.hidden=i!==step;});
    form.querySelector('[data-step-label]').textContent=`Vraag ${step+1} van ${steps.length}`;
    form.querySelector('progress').value=step+1;
    form.querySelector('[data-back]').hidden=step===0;
    form.querySelector('[data-next]').hidden=step===steps.length-1;
    form.querySelector('[data-submit]').hidden=step!==steps.length-1;
    if(focus)steps[step].querySelector('legend').focus();
  };
  const valid=index=>{
    const ok=!!steps[index].querySelector('input:checked');
    const error=steps[index].querySelector('[data-error]');
    error.textContent=ok?'':'Kies een antwoord om verder te gaan.';
    steps[index].querySelectorAll('input').forEach(input=>input.setAttribute('aria-invalid',String(!ok)));
    if(!ok)steps[index].querySelector('input').focus();
    return ok;
  };
  form.querySelector('[data-next]').addEventListener('click',()=>{if(valid(step))showStep(step+1);});
  form.querySelector('[data-back]').addEventListener('click',()=>showStep(step-1));
  form.addEventListener('change',()=>valid(step));
  const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(step<steps.length-1){if(valid(step))showStep(step+1);return;}
    const missing=steps.findIndex(f=>!f.querySelector('input:checked'));
    if(missing>=0){showStep(missing);valid(missing);return;}
    try {plan=createPlan(Object.fromEntries(new FormData(form)));}
    catch {steps[step].querySelector('[data-error]').textContent='Controleer je antwoorden. Je keuzes zijn bewaard op deze pagina.';return;}
    body.replaceChildren();
    add(body,'p',plan.context);
    add(body,'h4','Aanbevolen platformen');add(body,'p',plan.platforms.join(' + '));
    add(body,'h4','Drie contentpijlers');const pillars=add(body,'ol','');plan.pillars.forEach(p=>add(pillars,'li',p));
    add(body,'h4','Een haalbaar ritme');add(body,'p',plan.rhythm);
    add(body,'h4','Hier kun je mee beginnen');const ideas=add(body,'ul','');plan.ideas.forEach(p=>add(ideas,'li',p));
    add(body,'p',plan.cta);add(body,'p',`Meet: ${plan.metric}.`);
    add(body,'h4','Je actieplan voor 30 dagen');
    plan.actions.forEach(a=>{const section=add(body,'div','');section.className='plan-week';add(section,'h5',`${a.days} · ${a.title}`);add(section,'p',a.text);});
    add(body,'p',plan.disclaimer);
    form.hidden=true;result.hidden=false;result.querySelector('#result-title').focus();
  });
  result.querySelector('[data-edit]').addEventListener('click',()=>{result.hidden=true;form.hidden=false;showStep(0);});
  result.querySelector('[data-download]').addEventListener('click',()=>{
    if(!plan)return;
    const status=result.querySelector('[data-download-status]');
    try {
      const url=URL.createObjectURL(new Blob(['\ufeff'+planText(plan)],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download='arix-persoonlijk-social-media-startplan.txt';document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      status.textContent='Je download is gestart. Je startplan blijft hieronder staan. Er is niets verzonden.';
    }catch{status.textContent='Downloaden lukt niet in deze browser. Je kunt je startplan hieronder selecteren en kopiëren.';}
  });
  showStep(0,false);
}
