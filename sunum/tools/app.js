// Sunum çalışma zamanı: gezinme, ölçekleme, tema, notlar, sunucu penceresi, genel bakış, sözlük araması, ?check.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var errs = window.__errs;

  var vp = $('#vp');
  var stage = $('#stage');
  var slides = $$('.slide');
  var N = slides.length;
  var MIN_FS = 0.6;
  var cur = 0;
  var skipEk = !/[?&]ek\b/.test(location.search); // ek slaytlar varsayılan olarak atlanır; Ek düğmesi / E tuşu (ya da ?ek) açar
  var scale = 1;
  var startAt = null;
  var pw = null;
  var pwTimer = null;
  var toastTimer = null;
  var isCheck = /[?&]check\b/.test(location.search);

  // ---------------------------------------------------------------- parçalar
  function initWidget(w) {
    var f = window.WIDGETS && window.WIDGETS[w.getAttribute('data-w')];
    if (w._dispose) { try { w._dispose(); } catch (e) {} w._dispose = null; }
    w.innerHTML = '';
    try {
      if (!f) throw new Error('widget yok: ' + w.getAttribute('data-w'));
      f(w);
    } catch (e) {
      errs.push('widget ' + w.getAttribute('data-w') + ': ' + (e && e.message));
    }
    var r = document.createElement('button');
    r.type = 'button';
    r.className = 'wreset';
    r.textContent = '↺';
    r.setAttribute('data-tip', 'Sıfırla');
    r.setAttribute('aria-label', 'Sıfırla');
    r.addEventListener('mousedown', function (e) { e.preventDefault(); });
    r.addEventListener('click', function () { initWidget(w); });
    w.appendChild(r);
  }
  $$('.widget').forEach(initWidget);
  var booted = false;

  // ---------------------------------------------------------------- flipbook (yatay sprite şeridi, yalnız görünen slaytta oynar)
  var flipRaf = 0;
  function flipStep() {
    var now = performance.now();
    var els = $$('.flip', slides[cur]);
    els.forEach(function (el) {
      var n = +el.getAttribute('data-frames'), fps = +el.getAttribute('data-fps');
      if (el._t0 == null) el._t0 = now;
      var f = n > 1 ? Math.floor((now - el._t0) / 1000 * fps) % n : 0;
      if (el._f === f) return;
      el._f = f;
      (el._seen || (el._seen = {}))[f] = 1;
      el.setAttribute('data-f', String(f));
      el.style.backgroundPosition = (n > 1 ? f * 100 / (n - 1) : 0) + '% 0';
    });
    flipRaf = els.length ? setTimeout(flipStep, 16) : 0;
  }
  // ---------------------------------------------------------------- videolar
  // Base64 veri <script id="vdN"> içinde durur; ilk gösterimde Blob URL'ye çevrilir. Slayt görününce oynar, çıkınca durur.
  var vidUrls = {};
  function vidUrl(id) {
    if (vidUrls[id]) return vidUrls[id];
    var el = document.getElementById('vd' + id);
    if (!el) return '';
    var bin = atob(el.textContent.trim());
    var arr = new Uint8Array(bin.length);
    for (var k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
    vidUrls[id] = URL.createObjectURL(new Blob([arr], { type: 'video/mp4' }));
    return vidUrls[id];
  }
  function vidSync() {
    slides.forEach(function (s, i) {
      $$('video[data-vid]', s).forEach(function (v) {
        if (i === cur) {
          if (!v.getAttribute('src')) v.src = vidUrl(v.getAttribute('data-vid'));
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else if (v.getAttribute('src')) {
          if (document.activeElement === v) v.blur();
          v.pause();
          v.muted = true;
        }
      });
    });
  }
  // Oynatıcı tarayıcının kendi denetimleri (oynat, sarma, ses, tam ekran). Ses klibi açılınca etiketi yeşile döner.
  document.addEventListener('volumechange', function (e) {
    var v = e.target, box = v.closest && v.closest('.vid.vsnd');
    if (box) box.classList.toggle('on', !v.muted && v.volume > 0);
  }, true);
  // Odak videodayken (ya da video tam ekrandayken) tuşlar videoya gider: ← → 5 sn sarar, Boşluk (oynatıcının kendisi) ve K oynat-duraklat,
  // M ses, F video tam ekranı. Esc odağı bırakır; sunum kısayolları geri gelir. true döndürürse tuş işlenmiştir.
  function videoKey(e, v) {
    var k = e.key;
    switch (k) {
      case 'ArrowLeft': v.currentTime = Math.max(0, v.currentTime - 5); break;
      case 'ArrowRight': v.currentTime = Math.min(v.duration || 0, v.currentTime + 5); break;
      case ' ': return true; // Boşluk'u oynatıcı kendisi işler (oynat/duraklat); burada yalnız slayt geçişi engellenir
      case 'k': case 'K':
        if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
        break;
      case 'm': case 'M': v.muted = !v.muted; break;
      case 'f': case 'F':
        if (document.fullscreenElement === v) document.exitFullscreen().catch(function () {});
        else if (v.requestFullscreen) v.requestFullscreen().catch(function () {});
        break;
      case 'Escape':
        if (document.fullscreenElement === v) document.exitFullscreen().catch(function () {});
        v.blur();
        break;
      default: return false;
    }
    e.preventDefault();
    return true;
  }
  function startFlips() {
    $$('.flip', slides[cur]).forEach(function (el) { el._t0 = null; });
    if (!flipRaf) flipRaf = setTimeout(flipStep, 0);
  }

  // ---------------------------------------------------------------- kontrol çubuğu konumu
  // Çubuk sağ alta sabitlenir; görünür alan (layout viewport ile visualViewport kesişimi) dar kalırsa
  // çubuk görünür alana kaydırılır, hâlâ sığmıyorsa küçültülür.
  function placeBar() {
    bar.style.transform = '';
    var vv = window.visualViewport;
    var left = vv ? vv.offsetLeft : 0;
    var right = document.documentElement.clientWidth;
    if (vv) right = Math.min(right, vv.offsetLeft + vv.width);
    var bottom = document.documentElement.clientHeight;
    if (vv) bottom = Math.min(bottom, vv.offsetTop + vv.height);
    var r = bar.getBoundingClientRect();
    var k = 1;
    var avail = right - left - 24;
    if (r.width > avail && avail > 0) k = avail / r.width;
    var dx = Math.min(0, (right - 12) - r.right);
    var dy = Math.min(0, (bottom - 12) - r.bottom);
    if (k !== 1 || dx || dy) bar.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')';
  }

  // ---------------------------------------------------------------- ölçekleme
  function fit() {
    var w = vp.clientWidth, h = vp.clientHeight;
    scale = Math.min(w / 1920, h / 1080);
    stage.style.transform = 'translate(-50%,-50%) scale(' + scale + ')';
    // kontrol çubuğu alt şeride binmesin: çubuğun sahneye taşan genişliği kadar şeridin sağını boş bırak
    if (typeof bar !== 'undefined' && bar) {
      // çubuk pencereden geniş kalırsa sığacak kadar küçült; kaydırma kaymasını sıfırla
      placeBar();
      if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
      var bw = bar.offsetWidth + 24;
      var margin = (w - 1920 * scale) / 2;
      stage.style.setProperty('--barres', Math.max(0, (bw - margin) / scale) + 'px');
    }
  }

  // ---------------------------------------------------------------- yazı ölçeği (taşma varsa o slayt için küçült)
  var OVER_SEL = '.sbody,.textcol,.main,.terms,.demo,.vaka,.band,.bcontent';
  function textOverflow(s) {
    if (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1) return true;
    var els = $$(OVER_SEL, s);
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) return true;
    }
    return false;
  }
  function autofit() {
    slides.forEach(function (s) {
      if (s.classList.contains('t-sozluk')) return;
      var f = 1, guard = 0;
      s.classList.remove('vbal');
      s.style.setProperty('--fs', '1');
      s.style.removeProperty('--lg');
      s.style.removeProperty('--figk');
      // alttaki ya da metin sütunundaki görsel de metinle birlikte küçülür
      var flowFig = !!$('.sbody.fb>.fig,.sbody.noMain>.fig,.textcol>.fig,.sbody.fs>.fig.multi', s);
      while (textOverflow(s) && f > MIN_FS && guard++ < 40) {
        f = Math.round((f - 0.03) * 100) / 100;
        s.style.setProperty('--fs', String(f));
        if (flowFig) s.style.setProperty('--figk', String(Math.max(0.35, Math.round(f * f * 100) / 100)));
      }
      // kısa içerik: gövde yazısını sınırlı büyüt, madde aralığını aç
      if (f === 1 && !s.classList.contains('has-w')) {
        if (fillRatio(s) < 0.8) {
          var g2 = f;
          while (g2 < 1.35) {
            var nf = Math.round((g2 + 0.05) * 100) / 100;
            s.style.setProperty('--fs', String(nf));
            if (textOverflow(s) || fillRatio(s) > 0.88) { s.style.setProperty('--fs', String(g2)); break; }
            g2 = nf;
          }
          f = g2;
        }
        var main = $('.main', s);
        var onlyList = main && !$('.terms', s) && !$('.media', s) && $$(':scope > *', main).every(function (c) { return c.tagName === 'UL'; });
        if (onlyList && fillRatio(s) < 0.8) {
          var lg = 0.5;
          while (lg < 1.3) {
            var nl = Math.round((lg + 0.1) * 10) / 10;
            s.style.setProperty('--lg', nl + 'em');
            if (textOverflow(s) || fillRatio(s) > 0.85) { s.style.setProperty('--lg', lg + 'em'); break; }
            lg = nl;
          }
        }
      }
      if (!textOverflow(s)) s.classList.add('vbal');
      s.setAttribute('data-fs', String(f));
    });
  }
  // içeriğin gövde alanını ne kadar doldurduğu (0-1)
  function fillRatio(s) {
    var b = $('.sbody', s);
    if (!b) return 1;
    var br = b.getBoundingClientRect();
    if (!br.height) return 1;
    var bottom = br.top;
    [].forEach.call(b.children, function (c) { bottom = Math.max(bottom, c.getBoundingClientRect().bottom); });
    return (bottom - br.top) / br.height;
  }

  // ---------------------------------------------------------------- gezinme
  function visible(i) { return !(skipEk && slides[i].getAttribute('data-ek') === '1'); }
  function show(i, noHash) {
    i = Math.max(0, Math.min(N - 1, i));
    if (booted && i !== cur) {
      // slayta yeniden girince parça ilk hâline döner ("Odada kimler var?" sayaçları korunur)
      var wd0 = $('.widget', slides[i]);
      if (wd0 && wd0.getAttribute('data-w') !== 'room') initWidget(wd0);
    }
    slides[cur].classList.remove('cur');
    cur = i;
    slides[cur].classList.add('cur');
    if (!noHash) {
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { location.hash = String(cur + 1); }
    }
    updateNotes();
    pwUpdate();
    startFlips();
    vidSync();
    if (bbtn.num) syncBar();
  }
  function next() {
    var i = cur + 1;
    while (i < N && !visible(i)) i++;
    if (i < N) show(i);
  }
  function prev() {
    var i = cur - 1;
    while (i >= 0 && !visible(i)) i--;
    if (i >= 0) show(i);
  }
  function fromHash() {
    var m = location.hash.match(/(\d+)/);
    show(m ? parseInt(m[1], 10) - 1 : 0, true);
  }

  // ---------------------------------------------------------------- bildirim ve yardım
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 1400);
  }
  function helpHtml() {
    var rows = [
      ['← →  PgUp PgDn  Boşluk', 'Gezin'], ['Home  End', 'Baş / Son'], ['T', 'Tema'], ['N', 'Notlar'], ['P', 'Konuşmacı'],
      ['O', 'Genel bakış'], ['E', 'Ek slaytlar'], ['F', 'Tam ekran'], ['R', 'Süreyi sıfırla'], ['Tıkla: video odağı', '←→: sar; Boşluk: oynat/duraklat; Esc: sunum kısayollarına dön.']
    ];
    return '<div class="hbox">' + rows.map(function (r) { return '<div><kbd>' + r[0] + '</kbd><span>' + r[1] + '</span></div>'; }).join('') + '</div>';
  }

  // ---------------------------------------------------------------- notlar paneli
  function noteHtml(i) { return $('.note', slides[i]).innerHTML; }
  function updateNotes() {
    var p = $('#notes');
    if (p.hidden) return;
    p.innerHTML = noteHtml(cur);
    p.scrollTop = 0;
  }
  function toggleNotes() {
    var p = $('#notes');
    p.hidden = !p.hidden;
    document.body.classList.toggle('np', !p.hidden);
    fit();
    updateNotes();
  }

  // ---------------------------------------------------------------- tema
  function toggleTheme() {
    document.body.classList.toggle('light');
    try { localStorage.setItem('jam-theme2', document.body.classList.contains('light') ? 'light' : 'navy'); } catch (e) {}
    $$('.widget canvas').forEach(function () {});
  }
  try { if (localStorage.getItem('jam-theme2') === 'light') document.body.classList.add('light'); } catch (e) {}
  if (/[?&]light\b/.test(location.search)) document.body.classList.add('light');

  // ---------------------------------------------------------------- genel bakış
  var ovBuilt = false;
  function buildOverview() {
    var ov = $('#overview');
    var html = '';
    ov.innerHTML = '<div class="ovgrid"></div>';
    var grid = $('.ovgrid', ov);
    slides.forEach(function (s, i) {
      var th = document.createElement('div');
      th.className = 'th';
      th.setAttribute('data-i', i);
      var inner = document.createElement('div');
      inner.className = 'thin';
      var c = s.cloneNode(true);
      c.removeAttribute('id');
      c.classList.remove('cur');
      $$('[id]', c).forEach(function (x) { x.removeAttribute('id'); });
      $$('.note,input,video', c).forEach(function (x) { x.remove(); });
      inner.appendChild(c);
      th.appendChild(inner);
      var n = document.createElement('span');
      n.className = 'thn';
      n.textContent = String(i + 1);
      th.appendChild(n);
      th.addEventListener('click', function () { closeOverview(); show(i); });
      grid.appendChild(th);
    });
    void html;
    ovBuilt = true;
  }
  function openOverview() {
    if (!ovBuilt) buildOverview();
    var ov = $('#overview');
    ov.hidden = false;
    $$('.th', ov).forEach(function (t) { t.classList.toggle('cur', +t.getAttribute('data-i') === cur); });
    var c = $('.th.cur', ov);
    if (c) ov.scrollTop = Math.max(0, c.offsetTop - 300);
  }
  function closeOverview() { $('#overview').hidden = true; }

  // ---------------------------------------------------------------- sunucu penceresi
  function fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function plan(i) {
    var a = 0, d = 0, total = 0;
    slides.forEach(function (s, k) {
      if (skipEk && s.getAttribute('data-ek') === '1' && k !== i) return;
      if (s.getAttribute('data-bonus') === '1' && k !== i) return; // bonus slaytları planlanan süreye girmez
      var du = (parseFloat(s.getAttribute('data-dur')) || 0) * 60;
      if (k < i) a += du;
      if (k === i) d = du;
      total += du;
    });
    return { start: a, end: a + d, total: total };
  }
  var PRES_CSS = 'html,body{margin:0;height:100%;background:#0f1c52;color:#ffffff;font-family:"Segoe UI",system-ui,sans-serif}' +
    'body{display:flex;flex-direction:column;padding:20px 28px;box-sizing:border-box;gap:14px;border-top:10px solid #7bf29a}' +
    '.top{display:flex;gap:28px;align-items:baseline;flex-wrap:wrap}.lab{color:#b4c1f0;font-size:15px;margin-right:8px}' +
    '.big{font-size:40px;font-weight:800;color:#ffd23f;font-variant-numeric:tabular-nums}.st{font-size:26px;font-weight:800;padding:4px 16px;color:#0f1c52}' +
    '.st.on{background:#7bf29a}.st.ahead{background:#8fd0ff}.st.late{background:#ff7a7a}' +
    '.num{margin-left:auto;color:#b4c1f0;font-size:22px}.nv{display:flex;gap:8px}' +
    '.nv button{font-size:26px;width:64px;height:48px;border:3px solid #ffd23f;background:#162766;color:#ffd23f;cursor:pointer}.nv button:hover{background:#ffd23f;color:#0f1c52}' +
    'h1{margin:0;font-size:30px}' +
    '.note{flex:1;overflow:auto;font-size:30px;line-height:1.45}.note p{margin:0 0 .7em}.note code{font-family:Consolas,monospace;background:#1d307a;padding:0 .25em}' +
    '.nx{border-top:3px solid #3a4f9e;padding-top:12px;font-size:24px;color:#b4c1f0}.nx b{color:#ffd23f}';
  function openPresenter() {
    if (pw && !pw.closed) { pw.focus(); return; }
    pw = window.open('', 'jam-sunucu', 'width=1100,height=780');
    if (!pw) return;
    pw.document.open();
    pw.document.write('<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Konuşmacı</title><style>' + PRES_CSS + '</style></head><body>' +
      '<div class="top"><span><span class="lab">Geçen süre</span><span class="big" id="el">00:00</span></span><span><span class="lab">Plan</span><span class="big" id="pl">00:00</span></span><span class="st on" id="stt"></span><span class="num" id="no"></span><span class="nv"><button id="bk" type="button">◀</button><button id="fw" type="button">▶</button></span></div>' +
      '<h1 id="ti"></h1><div class="note" id="nt"></div><div class="nx"><span class="lab">Sonraki</span><b id="nx"></b></div></body></html>');
    pw.document.close();
    pw.addEventListener('keydown', onKey);
    [['bk', prev], ['fw', next]].forEach(function (p) {
      var b = pw.document.getElementById(p[0]);
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () { p[1](); });
    });
    if (startAt == null) startAt = Date.now();
    clearInterval(pwTimer);
    pwTimer = setInterval(pwUpdate, 500);
    pwUpdate();
  }
  function pwUpdate() {
    if (!pw) return;
    if (pw.closed) { clearInterval(pwTimer); pw = null; return; }
    var d = pw.document;
    var g = function (id) { return d.getElementById(id); };
    if (!g('el')) return;
    var el = startAt == null ? 0 : (Date.now() - startAt) / 1000;
    var p = plan(cur);
    g('el').textContent = fmt(el);
    g('pl').textContent = fmt(p.end) + ' / ' + fmt(p.total);
    var st = g('stt');
    if (el > p.end + 5) { st.className = 'st late'; st.textContent = 'Geride ' + fmt(el - p.end); }
    else if (el < p.start - 5) { st.className = 'st ahead'; st.textContent = 'Önde ' + fmt(p.start - el); }
    else { st.className = 'st on'; st.textContent = 'Zamanında'; }
    g('no').textContent = (cur + 1) + ' / ' + N;
    g('ti').textContent = slides[cur].getAttribute('data-title');
    var nt = g('nt');
    var h = slides[cur].classList.contains('t-sozluk') ? '' : noteHtml(cur);
    if (nt.getAttribute('data-i') !== String(cur)) { nt.innerHTML = h; nt.setAttribute('data-i', String(cur)); nt.scrollTop = 0; }
    var j = cur + 1;
    while (j < N && !visible(j)) j++;
    g('nx').textContent = j < N ? slides[j].getAttribute('data-title') : '';
  }

  // ---------------------------------------------------------------- tuşlar
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' && (t.type === 'search' || t.type === 'text')) {
      if (e.key === 'Escape') t.blur();
      return;
    }
    if (tag === 'INPUT' && t.type === 'range' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
    var k = e.key;
    // video odaktayken ya da tam ekrandayken tuşlar videonundur; arkada slayt değişip video durmasın
    var vfs = document.fullscreenElement;
    var vk = tag === 'VIDEO' ? t : vfs && vfs.tagName === 'VIDEO' ? vfs : null;
    if (vk) { videoKey(e, vk); return; }
    var ov = $('#overview');
    if (k === 'Escape') { ov.hidden = true; $('#help').hidden = true; closeMenu(); return; }
    if (!ov.hidden && k !== 'o' && k !== 'O') return;
    switch (k) {
      case 'ArrowRight': case 'PageDown': next(); break;
      case 'ArrowLeft': case 'PageUp': prev(); break;
      case ' ': if (e.shiftKey) prev(); else next(); break;
      case 'Home': show(0); break;
      case 'End': show(N - 1); break;
      case 't': case 'T': toggleTheme(); break;
      case 'n': case 'N': toggleNotes(); break;
      case 'p': case 'P': openPresenter(); break;
      case 'o': case 'O': if (ov.hidden) openOverview(); else closeOverview(); break;
      case 'e': case 'E': toggleEk(); break;
      case 'f': case 'F': toggleFull(); break;
      case 'r': case 'R': startAt = Date.now(); pwUpdate(); break;
      case 'h': case 'H': case '?': var hp = $('#help'); hp.hidden = !hp.hidden; break;
      default: return;
    }
    e.preventDefault();
    if (bbtn.num) syncBar();
  }
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', fit);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', function () { if (typeof bar !== 'undefined') placeBar(); });
    window.visualViewport.addEventListener('scroll', function () { if (typeof bar !== 'undefined') placeBar(); });
  }
  window.addEventListener('scroll', function () { if (window.scrollX || window.scrollY) window.scrollTo(0, 0); });
  vp.addEventListener('scroll', function () { vp.scrollLeft = 0; vp.scrollTop = 0; });
  window.JAMGO = function (n) { show(n - 1); if (bbtn.num) syncBar(); };
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('beforeunload', function () { if (pw && !pw.closed) pw.close(); });
  $('#help').innerHTML = helpHtml();
  $('#help').addEventListener('click', function () { this.hidden = true; });

  // ---------------------------------------------------------------- kontrol çubuğu (fare ile yönetim)
  var bar = document.createElement('div');
  bar.id = 'bar';
  var menu = document.createElement('div');
  menu.id = 'barmenu';
  menu.hidden = true;
  var BTNS = [
    ['menu', '☰', 'Menü', function () { toggleMenu(); }],
    ['prev', '◀', 'Geri', function () { prev(); }],
    ['next', '▶', 'İleri', function () { next(); }],
    ['theme', '◐', 'Tema', function () { toggleTheme(); }],
    ['ek', 'Ek', 'Ek slaytlar', function () { toggleEk(); }],
    ['notes', '✎', 'Notlar', function () { toggleNotes(); }],
    ['pres', '▣', 'Konuşmacı', function () { openPresenter(); }],
    ['full', '⤢', 'Tam ekran', function () { toggleFull(); }],
    ['help', '?', 'Yardım', function () { var hp = $('#help'); hp.hidden = !hp.hidden; }]
  ];
  var bbtn = {};
  BTNS.forEach(function (b) {
    var e = document.createElement('button');
    e.type = 'button';
    e.className = 'bb bb-' + b[0];
    e.textContent = b[1];
    e.setAttribute('data-tip', b[2]);
    e.setAttribute('aria-label', b[2]);
    e.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
    e.addEventListener('click', function (ev) { ev.stopPropagation(); b[3](); syncBar(); });
    bar.appendChild(e);
    bbtn[b[0]] = e;
    if (b[0] === 'next') {
      var num = document.createElement('span');
      num.className = 'bnum';
      bar.insertBefore(num, e);
      bbtn.num = num;
    }
  });
  document.body.appendChild(menu);
  document.body.appendChild(bar);
  fit();

  function toggleEk() {
    skipEk = !skipEk;
    toast(skipEk ? 'Ekler atlanıyor' : 'Ekler gösteriliyor');
    pwUpdate();
  }
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(function () {});
  }
  function syncBar() {
    bbtn.num.textContent = (cur + 1) + ' / ' + N;
    bbtn.theme.classList.toggle('on', document.body.classList.contains('light'));
    bbtn.ek.classList.toggle('off', skipEk);
    bbtn.ek.setAttribute('data-tip', skipEk ? 'Ekleri atla' : 'Ekleri göster');
    bbtn.notes.classList.toggle('on', !$('#notes').hidden);
    bbtn.full.classList.toggle('on', !!document.fullscreenElement);
    bbtn.menu.classList.toggle('on', !menu.hidden);
  }
  function closeMenu() { menu.hidden = true; syncBar(); }
  function toggleMenu() {
    if (!menu.hidden) { closeMenu(); return; }
    var html = '<button type="button" class="mi mi-ov"><span>Genel bakış</span></button>';
    var last = null;
    slides.forEach(function (s, i) {
      var sec = s.getAttribute('data-sec');
      if (sec === last) {
        // Ekler açıkken bölümün içinde, ek rozetiyle görünür
        if (!skipEk && s.getAttribute('data-ek') === '1') {
          html += '<button type="button" class="mi sub ek' + (i === cur ? ' on' : '') + '" data-i="' + i + '"><span>' + s.getAttribute('data-title').replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span><em class="mek">Ek</em><b>' + (i + 1) + '</b></button>';
        }
        return;
      }
      last = sec;
      var on = false;
      for (var k = i; k < N && slides[k].getAttribute('data-sec') === sec; k++) if (k === cur) on = true;
      html += '<button type="button" class="mi' + (on ? ' on' : '') + (s.getAttribute('data-ek') === '1' ? ' ek' : '') + (s.getAttribute('data-bonus') === '1' ? ' bonus' : '') + '" data-i="' + i + '"><span>' + sec.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span><b>' + (i + 1) + '</b></button>';
    });
    menu.innerHTML = html;
    menu.hidden = false;
    syncBar();
  }
  menu.addEventListener('mousedown', function (e) { e.preventDefault(); });
  menu.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.mi') : null;
    if (!b) return;
    e.stopPropagation();
    closeMenu();
    if (b.classList.contains('mi-ov')) openOverview();
    else show(+b.getAttribute('data-i'));
    syncBar();
  });
  document.addEventListener('click', function (e) {
    if (!menu.hidden && !menu.contains(e.target) && !bar.contains(e.target)) closeMenu();
  });
  document.addEventListener('fullscreenchange', syncBar);

  // fare hareketsiz kalınca çubuk sönükleşir, sonra gizlenir
  var dimT = null, goneT = null;
  var pinned = /[?&]bar\b/.test(location.search);
  function wake() {
    bar.classList.remove('dim', 'gone');
    clearTimeout(dimT); clearTimeout(goneT);
    if (pinned) return;
    dimT = setTimeout(function () { if (!bar.matches(':hover') && menu.hidden) bar.classList.add('dim'); }, 1500);
    goneT = setTimeout(function () {
      if (!bar.matches(':hover') && menu.hidden) bar.classList.add('gone'); else wake();
    }, 3000);
  }
  document.addEventListener('mousemove', wake);
  document.addEventListener('mousedown', wake);
  wake();

  // ---------------------------------------------------------------- sözlük araması
  var gq = $('#gq');
  if (gq) {
    gq.addEventListener('input', function () {
      var q = gq.value.toLocaleLowerCase('tr').trim();
      $$('.gg').forEach(function (g) {
        var any = false;
        $$('.ge', g).forEach(function (e) {
          var ok = !q || e.textContent.toLocaleLowerCase('tr').indexOf(q) >= 0;
          e.hidden = !ok;
          if (ok) any = true;
        });
        g.hidden = !any;
      });
    });
  }

  // ---------------------------------------------------------------- ?check
  function key(k, opts) {
    document.dispatchEvent(new KeyboardEvent('keydown', Object.assign({ key: k, bubbles: true, cancelable: true }, opts || {})));
  }
  function selftest() {
    var r = {};
    try {
      show(0); key('ArrowRight'); key(' ');
      r.nav = cur === 2 && location.hash === '#3';
      key('ArrowLeft'); r.prev = cur === 1;
      key('End'); r.end = cur === N - 1;
      key('Home'); r.home = cur === 0;
      key('t'); r.theme = document.body.classList.contains('light'); key('t');
      key('n'); r.notes = !$('#notes').hidden && $('#notes').textContent.length > 20; key('n');
      key('o'); r.overview = $$('.th').length === N && !$('#overview').hidden; key('o'); r.overviewClosed = $('#overview').hidden;
      var ekIdx = slides.findIndex(function (s) { return s.getAttribute('data-ek') === '1'; });
      // varsayılan: ek slaytlar atlanır; E ile açınca yerlerinde görünür
      r.skipDefault = skipEk === true && bbtn.ek.classList.contains('off');
      show(ekIdx - 1); key('ArrowRight');
      r.skip = cur !== ekIdx && cur > ekIdx;
      show(ekIdx - 1); key('e'); key('ArrowRight');
      r.ekShown = cur === ekIdx && !skipEk;
      key('ArrowLeft'); r.ekBack = cur === ekIdx - 1;
      key('e');
      show(0);
      bbtn.menu.click();
      var mis = $$('.mi', menu);
      r.menu = !menu.hidden && mis.length >= 3 && mis[0].classList.contains('mi-ov');
      mis[2].click();
      r.menuGo = menu.hidden && cur === +mis[2].getAttribute('data-i');
      bbtn.next.click(); bbtn.prev.click(); r.barNav = cur === +mis[2].getAttribute('data-i');
      bbtn.ek.click(); r.barEk = !bbtn.ek.classList.contains('off') && !skipEk; bbtn.ek.click();
      bbtn.theme.click(); r.barTheme = bbtn.theme.classList.contains('on'); bbtn.theme.click();
      bbtn.notes.click(); r.barNotes = !$('#notes').hidden; bbtn.notes.click();
      bbtn.menu.click(); $$('.mi', menu)[0].click(); r.menuOv = !$('#overview').hidden; closeOverview();
      show(0); key('p');
      if (pw && pw.document.getElementById('fw')) { pw.document.getElementById('fw').click(); r.presFw = cur === 1; pw.document.getElementById('bk').click(); r.presBk = cur === 0; }
      r.hiddenAfter = bar.className;
      r.presenter = !!pw && !pw.closed && !!pw.document.getElementById('nt') && pw.document.getElementById('ti').textContent.length > 0;
      if (pw && !pw.closed) pw.close();
      var q = $('#gq');
      q.value = 'alpha'; q.dispatchEvent(new Event('input'));
      var vis = $$('.ge').filter(function (e) { return !e.hidden; }).length;
      r.search = vis > 0 && vis < $$('.ge').length;
      q.value = ''; q.dispatchEvent(new Event('input'));
      show(0);
    } catch (e) { errs.push('selftest: ' + e.message); }
    // parçalar: tüm düğmelere bas, kaydırıcıları uçlara getir
    $$('.widget').forEach(function (w) {
      try {
        $$('input[type=range]', w).forEach(function (rg) {
          [rg.min, rg.max, rg.value].forEach(function (v) { rg.value = v; rg.dispatchEvent(new Event('input')); });
        });
        $$('button,.ucard', w).forEach(function (b) { b.click(); });
        if (w.getAttribute('data-w') === 'urp') {
          var cs = $$('.ucard', w);
          var dt = new DataTransfer();
          cs[0].dispatchEvent(new DragEvent('dragstart', { dataTransfer: dt, bubbles: true }));
          cs[3].dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
        }
      } catch (e) { errs.push('selftest widget ' + w.getAttribute('data-w') + ': ' + e.message); }
    });
    // sıfırlama: her parçada düğme var, çalışıyor; slayta yeniden girince parça ilk hâline dönüyor
    r.resetBtn = true; r.resetWorks = true; r.reentryResets = true; r.roomKeeps = true;
    r.resetFail = [];
    function poke(w) {
      $$('input[type=range]', w).forEach(function (rg) { rg.value = rg.max; rg.dispatchEvent(new Event('input')); });
      $$('button', w).forEach(function (b) { if (!b.classList.contains('wreset')) b.click(); });
    }
    slides.forEach(function (s, idx) {
      var w = $('.widget', s);
      if (!w) return;
      var name = w.getAttribute('data-w');
      try {
        if (!$('.wreset', w)) { r.resetBtn = false; r.resetFail.push(name + ':btn'); return; }
        if (name === 'room') {
          poke(w);
          var kept = $('.rm-badge', slides[idx].querySelector('.main')).textContent;
          show(idx === 0 ? 1 : 0); show(idx);
          if ($('.rm-badge', slides[idx].querySelector('.main')).textContent !== kept) r.roomKeeps = false;
          $('.wreset', w).click();
          if ($$('.rm-badge', s).some(function (b) { return b.textContent !== '0'; }) || $$('.rm-badge', s).length !== $$('.main li', s).length) r.resetWorks = false;
          return;
        }
        var before = w.innerHTML;
        poke(w);
        $('.wreset', w).click();
        if (w.innerHTML !== before) { r.resetWorks = false; r.resetFail.push(name + ':reset'); }
        poke(w);
        show(idx === 0 ? 1 : 0); show(idx);
        if (w.innerHTML !== before) { r.reentryResets = false; r.resetFail.push(name + ':reentry'); }
      } catch (e) { errs.push('reset test ' + name + ': ' + e.message); }
    });
    show(0);
    return r;
  }
  // görseller: her manifest görseli DOM'da yüklü mü, flipbook'lar kare ilerletiyor mu
  function figTest(r, done) {
    var m = $('meta[name=jam-figs]');
    var ex = m ? m.content.split(',').map(Number) : [0, 0];
    var imgs = $$('#stage>.slide img');
    var stills = $$('#stage>.slide .fig img');
    var flips = $$('#stage>.slide .flip');
    r.figStills = stills.length;
    r.figFlips = flips.length;
    r.figCount = stills.length === ex[0] && flips.length === ex[1] && ex[0] + ex[1] > 0;
    r.figLoaded = imgs.every(function (i) { return i.complete && i.naturalWidth > 0; });
    r.figFail = imgs.filter(function (i) { return !(i.complete && i.naturalWidth > 0); }).map(function (i) { return i.alt; });
    r.flipLoaded = false;
    r.flipAdvance = false;
    r.flipFail = [];
    var pending = flips.length;
    function afterLoad() {
      r.flipLoaded = flips.length > 0 && r.flipFail.length === 0;
      var idxs = [];
      slides.forEach(function (s, i) { if ($('.flip', s)) idxs.push(i); });
      var okAll = idxs.length > 0;
      (function step(k) {
        if (k >= idxs.length) { r.flipAdvance = okAll; show(0); done(); return; }
        show(idxs[k]);
        setTimeout(function () {
          $$('.flip', slides[idxs[k]]).forEach(function (el) {
            if (Object.keys(el._seen || {}).length < 3) { okAll = false; r.flipFail.push('advance:' + slides[idxs[k]].getAttribute('data-title')); }
          });
          step(k + 1);
        }, 700);
      })(0);
    }
    if (!pending) { afterLoad(); return; }
    flips.forEach(function (el) {
      var u = (getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)$/) || [])[1];
      var im = new Image();
      var fin = function (ok) { if (!ok) r.flipFail.push('load:' + (el.getAttribute('aria-label') || '')); if (--pending === 0) afterLoad(); };
      im.onload = function () { fin(im.naturalWidth > 0); };
      im.onerror = function () { fin(false); };
      if (u) im.src = u; else fin(false);
    });
  }
  // harita: animasyon bitince 12 durak görünür, yol tamam, her durak doğru bölüm slaytına gider; "buradasın" şeritleri tutarlı
  function mapTest(r, done) {
    var idx = slides.findIndex(function (s) { return $('.widget[data-w="qmap"]', s); });
    r.mapNodes = false; r.mapDrawn = false; r.mapClick = false; r.mapFail = [];
    r.pmOk = true;
    // bonus: şeritsiz, menüde ayrı bölüm, planlanan süreye girmez
    var bonus = slides.filter(function (s) { return s.getAttribute('data-bonus') === '1'; });
    var planned = 0;
    slides.forEach(function (s) {
      if (s.getAttribute('data-bonus') === '1' || (skipEk && s.getAttribute('data-ek') === '1')) return;
      planned += parseFloat(s.getAttribute('data-dur')) || 0;
    });
    r.bonusCount = bonus.length;
    r.bonusNoStrip = bonus.length > 0 && bonus.every(function (s) { return !$('.pm', s); });
    r.bonusPlan = bonus.length > 0 && Math.abs(plan(0).total / 60 - planned) < 0.01;
    bbtn.menu.click();
    r.bonusMenu = !!$('.mi.bonus', menu);
    bbtn.menu.click();
    var gm = $('meta[name=jam-figs]');
    var gexp = gm ? +gm.content.split(',')[2] || 0 : 0;
    r.galleryImgs = $$('#stage>.slide .gc img').length;
    r.galleryOk = gexp > 0 && r.galleryImgs === gexp && $$('#stage>.slide .gc').length >= gexp;
    slides.forEach(function (s, i) {
      if (s.getAttribute('data-type') !== 'bölüm' || s.getAttribute('data-ek') === '1' || s.getAttribute('data-bonus') === '1') return;
      var items = $$('.pm i', s), c = $$('.pm i.c', s);
      var no = parseInt($('.bno', s).textContent, 10);
      if (items.length !== 12 || c.length !== 1 || +c[0].textContent !== no || $$('.pm i.d', s).length !== no - 1) { r.pmOk = false; r.mapFail.push('pm:' + (i + 1)); }
    });
    if (idx < 0) { done(); return; }
    show(idx);
    setTimeout(function () {
      var nodes = $$('.qn', slides[idx]);
      r.mapNodeCount = nodes.length;
      // headless sanal zamanda CSS saati ilerlemeyebilir: toplam süreyi zamanlamadan oku, sonra animasyonları bitir
      var anims = $('.qm', slides[idx]).getAnimations({ subtree: true }).filter(function (a) { return a.animationName === 'qpop' || a.animationName === 'qdraw'; });
      r.mapMs = Math.round(Math.max.apply(null, anims.map(function (a) { return a.effect.getComputedTiming().endTime; }).concat([0])));
      r.mapAnimOk = anims.length === nodes.length + 1 && r.mapMs >= 2500 && r.mapMs <= 3500;
      anims.forEach(function (a) { a.finish(); });
      r.mapNodes = nodes.length === 12 && nodes.every(function (n) { return getComputedStyle(n).opacity === '1'; });
      var dr = $('.qdraw', slides[idx]);
      r.mapDrawn = !!dr && parseFloat(getComputedStyle(dr).strokeDashoffset) === 0;
      var ok = nodes.length > 0;
      for (var k = 1; k <= nodes.length; k++) {
        var nd = $('.qn[data-n="' + k + '"]', slides[idx]);
        nd.click();
        var t = slides[cur];
        var c = $('.pm i.c', t);
        if (t.getAttribute('data-type') !== 'bölüm' || !c || +c.textContent !== k) { ok = false; r.mapFail.push('click:' + k); }
        show(idx);
      }
      r.mapClick = ok;
      show(0);
      done();
    }, 3600);
  }
  // yaşam döngüsü: Play → Awake/OnEnable/Start birer kez, Update sayacı artar; Stop → OnDisable yanar, sayaç durur
  function lcTest(r, done) {
    var idx = slides.findIndex(function (s) { return $('.widget[data-w="lifecycle"]', s); });
    r.lcTips = false; r.lcStartOnce = false; r.lcLoop = false; r.lcStop = false; r.lcRestart = false; r.lcManualStops = false; r.lcLeaveStops = false;
    if (idx < 0) { done(); return; }
    show(idx);
    var w = $('.widget[data-w="lifecycle"]', slides[idx]);
    var play = $('.lcp[data-tip="Play"]', w), stop = $('.lcp[data-tip="Stop"]', w);
    r.lcTips = !!play && !!stop;
    if (!r.lcTips) { done(); return; }
    function cnt(n) {
      var row = $$('.step', w)[n];
      var t = $('.cnt', row).textContent;
      return t ? parseInt(t.slice(1), 10) : (row.classList.contains('act') || row.classList.contains('done') ? 1 : 0);
    }
    play.click();
    setTimeout(function () {
      var a = cnt(4);
      r.lcStartOnce = cnt(0) === 1 && cnt(1) === 1 && cnt(2) === 1 && cnt(3) >= 1;
      setTimeout(function () {
        var b = cnt(4);
        r.lcLoop = b > a && cnt(0) === 1 && cnt(2) === 1 && $$('.step.act', w).length === 1;
        stop.click();
        var at = cnt(4);
        r.lcStop = $$('.step', w)[6].classList.contains('act') && !play.classList.contains('on');
        setTimeout(function () {
          r.lcStop = r.lcStop && cnt(4) === at && $$('.step', w)[6].classList.contains('act');
          play.click();
          r.lcRestart = $$('.step', w)[0].classList.contains('act') && cnt(4) === 0 && cnt(6) === 0;
          setTimeout(function () {
            var c = cnt(4);
            $$('.lc-btns .btn', w)[0].click();
            setTimeout(function () {
              r.lcManualStops = !play.classList.contains('on');
              play.click();
              show(0);
              setTimeout(function () {
                var frozen = cnt(4);
                r.lcLeaveStops = !play.classList.contains('on');
                setTimeout(function () {
                  r.lcLeaveStops = r.lcLeaveStops && cnt(4) === frozen;
                  show(idx);
                  var w2 = $('.widget[data-w="lifecycle"]', slides[idx]);
                  r.lcLeaveStops = r.lcLeaveStops && !$('.lcp.on', w2) && $$('.step.act,.step.done', w2).length === 0;
                  show(0);
                  done();
                }, 1000);
              }, 1500);
            }, 1500);
          }, 2000);
        }, 1200);
      }, 1400);
    }, 3000);
  }
  function runCheck() {
    var self = selftest();
    figTest(self, function () { mapTest(self, function () { lcTest(self, function () { setTimeout(function () { finishCheck(self); }, 2500); }); }); });
  }
  function finishCheck(self) {
    var rep = { size: innerWidth + 'x' + innerHeight, scale: +scale.toFixed(3), slides: N, overflow: [], shrunk: [], widgetOverflow: [], minFs: 1, barClassAfter2_5s: bar.className, selftest: self, errors: errs.slice() };
    slides.forEach(function (s, i) {
      if (s.classList.contains('t-sozluk')) return;
      var fs = parseFloat(s.getAttribute('data-fs') || '1');
      if (fs < rep.minFs) rep.minFs = fs;
      if (fs < 0.8) rep.shrunk.push((i + 1) + ':' + fs + ':' + s.getAttribute('data-title'));
      if (textOverflow(s)) rep.overflow.push((i + 1) + ':' + s.getAttribute('data-title'));
      var w = $('.widget', s);
      if (w) {
        var wr = w.getBoundingClientRect();
        var tol = 2 * scale;
        var bad = $$('*', w).filter(function (e) {
          var r = e.getBoundingClientRect();
          if (!r.width && !r.height) return false;
          return r.right > wr.right + tol || r.bottom > wr.bottom + tol || r.left < wr.left - tol || r.top < wr.top - tol;
        });
        if (w.scrollHeight > w.clientHeight + 1 || w.scrollWidth > w.clientWidth + 1 || bad.length) {
          rep.widgetOverflow.push((i + 1) + ':' + s.getAttribute('data-title') + ' (' + (bad[0] ? bad[0].className || bad[0].tagName : 'scroll') + ')');
        }
      }
    });
    // son satırda yalnız kalan terim kartı
    rep.orphans = 0;
    rep.footerOverlap = 0;
    slides.forEach(function (s) {
      var t = $('.terms', s);
      if (!t) return;
      var cs = $$('.term', t);
      if (cs.length < 2 || getComputedStyle(t).flexDirection !== 'row') return;
      var tops = cs.map(function (c) { return c.offsetTop; });
      var last = tops[tops.length - 1];
      if (tops.filter(function (x) { return x === last; }).length === 1 && last !== tops[0]) rep.orphans++;
    });
    // kontrol çubuğu ile alt şerit çakışması (şeridin metin/ilerleme öğeleri)
    var br = bar.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    rep.barRight = Math.round(br.right);
    rep.barInside = br.right <= vw + 0.5 && br.left >= -0.5 && $$('.bb', bar).every(function (b) { var q = b.getBoundingClientRect(); return q.right <= vw + 0.5 && q.left >= -0.5; });
    $$('.fsec,.bar,.fnum', slides[0]).forEach(function () {});
    slides.forEach(function (s) {
      $$('.fsec,.bar,.fnum', s).forEach(function (e) {
        var r = e.getBoundingClientRect();
        if (r.width && r.right > br.left + 1 && r.left < br.right - 1 && r.bottom > br.top && r.top < br.bottom) rep.footerOverlap++;
      });
    });
    rep.errors = errs.slice();
    var pre = document.createElement('pre');
    pre.id = 'jam-check';
    pre.textContent = JSON.stringify(rep, null, 1);
    $$('style,script').forEach(function (x) { x.remove(); });
    document.body.innerHTML = '';
    document.body.appendChild(pre);
    document.title = 'check-done';
  }

  // ekran görüntüsü denemeleri için: ?click=ad:Düğme yazısı|Düğme yazısı
  var mc = location.search.match(/[?&]click=([^&]+)/);
  if (mc) {
    // slayt açıldıktan sonra tıklanır (oynatma yalnız görünen slaytta sürer)
    setTimeout(function () {
      var parts = decodeURIComponent(mc[1]).split(':');
      var wd = $('.widget[data-w="' + parts[0] + '"]');
      if (wd) parts[1].split('|').forEach(function (t) {
        $$('button', wd).filter(function (b) { return b.textContent === t; }).forEach(function (b) { b.click(); });
      });
    }, 0);
  }

  // ---------------------------------------------------------------- başlat
  fit();
  fromHash();
  booted = true;
  if (/[?&]menu\b/.test(location.search)) toggleMenu();
  try { autofit(); } catch (e) { errs.push('autofit: ' + e.message); }
  window.addEventListener('load', function () {
    try { autofit(); } catch (e) { errs.push('autofit: ' + e.message); }
    if (isCheck) setTimeout(runCheck, 50);
  });
})();
