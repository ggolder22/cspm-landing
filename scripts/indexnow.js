// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver) qué URLs cambiaron.
// Uso: npm run indexnow            -> envía todas las URLs del sitemap publicado
//      npm run indexnow -- <url>... -> envía solo esas URLs
// Requiere que /<clave>.txt ya esté publicado en el sitio (ver _data/site.js).
const site = require("../_data/site.js");
(async () => {
  const host = new URL(site.url).host;
  let urls = process.argv.slice(2);
  if (!urls.length) {
    const xml = await (await fetch(site.url + "/sitemap.xml")).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  }
  const keyLocation = site.url + "/" + site.indexNowKey + ".txt";
  const check = await fetch(keyLocation);
  if (!check.ok || (await check.text()).trim() !== site.indexNowKey) throw new Error("La clave no está publicada en " + keyLocation);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: site.indexNowKey, keyLocation, urlList: urls })
  });
  console.log("IndexNow: " + res.status + " " + res.statusText + " (" + urls.length + " URLs)");
  if (res.status >= 400) { console.log(await res.text()); process.exit(1); }
})().catch((e) => { console.error(e.message); process.exit(1); });
