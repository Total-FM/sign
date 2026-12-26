import { api, busy, h, icon, svg } from './ui.js?v=803910c6';

/* نماذج جاهزة تُعبّأ في النظام مباشرة */
export const READY = [{ id: 'advance', title: 'سلفة تُخصم من الراتب', party: 'staff', kind: 'loan', text: 'تُحسب الأقساط تلقائيًا' }];
// مكان توقيع الموظف وتاريخه في النموذج، نسبةً إلى صفحة A4
const W = 595.3, H = 841.9, at = (type, x, y, w, hh) => ({ type, p: 0, x: x / W, y: y / H, w: w / W, h: hh / H });
const FIELDS = [at('sign', 318, 622, 175, 62), at('date', 389, 600, 110, 19)];

const ONE = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const TEN = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'], HUN = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];
const below = n => { const u = n % 100, o = []; if (n >= 100) o.push(HUN[Math.floor(n / 100)]); if (u >= 20) { if (u % 10) o.push(ONE[u % 10]); o.push(TEN[Math.floor(u / 10)]); } else if (u) o.push(ONE[u]); return o.join(' و'); };
// المبلغ كتابةً، لأعداد الريالات الصحيحة تحت المليون
export function words(n) {
  if (n === 1) return 'ريال سعودي واحد فقط لا غير'; if (n === 2) return 'ريالان سعوديان فقط لا غير';
  const k = Math.floor(n / 1000), r = n % 1000, u = n % 100, o = [];
  if (k === 1) o.push('ألف'); else if (k === 2) o.push(r ? 'ألفان' : 'ألفا'); else if (k) { const x = k % 100, b = below(k); o.push(x >= 3 && x <= 10 ? b + ' آلاف' : x > 10 ? b + (r ? ' ألفًا' : ' ألف') : (x ? b : b.replace(/ان$/, 'ا')) + ' ألف'); }
  if (r) o.push(r === 200 ? 'مئتا' : below(r));
  return `${o.join(' و')} ${u >= 3 && u <= 10 ? 'ريالات سعودية' : u > 10 ? 'ريالًا سعوديًا' : 'ريال سعودي'} فقط لا غير`;
}
// الأقساط بالريال الصحيح، والقسط الأخير يأخذ الفرق
export function plan(amount, { inst, count }) {
  if (!amount) return null;
  if (inst) { if (inst > amount) return null; count = Math.ceil(amount / inst); }
  else if (count) { if (count > amount) return null; inst = Math.ceil(amount / count); if (amount - inst * (count - 1) <= 0) inst = Math.floor(amount / count); }
  else return null;
  return count > 120 ? null : { inst, count, final: amount - inst * (count - 1) };
}
export const ibanOk = s => /^SA\d{22}$/.test(s) && [...(s.slice(4) + '2810' + s.slice(2, 4))].reduce((a, c) => (a * 10 + +c) % 97, 0) === 1;
const lat = s => String(s).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), int = s => { const t = lat(s).replace(/[,٬\s]/g, ''); return /^\d{1,6}$/.test(t) ? +t : 0; }, fmt = n => n.toLocaleString('en-US'), sar = n => fmt(n) + ' ريال';
const month = i => { const [y, m] = i.split('-').map(Number); return new Intl.DateTimeFormat('ar-EG-u-nu-latn-ca-gregory', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, 1)); };
const add = (i, n) => { const [y, m] = i.split('-').map(Number), d = new Date(Date.UTC(y, m - 1 + n, 1)); return d.toISOString().slice(0, 7); };
const nm = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`;

let lib;
const engine = async () => { try { return await (lib ||= (async () => { const q = new URL(import.meta.url).search, get = async p => { const r = await fetch(p + q); if (!r.ok) throw 0; return new Uint8Array(await r.arrayBuffer()); }; const [m, blank, regular, bold] = await Promise.all([import('./lib/forms.js' + q), get('forms/advance.pdf'), get('fonts/Tajawal-Regular.ttf'), get('fonts/Tajawal-Bold.ttf')]); return v => m.fillAdvance(blank, { regular, bold }, v); })()); } catch { lib = null; throw new Error('تعذّر تحميل النموذج. تأكد من الاتصال وحاول مرة أخرى'); } };

export function advance({ frame, go, people, created }) {
  engine().catch(() => {}); const now = new Date(Date.now() + 108e5).toISOString().slice(0, 10), I = {};
  const inp = (k, l, o = {}, note) => { I[k] = h('input', { type: 'text', id: 'a-' + k, maxlength: '80', autocomplete: 'off', ...o }); return h('label.f', {}, l, I[k], note && h('small', {}, note)); };
  const numb = { inputmode: 'numeric', dir: 'ltr', maxlength: '9' }, opt = l => l + ' (اختياري)';
  I.first = h('select', { id: 'a-first' }, Array.from({ length: 13 }, (_, i) => add(now.slice(0, 7), i)).map(m => h('option', { value: m }, month(m))));
  const dl = h('datalist', { id: 'a-cl' }, people.map(p => h('option', { value: p.name }))), wd = h('p.hint'), sum = h('.plan', { role: 'status' }), err = h('p.err', { role: 'alert' }); let by = 'count', pl = null;
  const calc = () => {
    const a = int(I.amount.value); wd.textContent = a ? words(a) : ''; const x = int(I[by].value); pl = plan(a, { [by]: x }); const o = by === 'inst' ? 'count' : 'inst';
    if (x || !I[by].value) I[o].value = pl ? fmt(pl[o]) : '';
    sum.hidden = !pl; if (pl) sum.replaceChildren(svg('check'), h('span', {}, h('strong', {}, pl.count === 1 ? `يُخصم ${sar(pl.inst)} دفعة واحدة` : `${nm(pl.count, '', 'قسطان', 'أقساط', 'قسطًا')}، القسط ${sar(pl.inst)}`), h('small', {}, pl.count === 1 ? `من راتب ${month(I.first.value)}` : `من ${month(I.first.value)} إلى ${month(add(I.first.value, pl.count - 1))}` + (pl.final !== pl.inst ? `، والقسط الأخير ${sar(pl.final)}` : ''))));
  };
  const b = h('button.btn', { type: 'submit' }, 'التالي: أماكن التوقيع'), bad = (k, m) => { I[k].focus(); throw new Error(m); };
  const f = h('form.form.wide-f', { novalidate: true, oninput: () => { err.textContent = ''; }, onsubmit: e => { e.preventDefault(); busy(b, async () => { err.textContent = ''; try {
      const v = k => I[k].value.trim(), a = int(v('amount')), iban = lat(v('iban')).replace(/\s/g, '').toUpperCase(), phone = lat(v('phone')).replace(/[^\d+]/g, '');
      if (!v('name')) bad('name', 'اكتب اسم الموظف'); if (!a) bad('amount', 'اكتب مبلغ السلفة بالريال، بدون هللات'); if (v('salary') && !int(v('salary'))) bad('salary', 'اكتب الراتب بالأرقام فقط'); if (!pl) bad(by, 'اكتب عدد الأقساط أو القسط الشهري، ولا يزيد على مبلغ السلفة'); if (iban && !ibanOk(iban)) bad('iban', 'رقم الآيبان غير صحيح. يبدأ بـ SA وبعده 22 رقمًا');
      const u = await (await engine())({ name: v('name'), id: lat(v('id')), job: v('job'), site: v('site'), phone, salary: v('salary') && sar(int(v('salary'))), amount: sar(a), words: words(a), date: v('date').split('-').reverse().join('/'), bank: v('bank'), ref: lat(v('ref')), iban: iban.replace(/(.{4})(?=.)/g, '$1 '), inst: sar(pl.inst), count: String(pl.count), first: month(v('first')), last: month(add(v('first'), pl.count - 1)), final: sar(pl.final), total: sar(a) });
      const r = await api('POST', 'docs?' + new URLSearchParams({ title: 'نموذج تحويل سلفة', client: v('name'), phone, kind: 'loan', party: 'staff' }), u); await api('PUT', `docs/${r.id}/fields`, { fields: FIELDS }).catch(() => {}); created(); go('e-' + r.id);
    } catch (x) { err.textContent = x.message; } }); } },
    h('h2', {}, 'الموظف'), inp('name', 'اسم الموظف', { list: 'a-cl', oninput: () => { const p = people.find(p => p.name === I.name.value); if (p?.phone && !I.phone.value) I.phone.value = p.phone; } }), dl,
    h('.two', {}, inp('id', opt('رقم الهوية أو الإقامة'), { ...numb, maxlength: '12' }), inp('phone', opt('الجوال'), { type: 'tel', dir: 'ltr', placeholder: '05xxxxxxxx', maxlength: '16' }), inp('job', opt('المسمى الوظيفي')), inp('site', opt('موقع العمل')), inp('salary', opt('الراتب الشهري'), numb)),
    h('h2', {}, 'السلفة وخطة الخصم'), inp('amount', 'مبلغ السلفة بالريال', { ...numb, oninput: calc }), wd,
    h('.two', {}, inp('count', 'عدد الأقساط', { ...numb, maxlength: '3', oninput: () => { by = 'count'; calc(); } }), inp('inst', 'أو القسط الشهري', { ...numb, oninput: () => { by = 'inst'; calc(); } }), h('label.f', {}, 'أول شهر للخصم', I.first)), sum,
    h('h2', {}, 'التحويل البنكي'), h('.two', {}, inp('date', 'تاريخ التحويل', { type: 'date', value: now }), inp('bank', opt('البنك'))), inp('iban', opt('رقم الآيبان'), { dir: 'ltr', maxlength: '34', placeholder: 'SA' }), inp('ref', opt('رقم عملية التحويل'), { dir: 'ltr', maxlength: '40' }), h('p.hint', {}, 'الخانة التي تتركها تبقى فارغة في النموذج.'), err, b);
  I.first.addEventListener('change', calc); sum.hidden = true;
  frame('templates', h('main.mid', {}, h('.nav', {}, icon('back', 'القوالب', () => go('templates'), '.round'), h('strong', {}, READY[0].title), h('span.sp')), h('.card.pad-c.fm', {}, f)));
}
