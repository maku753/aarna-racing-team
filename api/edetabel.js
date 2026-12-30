/* Järve krossiraja edetabel. Vercel: /api/edetabel, andmed Upstash Redises (KV_REST_API_URL, KV_REST_API_TOKEN on Verceli seadetes, mitte siin).
   GET  -> {s:[[krossikas 50 parimat],[külgvanker]]}, rida {n nimi, t ms/1000, nr, b tsikli värv, k riiete värv}
   POST {n,v,t(ms),nr,b,k,j,m,l,pz,vana?} -> {koht,t,s} või {viga:'nimi'|'aeg'|'rada'|'vana'|'tihti'|'server'}; GET ?algus, ?lopp=<räsi> -> {m ajatempel}; GET ?ring=<v>&n=<nimi> -> {xz sõidujoon}
   Kirja läheb ainult hüüdnimi, aeg, number ja värvid. Sama nimega võib sõita igas seadmes: ühel nimel on üks rida ja alles jääb parim aeg.
   Seade, mis nime esimesena kirja pani (juhuslik võti küpsises, andmebaasis ainult räsi), saab selle hiljem ümber nimetada. */
const { createHash, createHmac, randomBytes, timingSafeEqual } = require('crypto'), { deflateRawSync, inflateRawSync } = require('zlib');
const E = process.env.VERCEL_ENV === 'production' ? 'kr:' : 'krt:', TOP = 50;
const VARV = ['valge', 'punane', 'sinine', 'roheline', 'kollane', 'must'], RIIE = ['pruun', 'punane', 'sinine', 'roheline', 'roosa', 'must'];
// tühistatud ringid [nimi väikeste tähtedega, sõiduk, aeg ms või puudub = kõik ajad]: tabelis ei näidata ega võeta vastu. Tagasi panemiseks kustuta rida siit.
const TYHI = [['markkop', 0]], tyhi = (id, v, t) => TYHI.some(q => q[0] === id && q[1] === v && (q[2] === undefined || q[2] === +t));
// mängu kell käib 1/240 s sammuga: muu aeg ei ole mängust tulnud
const kellOk = t => Math.abs(t - Math.round(t * .24) / .24) < .51;
const PEIDA = []; // siia väikeste tähtedega nimed, mida tabelis näidata ei tohi
const ROPP = /(vitt|putsi|munn(?!a)|türa|tyra|perse$|hoor(?!u)|^lits$|pede(?!r|l)|fuck|shit|cunt|nigg|bitch|whore|pussy|dick(?!s|e|i)|penis|porn|hitler|nazi|бля|хуй|пизд|ебан|ебат|^сука$|blyat|pizd|^huj)/i;
const FIN = [-33.9, 57.6]; // finiš, meetrites
const RADA = [-339,576,-290,580,-240,584,-190,589,-140,593,-90,598,-41,604,9,608,59,607,109,601,157,588,203,568,245,541,282,508,314,470,343,429,368,385,388,340,406,293,418,245,426,195,431,146,432,96,422,47,390,9,344,-9,294,-9,244,-6,194,-5,144,-3,94,-3,45,-8,-4,-19,-50,-38,-89,-68,-112,-112,-104,-161,-67,-192,-17,-196,33,-193,82,-187,132,-178,181,-170,230,-162,280,-155,329,-148,379,-145,429,-150,478,-161,514,-193,519,-242,487,-279,442,-300,393,-311,343,-312,293,-312,243,-311,193,-311,143,-311,93,-311,43,-313,-7,-317,-56,-323,-104,-336,-144,-365,-158,-412,-135,-456,-92,-479,-42,-484,8,-482,58,-480,108,-476,157,-471,207,-466,257,-461,306,-456,356,-452,406,-448,456,-444,506,-441,556,-437,606,-436,653,-449,683,-486,649,-521,601,-534,551,-536,501,-539,451,-542,402,-546,352,-550,302,-554,252,-560,203,-567,153,-573,103,-578,54,-583,4,-587,-46,-589,-96,-590,-146,-589,-195,-582,-237,-555,-258,-510,-264,-461,-264,-411,-262,-361,-261,-311,-258,-261,-255,-211,-254,-161,-254,-111,-254,-61,-254,-11,-255,39,-257,89,-258,139,-258,189,-259,239,-259,289,-253,338,-239,386,-217,431,-182,466,-138,490,-91,506,-42,515,8,519,58,518,108,510,155,494,199,471,238,440,268,400,285,353,284,304,268,256,243,213,212,174,174,142,132,115,88,91,43,70,-4,52,-51,36,-99,21,-148,10,-197,2,-247,-2,-297,-3,-345,-16,-384,-46,-410,-89,-423,-137,-418,-186,-407,-235,-398,-284,-387,-333,-379,-382,-374,-432,-373,-482,-378,-532,-406,-572,-452,-576,-486,-540,-502,-493,-509,-443,-513,-393,-516,-344,-520,-294,-524,-244,-529,-194,-534,-144,-540,-95,-546,-45,-553,4,-560,54,-568,103,-575,153,-583,202,-591,251,-600,301,-606,350,-612,400,-615,450,-608,499,-579,540,-538,566,-489,578,-439,577,-389,575];
const KIIR = [0,2,5,7,9,11,14,16,18,20,23,25,27,30,32,34,36,39,41,43,45,48,50,53,57,60,63,65,67,70,72,74,76,79,82,85,89,93,96,99,101,104,106,108,111,113,115,118,120,124,128,132,135,138,140,143,145,147,149,152,154,156,159,161,165,168,172,175,178,181,183,186,188,190,192,195,197,199,202,204,206,209,212,216,220,224,227,229,232,234,236,239,241,243,245,248,250,252,255,257,259,262,265,269,271,274,276,279,281,283,285,288,290,292,294,297,299,301,304,306,308,310,313,316,318,320,323,325,327,330,332,334,337,339,342,345,347,350,352,354,357,359,361,364,366,368,370,373,375,377,380,383,386,389,392,394,397,399,401,404,406,409,412,417,420,423,426,429,431,433,435,438,440,442,445,447,449,451,454,456,458,460,463,465,467,470,474,476,479,482,484]; // parima võimaliku sõitja aeg igas punktis, 0,1 s
/* Kas ring läbis raja? p(i) = [x, z] meetrites, n punkti, 10 punkti sekundis. Raja keskjoonel on punkt iga 5 m tagant ja sõitja peab igast mööduma kuni 5,5 m kauguselt.
   Välja sõita tohib, aga vahele jäänud lõik peab võtma vähemalt sama kaua aega kui selle ausalt sõitmine: lõikamisest ei tohi võita. */
