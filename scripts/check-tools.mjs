import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {createPlan, planText} from '../assets/strategy-engine.js';
import {leadConfig} from '../assets/lead-config.js';
const root = new URL('../', import.meta.url);
const answers = {branche:'horeca',doelgroep:'lokaal',doel:'leads',platformen:'instagram',tijd:'1',ritme:'5'};
const plan = createPlan(answers);
assert.equal(plan.posts, 1);
assert.deepEqual(plan.platforms, ['Instagram']);
assert.equal(plan.actions.length, 4);
assert.match(planText(plan), /Dag 22–30/);
assert.match(planText(plan), /gerecht/);
const hiring = createPlan({...answers,branche:'zakelijk',doelgroep:'professionals',doel:'werving',tijd:'8'});
assert.equal(hiring.posts, 5);
assert.deepEqual(hiring.platforms, ['LinkedIn', 'Instagram']);
assert.match(hiring.metric, /vacature/);
assert.notDeepEqual(hiring.ideas, plan.ideas);
assert.throws(()=>createPlan({...answers,branche:'unknown'}));
assert.throws(()=>createPlan({}));
for (const url of [leadConfig.calendarFormUrl, leadConfig.strategyFormUrl]) {
  assert.match(new URL(url).hostname, /\.sibforms\.com$/);
  assert.notEqual(url, leadConfig.newsletterFormUrl);
}
for (const path of ['social-media-jaarkalender/', 'social-media-strategie/']) {
  const html = await readFile(new URL(path+'index.html', root), 'utf8');
  assert.equal((html.match(/<h1[ >]/g)||[]).length, 1);
  assert.equal((html.match(/name="description"/g)||[]).length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://www.arixmarketing.nl/${path}"`));
  assert.ok(html.includes('Content-Security-Policy'));
  assert.ok(html.includes('class="tools-body"'));
  assert.ok(html.includes(path.startsWith('social-media-jaarkalender') ? leadConfig.calendarFormUrl : leadConfig.strategyFormUrl));
  assert.ok(!html.includes('/downloads/arix-social-media-jaarkalender-2027.pdf'));
  assert.ok(!html.includes('id="strategy-form"'));
  for (const [,url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    await stat(new URL(url.slice(1)+(url.endsWith('/')?'index.html':''), root));
  }
}
const delivery = await readFile(new URL('gratis-tools/ontvangen/index.html', root), 'utf8');
assert.match(delivery, /name="robots" content="noindex, nofollow"/);
assert.match(delivery, /id="strategy-form"/);
assert.match(delivery, /href="\/downloads\/arix-social-media-jaarkalender-2027.pdf" download/);
const pdf = await readFile(new URL('downloads/arix-social-media-jaarkalender-2027.pdf', root));
assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
console.log('PASS: personalised plans, time cap, validation, metadata, local links/assets and PDF signature.');
