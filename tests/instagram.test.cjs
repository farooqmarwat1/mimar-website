const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { toPosts, getInstagramPosts } = load('src/lib/instagram.ts');

test('posts use the picture, or a video cover, and skip items without a link or picture', () => {
  const posts = toPosts([
    { id: '1', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/a.jpg', permalink: 'https://www.instagram.com/p/a/', caption: ' Render ' },
    { id: '2', media_type: 'VIDEO', media_url: 'https://x/video.mp4', thumbnail_url: 'https://scontent.cdninstagram.com/b.jpg', permalink: 'https://www.instagram.com/reel/b/' },
    { id: '3', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/c.jpg' },
    { id: '4', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/d.jpg', permalink: 'https://evil.example/p/d/' },
  ], 8);
  assert.deepEqual(posts.map((post) => [post.id, post.image, post.isVideo, post.caption]), [
    ['1', 'https://scontent.cdninstagram.com/a.jpg', false, 'Render'],
    ['2', 'https://scontent.cdninstagram.com/b.jpg', true, ''],
  ]);
});

test('posts carry the day they were posted', () => {
  const [post] = toPosts([{ id: '1', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/a.jpg', permalink: 'https://www.instagram.com/p/a/', timestamp: '2026-11-20T09:30:00+0000' }], 8);
  assert.equal(post.postedAt, '2026-11-20T09:30:00+0000');
  assert.equal(post.postedAt.slice(0, 10), '2026-11-20');
});

test('without a token the feed is empty and nothing is fetched', async () => {
  const saved = process.env.INSTAGRAM_ACCESS_TOKEN;
  delete process.env.INSTAGRAM_ACCESS_TOKEN;
  try {
    assert.deepEqual([...(await getInstagramPosts())], []);
  } finally {
    if (saved !== undefined) process.env.INSTAGRAM_ACCESS_TOKEN = saved;
  }
});
