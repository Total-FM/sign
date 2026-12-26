// هيكل الصفحة أثناء الفتح: يُرسم فورًا قبل تحميل النظام، وبنفس توزيع الصفحة التي ستظهر
(function () {
  var b = function (w, h, c, s) { return '<i class="ks ' + (c || '') + '" style="width:' + (typeof w === 'number' ? w + 'px' : w) + ';height:' + h + 'px;' + (s || '') + '"></i>'; };
  var rep = function (n, f) { var o = ''; for (var i = 0; i < n; i++) o += typeof f === 'function' ? f(i) : f; return o; };
  var W = ['72%', '54%', '64%', '48%', '60%', '70%'], two = function (i) { return '<span class="kt">' + b(W[i % 6], 11) + b(W[(i + 3) % 6], 8, 'l') + '</span>'; };
  var row = function (end, sq) { return function (i) { return '<div class="kr">' + b(34, 34, sq ? 'q' : 'o') + two(i) + (end ? b(end, end > 40 ? 24 : 9, end > 40 ? 'p' : 'l') : '') + '</div>'; }; };
  var logo = '<img src="logo-color.svg" alt="">', head = function (w) { return '<div class="head"><div class="kt">' + b(w, 20) + b(w * 1.5, 9, 'l') + '</div></div>'; };
  var nav = '<div class="nav">' + b(40, 40, 'o') + b(110, 12) + b(40, 40, 'o') + '</div>', h2 = function (w) { return b(w, 11, '', 'margin:6px 4px 12px'); };
  var paper = function (n) { return '<div class="kp"><div class="between">' + b('46%', 14) + b('20%', 14) + '</div>' + b('100%', 4) + rep(n, function (i) { return b(['94%', '100%', '88%', '97%', '62%'][i % 5], 7, 'l', i % 5 === 4 ? 'margin-bottom:14px' : ''); }) + '<div class="between">' + b('38%', 46, 'q') + b('38%', 46, 'q') + '</div></div>'; };
  var field = function (i) { return '<span class="kt">' + b(['28%', '36%', '24%'][i % 3], 10) + b('100%', 44, 'q') + '</span>'; };
  function frame(main) {
    return '<div class="bar"></div><div class="shell"><aside class="side">' + logo + b('100%', 40, 'q') + b('100%', 38, 'q l') + '<nav>' + rep(6, function (i) { return '<div class="kr s">' + b(19, 19, 'q') + b(W[i], 10) + '</div>'; }) + '</nav></aside><div class="page"><header class="app">' + logo + '<span class="m">' + b(40, 40, 'o') + '</span>' + b(40, 40, 'o') + '<span class="m">' + b(40, 40, 'o') + '</span></header>' + main + '</div>' +
      '<div class="tabbar">' + rep(5, function (i) { return i === 2 ? b(46, 46, 'q', 'justify-self:center') : '<div class="kn">' + b(22, 22, 'q') + b(38, 7, 'l') + '</div>'; }) + '</div></div>';
  }
  var V = {
    home: function () {
      return frame('<main>' + head(120) + '<div class="cols"><div><div class="kh heroc"><div class="between"><span class="kt" style="flex:none">' + b(92, 9) + b(56, 28) + '</span>' + b(74, 22, 'p') + '</div><div class="bars">' + rep(13, function (i) { return '<span class="bk">' + b('56%', [26, 44, 34, 60, 40, 72, 52, 34, 66, 48, 80, 58, 70][i], 'z') + '</span>'; }) + '</div><div class="between">' + b(130, 26, 'p') + b(70, 9) + '</div></div><div class="mets">' + rep(4, function (i) { return '<div class="met">' + b(W[i], 9, 'l', 'margin:5px 0 10px') + b(44, 20) + b(W[i + 1], 8, 'l', 'margin:10px 0 4px') + '</div>'; }) + '</div></div>' +
        '<div><section class="o1">' + h2(110) + '<div class="card">' + rep(3, row(64, 1)) + '</div></section><section class="o5">' + h2(84) + '<div class="card">' + rep(4, row(36)) + '</div></section></div></div></main>');
    },
    list: function () { return frame('<main>' + head(110) + '<div class="filters">' + b('100%', 42, 'p') + b(42, 42, 'o') + '</div><div class="kc">' + b(58, 34, 'p') + b(104, 34, 'p') + b(118, 34, 'p') + b(92, 34, 'p') + '</div><div class="card">' + rep(8, row(72)) + '</div></main>'); },
    cards: function () { return frame('<main>' + head(96) + h2(120) + '<div class="cards">' + rep(3, function (i) { return '<div class="card kq"><div class="kr">' + b(56, 68, 'q') + two(i) + '</div>' + b(112, 32, 'p') + '</div>'; }) + '</div></main>'); },
    form: function () { return frame('<main class="mid">' + nav + '<div class="card pad-c"><div class="form wide-f">' + b(90, 12) + rep(6, field) + b('100%', 44, 'q d') + '</div></div></main>'); },
    doc: function () { return frame('<main>' + nav + '<div class="dcols"><div><div class="card sum">' + b(84, 24, 'p') + b('78%', 17, '', 'margin-top:8px') + b('52%', 9, 'l', 'margin-top:8px') + '<div class="path">' + rep(4, '<li>' + b(22, 22, 'o') + b(40, 8, 'l', 'margin-top:9px') + '</li>') + '</div>' + b('100%', 44, 'q d') + '<div class="quick">' + rep(4, '<div class="kn">' + b(40, 40, 'o') + b(44, 7, 'l') + '</div>') + '</div></div></div><div><section class="prev">' + h2(130) + '<div class="card pv"><div class="doc mini">' + paper(15) + '</div></div></section></div></div></main>'); },
    sign: function (edit) {
      return '<div class="bar"></div>' + (edit ? '<div class="etop">' + b(40, 40, 'o') + '<span class="kt">' + b(150, 12) + b(90, 8, 'l') + '</span></div>' : '<div class="top"><div>' + logo + b(36, 36, 'o') + '</div></div>') +
        '<div class="intro"><span class="kt" style="padding:4px 0">' + b('68%', 16) + b('44%', 9, 'l') + '</span></div><div class="doc">' + paper(20) + '</div><div class="dock"><div>' + (edit ? '<div class="kc">' + rep(4, b(104, 36, 'p')) + '</div>' : '<div class="between">' + b(118, 24, 'p') + b(92, 10) + '</div>') + '<div class="rowb">' + b('100%', 44, 'q d') + b(110, 44, 'q') + '</div></div></div>';
    },
    verify: function () { return '<div class="bar"></div><div class="top"><div>' + logo + b(90, 10) + '</div></div><div class="hero">' + b(60, 60, 'q', 'margin-bottom:6px') + b(210, 18) + b(250, 10, 'l') + '</div><div class="narrow"><div class="ticket" style="padding:8px 16px 16px">' + rep(5, function (i) { return '<div class="between" style="padding:12px 0">' + b(74, 9, 'l') + b(W[i], 10, '', 'max-width:52%') + '</div>'; }) + '</div></div>'; },
    login: function () { return '<div class="gate"><div class="gate-b">' + logo + b(250, 18) + '</div><div class="gate-f">' + b(110, 14) + field(1) + b('100%', 44, 'q d') + '</div></div>'; }
  };
  V.edit = function () { return V.sign(true); };
  function kind(x) {
    if (/^s-/.test(x)) return 'sign'; if (/^v(-|$)/.test(x)) return 'verify';
    var k = x.split('-')[0]; return { docs: 'list', clients: 'list', templates: 'cards', new: 'form', form: 'form', setup: 'form', d: 'doc', b: 'doc', e: 'edit' }[k] || 'home';
  }
  // يعيد رسم الهيكل فقط إذا تغيّر الشكل، حتى لا يومض بين التحميل الأول وجلب البيانات
  window.skeleton = function (force) {
    var app = document.getElementById('app'), k = force || kind(location.hash.slice(1)), old = app.firstElementChild;
    if (old && old.dataset.k === k) return;
    app.innerHTML = '<div class="sko" data-k="' + k + '" role="status" aria-label="جارٍ الفتح"><div aria-hidden="true">' + V[k]() + '</div><p class="slow">الاتصال بطيء، وما زلنا نحاول…</p></div>';
  };
  var x = location.hash.slice(1), tok = null; try { tok = localStorage.getItem('esign.token'); } catch (e) { /* تخزين غير متاح */ }
  window.skeleton(!/^(s-|v(-|$))/.test(x) && !tok && (window.ESIGN || {}).api ? 'login' : null);
})();
