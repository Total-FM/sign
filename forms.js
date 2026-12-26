import { api, busy, h, icon, svg } from './ui.js?v=1fd73e1e';

/* نماذج جاهزة تُعبّأ في النظام مباشرة */
export const READY = [{ id: 'advance', title: 'سلفة تُخصم من الراتب', party: 'staff', kind: 'loan', text: 'تُحسب الأقساط تلقائيًا' }, { id: 'entry', title: 'تصريح دخول وحدة', party: 'owner', kind: 'entry', text: 'لإيقاف مشكلة تؤثر في المبنى' }];
// مكان توقيع الموظف وتاريخه في النموذج، نسبةً إلى صفحة A4
const W = 595.3, H = 841.9, at = (type, x, y, w, hh) => ({ type, p: 0, x: x / W, y: y / H, w: w / W, h: hh / H });
const FIELDS = { advance: [at('sign', 318, 622, 175, 62), at('date', 389, 600, 110, 19)], entry: [at('sign', 318, 696, 172, 56), at('date', 389, 675, 110, 19)] };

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

const lib = {};
const engine = async id => { try { return await (lib[id] ||= (async () => { const q = new URL(import.meta.url).search, get = async p => { const r = await fetch(p + q); if (!r.ok) throw 0; return new Uint8Array(await r.arrayBuffer()); }; const [m, blank, regular, bold] = await Promise.all([import('./lib/forms.js' + q), get(`forms/${id}.pdf`), get('fonts/Tajawal-Regular.ttf'), get('fonts/Tajawal-Bold.ttf')]); return v => m.fillers[id](blank, { regular, bold }, v); })()); } catch { lib[id] = null; throw new Error('تعذّر تحميل النموذج. تأكد من الاتصال وحاول مرة أخرى'); } };
const today = () => new Date(Date.now() + 108e5).toISOString().slice(0, 10), opt = l => l + ' (اختياري)', phoneOf = s => lat(s).replace(/[^\d+]/g, '');
// خانات النموذج المشتركة: نص، وقائمة اختيار، واسم مسجّل سابقًا يجلب جواله
const fields = people => {
  const I = {}, inp = (k, l, o = {}, note) => { I[k] = h('input', { type: 'text', id: 'a-' + k, maxlength: '80', autocomplete: 'off', ...o }); return h('label.f', {}, l, I[k], note && h('small', {}, note)); };
  const sel = (k, l, L, on) => { I[k] = h('select', { id: 'a-' + k, onchange: on }, L.map(([v, t]) => h('option', { value: v }, t))); return h('label.f', {}, l, I[k]); };
  const dl = h('datalist', { id: 'a-cl' }, people.map(p => h('option', { value: p.name }))), who = l => inp('name', l, { list: 'a-cl', oninput: () => { const p = people.find(p => p.name === I.name.value); if (p?.phone && !I.phone.value) I.phone.value = p.phone; } });
  return { I, inp, sel, dl, who, v: k => I[k].value.trim(), bad: (k, m) => { I[k].focus(); throw new Error(m); } };
};
// ينشئ الملف في الجهاز، ثم يرفعه مستندًا جديدًا بأماكن التوقيع
async function make(id, title, data, { created, go }) {
  const R = READY.find(r => r.id === id), u = await (await engine(id))(data), r = await api('POST', 'docs?' + new URLSearchParams({ title, client: data.name, phone: data.phone, kind: R.kind, party: R.party }), u);
  await api('PUT', `docs/${r.id}/fields`, { fields: FIELDS[id] }).catch(() => {}); created(); go('e-' + r.id);
}
const page = (id, form, { frame, go }) => frame('templates', h('main.mid', {}, h('.nav', {}, icon('back', 'القوالب', () => go('templates'), '.round'), h('strong', {}, READY.find(r => r.id === id).title), h('span.sp')), h('.card.pad-c.fm', {}, form)));
const formOf = (submit, ...kids) => { const err = h('p.err', { role: 'alert' }), b = h('button.btn', { type: 'submit' }, 'التالي: أماكن التوقيع'); return h('form.form.wide-f', { novalidate: true, oninput: () => { err.textContent = ''; }, onsubmit: e => { e.preventDefault(); busy(b, async () => { err.textContent = ''; try { await submit(); } catch (x) { err.textContent = x.message; } }); } }, ...kids, err, b); };

