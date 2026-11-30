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
