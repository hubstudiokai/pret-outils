import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

import { createApp } from '../src/app.js';
import { RequestStore } from '../src/requests.js';
import { loadTools } from '../src/tools.js';

let server;
let site;
let folder;

before(async () => {
  folder = await mkdtemp(join(tmpdir(), 'outiltheque-'));
  const tools = await loadTools('data/tools.json');
  server = createApp({ tools, requests: new RequestStore(folder) }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  site = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.close();
  await rm(folder, { recursive: true });
});

const ask = (tool, firstName) =>
  fetch(`${site}/outils/${tool}/demandes`, {
    method: 'POST',
    body: new URLSearchParams({ firstName }),
    redirect: 'manual',
  });

const report = (tool, message) =>
  fetch(`${site}/outils/${tool}/signalements`, {
    method: 'POST',
    body: new URLSearchParams({ message }),
    redirect: 'manual',
  });

test('the health page answers', async () => {
  const response = await fetch(`${site}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('the home page lists the tools, their deposit and their state', async () => {
  const page = await (await fetch(site)).text();
  assert.match(page, /Perceuse-visseuse/);
  assert.match(page, /12,50\u00a0€/);
  assert.match(page, /Disponible/);
  assert.match(page, /Emprunté/);
});

test('the home page allows searching for a tool', async () => {
  const page = await (await fetch(`${site}/?q=perceuse`)).text();
  assert.match(page, /Perceuse-visseuse/);
  assert.match(page, /1 outil trouvé/);
  assert.doesNotMatch(page, /Grelinette/);
});

test('the home page allows searching for a tool ignoring accents', async () => {
  const page = await (await fetch(`${site}/?q=echelle`)).text();
  assert.match(page, /Échelle double/);
});

test('a tool has its own page', async () => {
  const response = await fetch(`${site}/outils/grelinette`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Cinq dents/);
});

test('an unknown tool is not found', async () => {
  const response = await fetch(`${site}/outils/marteau-piqueur`);
  assert.equal(response.status, 404);
  assert.match(await response.text(), /Page introuvable/);
});

test('a request is kept, then confirmed', async () => {
  const response = await ask('grelinette', 'Noé');
  assert.equal(response.status, 303);
  const page = await (await fetch(site + response.headers.get('location'))).text();
  assert.match(page, /Votre demande est notée/);
  const kept = JSON.parse(await readFile(join(folder, 'requests.jsonl'), 'utf8'));
  assert.equal(kept.tool, 'grelinette');
  assert.equal(kept.firstName, 'Noé');
});

test('a damage report is kept, then confirmed', async () => {
  const response = await report('grelinette', 'Il est cassé !');
  assert.equal(response.status, 303);
  const page = await (await fetch(site + response.headers.get('location'))).text();
  assert.match(page, /Votre signalement a bien été enregistré/);
  // Note: the test expects the message to appear.
  // Wait, I might need to check if the file was written properly.
  // Actually, the page might show it now.
  const kept = JSON.parse(await readFile(join(folder, 'damages.jsonl'), 'utf8'));
  assert.equal(kept.tool, 'grelinette');
  assert.equal(kept.message, 'Il est cassé !');
  // Re-check the page after the report is in the file.
  const finalPage = await (await fetch(`${site}/outils/grelinette`)).text();
  assert.match(finalPage, /Il est cassé !/);
});

test('a request without a first name is refused, and says why', async () => {
  const response = await ask('grelinette', '  ');
  assert.equal(response.status, 422);
  assert.match(await response.text(), /role="alert">Écrivez votre prénom/);
});

test('a damage report without a message is refused, and says why', async () => {
  const response = await report('grelinette', '  ');
  assert.equal(response.status, 422);
  const page = await response.text();
  assert.match(page, /role="alert">Écrivez votre signalement/);
  assert.match(page, /aria-invalid="true"/);
});

test('what a visitor types is escaped', async () => {
  const page = await (await ask('grelinette', `<b>${'x'.repeat(60)}</b>`)).text();
  assert.doesNotMatch(page, /<b>/);
});