/* ---------- سلفة الموظف ---------- */
function advance(x) {
  const { I, inp, dl, who, v, bad } = fields(x.people), now = today(), numb = { inputmode: 'numeric', dir: 'ltr', maxlength: '9' };
  I.first = h('select', { id: 'a-first' }, Array.from({ length: 13 }, (_, i) => add(now.slice(0, 7), i)).map(m => h('option', { value: m }, month(m))));
  const wd = h('p.hint'), sum = h('.plan', { role: 'status' }); let by = 'count', pl = null;
  const calc = () => {
    const a = int(I.amount.value); wd.textContent = a ? words(a) : ''; const x = int(I[by].value); pl = plan(a, { [by]: x }); const o = by === 'inst' ? 'count' : 'inst';
    if (x || !I[by].value) I[o].value = pl ? fmt(pl[o]) : '';
    sum.hidden = !pl; if (pl) sum.replaceChildren(svg('check'), h('span', {}, h('strong', {}, pl.count === 1 ? `يُخصم ${sar(pl.inst)} دفعة واحدة` : `${nm(pl.count, '', 'قسطان', 'أقساط', 'قسطًا')}، القسط ${sar(pl.inst)}`), h('small', {}, pl.count === 1 ? `من راتب ${month(I.first.value)}` : `من ${month(I.first.value)} إلى ${month(add(I.first.value, pl.count - 1))}` + (pl.final !== pl.inst ? `، والقسط الأخير ${sar(pl.final)}` : ''))));
  };
  const f = formOf(async () => {
    const a = int(v('amount')), iban = lat(v('iban')).replace(/\s/g, '').toUpperCase();
    if (!v('name')) bad('name', 'اكتب اسم الموظف'); if (!a) bad('amount', 'اكتب مبلغ السلفة بالريال، بدون هللات'); if (v('salary') && !int(v('salary'))) bad('salary', 'اكتب الراتب بالأرقام فقط'); if (!pl) bad(by, 'اكتب عدد الأقساط أو القسط الشهري، ولا يزيد على مبلغ السلفة'); if (iban && !ibanOk(iban)) bad('iban', 'رقم الآيبان غير صحيح. يبدأ بـ SA وبعده 22 رقمًا');
    await make('advance', 'نموذج تحويل سلفة', { name: v('name'), id: lat(v('id')), job: v('job'), site: v('site'), phone: phoneOf(v('phone')), salary: v('salary') && sar(int(v('salary'))), amount: sar(a), words: words(a), date: v('date').split('-').reverse().join('/'), bank: v('bank'), ref: lat(v('ref')), iban: iban.replace(/(.{4})(?=.)/g, '$1 '), inst: sar(pl.inst), count: String(pl.count), first: month(v('first')), last: month(add(v('first'), pl.count - 1)), final: sar(pl.final), total: sar(a) }, x);
  },
    h('h2', {}, 'الموظف'), who('اسم الموظف'), dl,
    h('.two', {}, inp('id', opt('رقم الهوية أو الإقامة'), { ...numb, maxlength: '12' }), inp('phone', opt('الجوال'), { type: 'tel', dir: 'ltr', placeholder: '05xxxxxxxx', maxlength: '16' }), inp('job', opt('المسمى الوظيفي')), inp('site', opt('موقع العمل')), inp('salary', opt('الراتب الشهري'), numb)),
    h('h2', {}, 'السلفة وخطة الخصم'), inp('amount', 'مبلغ السلفة بالريال', { ...numb, oninput: calc }), wd,
    h('.two', {}, inp('count', 'عدد الأقساط', { ...numb, maxlength: '3', oninput: () => { by = 'count'; calc(); } }), inp('inst', 'أو القسط الشهري', { ...numb, oninput: () => { by = 'inst'; calc(); } }), h('label.f', {}, 'أول شهر للخصم', I.first)), sum,
    h('h2', {}, 'التحويل البنكي'), h('.two', {}, inp('date', 'تاريخ التحويل', { type: 'date', value: now }), inp('bank', opt('البنك'))), inp('iban', opt('رقم الآيبان'), { dir: 'ltr', maxlength: '34', placeholder: 'SA' }), inp('ref', opt('رقم عملية التحويل'), { dir: 'ltr', maxlength: '40' }), h('p.hint', {}, 'الخانة التي تتركها تبقى فارغة في النموذج.'));
  I.first.addEventListener('change', calc); sum.hidden = true;
  page('advance', f, x);
}

