// hexababy.com/<slug> → short link (dibuat di Owner Portal → menu "Link").
// vercel.json mengarahkan path 1 segmen yang BUKAN file/halaman ke sini (halaman yang ada selalu menang).
// Env (Vercel → hexababy-landing → Settings → Environment Variables):
//   SHORTLINK_SUPABASE_URL      = https://dxhghgnewjtoxtzsknul.supabase.co
//   SHORTLINK_SUPABASE_ANON_KEY = sb_publishable_...  (kunci publishable/anon project HEXABABY)

// Harus sama dengan short_link_reserved() di database dan app/link/reserved.ts di Owner Portal.
const RESERVED = new Set([
  'index', 'indexold', 'kalender', 'kalender-july', 'kalender-june', 'kalender_july', 'kalender_june', 'marketplace',
  'admin', 'api', 'login', 'logout', 'shop', 'owner', 'app', 'www', 'go', 'link', 'links',
  'favicon-ico', 'robots-txt', 'sitemap-xml', '404', '500',
  'nabung', 'reseller', 'dropship', 'partners', 'img',
  'alur', 'balance-track', 'tentang', 'ide-main', 'hexatiles',
]);

function header(req, name) {
  const v = req.headers[name];
  return Array.isArray(v) ? v[0] : v || null;
}

function firstQuery(v) {
  return Array.isArray(v) ? v[0] : v;
}

async function resolve(slug, req) {
  const url = process.env.SHORTLINK_SUPABASE_URL;
  const key = process.env.SHORTLINK_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('env SHORTLINK_SUPABASE_URL / SHORTLINK_SUPABASE_ANON_KEY belum diisi');
  const res = await fetch(url.replace(/\/$/, '') + '/rest/v1/rpc/resolve_short_link', {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      p_slug: slug,
      p_referrer: header(req, 'referer'),
      p_user_agent: header(req, 'user-agent'),
      p_country: header(req, 'x-vercel-ip-country'),
      p_utm_source: firstQuery(req.query && req.query.utm_source) || null,
    }),
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error('Supabase ' + res.status + ': ' + (await res.text()).slice(0, 200));
  const target = await res.json();
  if (typeof target !== 'string' || !/^https?:\/\//i.test(target)) return null;
  try {
    return new URL(target).href; // huruf non-ASCII di-encode supaya header Location valid
  } catch {
    return null;
  }
}

function page(title, body) {
  return `<!DOCTYPE html>
<html lang="id"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} — HEXABABY</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F5EFE0;color:#2D2926;font-family:'Plus Jakarta Sans',sans-serif}
  .card{max-width:420px;width:100%;text-align:center;background:#F5EFE0;border:1px solid #C8DECC;border-radius:24px;padding:40px 28px}
  .logo{font-weight:700;letter-spacing:.04em;color:#3D5E3A;font-size:15px;margin-bottom:28px}
  h1{font-family:'DM Serif Display',serif;font-style:italic;font-weight:400;font-size:30px;line-height:1.2;color:#3D5E3A;margin-bottom:12px}
  p{font-size:15px;line-height:1.6;color:#2D2926;margin-bottom:28px}
  a.btn{display:inline-block;background:#B85C38;color:#F5EFE0;text-decoration:none;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px}
  a.home{display:block;margin-top:18px;font-size:13px;color:#3D5E3A}
</style></head>
<body><main class="card">
<div class="logo">HEXABABY.</div>
${body}
<a class="btn" href="https://shop.hexababy.com">Belanja di HEXABABY Shop</a>
<a class="home" href="https://hexababy.com">ke hexababy.com</a>
</main></body></html>`;
}

const NOT_FOUND = page(
  'Link tidak ditemukan',
  `<h1>Yah, link-nya nggak ketemu, Mam</h1>
<p>Link ini mungkin sudah tidak aktif atau ada salah ketik. Sambil aku rapikan, yuk mampir lihat mainan dan kebutuhan si kecil di toko.</p>`
);

const ERROR_PAGE = page(
  'Sedang ada gangguan',
  `<h1>Sebentar ya, Mam</h1>
<p>Link-nya lagi nggak bisa dibuka karena ada gangguan kecil. Coba buka lagi beberapa saat lagi, ya.</p>`
);

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  const slug = String(firstQuery(req.query && req.query.slug) || '').trim().toLowerCase();

  if (!/^[a-z0-9_-]{2,40}$/.test(slug) || RESERVED.has(slug)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(NOT_FOUND);
  }

  let target = null;
  try {
    target = await resolve(slug, req);
  } catch (e) {
    console.error('[go] ' + slug + ': ' + (e && e.message));
    res.statusCode = 503;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(ERROR_PAGE);
  }

  if (!target) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(NOT_FOUND);
  }

  res.statusCode = 302;
  res.setHeader('Location', target);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.end('Redirecting to ' + target);
};
