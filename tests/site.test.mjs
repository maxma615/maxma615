import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { portfolioData } from '../data.js';

test('editable portfolio content source exists and exports core sections', async () => {
  await assert.doesNotReject(access(new URL('../data.js', import.meta.url)));
  for (const field of ['profile', 'projects', 'skills', 'experience', 'awards', 'writing']) {
    assert.ok(portfolioData[field], `missing field: ${field}`);
  }
  assert.equal(portfolioData.profile.name, 'Max Ma');
  assert.equal(portfolioData.profile.links.email, 'machao04615@gmail.com');
  assert.equal(portfolioData.profile.links.bilibili, 'https://space.bilibili.com/1502198730');
  assert.ok(
    portfolioData.projects.some((p) => p.links.some((l) => l.url.includes('ultralytics/ultralytics/pull/24019')))
  );
});

test('public files use neutral profile phrasing without leaking private name', async () => {
  const data = await readFile(new URL('../data.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  for (const content of [data, html, readme]) {
    assert.match(content, /Max Ma/);
    assert.doesNotMatch(content, /马超/);
    assert.doesNotMatch(content, /我是|我专注|我为|关于我|Hi, I'm|I am Max|I focus/);
  }
});

test('index.html contains minimal layout sections, controls, and contact links', async () => {
  const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(page, /<meta name="color-scheme" content="light dark" \/>/);
  for (const id of ['about', 'projects', 'skills', 'experience', 'lang-toggle', 'theme-toggle']) {
    assert.match(page, new RegExp(`id="${id}"`));
  }
  assert.match(page, /avatars\.githubusercontent\.com\/u\/104949824/);
  assert.match(page, /mailto:machao04615@gmail\.com/);
  assert.match(page, /https:\/\/space\.bilibili\.com\/1502198730/);
});

test('styles.css supports responsive layout, dark mode, and reduced motion', async () => {
  const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.match(css, /@media \(max-width: \d+px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test('profile README lists tech stack, projects, contact links, and local activity SVGs', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  for (const needle of [
    'https://maxma615.github.io/maxma615/',
    'https://github.com/ultralytics/ultralytics/pull/24019',
    'D-Robotics/rdk_model_zoo',
    'D-Robotics/rdk-skills',
    'maxma615/yolo26-detect-depth-demo',
    'mailto:machao04615@gmail.com',
    'https://space.bilibili.com/1502198730',
    'assets/activity-graph-dark.svg',
    'assets/activity-graph-light.svg'
  ]) {
    assert.ok(readme.includes(needle), `README missing: ${needle}`);
  }
  assert.doesNotMatch(readme, /github-readme-activity-graph\.vercel\.app/);
  await assert.doesNotReject(access(new URL('../assets/activity-graph-light.svg', import.meta.url)));
  await assert.doesNotReject(access(new URL('../assets/activity-graph-dark.svg', import.meta.url)));
});

test('deployment workflow uploads and deploys the portfolio root', async () => {
  const workflow = await readFile(new URL('../.github/workflows/deploy-pages.yml', import.meta.url), 'utf8');
  assert.match(workflow, /actions\/upload-pages-artifact@v4/);
  assert.match(workflow, /path: '\.'/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
});
