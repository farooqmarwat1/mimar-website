const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

// SEO_MIGRATION.md point 50: VideoObject markup for playable videos, and one "Related service" link per article.
const articles = require('../src/content/legacy-seo.json');
const { ARTICLE_SERVICE, articleService, SERVICE_PATHS } = load('src/lib/article-service.ts');
const { YOUTUBE_VIDEOS, youtubeVideoInfo } = load('src/content/youtube-videos.ts');
const { videoObjectJsonLd } = load('src/lib/video-schema.ts', { './site-config': { siteConfig: { url: 'https://mim.archi' } } });

test('every migrated article has a service decision (a page, or none on purpose)', () => {
  for (const page of articles) {
    assert.ok(page.path in ARTICLE_SERVICE, `${page.path} has no entry in ARTICLE_SERVICE`);
  }
  for (const path of Object.keys(ARTICLE_SERVICE)) {
    assert.ok(articles.some((page) => page.path === path), `${path} is in ARTICLE_SERVICE but is not a migrated article`);
  }
});

test('a service link names a real page in both languages, and /admin posts fall back to their category', () => {
  assert.ok(SERVICE_PATHS.length >= 8);
  for (const path of SERVICE_PATHS) assert.match(path, /^\/(services|meta)(\/|$)/);
  const link = articleService({ path: '/blog/brand-vs-company' });
  assert.equal(link.path, '/services/branding');
  assert.ok(link.label.en && link.label.ar && link.blurb.en && link.blurb.ar);
  assert.equal(articleService({ path: '/blog/new-post', categories: ['vr-real-estate'] }).path, '/services/interactive-services/vr-360-tours');
  assert.equal(articleService({ path: '/blog/new-post', categories: [] }), null);
  assert.equal(articleService({ path: '/blog/top-landmarks-and-restaurants-in-islamabad' }), null);
});

test('every YouTube video embedded in an article has verified details', () => {
  const ids = new Set(articles.flatMap((page) => page.blocks.filter((b) => b.type === 'embed').map((b) => b.id)));
  assert.ok(ids.size >= 10);
  for (const id of ids) {
    const info = youtubeVideoInfo(id);
    assert.ok(info, `embedded video ${id} has no entry in src/content/youtube-videos.ts`);
    assert.match(info.uploadDate, /^\d{4}-\d{2}-\d{2}$/, id);
    assert.ok(info.name.length > 5 && info.description.length > 30, id);
  }
  for (const id of Object.keys(YOUTUBE_VIDEOS)) assert.ok(ids.has(id), `${id} is listed but no article embeds it`);
});

test('a VideoObject has what Google needs, and nothing is made up', () => {
  const node = videoObjectJsonLd(youtubeVideoInfo('5q_YMPbEuHg'));
  assert.equal(node['@type'], 'VideoObject');
  assert.equal(node.embedUrl, 'https://www.youtube.com/embed/5q_YMPbEuHg');
  assert.equal(JSON.stringify(node.thumbnailUrl), JSON.stringify(['https://i.ytimg.com/vi/5q_YMPbEuHg/hqdefault.jpg']));
  assert.equal(node.uploadDate, '2021-11-21');
  const local = videoObjectJsonLd({ name: 'Clip', description: 'A clip', uploadDate: '2026-09-30', thumbnail: '/a/b.webp', contentUrl: '/a/b.mp4' });
  assert.equal(JSON.stringify(local.thumbnailUrl), JSON.stringify(['https://mim.archi/a/b.webp']));
  assert.equal(local.contentUrl, 'https://mim.archi/a/b.mp4');
  // Neither a file nor a player: no markup.
  assert.equal(videoObjectJsonLd({ name: 'X', description: 'Y', uploadDate: '2026-01-01', thumbnail: '/a.webp' }), undefined);
});
