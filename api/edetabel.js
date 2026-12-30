/* Järve krossiraja edetabel. Vercel: /api/edetabel, andmed Upstash Redises (KV_REST_API_URL, KV_REST_API_TOKEN on Verceli seadetes, mitte siin).
   GET  -> {s:[[krossikas 50 parimat],[külgvanker]]}, rida {n nimi, t ms/1000, nr, b tsikli värv, k riiete värv}
   POST {n,v,t(ms),nr,b,k,p,vana?} -> {koht,t,s} või {viga:'nimi'|'aeg'|'tihti'|'server'}
   Kirja läheb ainult hüüdnimi, aeg, number ja värvid. Sama nimega võib sõita igas seadmes: ühel nimel on üks rida ja alles jääb parim aeg.
   Seade, mis nime esimesena kirja pani (juhuslik võti küpsises, andmebaasis ainult räsi), saab selle hiljem ümber nimetada. */
const { createHash, randomBytes } = require('crypto');
const E = process.env.VERCEL_ENV === 'production' ? 'kr:' : 'krt:', TOP = 50;
const VARV = ['valge', 'punane', 'sinine', 'roheline', 'kollane', 'must'], RIIE = ['pruun', 'punane', 'sinine', 'roheline', 'roosa', 'must'];
// tühistatud ringid [nimi väikeste tähtedega, sõiduk, aeg ms või puudub = kõik ajad]: tabelis ei näidata ega võeta vastu. Tagasi panemiseks kustuta rida siit.
const TYHI = [['markkop', 0]], tyhi = (id, v, t) => TYHI.some(q => q[0] === id && q[1] === v && (q[2] === undefined || q[2] === +t));
// mängu kell käib 1/240 s sammuga: muu aeg ei ole mängust tulnud
const kellOk = t => Math.abs(t - Math.round(t * .24) / .24) < .51;
const PEIDA = []; // siia väikeste tähtedega nimed, mida tabelis näidata ei tohi
const ROPP = /(vitt|putsi|munn(?!a)|türa|tyra|perse$|hoor(?!u)|^lits$|pede(?!r|l)|fuck|shit|cunt|nigg|bitch|whore|pussy|dick(?!s|e|i)|penis|porn|hitler|nazi|бля|хуй|пизд|ебан|ебат|^сука$|blyat|pizd|^huj)/i;
const RAADIUS = 130, SAMM = 32, FIN = [-339, 576]; // detsimeetrites
// 48 punkti raja keskjoonel finišist finišini (x,z); ring loeb ainult siis, kui kõik on järjest läbitud
const RADA = [-240,584,-41,604,152,590,311,474,404,298,433,101,299,-10,105,-3,-82,-61,-27,-196,171,-172,369,-145,521,-227,358,-313,158,-311,-41,-321,-145,-444,38,-481,237,-463,436,-446,635,-441,571,-536,377,-548,178,-570,-21,-588,-218,-572,-263,-391,-255,-191,-255,9,-258,209,-231,405,-76,509,122,506,274,387,234,201,74,84,-109,19,-307,-5,-423,-147,-385,-343,-382,-541,-503,-488,-520,-289,-541,-90,-568,108,-601,306,-608,499,-439,577];

