const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { load } = require('./load.cjs');

const root = path.join(__dirname, '..');
const loadConfig = async () => (await import(pathToFileURL(path.join(root, 'next.config.mjs')).href)).default;
const { foodpandaTourContent, foodpandaVideos } = load('src/content/pages/foodpanda-tour.ts');

test('/tours/foodpanda redirects to the real /tours/pandamart page in one hop, and the catch-all leaves pandamart alone', async () => {
  const rules = await (await loadConfig()).redirects();
  const fp = rules.find((r) => r.source === '/tours/foodpanda');
  assert.ok(fp && fp.destination === '/tours/pandamart/' && fp.permanent === true);
  const catchAll = rules.find((r) => r.source.startsWith('/tours/:path('));
  assert.ok(catchAll, 'the /tours/* catch-all is missing');
  assert.ok(catchAll.source.includes('pandamart'), 'the catch-all must exempt pandamart');
  assert.ok(!rules.some((r) => r.source === '/tours/pandamart' || r.source === '/tours/pandamart/'), 'no rule may redirect the page away');
});

test('the Foodpanda page has English and Arabic copy of equal shape and keeps title and description in range', () => {
  const { en, ar } = foodpandaTourContent;
  assert.equal(en.experiences.length, ar.experiences.length);
  assert.equal(en.reasons.length, ar.reasons.length);
  assert.equal(en.related.length, ar.related.length);
  assert.equal(en.faqs.length, ar.faqs.length);
  assert.ok(en.title.length <= 60, `title is ${en.title.length}`);
  assert.ok(en.description.length >= 100 && en.description.length <= 160, `description is ${en.description.length}`);
  assert.ok(/pandamart/i.test(en.h1) && /foodpanda/i.test(en.h1));
});

// The MP4s themselves live on the media host (SEO_MIGRATION.md point 51); each was under 3.6 MB when moved.
test('the three web video posters exist and stay under 5 MB, and the videos play from the media host', () => {
  for (const video of Object.values(foodpandaVideos)) {
    const full = path.join(root, 'public/projects/foodpanda-pandamart', `${video.file}-poster.jpg`);
    assert.ok(fs.existsSync(full), `${video.file}-poster.jpg is missing`);
    assert.ok(fs.statSync(full).size < 5 * 1024 * 1024, `${video.file}-poster.jpg is over 5 MB`);
  }
  const view = fs.readFileSync(path.join(root, 'src/components/pages/FoodpandaTourView.tsx'), 'utf8');
  assert.ok(view.includes('contentUrl: mediaUrl(`${VIDEO_DIR}/${video.file}.mp4`)'));
});

test('the sitemap lists /tours/pandamart with an Arabic twin and does not treat it as a static English-only tour', () => {
  const text = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  assert.ok(text.includes('siteUrl("/tours/pandamart")'));
  assert.ok(text.includes('!route.url.includes("/tours/pandamart")'));
});
