#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run outside Next.js */
/**
 * One-off (1 Dec 2026, SEO_MIGRATION.md point 49): shorter article search titles without the old year,
 * and complete meta descriptions. The repo's JSON copies already have them; the live articles are
 * Firestore documents (sitePosts), so this applies the same change there.
 *
 * Run it only after the change is approved and the code is deployed:
 *
 *   node --env-file=.env.local scripts/update-article-seo.cjs           # dry run: prints every change
 *   node --env-file=.env.local scripts/update-article-seo.cjs --apply   # writes them
 *
 * A field is changed only while it still holds the old value listed in article-seo-2026-12-01.json, so
 * anything edited in /admin since is left alone (and reported). Only seoTitle and description, English
 * and Arabic, are touched. Where the Arabic was in step with the English, its fingerprint
 * (ar.sourceHash, src/lib/post-translation.ts) is recomputed so the AI does not re-translate over it.
 * Safe to run again.
 */
const path = require("node:path");
const { cert, initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { load } = require("../tests/load.cjs");
const changes = require("./article-seo-2026-12-01.json");

const apply = process.argv.includes("--apply");
const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\n/g, "\n").trim();
if (!projectId || !clientEmail || !privateKey) {
  console.error("FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY must be set (use --env-file=.env.local).");
  process.exit(1);
}

const { translationHashes } = load(path.join("src", "lib", "post-translation.ts"));
const collection = process.env.BLOG_POSTS_COLLECTION?.trim() || "sitePosts";
// Same id rule as src/lib/blog-import.ts (docIdFor).
const docId = (articlePath) => `legacy-${articlePath.slice(1).replace(/\//g, "__")}`;
const clean = (text) => String(text ?? "").replace(/[\u200b\ufeff]/g, "").trim();

const fieldsOf = (post) => ({
  title: post.title,
  seoTitle: post.seoTitle,
  description: post.description,
  keywords: post.keywords ?? [],
  geoTerms: post.geoTerms,
  blocks: post.blocks ?? [],
  faq: post.faq ?? [],
  related: post.related ?? [],
  coverAlt: post.coverImage?.alt,
});

(async () => {
  const db = getFirestore(initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId }));
  let written = 0;
  const skipped = [];
  for (const [articlePath, fields] of Object.entries(changes)) {
    const ref = db.collection(collection).doc(docId(articlePath));
    const snap = await ref.get();
    if (!snap.exists) {
      skipped.push(`${articlePath}: no document`);
      continue;
    }
    const post = snap.data();
    const update = {};
    for (const [field, [before, after]] of Object.entries(fields)) {
      const current = field.startsWith("ar.") ? post.ar?.[field.slice(3)] : post[field];
      if (clean(current) === clean(after)) continue;
      if (clean(current) !== clean(before)) {
        skipped.push(`${articlePath} ${field}: edited since, now "${current}"`);
        continue;
      }
      update[field] = after;
    }
    if (!Object.keys(update).length) continue;

    if (post.ar && post.ar.sourceHash === translationHashes(fieldsOf(post)).all) {
      const next = translationHashes(fieldsOf({ ...post, seoTitle: update.seoTitle ?? post.seoTitle, description: update.description ?? post.description }));
      update["ar.sourceHash"] = next.all;
      update["ar.bodyHash"] = next.body;
    }
    for (const [field, value] of Object.entries(update)) {
      if (!field.endsWith("Hash")) console.log(`${articlePath} ${field}\n  -> ${value}`);
    }
    if (apply) await ref.update(update);
    written += 1;
  }
  console.log(`\n${written} articles ${apply ? "updated" : "would be updated (dry run, add --apply to write)"}.`);
  if (skipped.length) console.log(`Left alone:\n  ${skipped.join("\n  ")}`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
