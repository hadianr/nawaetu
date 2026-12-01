// Tells IndexNow search engines (Bing, Yandex, Naver, Seznam) which nawaetu.com URLs changed.
// Usage: npm run indexnow                 -> every URL in the live sitemap
//        npm run indexnow -- /qibla /dua  -> only these paths
// The key is public by design: IndexNow checks it at https://nawaetu.com/<key>.txt.
const HOST = "nawaetu.com";
const KEY = "8c1713d251a04dbabb69afb866e196ab";

const paths = process.argv.slice(2);
const urlList = paths.length
    ? paths.map((p) => new URL(p, `https://${HOST}`).toString())
    : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) throw new Error("No URLs to submit");

const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
// 200 and 202 both mean accepted; 403 means the key file is not live yet.
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
