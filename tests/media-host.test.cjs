// Videos and 360 tour tiles live on media.mim.archi, not in git (SEO_MIGRATION.md point 51).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? [full, ...walk(full)] : [full];
});
const publicFiles = walk(path.join(root, 'public')).map(file => path.relative(root, file).split(path.sep).join('/'));

const originIn = (file, pattern) => {
  const match = read(file).match(pattern);
  assert.ok(match, `MEDIA_ORIGIN not found in ${file}`);
  return match[1];
};

test('no video is committed to public/ (upload it to the media host and use mediaUrl)', () => {
  assert.deepEqual(publicFiles.filter(file => /\.(mp4|webm|mov|m4v)$/i.test(file)), []);
});

test('no Pano2VR tiles folder is committed to public/tours (tiles live on the media host)', () => {
  assert.deepEqual(publicFiles.filter(file => /^public\/tours\/[^/]+\/[^/]+\/tiles(\/|$)/.test(file)), []);
});

test('next.config.mjs and src/lib/media.ts use the same media host', () => {
  const config = originIn('next.config.mjs', /const MEDIA_ORIGIN = "([^"]+)"/);
  const lib = originIn('src/lib/media.ts', /export const MEDIA_ORIGIN = "([^"]+)"/);
  assert.equal(config, lib);
  assert.match(lib, /^https:\/\/[^/]+$/);
});

test('old video and tile URLs redirect to the media host, and the CSP allows it', () => {
  const config = read('next.config.mjs');
  assert.ok(config.includes('{ source: "/:path(.+\\\\.(?:mp4|webm))", destination: `${MEDIA_ORIGIN}/:path`'));
  assert.ok(config.includes('{ source: "/tours/:tilePath(.+/tiles/.+)", destination: `${MEDIA_ORIGIN}/tours/:tilePath`'));
  for (const directive of ['img-src', 'media-src', 'connect-src']) {
    assert.match(config, new RegExp('`' + directive + " 'self'[^`]*\\$\\{MEDIA_ORIGIN\\}"), directive);
  }
});

test('code references videos through mediaUrl, not a bare public path', () => {
  const offenders = walk(path.join(root, 'src'))
    .filter(file => /\.(ts|tsx)$/.test(file))
    .flatMap(file => read(path.relative(root, file)).split('\n')
      .map((line, i) => ({ line, at: `${path.relative(root, file)}:${i + 1}` }))
      .filter(({ line }) => /["`]\/[^"`\s]+\.(mp4|webm)["`]/.test(line) && !line.includes('mediaUrl(') && !line.trim().startsWith('*') && !line.trim().startsWith('//')))
    .map(({ at }) => at);
  assert.deepEqual(offenders, []);
});

test('mediaSrc sends site-relative videos to the media host and leaves everything else alone', () => {
  const { load } = require('./load.cjs');
  const { mediaSrc, MEDIA_ORIGIN } = load('src/lib/media.ts');
  assert.equal(mediaSrc('/blog/blog-3d-animation-services/video-2.mp4'), `${MEDIA_ORIGIN}/blog/blog-3d-animation-services/video-2.mp4`);
  assert.equal(mediaSrc('/blog/x/clip.WEBM?v=2'), `${MEDIA_ORIGIN}/blog/x/clip.WEBM?v=2`);
  for (const same of ['https://firebasestorage.googleapis.com/v0/b/x/o/a.mp4?alt=media', '//cdn.example.com/a.mp4', '/blog/x/poster.jpg', `${MEDIA_ORIGIN}/a.mp4`]) {
    assert.equal(mediaSrc(same), same);
  }
});

test('the root layouts preconnect to the media host and article videos use mediaSrc', () => {
  for (const file of ['src/app/(site)/layout.tsx', 'src/app/ar/layout.tsx']) {
    assert.ok(read(file).includes('<link rel="preconnect" href={MEDIA_ORIGIN} />'), file);
  }
  assert.ok(read('src/components/legacy/LegacyArticle.tsx').includes('<source src={mediaSrc(block.src)} />'));
});
