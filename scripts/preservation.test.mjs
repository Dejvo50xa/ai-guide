import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { routes, movedTo } from '../src/routes.mjs';
import cs from '../src/content/cs.js';
import en from '../src/content/en.js';

const baseline = JSON.parse(readFileSync('scripts/baseline.json', 'utf8'));
const components = readdirSync('src').filter(f=>f.endsWith('.jsx')).map(f=>readFileSync('src/'+f,'utf8')).join('\n');

test('reference content, computation, routes, dependencies and linked social assets are intact', () => {
  for (const [file, hash] of Object.entries(baseline.sha256)) {
    assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'),hash,file);
  }
});
test('all fixed component identifiers and external targets remain', () => {
  for(const id of baseline.ids) assert.ok(components.includes('id="' + id + '"'),id);
  for(const url of baseline.urls) assert.ok(components.includes(url),url);
});
test('storage names, per-step anchors and the repository prompt field are preserved', () => {
  const sources = components+readFileSync('src/progress.mjs','utf8');
  for(const key of ['promptujai.progress.v1','promptujai.library.v1','promptujai.preset.v1','promptujai-repository-stars-v1']) assert.ok(sources.includes(key),key);
  for(const lang of [cs,en]) {
    const ids = new Set(lang.stages.flatMap(s=>s.steps.map(step=>step.id)));
    assert.equal(ids.size,18);
    assert.ok(components.includes("'krok-' + step.id"));
    assert.ok(components.includes("'prompt-' + repo.id"));
  }
});
test('all original hash aliases resolve in both languages',()=>{
  const map = {beginner:'trenink chyby', advanced:'techniky workflow profese',master:'agenti smycka', tools:'ukoly modely builder knihovna sablony slovnik faq'};
  for(const [language,pages] of Object.entries(routes)) {
    for(const [page,list] of Object.entries(map)) {
      for(const section of list.split(' ')) assert.equal(movedTo('#'+section,language),pages[page]+'#'+section);
    }
  }
});
test('each HTML entry keeps its language, social metadata, description and title',()=>{
  for(const [lang,pages] of Object.entries(routes)) {
    for(const path of Object.values(pages)) {
      const file = readFileSync('.'+path+'index.html','utf8');
      assert.ok(file.includes('lang="'+lang+'"'));
      assert.ok(file.includes('<title>'));
      assert.ok(file.includes('name="description"'));
      for(const attr of ['title','description','type','url','image','locale']) assert.ok(file.includes('property="og:'+attr+'"'),path+attr);
    }
  }
});