function rajal(p, n) {
  const K = RADA.length / 2, R = new Array(K).fill(-1); // R[k] = varaseim hetk, mil punktini k jõuti
  for (let i = 0; i < n; i++) {
    const [x, z] = p(i);
    for (let k = 0; k < K; k++) {
      if (R[k] >= 0 || Math.hypot(x - RADA[2 * k] / 10, z - RADA[2 * k + 1] / 10) > 5.5) continue;
      if (k < 3 && i < 20) { R[k] = i; continue; }
      for (let g = 1; g <= 30 && g <= k; g++) if (R[k - g] >= 0 && (g === 1 || i - R[k - g] >= (KIIR[k] - KIIR[k - g]) * (g < 5 ? 1 : 1.3) - 1)) { R[k] = i; break; }
    }
  }
  return R[K - 1] >= 0 || R[K - 2] >= 0;
}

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
  return [0, 1].map(v => { const a = h[q.indexOf(v)] || []; return nimed[v].map((n, i) => { if (tyhi(n, v, z[v][i * 2 + 1])) return null; let d = {}; try { d = JSON.parse(a[i]) || {}; } catch (e) {} return { n: d.n || n, t: z[v][i * 2 + 1] / 1000, nr: d.nr || 0, b: d.b, k: d.k, j: d.j || 0 }; }).filter(r => r && !PEIDA.includes(r.n.toLowerCase())).slice(0, TOP); });
}
/* AJATEMPLID. Ringi alguses ja lõpus annab server allkirjastatud kellaaja (andmebaasi ei kasuta). Nii on teada, kui kaua ring päriselt kestis:
   valmis tehtud ega aegluubis sõidetud ringi ei saa saata. Lõputempel on seotud ringi andmetega (räsi), hiljem neid muuta ei saa. */