const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 32);
async function redis(cmds) {
  const u = process.env.KV_REST_API_URL, k = process.env.KV_REST_API_TOKEN;
  if (!u || !k) throw new Error('andmebaas on ühendamata');
  const r = await fetch(u.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + k, 'content-type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('andmebaas ' + r.status);
  return (await r.json()).map(q => { if (q.error) throw new Error(q.error); return q.result; });
}
async function tabel() {
  const z = await redis([0, 1].map(v => ['ZRANGE', E + 'z:' + v, 0, TOP - 1 + TYHI.length, 'WITHSCORES'])), nimed = z.map(a => a.filter((_, i) => !(i % 2)));
  const q = [0, 1].filter(v => nimed[v].length), h = q.length ? await redis(q.map(v => ['HMGET', E + 'h:' + v, ...nimed[v]])) : [];
  return [0, 1].map(v => { const a = h[q.indexOf(v)] || []; return nimed[v].map((n, i) => { if (tyhi(n, v, z[v][i * 2 + 1])) return null; let d = {}; try { d = JSON.parse(a[i]) || {}; } catch (e) {} return { n: d.n || n, t: z[v][i * 2 + 1] / 1000, nr: d.nr || 0, b: d.b, k: d.k }; }).filter(r => r && !PEIDA.includes(r.n.toLowerCase())).slice(0, TOP); });
}
/* Kas jälg on päris ring? 10 punkti sekundis; kiirus usutav, kõik raja punktid järjest läbitud, algus ja lõpp finišis. */
function ringOk(v, t, p) {
  if (!Number.isInteger(t) || t < (v ? 60000 : 50000) || t > 600000 || !kellOk(t)) return false;
  if (!Array.isArray(p) || p.length % 2 || p.length > 6000 || !p.every(Number.isInteger)) return false;
  const n = p.length / 2, peab = Math.min(3000, t / 100);
  if (Math.abs(n - peab) > 6) return false;
  const kaugus = (x, z, X, Z) => Math.hypot(x - X, z - Z);
  if (kaugus(p[0], p[1], FIN[0], FIN[1]) > 200 || n < 3000 && kaugus(p[2 * n - 2], p[2 * n - 1], FIN[0], FIN[1]) > 200) return false;
  let hypped = 0, k = 0;
  for (let i = 0; i < n; i++) {
    const x = p[2 * i], z = p[2 * i + 1];
    if (i) { const d = kaugus(x, z, p[2 * i - 2], p[2 * i - 1]); if (d > 400) return false; if (d > SAMM && ++hypped > 14) return false; } // üksik hüpe = tagasi rajale panek
    while (k < RADA.length / 2 && kaugus(x, z, RADA[2 * k], RADA[2 * k + 1]) < RAADIUS) k++;
  }
  return k === RADA.length / 2 || n >= 3000;
}
module.exports = async function (req, res) {
  const vasta = (kood, o) => { res.statusCode = kood; res.setHeader('content-type', 'application/json; charset=utf-8'); res.end(JSON.stringify(o)); };
  try {
    if (req.method === 'GET') { const s = await tabel(); res.setHeader('cache-control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=30'); return vasta(200, { s }); }
    res.setHeader('cache-control', 'no-store');
    if (req.method !== 'POST') return vasta(405, { viga: 'meetod' });
    const o = req.headers.origin; if (o && new URL(o).host !== (req.headers['x-forwarded-host'] || req.headers.host)) return vasta(403, { viga: 'server' });
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b);
    if (!b || typeof b !== 'object') return vasta(400, { viga: 'server' });
    const nimi = typeof b.n === 'string' ? b.n.normalize('NFC').replace(/\s+/g, ' ').trim() : '', id = nimi.toLowerCase(), v = b.v === 1 ? 1 : 0;
    if (!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,14}[\p{L}\p{N}]$/u.test(nimi) || ROPP.test(nimi.replace(/[ ._-]/g, '')) || PEIDA.includes(id)) return vasta(400, { viga: 'nimi' });
    if (!ringOk(v, b.t, b.p) || tyhi(id, v, b.t)) return vasta(400, { viga: 'aeg' });
    const ip = sha('krossimang' + String(req.headers['x-forwarded-for'] || '').split(',')[0]), rl = E + 'rl:' + ip + ':' + Math.floor(Date.now() / 60000);
    let voti = (/(?:^|;\s*)krossi=([0-9a-f]{48})(?:;|$)/.exec(req.headers.cookie || '') || [])[1]; if (!voti) voti = randomBytes(24).toString('hex');
    const om = sha(voti), vana = typeof b.vana === 'string' ? b.vana.toLowerCase().slice(0, 16) : '';
    let [kordi, , , vanaOm, enne] = await redis([['INCR', rl], ['EXPIRE', rl, 120], ['HSETNX', E + 'om', id, om], ['HGET', E + 'om', vana || '-'], ['ZSCORE', E + 'z:' + v, id]]);
    if (kordi > 40) return vasta(429, { viga: 'tihti' });
    res.setHeader('set-cookie', 'krossi=' + voti + '; Path=/api/edetabel; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax');
    if (vana && vana !== id && vanaOm === om) { // nimevahetus: vana nime ajad kolivad uue nime alla, kui need on paremad
      const w = [0, 1], q = await redis(w.flatMap(x => [['ZSCORE', E + 'z:' + x, vana], ['HGET', E + 'h:' + x, vana], ['ZSCORE', E + 'z:' + x, id]])), c = [];
      for (const x of w) { const [a, h, u] = q.slice(x * 3, x * 3 + 3); if (a !== null && (u === null || +a < +u)) { let d = {}; try { d = JSON.parse(h) || {}; } catch (e) {} c.push(['ZADD', E + 'z:' + x, 'LT', +a, id], ['HSET', E + 'h:' + x, id, JSON.stringify({ ...d, n: nimi })]); if (x === v) enne = +a; } c.push(['ZREM', E + 'z:' + x, vana], ['HDEL', E + 'h:' + x, vana]); }
      c.push(['HDEL', E + 'om', vana]); await redis(c);
    }
    const nr = Number.isInteger(b.nr) && b.nr > 0 && b.nr < 1000 ? b.nr : 0, rida = JSON.stringify({ n: nimi, nr, b: VARV.includes(b.b) ? b.b : VARV[0], k: RIIE.includes(b.k) ? b.k : RIIE[0], d: new Date().toISOString().slice(0, 10) });
    if (enne !== null && tyhi(id, v, enne)) { await redis([['ZREM', E + 'z:' + v, id]]); enne = null; }
    if (enne === null || b.t <= +enne) await redis([['ZADD', E + 'z:' + v, 'LT', b.t, id], ['HSET', E + 'h:' + v, id, rida]]); // aeglasem ring ei muuda midagi
    const [koht, aeg] = await redis([['ZRANK', E + 'z:' + v, id], ['ZSCORE', E + 'z:' + v, id]]);
    const s = await tabel(), kk = s[v].findIndex(q => q.n.toLowerCase() === id); // tühistatud read kohta ei võta
    return vasta(200, { koht: kk >= 0 ? kk + 1 : koht + 1, t: aeg / 1000, s });
  } catch (e) { console.error('edetabel:', e && e.message); return vasta(503, { viga: 'server' }); }
};
module.exports.ringOk = ringOk;
