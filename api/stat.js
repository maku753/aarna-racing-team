/* Kui palju on mängitud. POST {n nimi, s sekundid, r ringid, m meetrid, u uus mängukord} tuleb mängust iga 2 min järel ja lehelt lahkudes; GET ?v=<võti> näitab kokkuvõtet (võtmest on siin ainult räsi).
   Kirja läheb ainult hüüdnimi ja sõidetud aeg, ringid ja meetrid. */
const { createHash } = require('crypto');
const P = process.env.VERCEL_ENV === 'production', S = P ? 'ks:' : 'kst:', KR = P ? 'kr:' : 'krt:', KK = P ? 'kk:' : 'kkt:', VOTI = '28568364ccb801e2bcf0258741fa088d11aafe639d59dbaa839d6b9406f626ca';
const sha = s => createHash('sha256').update(s).digest('hex');
async function redis(cmds) {
  const u = process.env.KV_REST_API_URL, k = process.env.KV_REST_API_TOKEN; if (!u || !k) throw new Error('andmebaas on ühendamata');
  const r = await fetch(u.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + k, 'content-type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('andmebaas ' + r.status); return (await r.json()).map(q => { if (q.error) throw new Error(q.error); return q.result; });
}
// üks käsk: piirang (30 minutis ühelt aadressilt), kokku, päev, nimi
const LUA = `local c=redis.call('INCR',KEYS[1]) redis.call('EXPIRE',KEYS[1],120) if c>30 then return 0 end
redis.call('HSETNX',KEYS[2],'a',ARGV[7]) for i,f in ipairs({'s','r','m','u'}) do if tonumber(ARGV[i])>0 then redis.call('HINCRBY',KEYS[2],f,ARGV[i]) redis.call('HINCRBY',KEYS[3],f,ARGV[i]) end end
if ARGV[5]~='' then redis.call('HINCRBY',KEYS[4],ARGV[5],ARGV[1]) redis.call('HINCRBY',KEYS[5],ARGV[5],ARGV[2]) redis.call('HSET',KEYS[6],ARGV[5],ARGV[6]) redis.call('SADD',KEYS[7],ARGV[5]) end return 1`;
const paev = t => new Date(t).toLocaleDateString('sv', { timeZone: 'Europe/Tallinn' });
const arv = (x, max) => Number.isFinite(x) ? Math.max(0, Math.min(max, Math.round(x))) : 0;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), nr = x => Math.round(x).toLocaleString('et'), obj = a => { const o = {}; for (let i = 0; i < (a || []).length; i += 2) o[a[i]] = a[i + 1]; return o; };
const aeg = s => { const m = Math.round(s / 60); return m < 60 ? m + '\u00a0min' : nr(Math.floor(m / 60)) + '\u00a0t\u00a0' + (m % 60) + '\u00a0min'; };
async function leht() {
  const D = [...Array(14)].map((_, i) => paev(Date.now() - i * 864e5));
  const [z0, z1, g0, g1, t, r, ni, k, ...pv] = await redis([['ZRANGE', KR + 'z:0', 0, -1], ['ZRANGE', KR + 'z:1', 0, -1], ['GET', KK + 'g:0'], ['GET', KK + 'g:1'], ['HGETALL', S + 't'], ['HGETALL', S + 'r'], ['HGETALL', S + 'nimi'], ['HGETALL', S + 'k'], ...D.flatMap(d => [['HGETALL', S + 'p:' + d], ['SCARD', S + 'pn:' + d]])]);
  const T = obj(t), R = obj(r), N = obj(ni), K = obj(k), nimed = new Set([...z0, ...z1]), koos = Math.max(0, (+g0 || 1) - 1) + Math.max(0, (+g1 || 1) - 1);
  const top = Object.keys(T).sort((a, b) => T[b] - T[a]).slice(0, 50), P_ = D.map((d, i) => ({ d, ...obj(pv[i * 2]), n: pv[i * 2 + 1] })).filter(q => +q.s), al = K.a ? new Date(+K.a).toLocaleString('et', { timeZone: 'Europe/Tallinn', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  const suur = (x, s) => `<div><b>${x}</b><span>${s}</span></div>`, tab = (p, L) => `<table><thead><tr>${p.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${L.map(l => `<tr>${l.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<!doctype html><html lang="et"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Kui palju on mängitud</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;800&display=swap"><style>
body{margin:0;background:#0b0a08;color:#fff;font:500 17px/1.45 Barlow,system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:28px 20px 60px}h1{font-size:34px;line-height:1.05;font-weight:800;margin:0 0 22px;text-wrap:balance}h2{font-size:22px;font-weight:800;margin:36px 0 4px}p{margin:0 0 12px;color:#cfc8ba;font-size:15px}
.s{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px 16px;margin:0 0 8px}.s b{display:block;font-size:34px;line-height:1.1;font-weight:800;color:#d0ab5c;font-variant-numeric:tabular-nums}.s span{color:#cfc8ba;font-size:15px}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th{font-size:14px;font-weight:600;color:#cfc8ba}th,td{text-align:right;padding:8px 0 8px 10px;border-bottom:1px solid #ffffff1f;white-space:nowrap}th:first-child,td:first-child{text-align:left;padding-left:0;white-space:normal;overflow-wrap:anywhere}</style></head><body><main><h1>Kui palju on mängitud</h1>
<div class="s">${suur(nr(nimed.size), 'nime on ringi lõpuni sõitnud')}${suur(nr(koos), 'ühist sõitu peetud')}</div>
<p>Krossikaga ${nr(z0.length)} nime, külgvankriga ${nr(z1.length)}. Üks inimene võib olla mitme nimega.</p>
<h2>Sõidetud aeg</h2>${al ? `<p>Loetud alates ${al}. Varasemat aega ei ole kirjas.</p><div class="s">${+K.s >= 7200 ? suur(nr(K.s / 3600), 'tundi sõidetud') : suur(nr((+K.s || 0) / 60), 'minutit sõidetud')}${suur(nr(+K.r || 0), 'ringi')}${suur(nr((+K.m || 0) / 1000), 'kilomeetrit')}${suur(nr(+K.u || 0), 'korda mängima tuldud')}</div>
<h2>Kõige kauem sõitnud</h2>${tab(['Nimi', 'Aeg', 'Ringe'], top.map((n, i) => [i + 1 + '. ' + esc(N[n] || n), aeg(+T[n]), nr(+R[n] || 0)]))}
<h2>Päevade kaupa</h2>${tab(['Päev', 'Nimesid', 'Aeg', 'Ringe'], P_.map(q => [q.d.split('-').reverse().slice(0, 2).map(Number).join('.') + '.', nr(q.n), aeg(+q.s), nr(+q.r || 0)]))}` : '<p>Veel ei ole midagi kirjas.</p>'}</main></body></html>`;
}
module.exports = async function (req, res) {
  res.setHeader('cache-control', 'no-store'); const ots = (k, s) => { res.statusCode = k; res.end(s || ''); };
  try {
    if (req.method === 'GET') {
      const v = new URL(req.url || '/', 'http://x').searchParams.get('v') || ''; if (sha(v) !== VOTI) return ots(404, 'Lehte ei ole');
      const h = await leht(); res.setHeader('content-type', 'text/html; charset=utf-8'); res.setHeader('referrer-policy', 'no-referrer'); res.setHeader('x-robots-tag', 'noindex'); return ots(200, h);
    }
    if (req.method !== 'POST') return ots(405);
    const o = req.headers.origin; if (o && new URL(o).host !== (req.headers['x-forwarded-host'] || req.headers.host)) return ots(403);
    let b = req.body; if (Buffer.isBuffer(b)) b = b.toString(); if (typeof b === 'string') b = JSON.parse(b); if (!b || typeof b !== 'object') return ots(400);
    const s = arv(b.s, 240), r = arv(b.r, Math.floor(s / 45) + 1), m = arv(b.m, s * 40), u = b.u ? 1 : 0; if (!s) return ots(204);
    let n = typeof b.n === 'string' ? b.n.normalize('NFC').replace(/\s+/g, ' ').trim() : ''; if (!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,14}[\p{L}\p{N}]$/u.test(n)) n = '';
    const id = n.toLowerCase(), t = Date.now(), d = paev(t), ip = sha('krossistat' + String(req.headers['x-forwarded-for'] || '').split(',')[0]).slice(0, 24);
    await redis([['EVAL', LUA, 7, S + 'rl:' + ip + ':' + Math.floor(t / 60000), S + 'k', S + 'p:' + d, S + 't', S + 'r', S + 'nimi', S + 'pn:' + d, s, r, m, u, id, n, t]]); return ots(204);
  } catch (e) { console.error('stat:', e && e.message); return ots(500); }
};
