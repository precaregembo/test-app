'use strict';

const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');

const server = createApp();
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

async function get(path) {
  const res = await fetch(baseUrl + path);
  return { status: res.status, body: await res.text() };
}

test('/ returns a greeting', async () => {
  assert.deepEqual(await get('/'), { status: 200, body: 'Hello from test-app!' });
});

test('/health returns ok', async () => {
  assert.deepEqual(await get('/health'), { status: 200, body: 'ok' });
});

test('query strings are ignored when routing', async () => {
  assert.deepEqual(await get('/health?verbose=1'), { status: 200, body: 'ok' });
});

test('unknown paths return 404', async () => {
  assert.equal((await get('/missing')).status, 404);
});
