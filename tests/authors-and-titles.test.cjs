const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

// Blog authors (SEO_MIGRATION.md point 49): Farooq and Rabia write, Misha (General Manager) reviews.
const authors = load('src/lib/authors.ts');
const { AUTHORS, AUTHOR_SLUGS, REVIEWER, WRITERS, articleWriter } = authors;

test('the three authors are set up as the owner described', () => {
  assert.deepEqual([...AUTHOR_SLUGS].sort(), ['farooq', 'misha', 'rabia']);
  assert.deepEqual([...WRITERS].sort(), ['farooq', 'rabia']);
  assert.equal(REVIEWER, 'misha');
  assert.equal(AUTHORS.farooq.role.en, 'SEO Specialist');
  assert.equal(AUTHORS.rabia.role.en, 'Blog Writer');
  assert.equal(AUTHORS.misha.role.en, 'General Manager');
});

test('an article is credited by its admin choice, else by category, else Rabia', () => {
  assert.equal(articleWriter({ author: 'farooq', categories: ['architecture'] }), 'farooq');
  assert.equal(articleWriter({ author: 'misha', categories: ['architecture'] }), 'rabia', 'the reviewer is never the writer');
  assert.equal(articleWriter({ categories: ['real-estate-tech'] }), 'farooq');
  assert.equal(articleWriter({ categories: ['vr-real-estate'] }), 'farooq');
  assert.equal(articleWriter({ categories: ['3d-visualization', 'vr-real-estate'] }), 'rabia', 'first category decides');
  assert.equal(articleWriter({ categories: ['architecture'] }), 'rabia');
  assert.equal(articleWriter({ categories: [] }), 'rabia');
});

// Nothing in the bios assumes anyone's gender: names instead of English pronouns, and no gendered
// pronoun or "he/she is" construction in the Arabic.
test('author bios and descriptions use no gendered pronouns', () => {
  for (const slug of AUTHOR_SLUGS) {
    const a = AUTHORS[slug];
    for (const text of [...a.bio.en, a.description.en, a.role.en]) {
      assert.doesNotMatch(text, /\b(he|she|him|her|his|hers|himself|herself)\b/i, `${slug}: ${text}`);
    }
    for (const text of [...a.bio.ar, a.description.ar, a.role.ar]) {
      assert.doesNotMatch(text, /(^|\s)(هو|هي)(\s|$)/, `${slug} Arabic: ${text}`);
    }
    for (const lang of ['en', 'ar']) {
      const d = a.description[lang];
      assert.ok(d.length >= 100 && d.length <= 155, `${slug} ${lang} description is ${d.length} characters`);
    }
  }
});

test('an article names its writer and the reviewer as Persons in its schema', () => {
  const siteConfig = { url: 'https://mim.archi', name: 'Mimar Studios', locale: 'en_US', ogImage: '/og.jpg' };
  const seo = load('src/lib/seo.ts', { './site-config': { siteConfig }, './service-details': {} });
  const schema = seo.articleJsonLd({ path: '/blog/x', title: 'X', description: 'Y', published: '2026-01-01 00:00:00', modified: '', keywords: [], writer: 'farooq' });
  assert.equal(schema.author['@type'], 'Person');
  assert.equal(schema.author.name, 'Farooq');
  assert.equal(schema.author.url, 'https://mim.archi/authors/farooq/');
  assert.equal(schema.editor.name, 'Misha');
  const ar = seo.articleJsonLd({ path: '/blog/x', title: 'X', description: 'Y', published: '', modified: '', keywords: [], writer: 'rabia', locale: 'ar' });
  assert.equal(ar.author.url, 'https://mim.archi/ar/authors/rabia/');
  assert.equal(ar.author['@id'], 'https://mim.archi/authors/rabia/#person', 'one Person in both languages');
});

// Point 9: the migrated articles' search titles lost their old year (2022/2024) and, where still over
// 60 characters, the " - Mimar Studios" ending. Point 12: no description stops mid-sentence.
const en = require('../src/content/legacy-seo.json');
const ar = require('../src/content/legacy-seo.ar.json');

test('article search titles carry no stale year and no ending they cannot fit', () => {
  for (const [lang, pages] of [['en', en], ['ar', ar]]) {
    for (const page of pages) {
      assert.doesNotMatch(page.seoTitle, /20(22|23|24)/, `${lang} ${page.path}: ${page.seoTitle}`);
      if (page.seoTitle.length > 60) {
        assert.doesNotMatch(page.seoTitle, / - (Mimar Studios|استوديوهات معمار)$/, `${lang} ${page.path} is ${page.seoTitle.length} characters with the brand ending`);
      }
    }
  }
});

test('article descriptions are complete sentences that fit a search result', () => {
  for (const [lang, pages] of [['en', en], ['ar', ar]]) {
    for (const page of pages) {
      const d = page.description;
      assert.ok(d.length >= 70 && d.length <= 160, `${lang} ${page.path} description is ${d.length} characters`);
      assert.match(d, /[.!?؟)]$/, `${lang} ${page.path} description stops mid-sentence: ${d.slice(-40)}`);
    }
  }
});