/* ---------- تصريح دخول وحدة ---------- */
function entry(x) {
  const { I, inp, sel, dl, who, v, bad } = fields(x.people), sw = (el, f) => { el.hidden = !f; }, long = { maxlength: '90' };
  const tenant = inp('tenant', 'اسم المستأجر وجواله', { maxlength: '50' }), other = inp('other', 'اكتب نوع المشكلة', { maxlength: '24' }), where = inp('where', 'مكان التكسير والمساحة التقريبية', { maxlength: '40' }), rep = inp('rep', 'اسم من ينوب عن المالك وجواله', { maxlength: '60' });
  for (const e of [tenant, other, where, rep]) e.hidden = true;
  const f = formOf(async () => {
    const need = (k, m) => v(k) || bad(k, m); need('name', 'اكتب اسم المالك'); need('bld', 'اكتب اسم المبنى'); need('unit', 'اكتب رقم الوحدة والدور'); need('kind', 'اختر نوع المشكلة'); if (v('kind') === 'other') need('other', 'اكتب نوع المشكلة'); need('desc', 'اكتب وصف المشكلة'); need('work', 'اكتب العمل المطلوب'); need('brk', 'حدّد هل يلزم تكسير في الموقع'); if (v('brk') === 'yes') need('where', 'اكتب مكان التكسير والمساحة التقريبية'); need('day', 'حدّد يوم الدخول'); need('dur', 'اكتب المدة المتوقعة'); need('how', 'اختر طريقة الدخول التي اتفقت عليها مع المالك'); if (v('how') === 'rep') need('rep', 'اكتب اسم من ينوب عن المالك');
    const [y, m, d] = v('day').split('-'), wk = new Intl.DateTimeFormat('ar', { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d)), [H, M] = v('time').split(':'), t = v('time') ? `، ${+H % 12 || 12}:${M} ${+H < 12 ? 'ص' : 'م'}` : '';
    await make('entry', 'تصريح دخول وحدة عقارية', { name: v('name'), phone: phoneOf(v('phone')), bld: v('bld'), unit: v('unit'), occ: v('occ'), tenant: v('occ') === 'tenant' ? v('tenant') : '', kind: v('kind'), other: v('kind') === 'other' ? v('other') : '', desc: v('desc'), harm: v('harm'), work: v('work'), brk: v('brk'), where: v('brk') === 'yes' ? v('where') : '', when: `${wk} ${d}/${m}/${y}${t}`, dur: v('dur'), how: v('how'), rep: v('how') === 'rep' ? v('rep') : '' }, x);
  },
    h('h2', {}, 'الوحدة'), who('اسم المالك'), dl, h('.two', {}, inp('phone', opt('جوال المالك'), { type: 'tel', dir: 'ltr', placeholder: '05xxxxxxxx', maxlength: '16' }), inp('bld', 'المبنى', { maxlength: '40', placeholder: 'اسم العمارة والحي' }), inp('unit', 'رقم الوحدة والدور', { maxlength: '40', placeholder: 'مثال: شقة 12، الدور الثالث' }), sel('occ', 'ساكن الوحدة', [['owner', 'المالك'], ['tenant', 'مستأجر']], () => sw(tenant, I.occ.value === 'tenant'))), tenant,
    h('h2', {}, 'المشكلة والعمل المطلوب'), sel('kind', 'نوع المشكلة', [['', 'اختر'], ['leak', 'تسرب مياه'], ['drain', 'انسداد صرف'], ['power', 'خلل كهربائي'], ['other', 'أخرى']], () => sw(other, I.kind.value === 'other')), other, inp('desc', 'وصف المشكلة', long), inp('harm', opt('أثرها على المبنى'), long), inp('work', 'العمل المطلوب', long), sel('brk', 'هل يلزم تكسير في الموقع؟', [['', 'اختر'], ['no', 'لا يلزم'], ['yes', 'يلزم']], () => sw(where, I.brk.value === 'yes')), where,
    h('h2', {}, 'موعد الدخول'), h('.two', {}, inp('day', 'اليوم', { type: 'date', value: today() }), inp('time', opt('الساعة'), { type: 'time' }), inp('dur', 'المدة المتوقعة', { maxlength: '30', placeholder: 'مثال: ساعتان تقريبًا' }), sel('how', 'طريقة الدخول', [['', 'اختر'], ['me', 'بحضور المالك'], ['rep', 'بحضور من ينوب عنه'], ['key', 'دون حضوره، بعد التنسيق على المفتاح']], () => sw(rep, I.how.value === 'rep'))), rep, h('p.hint', {}, 'اتفق مع المالك على الموعد وطريقة الدخول قبل الإرسال، فهو يوقّع عليهما كما كتبتهما.'));
  page('entry', f, x);
}
const PAGES = { advance, entry };
export function openForm(id, x) { const R = READY.find(r => r.id === id); if (!R) return x.go('templates'); engine(id).catch(() => {}); PAGES[id]({ ...x, people: x.people.filter(p => p.party === R.party) }); }
