/* Kalender Main HEXABABY — tampilan. Data ada di data.js (dimuat lebih dulu). */
(function () {
'use strict';
var IMG = '/img/kalender/', FR = "font-family:'Plus Jakarta Sans',system-ui,sans-serif;";
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* mode privat: tidak disimpan */ } },
  del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* abaikan */ } }
};
var calm = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
var wa = function (t) { return 'https://wa.me/' + HX_WA + '?text=' + encodeURIComponent(t); };
var rupiah = function (t) { return String(t).replace(/Rp\s+/g, 'Rp'); };
var plain = function (h) { return String(h).replace(/<br\s*\/?>/g, ' ').replace(/&amp;/g, '&'); };

// ---------- Ikon ----------
var SE = [
  { n: 'Taktil', w: 'Indera Peraba', d: 'M8 13V7a1.5 1.5 0 0 1 3 0v4M11 11V5.5a1.5 1.5 0 0 1 3 0V11M14 11V7.5a1.5 1.5 0 0 1 3 0V14c0 4-2 6-5 6s-4.5-2-6-5l-1-2c1-1.5 2.5-1 3 0', b: '#C8DECC', f: '#2C4629' },
  { n: 'Auditori', w: 'Indera Pendengaran', d: 'M8 10a4.5 4.5 0 0 1 9 0c0 4-3.5 4-3.5 7a2.5 2.5 0 0 1-4.5 1.5M10.5 10.5a2 2 0 0 1 4 0c0 1.5-1.5 1.8-1.8 3', b: '#FFF0C8', f: '#292B25' },
  { n: 'Visual', w: 'Indera Penglihatan', d: 'M3.5 12c4.5-7 12.5-7 17 0-4.5 7-12.5 7-17 0zM12 9.5a2.5 2.5 0 1 0 .1 0', b: '#A9C6AE', f: '#2C4629' },
  { n: 'Cium & Cicip', w: 'Indera Penciuman & Pengecap', d: 'M13 4c0 5-5 8-5 11.5A3 3 0 0 0 13 17.5M13 17.5c1 1.5 4 1 4-1.5', b: '#FFE3A0', f: '#292B25' },
  { n: 'Vestibular', w: 'Indera Keseimbangan', d: 'M12 12a1.5 1.5 0 0 1 3 0 4 4 0 0 1-7 2.5 6 6 0 0 1 10.5-6 7.5 7.5 0 0 1 0 8', b: '#B85C38', f: '#FFF8EE' },
  { n: 'Proprioseptif', w: 'Indera Posisi Tubuh', d: 'M7 8v8M4.5 10v4M17 8v8M19.5 10v4M7 12h10', b: '#3D5E3A', f: '#F5EFE0' },
  { n: 'Interoseptif', w: 'Indera Dalam Tubuh', d: 'M12 19C4 14 4 6.5 8.5 6.5c2 0 3 1.5 3.5 2.5.5-1 1.5-2.5 3.5-2.5C20 6.5 20 14 12 19z', b: '#8A4226', f: '#FFF8EE' }
];
// Bulan sebelum "8 indera" (Juni–Agustus 2026) memakai jenis aktivitas
var CAT = {
  sensory: { n: 'Sensori', w: 'Meraba dan merasakan', d: SE[0].d, b: '#C8DECC', f: '#2C4629' },
  motor: { n: 'Motorik', w: 'Melatih otot dan tangan', d: SE[5].d, b: '#3D5E3A', f: '#F5EFE0' },
  matching: { n: 'Matching', w: 'Mencocokkan yang sama', d: 'M4 6h7v7H4zM13 11h7v7h-7z', b: '#FFF0C8', f: '#292B25' },
  cognitive: { n: 'Kognitif', w: 'Berpikir dan mengingat', d: 'M9 17a6 6 0 1 1 6 0v1.5H9zM10 21h4', b: '#B85C38', f: '#FFF8EE' }
};
var P = {
  tree: 'M12 20v-8M5 12c0-5 3.5-7 7-7s7 2 7 7zM4 20h16', leaf: 'M5 19C4 10 10 5 20 5c0 10-6 15-15 14zM5 19l9-8', wave: 'M3 9q3-3 6 0t6 0 6 0M3 15q3-3 6 0t6 0 6 0',
  snow: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9', reed: 'M8 20v-7M8 5v8M7 6h2v6H7zM15 20v-5M14 9h2v6h-2zM4 20h16',
  sun: 'M12 8a4 4 0 1 0 .1 0M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4',
  globe: 'M12 4a8 8 0 1 0 .1 0M4 12h16M12 4c-5 5-5 11 0 16M12 4c5 5 5 11 0 16', ring: 'M12 7a5 5 0 1 0 .1 0M7.5 14.5C3.5 17 2 18.5 2.8 19.2 4 20 9.5 17 14.5 13.5S22.5 6 21.2 4.8C20.5 4.2 18 5.5 16 6.8',
  orbit: 'M12 10a2 2 0 1 0 .1 0M12 4.5a7.5 7.5 0 1 0 .1 0M19.5 11a1 1 0 1 0 .1 0M6 6a1 1 0 1 0 .1 0',
  size: 'M9 5a6 6 0 1 0 .1 0M19 14a2.5 2.5 0 1 0 .1 0', len: 'M4 8h16M4 6v4M20 6v4M8 16h8M8 14v4M16 14v4', full: 'M4 7h6v12H4zM4 11h6M4 15h6M14 7h6v12h-6z',
  day: 'M7.5 9a3 3 0 1 0 .1 0M7.5 4.5v1M2.5 12h1M4 8l.7.7M11 8l-.7.7M20.5 15a5.5 5.5 0 1 1-5-8 4.5 4.5 0 0 0 5 8z',
  seed: 'M12 4c4 2 4 8 0 9-4-1-4-7 0-9zM12 13v7M12 15l-4 4M12 15l4 4', flower: 'M12 9.5a2.5 2.5 0 1 0 .1 0M12 9.5c-3-3-2-6 0-6s3 3 0 6M14.5 12c3-3 6-2 6 0s-3 3-6 0M12 14.5c3 3 2 6 0 6s-3-3 0-6M9.5 12c-3 3-6 2-6 0s3-3 6 0',
  pot: 'M6 14h12l-2 6H8zM12 14V8M12 10C8 10 6 8 6 5c4 0 6 2 6 5zM12 9c0-3 2-5 6-5 0 3-2 5-6 5',
  face: 'M12 4a8 8 0 1 0 .1 0M9 10v.1M15 10v.1M9 14.5q3 2.5 6 0', wow: 'M12 4a8 8 0 1 0 .1 0M9 10v.1M15 10v.1M12 14a1.5 1.5 0 1 0 .1 0',
  bone: 'M7.5 5A2 2 0 0 0 5 7.5 2 2 0 0 0 7.5 10L14 16.5A2 2 0 0 0 16.5 19 2 2 0 0 0 19 16.5 2 2 0 0 0 16.5 14L10 7.5A2 2 0 0 0 7.5 5z', heart: SE[6].d,
  apple: 'M12 8c-2-2-7-1.5-7 4s4 8 7 7c3 1 7-1.5 7-7s-5-6-7-4zM12 8c0-2 1-4 3-4.5', carrot: 'M14.5 10.5L5 20l-1-1 6-10.5a3.3 3.3 0 0 1 4.5 2zM13 8l4-4M14.5 9.5l6-1M12 7l1-4',
  a: 'M5 19L12 5l7 14M8 14h8', one: 'M9 7.5L12.5 5v14M9 19h7', shape: 'M4 4h7v7H4zM17.5 4a3.5 3.5 0 1 0 .1 0M12 13.5l4.5 7h-9z'
};
// Ikon tiap minggu; bulan tanpa nama minggu memakai ikon per set flashcard
var WEEK_ICON = { '2026-11': ['tree', 'leaf', 'wave', 'snow', 'reed'], '2027-1': ['sun', 'globe', 'ring', 'orbit'], '2027-2': ['size', 'len', 'full', 'day'], '2027-3': ['seed', 'leaf', 'flower', 'pot'] };
var SET_ICON = { '2026-9': ['face', 'wow', 'bone', 'heart'], '2026-10': ['apple', 'carrot', 'leaf'] };
var CLASSIC_ICON = { '2026-6': 'a', '2026-7': 'one', '2026-8': 'shape' };
var SKY = [['#EAF1E8', '#C8DECC', '#A9C6AE'], ['#EAF1E8', '#A9C6AE', '#FFE3A0'], ['#C8DECC', '#EAF1E8', '#FAF9F5'], ['#F5E7D8', '#FFF0C8', '#FFE3A0'], ['#EAF1E8', '#C8DECC', '#A9C6AE']];
// Siklus hidup per minggu (Desember 2026): 4 gambar per hewan
var LIFE = {
  '2026-12': [
    { k: 'kupu', l: [['Telur', 'Menempel di daun.'], ['Ulat', 'Makan daun terus, cepat besar.'], ['Kepompong', 'Diam dan berubah di dalam.'], ['Kupu-kupu', 'Sayapnya siap terbang.']] },
    { k: 'penyu', l: [['Telur', 'Hangat di dalam pasir.'], ['Tukik', 'Merayap menuju laut.'], ['Penyu muda', 'Belajar berenang jauh.'], ['Penyu dewasa', 'Kembali ke pantai untuk bertelur.']] },
    { k: 'penguin', l: [['Telur', 'Dihangatkan ayah dan ibu.'], ['Anak penguin', 'Bulunya lembut dan tebal.'], ['Penguin remaja', 'Bulunya mulai berganti.'], ['Penguin dewasa', 'Siap berenang di laut dingin.']] },
    { k: 'kanguru', l: [['Bayi kanguru', 'Lahir sekecil kacang.'], ['Di kantong ibu', 'Minum susu dan tumbuh.'], ['Joey', 'Mulai melompat keluar.'], ['Kanguru dewasa', 'Lompatannya jauh sekali.']] }
  ]
};
// Link Mayar untuk baris "Material yang dibutuhkan"
var MAYAR_HABITAT = 'https://langkah-awal.myr.id/catalog/hexababy-playroom-animal-habitats-flashcards-ajak-si-kecil-berpetualang-mengenal-rumah-para-hewan';
var MATERIAL_LINK = { '2026-11': MAYAR_HABITAT, '2026-12': MAYAR_HABITAT };
// Foto potongan rapi untuk produk HEXABABY; yang lain memakai foto dari data
var CUT = { stone: '/img/home/stepping-stone.webp', track: IMG + 'papan.webp', figkupu: IMG + 'kupu4.svg', figpenguin: IMG + 'penguin4.svg', figkanguru: IMG + 'kanguru4.svg' };
var NEXT_ART = {
  '2027-1': '<g transform="rotate(-20 33 33)"><ellipse cx="33" cy="33" rx="28" ry="9" fill="none" stroke="#A9C6AE" stroke-width="5"/><circle cx="33" cy="33" r="18" fill="#B85C38"/><path d="M5 33A28 9 0 0 0 61 33" fill="none" stroke="#A9C6AE" stroke-width="5" stroke-linecap="round"/></g><circle cx="13" cy="13" r="4" fill="#3D5E3A"/><circle cx="54" cy="54" r="5" fill="#3D5E3A"/>',
  '2027-2': '<path d="M19 8L32 25H25V52H13V25H6z" fill="#B85C38" stroke="#B85C38" stroke-width="4" stroke-linejoin="round"/><path d="M47 58L34 41H41V14H53V41H60z" fill="#3D5E3A" stroke="#3D5E3A" stroke-width="4" stroke-linejoin="round"/>',
  '2027-3': '<path d="M33 40V22" stroke="#3D5E3A" stroke-width="6" stroke-linecap="round"/><path d="M33 28C18 30 10 22 10 10 24 8 33 16 33 28zM33 24c0-10 8-17 22-15 0 12-8 18-22 15z" fill="#A9C6AE"/><path d="M14 40h38l-5 20a5 5 0 0 1-5 4H24a5 5 0 0 1-5-4z" fill="#B85C38"/>'
};
var svg = function (d, size, color, w) { return '<svg aria-hidden="true" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="' + (color || 'currentColor') + '" stroke-width="' + (w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
var STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z';

// ---------- Data per bulan ----------
var DAY = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
var MON = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var CLASSIC = { '2026-6': DAYS_DATA, '2026-7': JULY_DAYS_DATA, '2026-8': AUGUST_DAYS_DATA };
var num = function (k) { var p = k.split('-'); return +p[0] * 12 + +p[1]; };
var LIVE = Object.keys(MONTHS_META).filter(function (k) { return !MONTHS_META[k].coming && (SENSORY[k] || CLASSIC[k]); }).sort(function (a, b) { return num(a) - num(b); });
var now = new Date(), realKey = now.getFullYear() + '-' + (now.getMonth() + 1), isReal = LIVE.indexOf(realKey) >= 0;
var homeKey = isReal ? realKey : LIVE[LIVE.length - 1], todayN = isReal ? now.getDate() : 1;

// ---------- Usia ----------
var age = store.get('hx-age', 'a1');
if (!AGE_GROUPS.some(function (a) { return a.k === age; })) age = 'a1';
var birth = /^\d{4}-\d{1,2}$/.test(store.get('hx-birth', '')) ? store.get('hx-birth', '') : '';
var bPick = birth ? birth.split('-').map(Number) : [0, 0];
var kidMonths = function () { return now.getFullYear() * 12 + now.getMonth() + 1 - (bPick[0] * 12 + bPick[1]); };
var groupOf = function (m) { return m <= 12 ? 'a1' : m <= 18 ? 'a2' : m <= 24 ? 'a3' : 'a4'; };
var ageName = function (k) { return AGE_GROUPS.filter(function (a) { return a.k === k; })[0].label; };
if (birth) age = groupOf(kidMonths());

/** Semua hari dalam satu bulan, bentuknya sama untuk bulan indera maupun bulan lama. */
function monthDays(key) {
  var meta = MONTHS_META[key], S = SENSORY[key], out = [];
  for (var n = 1; n <= meta.days; n++) {
    var wd = (meta.startDow + n - 1) % 7, x = { n: n, wd: wd, day: DAY[wd] };
    if (S) {
      var list = S.ages[age], a = list.length >= meta.days ? list[n - 1] : list[wd], s = SE[wd], sch = S.schedule[age], wi = Math.min(Math.floor((n - 1) / 7), sch.length - 1), si = sch[wi];
      x.t = a.t; x.d = a.d; x.s = a.steps; x.m = a.mats; x.icon = s; x.wi = wi;
      x.chips = [s.n, ageName(age)];
      x.k2 = s.n + ': ' + s.w;
      x.one = { kick: (S.step1 && S.step1[age]) || 'Flashcard Drilling', name: S.sets[si], text: ((S.flash && S.flash[age]) || FLASH_DESC[age]).replace('{set}', S.sets[si]), mats: [S.files[si]] };
      x.rek = a.rek.filter(function (p) { return REK_CATALOG[p] && REK_CATALOG[p].shopee; }).map(function (p) { var r = REK_CATALOG[p]; return { name: r.name, img: r.img, href: r.shopee, pid: /^AG-/.test(p) ? '' : p }; });
      x.prod = a.p ? { key: a.p, alt: a.alt } : null;
    } else {
      var d = CLASSIC[key].filter(function (q) { return q.n === n; })[0];
      if (!d) continue;
      var c = CAT[d.cat] || CAT.sensory, lm = (LV_MATS_BY_MONTH[key] || LV_MATS)[d.lv] || [];
      x.t = d.act; x.d = d.desc; x.s = d.steps || []; x.m = d.mats || []; x.icon = c; x.wi = n <= 7 ? 0 : n <= 14 ? 1 : n <= 21 ? 2 : 3;
      x.chips = [(CHIP_LABEL_BY_MONTH[key] || '') + ' ' + d.l, d.lv].concat(d.cel ? ['Perayaan'] : []);
      x.k2 = 'Aktivitas Sore: ' + c.n; x.file = d.hxFile;
      x.one = { kick: 'Pagi', name: PAGI_NAME_BY_MONTH[key] || 'Flashcard Time', text: (LV_DESC_BY_MONTH[key] || LV_DESC)[d.lv] || '', mats: [].concat(lm) };
      x.rek = (d.rek || []).map(function (r) { return { name: r.name, img: r.img, href: r.shopee || 'https://shopee.co.id/search?keyword=' + encodeURIComponent(r.name), pid: r.pid || '' }; });
      x.prod = null;
    }
    out.push(x);
  }
  return out;
}
/** Minggu dalam satu bulan: nama, rentang tanggal, gambar. */
function monthWeeks(key, days) {
  var S = SENSORY[key], ws = [];
  days.forEach(function (d) { var w = ws[d.wi] || (ws[d.wi] = { a: d.n, z: d.n, set: d.one.name }); w.z = d.n; });
  return ws.map(function (w, i) {
    var L = LIFE[key] && LIFE[key][i], ic = P.leaf;
    if (WEEK_ICON[key]) ic = P[WEEK_ICON[key][i]]; else if (SET_ICON[key]) ic = P[SET_ICON[key][S.schedule[age][i]]]; else if (CLASSIC_ICON[key]) ic = P[CLASSIC_ICON[key]];
    return { a: w.a, z: w.z, set: w.set, name: S && S.weeks ? S.weeks[i] : S ? w.set : 'Minggu ' + (i + 1), label: 'Minggu ' + (i + 1) + (S && S.weeks ? ' · ' + S.weeks[i] : ''), life: L, icon: ic, sky: SKY[i % SKY.length] };
  });
}
var art = function (w, size, stroke) { return w.life ? '<img src="' + IMG + w.life.k + '4.svg" alt="" width="' + size + '" height="' + size + '" style="display:block">' : svg(w.icon, size, stroke || '#3D5E3A', 1.9); };

// ---------- Keadaan ----------
var st = { key: homeKey, day: todayN, life: 3, open: false, chk: {}, rot: 0, res: null, spin: false };
var stars = {}; try { stars = JSON.parse(store.get('hx-stars', '{}')) || {}; } catch (e) { stars = {}; }
var days, weeks;
function load() { days = monthDays(st.key); weeks = monthWeeks(st.key, days); if (st.day > days.length) st.day = days.length; }
var sel = function () { return days[st.day - 1]; };
var starList = function (k) { return Array.isArray(stars[k]) ? stars[k] : []; };
var mName = function (k) { return MONTHS_META[k].name.split(' ')[0]; };
var theme = function (k) { return String(MONTHS_META[k].theme || '').replace(/^[^A-Za-z]+/, ''); };
var row = function (n) { return Math.floor((MONTHS_META[st.key].startDow + n - 1) / 7); };

var btn = function (t, h, extra) { return '<span class="toy" style="flex:none;display:flex;align-items:center;min-height:' + h + 'px;padding:0 ' + (h > 40 ? 18 : 14) + 'px;border-radius:12px;background:#B85C38;box-shadow:0 8px 18px rgba(184,92,56,.2);color:#FFF8EE;' + FR + 'font-size:' + (h > 40 ? 16.5 : 14.5) + 'px;font-weight:600;white-space:nowrap;' + (extra || '') + '">' + t + '</span>'; };
var H2 = "margin:0;font-family:'DM Serif Display',Georgia,serif;font-weight:400;line-height:1.08;color:#3D5E3A;" + 'font-weight:700;line-height:1.05;color:#3D5E3A;';

// ---------- Hero ----------
function hero() {
  var d = monthDays(homeKey)[todayN - 1], y = now.getFullYear(), ys = [y, y - 1, y - 2, y - 3], S = 'height:50px;padding:0 14px;border:0;border-radius:16px;background:#EAF1E8;color:#3D5E3A;' + FR + 'font-size:17px;font-weight:600';
  $('lahir').innerHTML = '<select id="bm" aria-label="Bulan lahir" style="' + S + '"><option value="0">Bulan</option>' + MON.map(function (m, i) { return '<option value="' + (i + 1) + '"' + (bPick[1] === i + 1 ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>' +
    '<select id="by" aria-label="Tahun lahir" style="' + S + '"><option value="0">Tahun</option>' + ys.map(function (v) { return '<option' + (bPick[0] === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select>';
  ageLine();
  $('hariIni').innerHTML = '<span style="display:block;padding:24px 0 11px;background:#B85C38;color:#FFF8EE;' + FR + 'font-size:20px;font-weight:600">' + d.day + ', ' + MONTHS_META[homeKey].name + '</span>' +
    '<span style="display:block;' + FR + 'font-weight:700;font-size:133px;line-height:1.04;color:#3D5E3A">' + d.n + '</span>' +
    '<span style="display:flex;align-items:center;justify-content:center;gap:9px;font-size:15px;font-weight:700;color:#A24F2F">' + svg(d.icon.d, 24, '#A24F2F') + esc(d.icon.n) + '</span>' +
    '<span style="display:block;margin:2px 22px 16px;' + FR + 'font-size:24.5px;line-height:1.15;font-weight:600">' + esc(d.t) + '</span>' +
    '<span class="ym" style="display:inline-flex;align-items:center;min-height:52px;padding:0 30px;border-radius:12px;background:#B85C38;box-shadow:0 8px 18px rgba(184,92,56,.2);color:#FFF8EE;' + FR + 'font-size:19px;font-weight:600">Yuk, main!</span>';
  $('hariIni').setAttribute('aria-label', 'Buka aktivitas hari ini, ' + d.t);
}
function ageLine() {
  var t = 'Isi bulan dan tahunnya. Sekarang tampil versi ' + ageName(age) + '.';
  if (birth) { var k = kidMonths(); t = k < 0 ? 'Si kecil belum lahir. Mulai main dari usia 6 bulan ya.' : k < 6 ? 'Si kecil ' + k + ' bulan. Mulai main dari usia 6 bulan ya.' : k > 36 ? 'Si kecil sudah 3 tahun lebih. Ini versi 25–36 bulan.' : 'Si kecil ' + k + ' bulan. Mainnya versi ' + ageName(age) + '.'; }
  $('usiaTeks').textContent = t;
}
function starCount() { var n = starList(homeKey).length; $('bintang').textContent = n; $('bintangBox').setAttribute('aria-label', n + ' bintang bulan ini'); }

// ---------- Kalender ----------
function board() {
  var meta = MONTHS_META[st.key], i = LIVE.indexOf(st.key), W = sel().wi, w = weeks[W], sky = w.sky, got = starList(st.key), rows = row(meta.days), wk = row(st.day), S = !!SENSORY[st.key], mn = mName(st.key);
  var arrow = function (dir, on, label, act, size) { return '<button type="button" data-a="' + act + '" data-v="' + dir + '"' + (on ? '' : ' disabled') + ' aria-label="' + label + '" class="ar" style="width:' + size + 'px;height:' + size + 'px">' + svg(dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7', Math.round(size / 2), '#3D5E3A', 3.2) + '</button>'; };
  $('judul').innerHTML = arrow(-1, i > 0, 'Bulan sebelumnya', 'bulan', 50) + '<h2 aria-live="polite" style="' + H2 + 'text-align:center;font-size:clamp(26px,3.9vw,46px);text-wrap:balance">' + mn + ': ' + esc(theme(st.key)) + '</h2>' + arrow(1, i < LIVE.length - 1, 'Bulan berikutnya', 'bulan', 50);
  $('kontrol').innerHTML = (S ? '<label class="pil">Usia<select id="usiaSel" aria-label="Pilih usia anak">' + AGE_GROUPS.map(function (a) { return '<option value="' + a.k + '"' + (a.k === age ? ' selected' : '') + '>' + a.label + '</option>'; }).join('') + '</select></label>' : '') +
    '<span class="pil">' + (got.length ? got.length + ' dari ' + meta.days + ' hari sudah main' : meta.days + ' ide main') + '</span>' +
    (st.key === homeKey && st.day === todayN ? '' : '<button type="button" class="pil pb1" data-a="kini">Hari ini</button>');

  $('tabs').style.gridTemplateColumns = 'repeat(' + weeks.length + ',minmax(0,1fr))';
  $('tabs').innerHTML = weeks.map(function (x, k) {
    var on = k === W;
    return '<button class="toy" type="button" data-a="minggu" data-v="' + k + '" aria-pressed="' + on + '" style="display:flex;align-items:center;justify-content:center;gap:10px;min-width:0;padding:8px 10px;border-radius:26px;background:' + (on ? '#3D5E3A' : '#FFFFFF') + ';box-shadow:0 8px 25px rgba(48,66,43,.07);color:' + (on ? '#F5EFE0' : '#3D5E3A') + ';text-align:left"><span style="width:60px;height:60px;flex:none;border-radius:50%;background:#EAF1E8;display:flex;align-items:center;justify-content:center">' + art(x, x.life ? 52 : 36) + '</span><span style="min-width:0;line-height:1.2"><b style="display:block;' + FR + 'font-size:17px;font-weight:700">' + esc(x.name) + '</b><span style="font-size:13px;font-weight:600">' + (x.a === x.z ? x.a : x.a + '–' + x.z) + ' ' + mn.slice(0, 3) + '</span></span></button>';
  }).join('');

  $('papan').style.background = sky[0];
  $('bukit').innerHTML = '<path d="M0 215Q160 120 330 205T660 180T1000 200V500H0Z" fill="' + sky[1] + '"/><path d="M0 300Q240 240 500 296T1000 280V500H0Z" fill="' + sky[2] + '"/>';
  life(false);

  var h = '<div class="wn">' + arrow(-1, wk > 0, 'Minggu sebelumnya', 'baris', 44) + '<b aria-live="polite" style="' + FR + 'font-size:18px;line-height:1.2;font-weight:600;color:#3D5E3A">' + Math.max(1, wk * 7 - meta.startDow + 1) + '–' + Math.min(meta.days, wk * 7 - meta.startDow + 7) + ' ' + mn + '</b>' + arrow(1, wk < rows, 'Minggu berikutnya', 'baris', 44) + '</div>' +
    DAY.map(function (d) { return '<span aria-hidden="true" style="text-align:center;' + FR + 'font-size:14.5px;font-weight:600;color:#3D5E3A">' + d.slice(0, 3) + '</span>'; }).join('');
  h += days.map(function (d) {
    var on = d.n === st.day, tdy = isReal && st.key === realKey && d.n === todayN, star = got.indexOf(d.n) >= 0;
    return '<button type="button" class="tg' + (row(d.n) === wk ? '' : ' ow') + '" data-a="hari" data-v="' + d.n + '" aria-pressed="' + on + '" aria-label="' + d.day + ' ' + d.n + ' ' + mn + (tdy ? ', hari ini' : '') + (star ? ', sudah main' : '') + ', ' + esc(d.t) + '" style="' + (d.n === 1 ? 'grid-column-start:' + (meta.startDow + 1) + ';' : '') + 'background:' + (tdy ? '#B85C38' : d.wi === W ? '#C8DECC' : '#F5EFE0') + ';color:' + (tdy ? '#FFF8EE' : '#292B25') + ';box-shadow:' + (on ? '0 0 0 2px #FFFFFF,0 0 0 5px #3D5E3A' : 'none') + '"><span class="dh"><b style="' + FR + 'font-size:20px;line-height:1.2;font-weight:700">' + d.n + '</b>' +
      (star ? '<svg class="sg" aria-hidden="true" viewBox="0 0 24 24" width="26" height="26"><path d="' + STAR + '" fill="#B85C38" stroke="#FFFDF8" stroke-width="2" stroke-linejoin="round"/></svg>' : '') + '<span class="si">' + svg(d.icon.d, 22) + '</span></span><span class="jd">' + esc(d.t) + '</span></button>';
  }).join('');
  $('kal').innerHTML = h;

  var d = sel();
  $('pilihan').innerHTML = '<span style="flex:none;width:58px;height:58px;border-radius:50%;background:' + d.icon.b + ';display:flex;align-items:center;justify-content:center">' + svg(d.icon.d, 38, d.icon.f, 2) + '</span><span style="flex:1 1 220px;min-width:0;line-height:1.3"><span style="font-size:14px;font-weight:700;color:#A24F2F">' + d.day + ', ' + d.n + ' ' + mn + '</span><b style="display:block;' + FR + 'font-size:22.5px;line-height:1.15;font-weight:700;color:#3D5E3A">' + esc(d.t) + '</b><span style="font-size:15px">' + esc(d.d) + '</span></span><button class="toy ym" type="button" data-a="buka" style="min-height:54px;padding:0 26px;border-radius:12px;background:#B85C38;box-shadow:0 8px 18px rgba(184,92,56,.2);color:#FFF8EE;' + FR + 'font-size:18px;font-weight:600">Yuk, main!</button>';
  var leg = S ? SE : [CAT.sensory, CAT.motor, CAT.matching, CAT.cognitive];
  $('artiJudul').textContent = S ? 'Arti ikon: tiap hari, satu indera' : 'Arti ikon: jenis aktivitas';
  $('arti').style.gridTemplateColumns = 'repeat(' + leg.length + ',minmax(0,1fr))';
  $('arti').innerHTML = leg.map(function (l) { return '<li><span style="flex:none;width:36px;height:36px;border-radius:50%;background:#EAF1E8;display:flex;align-items:center;justify-content:center">' + svg(l.d, 24, '#3D5E3A') + '</span><span style="min-width:0;line-height:1.3"><b style="display:block;' + FR + 'font-size:13.5px;font-weight:600;color:#3D5E3A">' + esc(l.n) + '</b><span style="display:block;font-size:13px">' + esc(l.w) + '</span></span></li>'; }).join('');
}
function life(grow) {
  var w = weeks[sel().wi], L = w.life, title = 'display:block;margin-top:10px;' + FR + 'font-size:25px;line-height:1.15;font-weight:700;color:#3D5E3A';
  if (!L) {
    $('hidup').innerHTML = '<span class="lb" aria-hidden="true" style="border-radius:50%;background:#FFFFFF;display:flex;align-items:center;justify-content:center;transform:scale(.8)">' + svg(w.icon, 110, '#B85C38', 1.6) + '</span><div class="ld"><span style="font-size:14px;font-weight:700;color:#A24F2F">' + 'Minggu ' + (sel().wi + 1) + '</span><b style="' + title + ';margin-top:0">' + esc(w.name === 'Minggu ' + (sel().wi + 1) ? theme(st.key) : w.name) + '</b><span>' + esc(SENSORY[st.key] ? 'Flashcard minggu ini: ' + w.set : 'Pagi ' + w.set + ', sore main bareng.') + '</span></div>';
    return;
  }
  var c = L.l[st.life];
  $('hidup').innerHTML = '<button type="button" class="lb" data-a="tumbuh" aria-label="Tumbuhkan ' + esc(w.name) + ', sekarang ' + esc(c[0]) + '"><img class="' + (grow ? 'grow' : '') + '" src="' + IMG + L.k + (st.life + 1) + '.svg" alt="" width="210" height="210"></button><div class="ld"><div aria-hidden="true" style="display:flex;gap:7px">' + [0, 1, 2, 3].map(function (i) { return '<span style="flex:1;height:10px;border-radius:999px;background:' + (i <= st.life ? '#B85C38' : '#FFF0C8') + '"></span>'; }).join('') + '</div><b aria-live="polite" style="' + title + '">' + esc(c[0]) + '</b><span style="display:block;min-height:26px">' + esc(c[1]) + '</span><button class="toy sb" type="button" data-a="tumbuh" style="margin-top:12px;min-height:50px;padding:0 26px;border-radius:12px;background:#3D5E3A;box-shadow:0 8px 18px rgba(61,94,58,.18);color:#F5EFE0;' + FR + 'font-size:16px;font-weight:600">' + (st.life === 3 ? 'Ulang dari awal' : 'Tumbuh!') + '</button></div>';
}
function go(n, keep) { var o = sel().wi; st.day = n; if (sel().wi !== o) st.life = keep ? 3 : 0; board(); }
function month(k) { st.key = k; st.day = k === homeKey ? todayN : 1; st.life = k === homeKey ? 3 : 0; load(); board(); bottom(); }

// ---------- Popup aktivitas ----------
function fan(w, h, size, list) {
  var pos = [['0', h * .62, -12], [w * .42 + 'px', h * .74, 8], [w * .1 + 'px', 0, -3], [w * .5 + 'px', 5, 7]], bg = ['#FFF0C8', '#FAF9F5', '#FFFFFF', '#EAF1E8'];
  return list.slice(0, 4).map(function (x, i) { return '<span style="position:absolute;left:' + pos[i][0] + ';bottom:' + pos[i][1] + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:8px;background:' + bg[i] + ';box-shadow:0 3px 8px rgba(45,41,38,.25);transform:rotate(' + pos[i][2] + 'deg);display:flex;align-items:center;justify-content:center">' + art(x, size) + '</span>'; }).join('');
}
function promo(o) {
  return '<a href="' + esc(o.href) + '" target="_blank" rel="noopener" style="position:relative;display:flex;flex-direction:column;gap:10px;padding:16px 18px 20px;border-radius:26px;background:' + o.bg + ';color:' + o.fg + ';text-decoration:none">' + (o.tag ? '<span style="position:absolute;right:16px;top:-10px;padding:3px 13px;border-radius:999px;background:#B85C38;color:#FFF8EE;' + FR + 'font-size:12.5px;font-weight:600">' + o.tag + '</span>' : '') +
    '<span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="position:relative;flex:none;width:104px;height:90px">' + o.art + '</span><span style="min-width:0;line-height:1.2"><span style="display:block;font-size:13px;font-weight:700;color:' + o.sub + '">' + o.kick + '</span><b style="display:block;margin-top:2px;' + FR + 'font-size:18px;font-weight:600">' + o.name + '</b></span></span><span style="font-size:14px;line-height:1.45">' + o.desc + '</span>' +
    '<span style="margin-top:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px"><span style="display:flex;flex-direction:column;line-height:1.15">' + (o.was ? '<s style="font-size:14px;color:' + o.sub + '">' + rupiah(o.was) + '</s>' : '') + '<b style="' + FR + 'font-size:22.5px;line-height:1.1;font-weight:700;color:' + o.pc + '">' + rupiah(o.price || '') + '</b></span>' + btn(o.cta, 42) + '</span></a>';
}
var card = function (k) { return PRODUCT_CARD_BY_MONTH[k] || PRODUCT_CARD_BY_MONTH[Object.keys(PRODUCT_CARD_BY_MONTH).sort(function (a, b) { return num(a) - num(b); }).pop()]; };
var cardLink = function (pc) { return pc.link || wa('Halo HEXABABY, mau order ' + plain(pc.name)); };
var LABEL = { '2026-6': 'HEXABABY · Phonics Set', '2026-7': 'HEXABABY · Pre-Math Set', '2026-8': 'HEXABABY · Colors &amp; Shapes Set' };
var KH3 = 'margin:0;' + FR + 'font-weight:700;font-size:clamp(23px,3.4vw,29px);line-height:1.1;color:#3D5E3A', KH4 = 'margin:0 0 9px;' + FR + 'font-weight:600;font-size:16.5px;color:#3D5E3A', KICK = 'display:block;font-size:13.5px;font-weight:700;line-height:1.35;color:#A24F2F';

function popup() {
  var d = sel(), w = weeks[d.wi], pc = card(st.key), S = SENSORY[st.key], done = starList(st.key).indexOf(d.n) >= 0, ck = st.chk[st.key + d.n] || [];
  var chip = function (t) { return '<span style="padding:4px 13px;border-radius:999px;background:#FFFFFF;color:#292B25;font-size:13.5px;font-weight:700">' + esc(t) + '</span>'; };
  var matLink = MATERIAL_LINK[st.key] || (/myr\.id/.test(pc.link || '') ? pc.link : BUNDLE_CARD.link);
  var none = d.one.mats.length === 1 && /^Tidak perlu/.test(d.one.mats[0]);
  var h = '<div style="display:flex;align-items:center;gap:16px;padding:18px 76px 18px 22px;background:' + d.icon.b + ';color:' + d.icon.f + '"><b style="flex:none;' + FR + 'font-weight:700;font-size:50.5px;line-height:1">' + d.n + '</b><div style="min-width:0"><b style="display:block;' + FR + 'font-size:18px;line-height:1.2;font-weight:600">' + d.day + ', ' + d.n + ' ' + MONTHS_META[st.key].name + '</b><span style="display:flex;flex-wrap:wrap;gap:6px;margin-top:7px">' + [w.label].concat(d.chips).map(chip).join('') + '</span></div></div>' +
    '<button type="button" data-a="tutup" aria-label="Tutup" class="x">' + svg('M6 6l12 12M18 6L6 18', 22, '#3D5E3A', 3.4) + '</button><div class="pb">';
  // Produk
  h += '<div class="g2">' + promo({ href: cardLink(pc), bg: '#C8DECC', fg: '#2C4629', sub: '#3D5E3A', pc: '#3D5E3A', kick: (S && S.label && S.label.replace(/&(?!amp;)/g, '&amp;')) || LABEL[st.key] || 'HEXABABY', name: pc.name.replace(/<br>/g, ' '), desc: pc.desc, was: pc.priceOrig, price: pc.price, cta: pc.cta || 'Dapatkan', art: fan(72, 50, 40, weeks.slice(0, 3)) }) +
    promo({ href: BUNDLE_CARD.link, bg: '#3D5E3A', fg: '#F5EFE0', sub: '#C8DECC', pc: '#F5EFE0', kick: 'HEXABABY · All Access', name: BUNDLE_CARD.name, desc: BUNDLE_CARD.desc.replace(' — akses', '. Akses'), was: BUNDLE_CARD.priceOrig, price: BUNDLE_CARD.price, cta: 'Dapatkan', tag: 'Best deal', art: fan(66, 46, 36, weeks.slice().reverse()) }) + '</div>';
  // Langkah 1
  h += '<section class="ps" aria-label="Langkah 1"><div style="display:flex;align-items:center;gap:15px"><span aria-hidden="true" style="flex:none;width:84px;height:59px;border-radius:9px;background:#F5EFE0;box-shadow:0 3px 8px rgba(45,41,38,.2);transform:rotate(-4deg);display:flex;align-items:center;justify-content:center">' + art(w, w.life ? 52 : 42) + '</span><div style="min-width:0"><span style="' + KICK + '">Langkah 1 · ' + esc(d.one.kick) + '</span><h3 style="' + KH3 + '">' + esc(d.one.name) + '</h3></div></div><p style="margin:12px 0 0;font-size:15px;line-height:1.5">' + esc(d.one.text) + '</p>';
  var matBody = '<span style="flex:1;min-width:0;line-height:1.35"><span style="display:block;font-size:13.5px;color:#3D5E3A;font-weight:700">Material yang dibutuhkan</span>' + d.one.mats.map(function (m) { return '<b style="display:block;font-size:15px">' + esc(m) + '</b>'; }).join('') + '</span>', matCss = 'display:flex;align-items:center;gap:12px;margin-top:13px;padding:10px 12px 13px 16px;border-radius:20px;background:#EAF1E8;color:#292B25;text-decoration:none';
  h += (none ? '<div style="' + matCss + '">' + matBody + '</div>' : '<a href="' + esc(matLink) + '" target="_blank" rel="noopener" style="' + matCss + '">' + matBody + btn('Lihat', 36) + '</a>') + '</section>';
  // Langkah 2
  h += '<section class="ps" aria-label="Langkah 2"><div style="display:flex;align-items:center;gap:15px"><span aria-hidden="true" style="flex:none;width:62px;height:62px;border-radius:50%;background:' + d.icon.b + ';display:flex;align-items:center;justify-content:center">' + svg(d.icon.d, 40, d.icon.f, 2) + '</span><div style="min-width:0"><span style="' + KICK + '">Langkah 2 · ' + esc(d.k2) + '</span><h3 style="' + KH3 + '">' + esc(d.t) + '</h3></div></div><p style="margin:12px 0 0;font-size:15px;line-height:1.5">' + esc(d.d) + (d.file ? '<b style="display:block;margin-top:4px;font-size:14px;color:#3D5E3A">File: ' + esc(d.file) + '</b>' : '') + '</p>' +
    '<div style="display:flex;flex-wrap:wrap;gap:20px 26px;margin-top:16px"><div style="flex:1.6 1 320px;min-width:0"><h4 style="' + KH4 + '">Cara bermain</h4><div style="display:flex;flex-direction:column;gap:10px">' +
    d.s.map(function (t, i) { return '<button type="button" class="step" data-a="langkah" data-v="' + i + '" aria-pressed="' + !!ck[i] + '"><span class="no">' + (ck[i] ? svg('M5 12.5l4.5 4.5L19 7.5', 26, '#FFF8EE', 4) : i + 1) + '</span>' + esc(t) + '</button>'; }).join('') +
    '</div><button class="toy" type="button" data-a="selesai" style="margin-top:16px;min-height:56px;padding:0 30px;border-radius:12px;background:' + (done ? '#3D5E3A' : '#B85C38') + ';box-shadow:0 8px 18px rgba(184,92,56,.2);color:#FFF8EE;' + FR + 'font-size:19px;font-weight:600">' + (done ? 'Dapat bintang!' : 'Sudah main!') + '</button></div>' +
    '<div style="flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:14px"><div><h4 style="' + KH4 + '">Alat dan Bahan</h4><ul style="margin:0;padding:0 0 0 19px;font-size:15px;line-height:1.6">' + d.m.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>';
  if (d.prod && ADDON[d.prod.key]) {
    var p = ADDON[d.prod.key], im = CUT[d.prod.key];
    h += '<a href="' + esc(p.link || wa('Halo HEXABABY, mau tanya ' + p.name + ' (dari Kalender ' + MONTHS_META[st.key].name + ').')) + '" target="_blank" rel="noopener" style="padding:14px 16px;border-radius:22px;background:#C8DECC;color:#292B25;display:flex;align-items:center;gap:14px;text-decoration:none;font-size:14.5px;line-height:1.35"><img src="' + esc(im || p.img) + '" alt="" loading="lazy" style="flex:none;width:78px;' + (im ? 'max-height:74px;object-fit:contain' : 'height:78px;border-radius:14px;object-fit:cover') + '"><span><span style="display:block;font-size:12.5px;font-weight:700;color:#A24F2F">' + esc(p.status) + '</span><b style="display:block;color:#3D5E3A">' + esc(p.name) + '</b>' + rupiah(p.price || '') + '</span></a><p style="margin:0;font-size:14.5px;line-height:1.4"><b>Tanpa mainan ini:</b> ' + esc(d.prod.alt) + '</p>';
  }
  h += '<p style="margin:0;font-size:14px;color:#5F6359">Selalu dampingi si kecil saat main.</p></div></div></section>';
  // Rekomendasi
  if (d.rek.length) {
    h += '<section class="ps" aria-label="Rekomendasi Alat dan Bahan" style="background:#FFF0C8"><h3 style="' + KH3 + ';font-size:23px">Rekomendasi Alat &amp; Bahan</h3><p style="margin:4px 0 13px;font-size:14.5px;line-height:1.4">Produk pilihan, klik untuk lihat dan beli di Shopee.</p><div class="rk">' + d.rek.map(function (r) {
      return '<a href="' + esc(r.href) + '" target="_blank" rel="noopener sponsored" aria-label="Lihat ' + esc(r.name) + ' di Shopee"><img src="' + esc(r.img || '') + '" alt="" loading="lazy"><span style="flex:1;min-width:0;line-height:1.3"><b style="display:block;font-size:15px">' + esc(r.name) + '</b>' + (r.pid ? '<span style="font-size:13px;color:#5F6359">ID: ' + esc(r.pid) + '</span>' : '') + '</span>' + btn('Lihat', 38) + '</a>';
    }).join('') + '</div></section>';
  }
  h += '<a class="toy" href="' + MARKETPLACE + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:52px;padding:6px 20px;border-radius:12px;background:#C8DECC;box-shadow:0 8px 25px rgba(48,66,43,.07);color:#2C4629;font-size:17px;line-height:1.2;text-align:center">Cek Kurasi Produk by HEXABABY Lainnya</a></div>';
  $('isi').innerHTML = h;
  $('kotak').setAttribute('aria-label', d.t);
}
var back = null;
function open() {
  back = document.activeElement; st.open = true; popup();
  $('popup').hidden = false; document.documentElement.style.overflow = 'hidden'; $('kotak').scrollTop = 0; $('kotak').focus();
  if (!(history.state && history.state.kal)) history.pushState({ kal: 1 }, '');
}
function shut(fromBack) {
  if (!st.open) return;
  st.open = false; $('popup').hidden = true; document.documentElement.style.overflow = ''; $('pesta').innerHTML = '';
  if (!fromBack && history.state && history.state.kal) history.back();
  board(); starCount();
  if (back && document.contains(back)) back.focus({ preventScroll: true });
}
function star() {
  var list = starList(st.key), n = sel().n;
  if (list.indexOf(n) >= 0) { shut(); return; }
  stars[st.key] = list.concat(n); store.set('hx-stars', JSON.stringify(stars)); popup(); starCount();
  if (calm()) return;
  var c = ['#B85C38', '#3D5E3A', '#FFE3A0', '#A9C6AE'], s = '';
  for (var i = 0; i < 26; i++) s += '<span class="conf" style="left:' + (i * 37 % 100) + '%;background:' + c[i % 4] + ';animation-delay:' + (i % 7) * .09 + 's"></span>';
  $('pesta').innerHTML = s; setTimeout(function () { $('pesta').innerHTML = ''; }, 2400);
}

// ---------- Roda ----------
var wheelKey = function () { return SENSORY[st.key] ? st.key : SENSORY[homeKey] ? homeKey : LIVE.filter(function (k) { return SENSORY[k]; }).pop(); };
function wheel() {
  $('jari').innerHTML = SE.map(function (e, i) { return '<span style="position:absolute;inset:0;transform:rotate(' + i * 360 / 7 + 'deg);display:flex;flex-direction:column;align-items:center;padding-top:4.5%;box-sizing:border-box;color:#292B25;pointer-events:none"><span style="font-size:13.5px;line-height:1.3;font-weight:800">' + esc(e.n) + '</span>' + svg(e.d, 48, '#3D5E3A', 2) + '</span>'; }).join('');
  result();
}
function result() {
  var r = st.res, big = 'margin:0;' + FR + 'font-size:min(23px,4.4cqi);line-height:1.3;font-weight:600;color:#3D5E3A';
  $('hasil').innerHTML = !r ? '<p style="' + big + '">' + (st.spin ? 'Dag dig dug...' : 'Delapan indera, satu ide main untuk sekarang.') + '</p>' :
    '<span style="font-size:15px;font-weight:700;color:#A24F2F">' + esc(r.d.icon.n + ': ' + r.d.icon.w) + '</span><b style="display:block;margin:2px 0;' + FR + 'font-size:26px;line-height:1.12;font-weight:700;color:#3D5E3A">' + esc(r.d.t) + '</b><span style="display:block">' + esc(r.d.d) + '</span><button class="toy ym" type="button" data-a="hasil" style="margin-top:16px;min-height:52px;padding:0 26px;border-radius:12px;background:#B85C38;box-shadow:0 8px 18px rgba(184,92,56,.2);color:#FFF8EE;' + FR + 'font-size:18px;font-weight:600">Yuk, main!</button>';
}
function spin() {
  if (st.spin) return;
  var k = Math.floor(Math.random() * 7); st.rot = Math.ceil(st.rot / 360) * 360 + 1440 - k * 360 / 7; st.spin = true; st.res = null;
  $('jari').style.transform = 'rotate(' + st.rot + 'deg)'; result();
  setTimeout(function () { var key = wheelKey(), c = monthDays(key).filter(function (d) { return d.wd === k; }); st.spin = false; st.res = { key: key, d: c[Math.floor(Math.random() * c.length)] }; result(); }, calm() ? 50 : 3250);
}

// ---------- Bawah: flashcard bulan ini, bulan berikutnya, penutup ----------
function bottom() {
  var pc = card(st.key), animal = /Habitat/.test(pc.name), im = function (f, l, t, r) { return '<img src="/img/home/' + f + '" alt="" loading="lazy" style="position:absolute;left:' + l + 'px;top:' + t + 'px;width:160px;border-radius:10px;transform:rotate(' + r + 'deg);box-shadow:0 5px 10px rgba(45,41,38,.2)">'; };
  $('flash').href = cardLink(pc);
  $('flash').innerHTML = '<span aria-hidden="true" style="position:relative;flex:none;width:190px;height:142px">' + (animal ? im('card-koala.webp', 0, 0, -7) + im('card-panda.webp', 26, 24, 4) : fan(120, 84, 60, weeks.slice(0, 3))) + '</span><span style="flex:1 1 200px"><b style="display:block;' + FR + 'font-size:24.5px;line-height:1.12;font-weight:700;color:#3D5E3A">' + (/Flashcard/.test(pc.name) ? 'Flashcard' : 'Printable') + ' bulan ini</b>' + pc.name.replace(/<br>/g, ' ') + '<b style="display:block;font-size:18px">' + rupiah(pc.price || '') + '</b></span>';
  $('ajak').textContent = 'Dapatkan ' + plain(pc.name); $('ajak').href = cardLink(pc);
  var nx = LIVE.filter(function (k) { return num(k) > num(st.key); }).slice(0, 3);
  $('lanjut').hidden = !nx.length;
  $('bulanLain').innerHTML = nx.map(function (k) {
    var ic = NEXT_ART[k] ? '<svg aria-hidden="true" viewBox="0 0 66 66" width="66" height="66" style="flex:none">' + NEXT_ART[k] + '</svg>' : k === '2026-12' ? '<img src="' + IMG + 'kupu4.svg" alt="" width="66" height="66" style="flex:none">' : '<span style="flex:none;display:flex">' + svg(P[(SET_ICON[k] || WEEK_ICON[k] || [CLASSIC_ICON[k]])[0]] || P.leaf, 60, '#B85C38', 1.8) + '</span>';
    return '<button type="button" class="toy" data-a="ke" data-v="' + k + '" style="display:flex;align-items:center;gap:16px;padding:16px 22px;border-radius:20px;background:#FFFFFF;box-shadow:0 8px 25px rgba(48,66,43,.07);color:#292B25;text-align:left">' + ic + '<span style="line-height:1.3;font-family:\'Plus Jakarta Sans\',sans-serif;font-weight:400;font-size:16px"><b style="display:block;' + FR + 'font-size:19px;font-weight:700;color:#3D5E3A">' + esc(theme(k)) + '</b>' + MONTHS_META[k].name + '</span></button>';
  }).join('');
}

// ---------- Interaksi ----------
var toBoard = function () { $('peta').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
function focusBack(sel2) { var e = document.querySelector(sel2); if (e) e.focus({ preventScroll: true }); }
var acts = {
  bulan: function (v) { month(LIVE[LIVE.indexOf(st.key) + +v]); focusBack('[data-a="bulan"][data-v="' + v + '"]:not(:disabled)'); },
  ke: function (v) { month(v); toBoard(); },
  kini: function () { month(homeKey); },
  minggu: function (v) { var w = weeks[+v]; st.life = st.day >= w.a && st.day <= w.z ? st.life : 0; st.day = st.key === homeKey && todayN >= w.a && todayN <= w.z ? todayN : w.a; board(); focusBack('[data-a="minggu"][data-v="' + v + '"]'); },
  baris: function (v) { var r = row(st.day) + +v, s0 = MONTHS_META[st.key].startDow, a = Math.max(1, r * 7 - s0 + 1); go(st.key === homeKey && row(todayN) === r ? todayN : Math.min(a, days.length)); focusBack('[data-a="baris"][data-v="' + v + '"]:not(:disabled)'); },
  hari: function (v) { if (st.day === +v) { open(); return; } go(+v); focusBack('[data-a="hari"][data-v="' + v + '"]'); },
  tumbuh: function () { st.life = (st.life + 1) % 4; life(true); focusBack('#hidup .sb'); },
  buka: open, tutup: function () { shut(); }, selesai: star, putar: spin,
  langkah: function (v) {
    var k = st.key + st.day, c = (st.chk[k] || []).slice(); c[+v] = !c[+v]; st.chk[k] = c; popup(); focusBack('[data-a="langkah"][data-v="' + v + '"]');
    var all = sel().s.every(function (_, i) { return c[i]; });
    if (all && starList(st.key).indexOf(st.day) < 0) setTimeout(function () { if (st.open) star(); }, 250);
  },
  hasil: function () { var r = st.res; if (st.key !== r.key) month(r.key); go(r.d.n); open(); },
  sobek: function () { var f = function () { $('hariIni').classList.remove('tear'); if (st.key !== homeKey) month(homeKey); go(todayN, true); open(); }; if (calm()) f(); else { $('hariIni').classList.add('tear'); setTimeout(f, 640); } }
};
document.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b && acts[b.dataset.a]) acts[b.dataset.a](b.dataset.v); });
function setAge(g) { age = g; store.set('hx-age', g); st.res = null; load(); hero(); board(); bottom(); result(); }
document.addEventListener('change', function (e) {
  var id = e.target.id;
  if (id === 'usiaSel') { birth = ''; bPick = [0, 0]; store.del('hx-birth'); setAge(e.target.value); focusBack('#usiaSel'); }
  if (id === 'bm' || id === 'by') {
    bPick = [+$('by').value, +$('bm').value];
    if (bPick[0] && bPick[1]) { birth = bPick.join('-'); store.set('hx-birth', birth); setAge(groupOf(kidMonths())); focusBack('#' + id); }
  }
});
document.addEventListener('keydown', function (e) {
  if (!st.open) return;
  if (e.key === 'Escape') { shut(); return; }
  if (e.key !== 'Tab') return;
  var f = $('kotak').querySelectorAll('a[href],button'), a = f[0], z = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === a || document.activeElement === $('kotak'))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
});
window.addEventListener('popstate', function () { if (st.open) shut(true); });

load(); hero(); starCount(); board(); wheel(); bottom();
})();
