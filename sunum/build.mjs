// Kullanım: node sunum/build.mjs
// sunum/icerik/*.md dosyalarını ada göre sıralı okur, sunum/jam-dersi.html üretir (tek dosya, çevrimdışı).
// Stil ve çalışma zamanı kodu tools/ altındadır; build sırasında HTML'e gömülür.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILES = fs.readdirSync(path.join(HERE, 'icerik')).filter((f) => f.endsWith('.md')).sort().map((f) => path.join('icerik', f));
const OUT = path.join(HERE, 'jam-dersi.html');
const MAX_IMG = 8 * 1024 * 1024;

// ---- Rebound görselleri (img/ klasöründe indirilmiş dosyalar) ----
const MEDIA = [
  {
    match: /^Rebound: iki haftada/,
    items: [
      { file: 'layout.png', url: 'https://jaideng123.github.io/assets/images/Rebound/Rebound-layout.png' },
      { file: 'lust.png', url: 'https://jaideng123.github.io/assets/images/Rebound/Rebound-lust.png' },
    ],
  },
  {
    match: /^Rebound: boyama shader/,
    items: [
      { file: 'cleaning.gif', url: 'https://jaideng123.github.io/assets/images/Rebound/Rebound-cleaning.gif' },
    ],
  },
];

// ---- Etkileşimli parçalar (slayt başlığına göre) ----
const WIDGETS = {
  'Yaşam döngüsünü adım adım yak': 'lifecycle',
  'Aynı istek, iki farklı sonuç': 'prompt',
  'Bir iş ekipte nasıl ilerler?': 'team',
  'Bu işi hangi seviyeye verirsin?': 'effort',
  'Flexbox oyun alanı': 'flex',
  'Ease laboratuvarı': 'ease',
  'Dissolve laboratuvarı': 'dissolve',
  'Atmosfer mikseri': 'mixer',
  'Kareyi katman katman kur': 'urp',
  'Jam teknik kontrol paneli': 'panel',
  'Odada kimler var?': 'room',
  "Kod ile tasarım aynı build'de buluşur": 'roles',
};

// ---- Manifest görselleri (img/manifest-*.json) ----
// jamdemo:<durum> değerleri manifest-jamdemo.json içindeki dosyalara çözülür (sahne/durum alanlarına göre seçildi).
const JAMDEMO = {
  'component-sahnesi-genel': ['01_component_genel.png'], // 01_ComponentMantigi, genel görünüm
  'ui-toolkit-hud-ve-duraklatma-menusu': ['02_ui_hud.png', '02_ui_pause.png'], // 02_UIToolkit, HUD + duraklatma
  'dotween-ease-yarisi': ['flip_ease_race.png'], // 03_DOTween, flipbook
  'juice-kapali-acik': ['flip_juice_toplama.jpg'], // 06_JuiceAcKapa, flipbook
  'dotween-sandik-acilisi': ['03_dotween_sandik.jpg'], // 03_DOTween, Sequence sandık
  'shader-efektleri-yan-yana': ['flip_dissolve.png'], // 04_Shader, dissolve flipbook
  'post-process-kapali-acik-ve-mavi-local-volume': ['05_post_kapali.png', '05_post_acik.jpg'], // 05_PostProcess, kapalı/açık (local volume karesi sığmadı)
};
// Slayt başlığı → manifest-jamdemo.json girdisi (scene ve state regex'i; flipbook varsa o öncelikli, yoksa ilk sabit kare).
// Kural: { scene, state, loose } (regex ile ara) ya da { names: [dosya adları] } (manifest-jamdemo.json'daki dosyalar, sırayla).
// Aynı görsel art arda iki slaytta kullanılmaz; bunu build sonunda denetler ve uyarır.
const DEMO_TITLE = {
  // ana akış
  'Animation Event: doğru karede tepki ver': { scene: /07_Animasyon/i, state: /çekiç|cekic|vuruş|vurus|event|hammer/i, loose: true },
  'Humanoid mi, Generic mi?': { scene: /08_Karakter/i, state: /humanoid|generic/i, loose: true },
  'Su: dört küçük hareketi birleştir': { scene: /04_Shader/i, state: /(^|[^\p{L}])su([^\p{L}]|$)|water/iu },
  'Blend Tree: animasyonları yumuşak karıştır': { names: ['flip_blend_tree.jpg'] },
  'Demo: component ekle, davranış değişsin': { names: ['01_component_genel.png'] },
  'Demo: küpten karaktere animasyon': { names: ['08_karakter_humanoid_generic.png'] },
  'Vaka: saydam objeler birbirini yiyor': { names: ['04_saydam_hata.png', '04_saydam_duzeltildi.png'] },
  "GPU hattı: vertex'ten fragmente": { names: ['04_bayrak_vertex.png'] },
  'Runtime data binding': { names: ['02_ui_binding.png'] },
  'Beş yaygın shader deseni': { names: ['04_shader_hepsi.jpg'] },
  'Sequence: küçük bir koreografi': { names: ['03_dotween_sandik.jpg'] },
  'Demo: aynı fikir, iki üretim yolu': { names: ['flip_dissolve.png'] },
  // canlı yapım demoları
  'Küpü döndür, doğru anda sesi çal': { names: ['07_animasyon_cekic.png'] },
  "UI Builder'da kayan can barı": { names: ['02_ui_hud.png'] },
  'DOTween ile vuruş hissi': { names: ['flip_juice_toplama.jpg'] },
  'Global Volume ile atmosfer kur': { names: ['05_post_acik.jpg'] },
  "Hazır su shader'ını okuyup ayarla": { names: ['04_shader_su.jpg'] },
  "Mixamo karakterinde Idle'dan Walk'a geç": { names: ['08_karakter_humanoid_generic.png'] },
};
function demoFor(rule) {
  if (rule.names) return rule.names.map((n) => FIG.demo.get(n)).filter(Boolean); // yoksa boş: sessizce atlanır
  const all = [...FIG.demo.values()].filter((d) => rule.scene.test(d.scene || ''));
  const hit = all.filter((d) => rule.state.test(d.state || ''));
  // state eşleşmezse sahnenin kendisi yeterli sayılır (loose); karışık sahnelerde (su) sessizce atlanır
  const pool = hit.length ? hit : rule.loose ? all : [];
  const d = pool.find((x) => x.kind === 'flipbook') || pool[0];
  return d ? [d] : [];
}
const WIDE_SIDE = new Set(['Araç kutum']); // arayüz ekran görüntüsü okunsun diye yan sütun geniş
const CHIP_LABEL = { 'trafik-isigi': 'trafik ışığı' };
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const FIG_LIMIT = 40 * 1024 * 1024;

