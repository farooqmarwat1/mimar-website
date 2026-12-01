const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, root } = require('./load.cjs');

const entries = [
  { path: '/blog/old', title: 'Old', description: 'old', titleAr: 'قديم', descriptionAr: 'وصف', published: '2025-01-01 08:00:00' },
  { path: '/blog/new', title: 'Rock & <Roll>', description: 'new', published: '2026-11-30 08:00:00' },
];
const feed = () => load('src/lib/feed.ts', { '@/lib/blog-store': { getBlogEntries: async () => entries } });

test('the feed lists the newest article first, with escaped text and final URLs', async () => {
  const response = await feed().blogFeed('en');
  assert.match(response.headers.get('content-type'), /application\/rss\+xml/);
  const xml = await response.text();
  assert.ok(xml.indexOf('/blog/new/') < xml.indexOf('/blog/old/'));
  assert.match(xml, /<title>Rock &amp; &lt;Roll&gt;<\/title>/);
  assert.match(xml, /<link>https:\/\/mim\.archi\/blog\/new\/<\/link>/);
  assert.match(xml, /<pubDate>Mon, 30 Nov 2026 08:00:00 GMT<\/pubDate>/);
});

test('the Arabic feed carries only articles that have an Arabic version', async () => {
  const xml = await (await feed().blogFeed('ar')).text();
  assert.match(xml, /https:\/\/mim\.archi\/ar\/blog\/old\//);
  assert.doesNotMatch(xml, /blog\/new/);
});

test('IndexNow: the key file matches, and only the live site sends', async () => {
  const { INDEXNOW_KEY, articleUrls, pingIndexNow } = load('src/lib/indexnow.ts');
  assert.equal(fs.readFileSync(path.join(root, 'public', `${INDEXNOW_KEY}.txt`), 'utf8'), INDEXNOW_KEY);
  const urls = [...articleUrls('/blog/x', true)];
  assert.deepEqual(urls, ['https://mim.archi/blog/x/', 'https://mim.archi/ar/blog/x/']);

  const realFetch = globalThis.fetch;
  const realEnv = process.env.NODE_ENV;
  const sent = [];
  globalThis.fetch = async (url, options) => { sent.push([url, JSON.parse(options.body)]); return new Response(null, { status: 200 }); };
  try {
    process.env.NODE_ENV = 'test';
    await pingIndexNow(urls);
    assert.equal(sent.length, 0);

    process.env.NODE_ENV = 'production';
    await pingIndexNow(urls);
    assert.equal(sent[0][0], 'https://api.indexnow.org/indexnow');
    assert.deepEqual(sent[0][1].urlList, urls);

    // An engine being down must never fail a publish.
    globalThis.fetch = async () => { throw new Error('offline'); };
    await pingIndexNow(urls);
  } finally {
    globalThis.fetch = realFetch;
    if (realEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = realEnv;
  }
});
