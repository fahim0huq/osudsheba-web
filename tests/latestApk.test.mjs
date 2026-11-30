// The download link serves the APK in the newest release, whatever it is named.
// Run: npm test   (Node 24 loads the TypeScript module directly)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apkFromRelease } from '../lib/latestApk.ts';

test('finds the APK whatever it is named', () => {
  const url = 'https://github.com/x/y/releases/download/v3/OsudSheba-1.0.3.apk';
  assert.equal(apkFromRelease({ assets: [{ name: 'notes.txt', browser_download_url: 'https://a/notes.txt' }, { name: 'OsudSheba-1.0.3.apk', browser_download_url: url }] }), url);
});

test('ignores non-APK files, non-https links and empty releases', () => {
  assert.equal(apkFromRelease({ assets: [{ name: 'app.aab', browser_download_url: 'https://a/app.aab' }] }), null);
  assert.equal(apkFromRelease({ assets: [{ name: 'app.apk', browser_download_url: 'http://a/app.apk' }] }), null);
  assert.equal(apkFromRelease({}), null);
});

import { latestApkUrl } from '../lib/latestApk.ts';

const release = {
  assets: [{
    id: 7, name: 'OsudSheba-1.0.2.apk',
    url: 'https://api.github.com/repos/o/r/releases/assets/7',
    browser_download_url: 'https://github.com/o/r/releases/download/v2/OsudSheba-1.0.2.apk',
  }],
};
const reply = (status, body, headers = {}) => new Response(body ? JSON.stringify(body) : null, { status, headers });

test('public repo: the normal download link, no token sent', async () => {
  const calls = [];
  const url = await latestApkUrl(undefined, { repo: 'o/r' }, async (u, init) => { calls.push([u, init.headers]); return reply(200, release); });
  assert.equal(url, release.assets[0].browser_download_url);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1].Authorization, undefined);
});

test('private repo: a temporary signed link from GitHub, using the token', async () => {
  const signed = 'https://objects.githubusercontent.com/apk?X-Amz-Expires=300&sig=abc';
  const calls = [];
  const url = await latestApkUrl(undefined, { repo: 'o/r', token: 't0k' }, async (u, init) => {
    calls.push([u, init.headers]);
    return u.endsWith('/releases/latest') ? reply(200, release) : reply(302, null, { location: signed });
  });
  assert.equal(url, signed);
  assert.equal(calls[1][0], release.assets[0].url);
  assert.equal(calls[1][1].Accept, 'application/octet-stream');
  assert.ok(calls.every(([, h]) => h.Authorization === 'Bearer t0k'));
});

test('private repo without a token (or GitHub down): falls back, never a broken link', async () => {
  assert.equal(await latestApkUrl('https://fallback/x.apk', { repo: 'o/r' }, async () => reply(404, { message: 'Not Found' })), 'https://fallback/x.apk');
  assert.equal(await latestApkUrl(undefined, { repo: 'o/r' }, async () => { throw new Error('offline'); }), null);
});