const log = [];
const warn = (m) => log.push(m);

// ---------------------------------------------------------------- yardımcılar
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return '\u0000' + (codes.length - 1) + '\u0000';
  });
  s = esc(s);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(https?:\/\/[^\s<]*[^\s<).,;:!?])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + esc(codes[i]) + '</code>');
  return s;
}

// ---------------------------------------------------------------- sözdizimi renklendirme
const KW_CS = 'using|public|private|protected|internal|static|new|var|int|float|bool|string|void|class|struct|return|get|set|if|else|for|foreach|while|null|true|false|this|base|override|readonly|const|in|out|ref|async|await';
const LANGS = {
  csharp: [
    ['com', /\/\/.*|\/\*[\s\S]*?\*\//y],
    ['str', /@?"(?:[^"\\\n]|\\.)*"/y],
    ['num', /\b\d+(?:\.\d+)?f?\b/y],
    ['kw', new RegExp('\\b(?:' + KW_CS + ')\\b', 'y')],
    ['attr', /\[[A-Za-z_][\w.]*(?:\([^\]\n]*\))?\]/y],
    ['fn', /\b[A-Za-z_]\w*(?=\()/y],
    ['type', /\b[A-Z]\w*/y],
  ],
  shell: [
    ['com', /#.*/y],
    ['str', /"(?:[^"\\`\n]|`.|\\.)*"|'[^'\n]*'/y],
    ['var', /\$\{[^}]*\}|\$\w+/y],
    ['flag', /(?<=\s|^)-{1,2}[A-Za-z][\w-]*/y],
    ['kw', /(?<=^|\s)&(?=\s)/y],
    ['fn', /(?<=^|\n)[A-Za-z][\w.-]*/y],
  ],
  css: [
    ['com', /\/\*[\s\S]*?\*\//y],
    ['sel', /[.#][\w-]+/y],
    ['kw', /:[a-z-]+(?=\s*[{,])/y],
    ['attr', /[a-z-]+(?=\s*:)/y],
    ['num', /-?\d*\.?\d+(?:px|ms|s|%|em|deg)?/y],
  ],
  xml: [
    ['com', /<!--[\s\S]*?-->/y],
    ['tag', /<\/?[\w:.-]+|\/?>/y],
    ['attr', /[\w:-]+(?==)/y],
    ['str', /"[^"]*"/y],
  ],
  json: [
    ['attr', /"(?:[^"\\\n]|\\.)*"(?=\s*:)/y],
    ['str', /"(?:[^"\\\n]|\\.)*"/y],
    ['num', /-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y],
    ['kw', /\b(?:true|false|null)\b/y],
  ],
};
const ALIAS = {
  cs: 'csharp', 'c#': 'csharp', csharp: 'csharp',
  powershell: 'shell', ps1: 'shell', pwsh: 'shell', bash: 'shell', sh: 'shell', shell: 'shell', console: 'shell',
  css: 'css', uss: 'css', xml: 'xml', uxml: 'xml', html: 'xml', json: 'json',
};

function highlight(code, lang) {
  const rules = LANGS[ALIAS[(lang || '').toLowerCase()]];
  if (!rules) return esc(code);
  let out = '';
  let plain = '';
  let i = 0;
  while (i < code.length) {
    let hit = null;
    for (const [cls, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) {
        hit = [cls, m[0]];
        break;
      }
    }
    if (hit) {
      out += esc(plain) + `<span class="t-${hit[0]}">${esc(hit[1])}</span>`;
      plain = '';
      i += hit[1].length;
    } else {
      plain += code[i++];
    }
  }
  return out + esc(plain);
}

// ---------------------------------------------------------------- markdown ayrıştırma
const TERM_RE = /^\*\*(.+?)\*\*\s*[—–-]+\s*(.*)$/;
const BULLET_RE = /^\s*[-*+]\s+(.*)$/;
const ORDERED_RE = /^\s*\d+[.)]\s+(.*)$/;

function parseSlideBody(slide, raw) {
  const blocks = [];
  const lines = raw;
  let i = 0;
  let inNote = false;
  let noteBreak = false;
  let termsMode = false;
  let list = null;
  let para = null;

  const flushList = () => {
    if (!list) return;
    if (list.kind === 'ul' && list.items.length && list.items.every((t) => TERM_RE.test(t))) {
      for (const t of list.items) {
        const m = t.match(TERM_RE);
        slide.terms.push({ term: m[1], def: m[2] });
      }
    } else {
      blocks.push(list);
    }
    list = null;
  };
  const flushPara = () => {
    if (!para) return;
    blocks.push({ kind: 'p', text: para.join(' ') });
    para = null;
  };
  const flushAll = () => {
    flushList();
    flushPara();
  };

  // Alan paragrafı: "**Etiket:** metin" satırlarını boş satıra kadar toplar
  const takeField = (first) => {
    const buf = [first];
    while (i + 1 < lines.length && lines[i + 1].trim() !== '' && !/^\s*```/.test(lines[i + 1]) && !/^\*\*[^*]+:?\*\*/.test(lines[i + 1])) {
      buf.push(lines[++i].trim());
    }
    return buf.join(' ');
  };

  for (; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();

    if (inNote) {
      if (t === '') noteBreak = true;
      else {
        if (!slide.note.length || noteBreak) slide.note.push(t);
        else slide.note[slide.note.length - 1] += ' ' + t;
        noteBreak = false;
      }
      continue;
    }

    if (/^\s*```/.test(line)) {
      flushAll();
      termsMode = false;
      const lang = t.replace(/^```\s*/, '');
      const code = [];
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) code.push(lines[i]);
      blocks.push({ kind: 'code', lang, code: code.join('\n') });
      continue;
    }

    if (t === '') {
      flushAll();
      continue;
    }

    let m;
    if ((m = t.match(/^(tür|süre|ek|video)\s*:\s*(.+)$/i)) && !list && !para) {
      const key = m[1].toLocaleLowerCase('tr');
      const val = m[2].trim();
      if (key === 'video') slide.videos.push(val);
      else if (key === 'tür') slide.type = val.toLocaleLowerCase('tr');
      else if (key === 'süre') slide.dur = parseFloat(val.replace(',', '.')) || 0;
      else slide.ek = /^(evet|yes|true|1)$/i.test(val);
      continue;
    }

    if (/^\*\*Terimler:?\*\*:?\s*$/i.test(t)) {
      flushAll();
      termsMode = true;
      continue;
    }
    if ((m = t.match(/^\*\*Konuşmacı notu:?\*\*:?\s*(.*)$/i))) {
      flushAll();
      termsMode = false;
      inNote = true;
      if (m[1]) slide.note.push(m[1].trim());
      continue;
    }
    if ((m = t.match(/^\*\*Vaka:?\*\*:?\s*(.*)$/i))) {
      flushAll();
      termsMode = false;
      const full = takeField(m[1]);
      const parts = full.split(/\s*→\s*\*\*Çözüm:?\*\*:?\s*/i);
      slide.vaka = { a: parts[0], b: parts[1] || '' };
      if (!parts[1]) warn(`${slide.where}: Vaka alanında "→ **Çözüm:**" bulunamadı`);
      continue;
    }
    if ((m = t.match(/^\*\*Demo:?\*\*:?\s*(.*)$/i))) {
      flushAll();
      termsMode = false;
      slide.demo = takeField(m[1]);
      continue;
    }
    if ((m = t.match(/^\*\*Etkileşim:?\*\*:?\s*(.*)$/i))) {
      flushAll();
      termsMode = false;
      slide.recipe = takeField(m[1]);
      continue;
    }

    if ((m = line.match(BULLET_RE))) {
      if (termsMode) {
        const tm = m[1].match(TERM_RE);
        if (tm) slide.terms.push({ term: tm[1], def: tm[2] });
        else slide.terms.push({ term: m[1], def: '' });
        continue;
      }
      flushPara();
      if (!list || list.kind !== 'ul') {
        flushList();
        list = { kind: 'ul', items: [] };
      }
      list.items.push(m[1].trim());
      continue;
    }
    if ((m = line.match(ORDERED_RE))) {
      termsMode = false;
      flushPara();
      if (!list || list.kind !== 'ol') {
        flushList();
        list = { kind: 'ol', items: [] };
      }
      list.items.push(m[1].trim());
      continue;
    }
    if (/^\|/.test(t)) {
      flushAll();
      termsMode = false;
      const rows = [];
      for (; i < lines.length && /^\s*\|/.test(lines[i]); i++) rows.push(lines[i].trim());
      i--;
      const cells = (r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const parsed = rows.map(cells);
      const sepAt = parsed.findIndex((r) => r.every((c) => /^:?-{2,}:?$/.test(c)));
      const head = sepAt === 1 ? parsed[0] : null;
      const body = parsed.filter((_, k) => k !== sepAt && !(head && k === 0));
      blocks.push({ kind: 'table', head, rows: body });
      continue;
    }
    if (list && /^\s{2,}\S/.test(line)) {
      list.items[list.items.length - 1] += ' ' + t;
      continue;
    }
    termsMode = false;
    flushList();
    (para ||= []).push(t);
  }
  flushAll();
  slide.blocks = blocks;
}

function parseAll() {
  const slides = [];
  const gloss = [];
  const sections = [];
  for (const file of FILES) {
    const text = fs.readFileSync(path.join(HERE, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const lines = text.split('\n');
    let mode = 'slides';
    let section = null;
    let cur = null;
    let rawBuf = [];
    let inCode = false;
    const flush = () => {
      if (!cur) return;
      parseSlideBody(cur, rawBuf);
      if (!cur.type) warn(`${cur.where}: "tür:" yok`);
      if (!cur.dur) warn(`${cur.where}: "süre:" yok`);
      if (!cur.note.length) warn(`${cur.where}: konuşmacı notu yok`);
      slides.push(cur);
      cur = null;
      rawBuf = [];
    };
    lines.forEach((line, idx) => {
      const where = `${file}:${idx + 1}`;
      if (inCode) {
        if (/^\s*```/.test(line)) inCode = false;
        if (cur) rawBuf.push(line);
        return;
      }
      if (/^\s*```/.test(line)) {
        inCode = true;
        if (cur) rawBuf.push(line);
        return;
      }
      let m;
      if ((m = line.match(/^#\s+SÖZLÜK\b/i))) {
        flush();
        mode = 'gloss';
        return;
      }
      if ((m = line.match(/^#\s+BÖLÜM\s*[:：]\s*(.+)$/i))) {
        flush();
        mode = 'slides';
        section = { name: m[1].trim(), no: sections.length + 1 };
        sections.push(section);
        return;
      }
      if (/^#\s+/.test(line)) {
        flush();
        warn(`${where}: tanınmayan 1. düzey başlık, yok sayıldı: ${line}`);
        return;
      }
      if (mode === 'gloss') {
        if ((m = line.match(/^\s*[-*]\s+\*\*(.+?)\*\*\s*[—–-]+\s*(.+)$/))) gloss.push({ term: m[1].trim(), def: m[2].trim(), file });
        else if (line.trim() && !/^---+$/.test(line.trim())) warn(`${where}: sözlükte tanınmayan satır: ${line.slice(0, 60)}`);
        return;
      }
      if ((m = line.match(/^##\s+(.+)$/))) {
        flush();
        if (!section) {
          section = { name: '', no: sections.length + 1 };
          sections.push(section);
          warn(`${where}: bölüm başlığından önce slayt`);
        }
        cur = { title: m[1].trim(), file: path.basename(file), section, where, type: '', dur: 0, ek: false, terms: [], note: [], blocks: [], videos: [] };
        return;
      }
      if (/^---+\s*$/.test(line)) return;
      if (cur) rawBuf.push(line);
      else if (line.trim()) warn(`${where}: slayt dışı satır yok sayıldı: ${line.slice(0, 60)}`);
    });
    flush();
  }
  return { slides, gloss, sections };
}

// ---------------------------------------------------------------- sözlük birleştirme
function mergeGlossary(entries) {
  const norm = (s) => s.toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
  const map = new Map();
  let dupes = 0;
  let conflicts = 0;
  for (const e of entries) {
    const k = norm(e.term);
    const prev = map.get(k);
    if (!prev) map.set(k, e);
    else {
      dupes++;
      if (norm(prev.def) !== norm(e.def)) conflicts++;
    }
  }
  const col = new Intl.Collator('tr');
  const sortKey = (t) => t.replace(/`/g, '').replace(/^[^\p{L}\p{N}]+/u, '');
  const list = [...map.values()].sort((a, b) => col.compare(sortKey(a.term), sortKey(b.term)));
  return { list, dupes, conflicts, total: entries.length };
}

// ---------------------------------------------------------------- HTML üretimi
// Kart ızgarası sütun sayısı: son satırda tek kart kalmasın
function termCols(n) {
  let c = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : 4;
  while (c > 1 && n > c && n % c === 1) c--;
  return Math.max(1, c);
}

function renderBlock(b) {
  if (b.kind === 'ul' && b.items.length >= 6 && b.items.every((x) => /^\d+\.\s+\S/.test(x))) {
    // numaralı gündem listesi: büyük numara + başlık, iki sütun
    const rows = Math.ceil(b.items.length / 2);
    return `<ol class="agenda" style="--rows:${rows}">${b.items
      .map((x) => {
        const m = x.match(/^(\d+)\.\s+(.*)$/);
        return `<li><b>${m[1]}</b><span>${inline(m[2])}</span></li>`;
      })
      .join('')}</ol>`;
  }
  if (b.kind === 'ul') return `<ul>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`;
  if (b.kind === 'ol') return `<ol>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>`;
  if (b.kind === 'p') return `<p>${inline(b.text)}</p>`;
  if (b.kind === 'code') {
    return `<div class="code"><span class="lang">${esc(b.lang)}</span><pre>${highlight(b.code, b.lang)}</pre></div>`;
  }
  if (b.kind === 'table') {
    const head = b.head ? `<thead><tr>${b.head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>` : '';
    return `<table>${head}<tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  return '';
}

// ---------------------------------------------------------------- manifest görselleri
// Başlığı değişen ya da birleşen slaytların manifest girdileri (manifest dosyaları değişmez); null = slayt silindi, girdi yok sayılır.
const TITLE_ROUTE = {
  '06-unity-ai.md|Komut satırı neden var?': 'CLI ve MCP: iki farklı yol',
  "06-unity-ai.md|MCP: AI'a araç takan ortak fiş": 'CLI ve MCP: iki farklı yol',
  '06-unity-ai.md|Unity AI: Editörün içindeki seçenek': null,
  "06-unity-ai.md|Vaka: AI doğru dili, yanlış Unity'yi konuşuyor": null,
  '06-unity-ai.md|Ajan çalışırken emniyet kemeri': 'Jam düzeni: küçük istek, hızlı geri bildirim',
};
const FIG = { entries: new Map(), used: new Set(), ignored: [], routed: [], unresolved: [], stills: 0, flips: 0, bySource: {}, bytes: 0, flipCss: [] };

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));
}

function imgSize(buf) {
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf.length > 10 && buf.toString('latin1', 0, 3) === 'GIF') return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const mk = buf[i + 1];
      if (mk >= 0xc0 && mk <= 0xcf && mk !== 0xc4 && mk !== 0xc8 && mk !== 0xcc) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

function loadManifests() {
  const dir = path.join(HERE, 'img');
  const demo = new Map(readJson(path.join(dir, 'manifest-jamdemo.json')).map((e) => [path.basename(e.file), e]));
  FIG.demo = demo;
  const stylesFile = path.join(dir, 'manifest-stiller.json');
  FIG.styles = fs.existsSync(stylesFile) ? readJson(stylesFile) : [];
  const files = fs.readdirSync(dir).filter((f) => /^manifest-.*\.json$/.test(f) && f !== 'manifest-jamdemo.json' && f !== 'manifest-stiller.json').sort();
  for (const f of files) {
    for (const e of readJson(path.join(dir, f))) {
      const k0 = `${e.mdFile}|${e.slideTitle}`;
      let k = k0;
      if (Object.prototype.hasOwnProperty.call(TITLE_ROUTE, k0)) {
        if (TITLE_ROUTE[k0] === null) {
          FIG.ignored.push(k0);
          continue;
        }
        k = `${e.mdFile}|${TITLE_ROUTE[k0]}`;
        FIG.routed.push(`${k0} → ${TITLE_ROUTE[k0]}`);
      }
      if (!FIG.entries.has(k)) FIG.entries.set(k, []);
      FIG.entries.get(k).push({ ...e, manifest: f, demo });
    }
  }
}

// bir manifest girdisini dosya listesine çöz: [{ rel, flip }]
function resolveEntry(e) {
  if (e.picked) return e.picked.map((p) => ({ rel: p.file, flip: p.kind === 'flipbook' ? p : null }));
  if (e.image.startsWith('jamdemo:')) {
    const slug = e.image.slice(8);
    const names = JAMDEMO[slug];
    if (!names) {
      FIG.unresolved.push(`${e.mdFile} «${e.slideTitle}»: ${e.image} (eşleme yok)`);
      return [];
    }
    return names.flatMap((n) => {
      const d = e.demo.get(n);
      if (!d) {
        FIG.unresolved.push(`${e.mdFile} «${e.slideTitle}»: ${e.image} → ${n} manifest-jamdemo.json'da yok`);
        return [];
      }
      return [{ rel: d.file, flip: d.kind === 'flipbook' ? d : null }];
    });
  }
  return [{ rel: e.image, flip: null }];
}