const voti_ = () => sha('krossimang-ajatempel' + process.env.KV_REST_API_TOKEN), mac = x => createHmac('sha256', voti_()).update(x).digest('hex').slice(0, 32);
const tempel = lisa => { const t = Date.now().toString(36); return t + '.' + mac(t + '|' + lisa); };
const loe = (x, lisa) => { const [t, m] = String(x || '').split('.'); return t && m && m.length === 32 && timingSafeEqual(Buffer.from(m), Buffer.from(mac(t + '|' + lisa))) ? parseInt(t, 36) : 0; };
const rasi = (v, t, j) => createHash('sha256').update(v + '|' + t + '|' + j.join()).digest('hex').slice(0, 32);
/* Kas ring on mängus sõidetud? j = 10 korda sekundis [x, y, z, suund, nina, kalle] sajandikes. Tagastab '' = korras, 'rada' = sõitis mööda, 'aeg' = ei saa olla mängust. */
function ringOk(v, t, j) {
  if (!Number.isInteger(t) || t < (v ? 60000 : 50000) || t > 600000 || !kellOk(t)) return 'aeg';
  if (!Array.isArray(j) || j.length % 6 || j.length > 18000 || !j.every(x => Number.isInteger(x) && Math.abs(x) < 1e6)) return 'aeg';
  const n = j.length / 6; if (Math.abs(n - Math.min(3000, Math.floor(t / 100 + 1e-6) + 1)) > 1) return 'aeg';
  const X = i => j[6 * i] / 100, Y = i => j[6 * i + 1] / 100, Z = i => j[6 * i + 2] / 100, d = (a, b) => Math.hypot(X(a) - X(b), Z(a) - Z(b)), q = (a, k) => a.sort((x, y) => x - y)[Math.floor(a.length * k)];
  if (Math.hypot(X(0) - FIN[0], Z(0) - FIN[1]) > 14 || n < 3000 && Math.hypot(X(n - 1) - FIN[0], Z(n - 1) - FIN[1]) > 16) return 'aeg';
  const hype = new Uint8Array(n + 8); let hypped = 0; // tagasi rajale panek: asukoht hüppab, selle ümbrust füüsika kontrollis ei arvestata
  for (let i = 1; i < n; i++) { const s = d(i, i - 1); if (s > 30) return 'aeg'; if (s > 2.7) { if (++hypped > 14) return 'aeg'; for (let k = Math.max(0, i - 6); k <= i + 6 && k < n; k++) hype[k] = 1; } }
  // raskusjõud: õhus langeb iga ratas ühtemoodi. Kokku surutud või venitatud ring langeb vale kiirusega.
  const G = [], E = [], L = [], P = [];
  for (let i = 2; i < n - 2; i++) { if (hype[i]) continue; const y = [Y(i - 2), Y(i - 1), Y(i), Y(i + 1), Y(i + 2)], m = (y[0] + y[1] + y[2] + y[3] + y[4]) / 5, a = (2 * y[0] - y[1] - 2 * y[2] - y[3] + 2 * y[4]) / 14, b = (-2 * y[0] - y[1] + y[3] + 2 * y[4]) / 10; let r = 0; for (let k = -2; k <= 2; k++) r = Math.max(r, Math.abs(y[k + 2] - (m - 2 * a + b * k + a * k * k))); if (r < .012 && a < -.03) G.push(-200 * a); }
  if (G.length < 25) return 'aeg'; const g = q(G, .5); if (g < 9.2 || g > 10.35) return 'aeg';
  // mootori võimsus, külgpidamine ja pidurdus: rohkem, kui mängu tsikkel suudab, ei saa olla
  const V = i => d(i + 1, i - 1) * 5, W = i => (Y(i + 1) - Y(i - 1)) * 5, e = i => (V(i) ** 2 + W(i) ** 2) / 2 + 9.81 * Y(i), h = i => Math.atan2(X(i + 1) - X(i - 1), Z(i + 1) - Z(i - 1));
  for (let i = 1; i < n - 7; i++) { if (hype[i] || hype[i + 5]) continue; E.push((e(i + 5) - e(i)) / .5); let w = h(i + 3) - h(i); w -= Math.round(w / (2 * Math.PI)) * 2 * Math.PI; L.push(Math.abs(w) / .3 * (V(i) + V(i + 3)) / 2); P.push((V(i) - V(i + 3)) / .3); }
  if (E.length < n * .5 || q(E, .95) > (v ? 95 : 118) || q(E, .99) > (v ? 115 : 145) || q(L, .99) > 30 || q(P, .99) > 24) return 'aeg';
  return rajal(i => [X(i), Z(i)], n) ? '' : 'rada';
}
module.exports = async function (req, res) {
  const vasta = (kood, o) => { res.statusCode = kood; res.setHeader('content-type', 'application/json; charset=utf-8'); res.end(JSON.stringify(o)); };
  try {
    if (req.method === 'GET') {
      const q = new URL(req.url || '/', 'http://x').searchParams;
      if (q.has('algus') || q.has('lopp')) { res.setHeader('cache-control', 'no-store'); return vasta(200, { m: q.has('algus') ? tempel('algus') : tempel('lopp' + String(q.get('lopp')).slice(0, 32)) }); }
      if (q.has('ring')) { const [z] = await redis([['HGET', E + 'j:' + (q.get('ring') === '1' ? 1 : 0), String(q.get('n') || '').toLowerCase().slice(0, 16)]]); res.setHeader('cache-control', 'public, max-age=0, s-maxage=60'); if (!z) return vasta(404, { viga: 'ring' });
        const j = JSON.parse(inflateRawSync(Buffer.from(z, 'base64')).toString()), o = []; for (let i = 0; i < j.length; i += 12) o.push(Math.round(j[i] / 10), Math.round(j[i + 2] / 10)); return vasta(200, { xz: o }); } // ainult sõidujoon (5 punkti sekundis): täisjälge ei anta välja, muidu saaks võõrast ringi kopeerida
      const s = await tabel(); res.setHeader('cache-control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=30'); return vasta(200, { s }); }
    res.setHeader('cache-control', 'no-store');
    if (req.method !== 'POST') return vasta(405, { viga: 'meetod' });
    const o = req.headers.origin; if (o && new URL(o).host !== (req.headers['x-forwarded-host'] || req.headers.host)) return vasta(403, { viga: 'server' });
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b);
    if (!b || typeof b !== 'object') return vasta(400, { viga: 'server' });
    const nimi = typeof b.n === 'string' ? b.n.normalize('NFC').replace(/\s+/g, ' ').trim() : '', id = nimi.toLowerCase(), v = b.v === 1 ? 1 : 0;
    if (!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,14}[\p{L}\p{N}]$/u.test(nimi) || ROPP.test(nimi.replace(/[ ._-]/g, '')) || PEIDA.includes(id)) return vasta(400, { viga: 'nimi' });
    if (tyhi(id, v, b.t) || typeof b.vana === 'string' && TYHI.some(q => q[0] === b.vana.toLowerCase())) return vasta(400, { viga: 'aeg' });
    const kolib = typeof b.vana === 'string' && b.j === undefined; // ainult nimevahetus
    if (!kolib && !Array.isArray(b.j)) return vasta(400, { viga: 'vana' }); // enne kontrolli laaditud leht
    const vahe = (loe(b.l, 'lopp' + rasi(v, b.t, b.j || [])) || NaN) - (loe(b.m, 'algus') || NaN), pz = Number.isFinite(b.pz) ? Math.max(0, Math.min(600000, b.pz)) : 0;
    const kell = vahe >= b.t - 5000 && vahe <= b.t * 1.08 + 8000 + pz, halb = kolib ? '' : ringOk(v, b.t, b.j); // NaN = templit ei ole
    const ip = sha('krossimang' + String(req.headers['x-forwarded-for'] || '').split(',')[0]), rl = E + 'rl:' + ip + ':' + Math.floor(Date.now() / 60000);
    let voti = (/(?:^|;\s*)krossi=([0-9a-f]{48})(?:;|$)/.exec(req.headers.cookie || '') || [])[1]; if (!voti) voti = randomBytes(24).toString('hex');
    const om = sha(voti), vana = typeof b.vana === 'string' ? b.vana.toLowerCase().slice(0, 16) : '';
    let [kordi, , vanaOm, enne] = await redis([['INCR', rl], ['EXPIRE', rl, 120], ['HGET', E + 'om', vana || '-'], ['ZSCORE', E + 'z:' + v, id]]);
    if (kordi > 40) return vasta(429, { viga: 'tihti' });
    const vanaRida = !kell && enne !== null && +enne === b.t; // enne kontrolli tehtud aeg, mis on juba tabelis: jälg saadetakse tagantjärele
    if (!kolib && !vanaRida && (halb || !kell)) return vasta(400, { viga: halb || 'aeg' });
    await redis([['HSETNX', E + 'om', id, om]]); // nimi kuulub sellele, kellelt esimesena kehtiv ring tuli
    res.setHeader('set-cookie', 'krossi=' + voti + '; Path=/api/edetabel; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax');
    if (vana && vana !== id && vanaOm === om) { // nimevahetus: vana nime ajad kolivad uue nime alla, kui need on paremad
      const w = [0, 1], q = await redis(w.flatMap(x => [['ZSCORE', E + 'z:' + x, vana], ['HGET', E + 'h:' + x, vana], ['ZSCORE', E + 'z:' + x, id]])), c = [];
      for (const x of w) { const [a, h, u] = q.slice(x * 3, x * 3 + 3); if (a !== null && (u === null || +a < +u)) { let d = {}; try { d = JSON.parse(h) || {}; } catch (e) {} c.push(['ZADD', E + 'z:' + x, 'LT', +a, id], ['HSET', E + 'h:' + x, id, JSON.stringify({ ...d, n: nimi })]); if (x === v) enne = +a; } c.push(['ZREM', E + 'z:' + x, vana], ['HDEL', E + 'h:' + x, vana], ['HDEL', E + 'j:' + x, vana]); }
      c.push(['HDEL', E + 'om', vana]); await redis(c);
    }
    if (kolib) return vasta(200, { s: await tabel() });
    const nr = Number.isInteger(b.nr) && b.nr > 0 && b.nr < 1000 ? b.nr : 0, rida = JSON.stringify({ n: nimi, nr, b: VARV.includes(b.b) ? b.b : VARV[0], k: RIIE.includes(b.k) ? b.k : RIIE[0], d: new Date().toISOString().slice(0, 10), j: halb ? 2 : 1 }); // j: 1 = kontrollitud, 2 = vana aeg, mis uut kontrolli ei läbi
    if (enne !== null && tyhi(id, v, enne)) { await redis([['ZREM', E + 'z:' + v, id]]); enne = null; }
    if (enne === null || b.t <= +enne) await redis([['ZADD', E + 'z:' + v, 'LT', b.t, id], ['HSET', E + 'h:' + v, id, rida], ['HSET', E + 'j:' + v, id, deflateRawSync(JSON.stringify(b.j)).toString('base64')]]); // aeglasem ring ei muuda midagi
    const [koht, aeg] = await redis([['ZRANK', E + 'z:' + v, id], ['ZSCORE', E + 'z:' + v, id]]);
    const s = await tabel(), kk = s[v].findIndex(q => q.n.toLowerCase() === id); // tühistatud read kohta ei võta
    return vasta(200, { koht: kk >= 0 ? kk + 1 : koht + 1, t: aeg / 1000, s });
  } catch (e) { console.error('edetabel:', e && e.message); return vasta(503, { viga: 'server' }); }
};
module.exports.ringOk = ringOk; module.exports.rasi = rasi;
