import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import cs from '../src/content/cs.js';
import en from '../src/content/en.js';
import { countDone, recommendStage } from '../src/progress.mjs';
import { movedTo, routes } from '../src/routes.mjs';

const file = url => (url === '/' ? '' : url.slice(1)) + 'index.html';
const source = readdirSync('src').filter(f => f.endsWith('.jsx')).map(f => readFileSync('src/' + f, 'utf8')).join('\n');
const hasSection = id => source.includes(`id="${id}"`);

test('every route has an HTML page with the right language and page name', () => {
  for (const [lang, pages] of Object.entries(routes)) {
    for (const [page, url] of Object.entries(pages)) {
      assert.ok(existsSync(file(url)), `missing ${file(url)}`);
      const html = readFileSync(file(url), 'utf8');
      assert.ok(html.includes(`<html lang="${lang}" data-page="${page}">`), url);
      assert.ok(html.includes(`<link rel="canonical" href="https://www.promptujai.cz${url}" />`), url);
    }
  }
});

test('every internal link leads to an existing page and section', () => {
  for (const content of [cs, en]) {
    const pages = new Set(Object.values(routes[content.lang]));
    const links = [
      ...content.home.tools.items.map(t => t.href),
      ...content.stages.flatMap(s => s.more.map(m => m[1])),
      ...content.toolsPage.links.map(l => l[1]),
      ...content.footer.columns.flatMap(c => c[1].map(l => l[1])),
    ];
    for (const link of links) {
      const [path, id] = link.split('#');
      if (path) assert.ok(pages.has(path), `${content.lang}: ${link}`);
      if (id) assert.ok(hasSection(id), `${content.lang}: no section for ${link}`);
    }
  }
});

test('old one-page links are sent to the page that now has the section', () => {
  assert.equal(movedTo('#techniky', 'cs'), '/pokrocily/#techniky');
  assert.equal(movedTo('#builder', 'en'), '/en/tools/#builder');
  assert.equal(movedTo('#cesta', 'cs'), null);
  assert.equal(movedTo('', 'cs'), null);
  assert.equal(movedTo('#constructor', 'cs'), null);
});

test('the quiz recommends the first stage with a missing skill', () => {
  const { skills } = cs.home.quiz;
  assert.equal(recommendStage(skills, []), 'beginner');
  assert.equal(recommendStage(skills, ['brief', 'verify']), 'advanced');
  assert.equal(recommendStage(skills, ['brief', 'verify', 'setup', 'template']), 'master');
  assert.equal(recommendStage(skills, ['setup', 'template', 'agent', 'evals']), 'beginner');
  assert.equal(recommendStage(skills, skills.map(s => s.id)), null);
});

test('progress ignores steps that no longer exist', () => {
  assert.equal(countDone(cs.stages[0], { beginner: ['app', 'removed-step'] }), 1);
  assert.equal(countDone(cs.stages[0], {}), 0);
});