function frameHtml(it, alt, e) {
  const rel = it.rel.replace(/^img\//, '');
  const opt = path.join(HERE, 'img', '_opt', rel);
  const p = fs.existsSync(opt) ? opt : path.join(HERE, 'img', rel);
  if (!fs.existsSync(p)) {
    FIG.unresolved.push(`${e.mdFile} «${e.slideTitle}»: dosya yok ${it.rel}`);
    return '';
  }
  const buf = fs.readFileSync(p);
  const ext = path.extname(p).slice(1).toLowerCase();
  const uri = `data:${MIME[ext] || 'application/octet-stream'};base64,${buf.toString('base64')}`;
  FIG.bytes += buf.length;
  const src = rel.split('/').length > 1 ? rel.split('/')[0] : 'img';
  FIG.bySource[src] = (FIG.bySource[src] || 0) + 1;
  const size = imgSize(buf);
  if (it.flip) {
    const f = it.flip;
    if (size && (size.w !== f.frames * f.width || size.h !== f.height)) warn(`${it.rel}: şerit ${size.w}x${size.h}, manifest ${f.frames}x${f.width}x${f.height}`);
    FIG.flipIds = FIG.flipIds || new Map();
    let id = FIG.flipIds.get(it.rel);
    if (id === undefined) {
      id = FIG.flipCss.length;
      FIG.flipCss.push(`.flip-${id}{background-image:url(${uri})}`);
      FIG.flipIds.set(it.rel, id);
    }
    FIG.flips++;
    return `<div class="fr" style="--ar:${(f.width / f.height).toFixed(4)}"><div class="flip flip-${id}" role="img" aria-label="${esc(alt)}" data-frames="${f.frames}" data-fps="${f.fps}" style="--n:${f.frames}"></div></div>`;
  }
  FIG.stills++;
  const dim = size ? ` width="${size.w}" height="${size.h}"` : '';
  const ar = size ? `--ar:${(size.w / size.h).toFixed(4)}` : '--ar:1.7778';
  // vurgu kutuları: yüzde konumlu, görsel ölçeklendikçe yerinde kalır
  const pct = (v) => `${(Math.max(0, Math.min(1, +v)) * 100).toFixed(2)}%`;
  const hl = Array.isArray(e.highlights) && e.highlights.length
    ? `<div class="hlo">${e.highlights
        .map(
          (h) => {
            // sağ yarıdaki kutularda etiket sağ köşeye çıpalanır, görselin dışına taşmaz
            const right = h.x + h.w / 2 > 0.6;
            const pos = right ? `right:${pct(1 - h.x - h.w)};top:${pct(h.y)}` : `left:${pct(h.x)};top:${pct(h.y)}`;
            return `<span class="hlb" style="left:${pct(h.x)};top:${pct(h.y)};width:${pct(h.w)};height:${pct(h.h)}"></span><span class="hlt${right ? ' r' : ''}${h.w < 0.25 && h.h > 0.15 ? ' n' : ''}" style="${pos}${h.w < 0.25 && h.h > 0.15 ? `;width:${pct(h.w)}` : ''}"><i>${esc(String(h.n))}</i><em>${esc(h.label || '')}</em></span>`;
          }
        )
        .join('')}</div>`
    : '';
  return `<div class="fr${hl ? ' hl' : ''}" style="${ar}"><img src="${uri}" alt="${esc(alt)}"${dim}>${hl}</div>`;
}

// ---- Videolar (video/ klasörü) ----
// md sözdizimi: "video: video/dosya.mp4" ya da "video: video/dosya.mp4 | Etiket | ses" (tarayıcının kendi denetimleri; ses: klipte ses izi var, hoparlör simgesiyle açılır)
// Dosya base64 olarak sayfa sonuna gömülür; tarayıcıda ilk gösterimde Blob URL'ye çevrilir.
const VIDS = new Map();
const VID_LIMIT = 30 * 1024 * 1024;
function videoFigure(slide) {
  const frames = [];
  for (const spec of slide.videos) {
    const [rel, label, flag] = spec.split('|').map((x) => x.trim());
    const p = path.join(HERE, rel);
    if (!fs.existsSync(p)) {
      warn(`${slide.where}: video yok ${rel}`);
      continue;
    }
    if (!VIDS.has(rel)) VIDS.set(rel, { id: VIDS.size, buf: fs.readFileSync(p) });
    const v = VIDS.get(rel);
    const lab = label || (/-sonuc\.\w+$/i.test(rel) ? 'Sonuç' : 'Yapım');
    const sound = /^ses$/i.test(flag || '');
    frames.push(
      `<div class="vid${sound ? ' vsnd' : ''}"><video data-vid="${v.id}" muted loop playsinline preload="none" controls controlslist="nodownload" disablepictureinpicture tabindex="0"${sound ? ' data-sound="1"' : ''}></video><span class="vlab">${esc(lab)}${sound ? ' · hoparlör simgesinden sesi aç' : ''}</span></div>`
    );
  }
  if (!frames.length) return null;
  slide.figFiles = slide.videos;
  return { placement: 'side', html: `<figure class="fig fig-side fig-video"><div class="vids n${frames.length}">${frames.join('')}</div></figure>`, cap: '' };
}

// slayt için manifest görseli: { html, placement } ya da null
function figureFor(slide) {
  if (slide.videos.length) {
    FIG.used.add(`${slide.file}|${slide.title}`);
    return videoFigure(slide);
  }
  let list = FIG.entries.get(`${slide.file}|${slide.title}`);
  if (!list && DEMO_TITLE[slide.title]) {
    // manifestte girdisi olmayan yeni slaytlar: demo ekran görüntüsü, manifest-jamdemo.json'daki scene/state alanlarına göre bulunur
    const d = demoFor(DEMO_TITLE[slide.title]);
    if (!d.length) return null; // karşılığı yoksa sessizce atla; görsel gelince kendiliğinden görünür
    list = [{ mdFile: slide.file, slideTitle: slide.title, image: 'jamdemo:@title', license: 'own', attribution: '', placement: 'side', manifest: 'title', demo: FIG.demo, picked: d }];
  }
  if (!list) return null;
  // manifest-uitk.json girdileri aynı slayttaki diğer manifest girdilerinden önceliklidir
  if (list.some((x) => x.manifest === 'manifest-uitk.json')) list = list.filter((x) => x.manifest === 'manifest-uitk.json');
  FIG.used.add(`${slide.file}|${slide.title}`);
  const e = list[0];
  const files = [];
  const frames = list.flatMap((x) => resolveEntry(x).map((it) => { files.push(it.rel); return frameHtml(it, x.slideTitle, x); })).filter(Boolean);
  slide.figFiles = files;
  if (!frames.length) return null;
  const own = e.license === 'own' || /^Kendi demo/i.test(e.license || '');
  const parts = own ? [] : [e.attribution, e.license].filter((x) => x && x !== 'Gerekmiyor');
  const cap = parts.length ? `<figcaption class="figcap">Görsel: ${esc(parts.join(' · '))}</figcaption>` : '';
  const placement = ['side', 'bottom', 'background'].includes(e.placement) ? e.placement : 'side';
  const n = frames.length;
  if (placement === 'background') {
    return { placement, html: `<div class="bgfig">${frames[0]}</div>`, cap: cap.replace('class="figcap"', 'class="figcap bgcap"') };
  }
  return { placement, html: `<figure class="fig fig-${placement}${n > 1 ? ' multi' : ''}" style="--figh:${placement === 'bottom' ? 400 : n > 1 ? 330 : WIDE_SIDE.has(slide.title) ? 700 : 560}px"><div class="frs">${frames.join('')}</div>${cap}</figure>`, cap: '' };
}

// stil galerisi: maddelerin kalın adı manifest-stiller.json'daki "style" ile eşlenir; görsel yoksa kart görselsiz çizilir
const GAL = { cards: 0, imgs: 0, missing: [] };
function galleryHtml(b, slide) {
  if (b.kind !== 'ul' || !b.items.length || !b.items.every((t) => /^\*\*(.+?):\*\*\s*\S/.test(t))) return null;
  const norm = (x) => x.toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
  const cards = b.items.map((t) => {
    const m = t.match(/^\*\*(.+?):\*\*\s*(.*)$/);
    const st = FIG.styles.find((x) => norm(x.style) === norm(m[1]));
    let img = '';
    let cap = '';
    if (st) {
      const p = path.join(HERE, 'img', st.image.replace(/^img\//, ''));
      const o = path.join(HERE, 'img', '_opt', st.image.replace(/^img\//, ''));
      const f = fs.existsSync(o) ? o : p;
      if (fs.existsSync(f)) {
        const buf = fs.readFileSync(f);
        const ext = path.extname(f).slice(1).toLowerCase();
        const size = imgSize(buf);
        FIG.bytes += buf.length;
        GAL.imgs++;
        img = `<div class="gi"><img src="data:${MIME[ext] || 'image/jpeg'};base64,${buf.toString('base64')}" alt="${esc(st.game)}"${size ? ` width="${size.w}" height="${size.h}"` : ''}></div>`;
      } else GAL.missing.push(`${m[1]}: dosya yok ${st.image}`);
      cap = `<small>Görsel: ${esc(st.attribution)}</small>`;
    } else GAL.missing.push(`${m[1]}: manifest-stiller.json'da yok`);
    GAL.cards++;
    return `<figure class="gc">${img || '<div class="gi gi-bos"></div>'}<b>${inline(m[1])}</b><p>${inline(m[2])}</p>${cap}</figure>`;
  });
  return `<div class="gal">${cards.join('')}</div>`;
}

function lightsHtml(b) {
  if (b.kind !== 'ul' || b.items.length !== 3) return null;
  const cls = ['g', 'y', 'r'];
  const names = ['yeşil', 'sarı', 'kırmızı'];
  const cards = b.items.map((it, i) => {
    const m = it.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (!m || !m[1].toLocaleLowerCase('tr').startsWith(names[i])) return null;
    return `<div class="lt lt-${cls[i]}"><b class="lth">${inline(m[1].replace(/\s*:\s*$/, ''))}</b><p>${inline(m[2])}</p></div>`;
  });
  return cards.every(Boolean) ? `<div class="lights">${cards.join('')}</div>` : null;
}

function mediaFor(slide) {
  const def = MEDIA.find((m) => m.match.test(slide.title));
  if (!def) return { html: '', embedded: [], skipped: [] };
  const embedded = [];
  const skipped = [];
  const figs = [];
  for (const it of def.items) {
    const p = path.join(HERE, 'img', it.file);
    if (!fs.existsSync(p)) {
      skipped.push(`${it.file}: dosya yok`);
      continue;
    }
    const buf = fs.readFileSync(p);
    if (buf.length > MAX_IMG) {
      figs.push(`<a class="medialink" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.url)}</a>`);
      skipped.push(`${it.file}: 8 MB üstü, bağlantı`);
      continue;
    }
    const mime = /\.gif$/i.test(it.file) ? 'image/gif' : /\.jpe?g$/i.test(it.file) ? 'image/jpeg' : 'image/png';
    figs.push(`<img src="data:${mime};base64,${buf.toString('base64')}" alt="Rebound">`);
    embedded.push(`${it.file} (${(buf.length / 1024).toFixed(0)} KB)`);
  }
  if (!figs.length) return { html: '', embedded, skipped };
  return {
    html: `<div class="media">${figs.join('')}<div class="credit">© Rebound · jaideng123.github.io</div></div>`,
    embedded,
    skipped,
  };
}

// ana akış adımları: Ekler hariç, bölüm adına göre ilk görünüşteki slayt
const STEPS = [];
const MAP_TITLE = 'Bugünün haritası';

// bonus bölümü ("Bonus — …") ana akış adımı değildir: haritada ve "buradasın" şeridinde yok, planlanan süreye girmez
const isBonus = (s) => /^Bonus\b/i.test(s.section.name);

function computeSteps(slides) {
  STEPS.length = 0;
  slides.forEach((s, i) => {
    if (!s.ek && !isBonus(s) && !STEPS.some((x) => x.name === s.section.name)) STEPS.push({ name: s.section.name, first: i + 1 });
  });
  slides.forEach((s) => {
    s.step = isBonus(s) ? 0 : STEPS.findIndex((x) => x.name === s.section.name) + 1;
  });
}

// harita durakları: slayttaki "N. etiket" maddeleri (md'den), her biri STEPS'in aynı sıradaki girdisine bağlanır
function mapStepsFor(s) {
  const b = s.blocks.find((x) => x.kind === 'ul' && x.items.length >= 6 && x.items.every((t) => /^\d+\.\s+\S/.test(t)));
  if (!b) {
    warn(`${s.where}: harita için numaralı madde listesi bulunamadı`);
    return null;
  }
  if (b.items.length !== STEPS.length) warn(`${s.where}: haritada ${b.items.length} madde, ana akışta ${STEPS.length} bölüm`);
  return b.items.map((t, k) => ({ n: k + 1, t: t.replace(/^\d+\.\s+/, '').replace(/\*\*|`/g, ''), go: STEPS[k] ? STEPS[k].first : 0 }));
}

function renderSlide(s, n, total) {
  const mapSteps = s.title === MAP_TITLE ? mapStepsFor(s) : null;
  const widget = mapSteps ? 'qmap' : s.type === 'etkileşim' || s.recipe ? WIDGETS[s.title] : null;
  if ((s.type === 'etkileşim' || s.recipe) && !widget) warn(`${s.where}: "${s.title}" için etkileşimli parça tanımı yok`);
  const media = mediaFor(s);
  s.media = media;
  const typeCls = 't-' + (s.type || 'anlatim').replace(/[^a-zçğıöşü0-9]+/gi, '-').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u');

  const vaka = s.vaka
    ? `<div class="vaka"><div class="vk"><span class="vl">Vaka</span><p>${inline(s.vaka.a)}</p></div><div class="va">→</div><div class="vc"><span class="vl">Çözüm</span><p>${inline(s.vaka.b)}</p></div></div>`
    : '';
  let lit = false;
  const mainBlocks = s.blocks
    .map((b) => {
      const l = s.type === 'trafik-isigi' ? lightsHtml(b) : s.type === 'stil-galerisi' ? galleryHtml(b, s) : null;
      if (l) lit = true;
      return l || renderBlock(b);
    })
    .join('');
  if (s.type === 'stil-galerisi' && !lit) warn(`${s.where}: stil galerisi için "- **Stil adı:** cümle" maddeleri bulunamadı`);
  if (s.type === 'trafik-isigi' && !lit) warn(`${s.where}: trafik ışığı için "- **Yeşil — …:** …" üç maddesi bulunamadı`);
  const main = mainBlocks + media.html;
  const fig = figureFor(s);
  const figIn = fig && fig.placement !== 'background' ? fig.html : '';
  const figCls = fig && fig.placement !== 'background' ? ' ' + (fig.placement === 'bottom' ? 'fb' : 'fs') + (WIDE_SIDE.has(s.title) ? ' fw' : '') : '';
  const terms = s.terms.length
    ? `<aside class="terms" style="--c:${termCols(s.terms.length)}">${s.terms.map((t) => `<div class="term"><b>${inline(t.term)}</b>${t.def ? `<span>${inline(t.def)}</span>` : ''}</div>`).join('')}</aside>`
    : '';
  const demo = s.demo ? `<div class="demo"><span class="dgo">Unity'ye geç</span><span class="dtx">${inline(s.demo)}</span></div>` : '';
  const ek = s.ek ? '<span class="ekb">Ek</span>' : '';
  const note = `<div class="note">${s.note.filter(Boolean).map((p) => `<p>${inline(p)}</p>`).join('')}</div>`;
  const pct = ((n / total) * 100).toFixed(2);
  const foot = `<footer class="sf"><span class="fsec">${esc(s.section.name)}</span><span class="bar"><i style="width:${pct}%"></i></span><span class="fnum">${n} / ${total}</span></footer>`;
  const head = `<header class="sh"><span class="chip">${esc(CHIP_LABEL[s.type] || s.type)}</span><h2>${inline(s.title)}</h2>${ek}</header>`;
  const textcol = `<div class="main">${main}</div>${terms}`;
  const body = mapSteps
    ? `<div class="sbody w"><div class="widget" data-w="qmap" data-steps="${esc(JSON.stringify(mapSteps))}"></div></div>`
    : widget
    ? `<div class="sbody w"><div class="textcol">${textcol}${figIn}</div><div class="widget" data-w="${widget}"></div></div>`
    : `<div class="sbody${main ? '' : ' noMain'}${terms ? '' : ' noTerms'}${figCls}">${textcol}${figIn}</div>`;
  const bg = fig && fig.placement === 'background' ? fig.html + fig.cap : '';
  const bgCls = bg ? ' has-bg' : '';

  if (s.type === 'bölüm') {
    const no = isBonus(s) ? '+' : String(s.step || s.section.no).padStart(2, '0');
    const here = s.step ? `<div class="pm">${STEPS.map((_, k) => `<i class="${k + 1 < s.step ? 'd' : k + 1 === s.step ? 'c' : 'f'}">${k + 1}</i>`).join('')}</div>` : '';
    return `<section class="slide ${typeCls}${bgCls}" id="s${n}" data-n="${n}" data-type="${esc(s.type)}" data-dur="${s.dur}" data-ek="${s.ek ? 1 : 0}" data-bonus="${isBonus(s) ? 1 : 0}" data-sec="${esc(s.section.name)}" data-title="${esc(s.title)}">${bg}
<div class="band"><div class="bno">${no}</div>${here}<div class="bname">${esc(s.section.name)}</div></div>
<div class="bcontent">${head}${demo}${body}</div>${note}${foot}</section>`;
  }
  return `<section class="slide ${typeCls}${widget ? ' has-w w-' + widget : ''}${bgCls}" id="s${n}" data-n="${n}" data-type="${esc(s.type)}" data-dur="${s.dur}" data-ek="${s.ek ? 1 : 0}" data-bonus="${isBonus(s) ? 1 : 0}" data-sec="${esc(s.section.name)}" data-title="${esc(s.title)}">${bg}
${head}${demo}${vaka}${body}${note}${foot}</section>`;
}

function renderGlossary(g, n, total) {
  const groups = [];
  for (const e of g.list) {
    const letter = e.term.replace(/`/g, '').replace(/^[^\p{L}\p{N}]+/u, '').charAt(0).toLocaleUpperCase('tr');
    let grp = groups[groups.length - 1];
    if (!grp || grp.letter !== letter) groups.push((grp = { letter, items: [] }));
    grp.items.push(e);
  }
  const html = groups
    .map(
      (gr) =>
        `<div class="gg"><h3>${esc(gr.letter)}</h3>${gr.items
          .map((e) => `<div class="ge"><dt>${inline(e.term)}</dt><dd>${inline(e.def)}</dd></div>`)
          .join('')}</div>`
    )
    .join('');
  const pct = '100.00';
  return `<section class="slide t-sozluk" id="s${n}" data-n="${n}" data-type="sözlük" data-dur="0" data-ek="0" data-sec="Sözlük" data-title="Sözlük">
<header class="sh"><h2>Sözlük</h2><input id="gq" type="search" placeholder="Ara" autocomplete="off" spellcheck="false"></header>
<div class="glist"><dl>${html}</dl></div>
<footer class="sf"><span class="fsec">Sözlük</span><span class="bar"><i style="width:${pct}%"></i></span><span class="fnum">${n} / ${total}</span></footer></section>`;
}

// ---------------------------------------------------------------- ana akış
function main() {
  const { slides, gloss } = parseAll();
  loadManifests();
  computeSteps(slides);
  const g =mergeGlossary(gloss);
  const total = slides.length + 1;

  const body = slides.map((s, i) => renderSlide(s, i + 1, total)).join('\n') + '\n' + renderGlossary(g, total, total);
  // art arda iki slaytta aynı görsel kullanılmış mı (ek slaytlar atlanırken komşu olanlar dahil)
  for (const [i, s] of slides.entries()) {
    const nx = slides[i + 1];
    if (nx && s.figFiles && nx.figFiles && s.figFiles.some((f) => nx.figFiles.includes(f))) warn(`art arda aynı görsel: «${s.title}» ve «${nx.title}»`);
  }

  const css = fs.readFileSync(path.join(HERE, 'tools', 'style.css'), 'utf8');
  const widgets = fs.readFileSync(path.join(HERE, 'tools', 'widgets.js'), 'utf8');
  const app = fs.readFileSync(path.join(HERE, 'tools', 'app.js'), 'utf8');

  const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Jam Dersi</title>
<meta name="jam-figs" content="${FIG.stills},${FIG.flips},${GAL.imgs}">
<script>window.__errs=[];window.onerror=function(m,s,l,c){window.__errs.push(m+' @'+l+':'+c);};window.addEventListener('unhandledrejection',function(e){window.__errs.push('promise: '+(e.reason&&e.reason.message||e.reason));});</script>
<style>
${css}
${FIG.flipCss.join('\n')}
</style>
</head>
<body>
<div id="vp"><div id="stage">
${body}
<div id="overview" hidden></div>
<div id="help" hidden></div>
<div id="toast" hidden></div>
</div></div>
<div id="notes" hidden></div>
${[...VIDS.values()].map((v) => `<script type="text/plain" id="vd${v.id}">${v.buf.toString('base64')}</script>`).join('\n')}
<script>
${widgets}
</script>
<script>
${app}
</script>
</body>
</html>
`;
  fs.writeFileSync(OUT, html);

  const vidBytes = [...VIDS.values()].reduce((a, v) => a + v.buf.length, 0);
  console.log(`video: ${VIDS.size} dosya, ${(vidBytes / 1024 / 1024).toFixed(1)} MB (base64 ile ${((vidBytes * 1.34) / 1024 / 1024).toFixed(1)} MB)`);
  if (vidBytes > VID_LIMIT) console.log(`UYARI: gömülü videolar ${VID_LIMIT / 1024 / 1024} MB sınırını aştı`);
  const types = {};
  slides.forEach((s) => (types[s.type] = (types[s.type] || 0) + 1));
  const embedded = slides.flatMap((s) => s.media?.embedded || []);
  const skipped = slides.flatMap((s) => s.media?.skipped || []);
  console.log(`slayt: ${slides.length} (+1 sözlük slaytı) | toplam süre: ${slides.reduce((a, s) => a + s.dur, 0)} dk`);
  console.log(`türler: ${Object.entries(types).map(([k, v]) => `${k}=${v}`).join(' ')}`);
  console.log(`sözlük: ham ${g.total}, tekil ${g.list.length}, tekrar ${g.dupes}, tanımı farklı çakışma ${g.conflicts}`);
  console.log(`görsel: ${embedded.length ? embedded.join(', ') : 'yok'}${skipped.length ? ' | atlanan: ' + skipped.join(', ') : ''}`);
  const orphan = [...FIG.entries.keys()].filter((k) => !FIG.used.has(k));
  const nEntries = [...FIG.entries.values()].reduce((a, l) => a + l.length, 0);
  console.log(`manifest görseli: ${nEntries} girdi → ${FIG.stills} sabit + ${FIG.flips} flipbook | kaynak: ${Object.entries(FIG.bySource).map(([k, v]) => `${k}=${v}`).join(' ')} | gömülü ${(FIG.bytes / 1024 / 1024).toFixed(1)} MB`);
  if (GAL.cards) console.log(`stil galerisi: ${GAL.cards} kart, ${GAL.imgs} görsel${GAL.missing.length ? ' | görselsiz: ' + GAL.missing.join('; ') : ''}`);
  if (FIG.routed.length) console.log(`başlık yönlendirme: ${FIG.routed.join('; ')}`);
  if (FIG.ignored.length) console.log(`silinen slayta ait, yok sayılan girdi: ${FIG.ignored.join('; ')}`);
  if (orphan.length) console.log(`slayta eşleşmeyen manifest girdisi: ${orphan.join('; ')}`);
  if (FIG.unresolved.length) console.log(`çözülemeyen manifest girdisi: ${FIG.unresolved.join('; ')}`);
  if (FIG.bytes * 1.34 > FIG_LIMIT) console.log('UYARI: gömülü görseller 40 MB sınırına yaklaşıyor, img/_opt altına sıkıştırılmış kopya gerekir');
  console.log(`çıktı: ${path.relative(process.cwd(), OUT)} (${(fs.statSync(OUT).size / 1024 / 1024).toFixed(2)} MB)`);
  if (log.length) console.log('uyarılar:\n  ' + log.join('\n  '));
}

main();
