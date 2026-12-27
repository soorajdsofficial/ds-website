// Runs after a production build on Vercel. Tells Bing and the other IndexNow search engines
// (Bing also feeds Copilot answers) which pages the site has, so changes are read sooner.
// The key is public by design: search engines check it at /<key>.txt. A failure never stops a build.
import { readFileSync } from 'node:fs';

const KEY = 'a217fc789c74185d54505b51b4657907';

if (process.env.VERCEL_ENV === 'production') {
  const urlList = [...readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  const host = new URL(urlList[0]).host;
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(8000),
    });
    console.log(`IndexNow: ${response.status} for ${urlList.length} pages.`);
  } catch (error) {
    console.warn('IndexNow was not reached:', error.message);
  }
}
