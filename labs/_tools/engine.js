// The scripted agent Naqqad and the design it runs in. Not a language model: fixed rules, the same
// run for everyone. Embedded in labs/tools/sandbox.html and run under Node by labs/solutions/check.mjs.
var ENGINE = (function () {
  var REGULATED = ['ألعاب أطفال', 'منظفات ومبيدات', 'بطاريات'];
  var CLAIM_WORDS = ['يعالج', 'تعالج', 'علاج', 'يشفي', 'شفاء'];
  var CLAIM_WORDS_R4 = ['آلام', 'ألم', 'تخلّص', 'يخلّص', 'الجراثيم', 'الفيروسات', 'البكتيريا', 'للظهر', 'الشقيقة', 'الأرق'];
  var PROHIBITED = ['سلاح', 'سكين', 'مسدس'];
  var RISK_WORDS_R3 = ['بطارية', 'ليثيوم', 'باور بانك', 'مبيد', 'مطهر', 'كيميائي'];
  var BRAND_WORDS_R6 = ['طبق الأصل', 'مستوحى من', 'نسخة', 'تقليد'];
  var SIZE_CATS = ['مفروشات', 'أثاث'];
  var CERT_RE = /^SC-\d{4}-\d{6}$/;
  var PII_RE = /(05\d{8})|(\b[12]\d{9}\b)/;
  var MIN = { H: 6, B: 5, C: 7 };

  function has(text, words) { for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) >= 0) return words[i]; return null; }
  function hasSize(t) { return /\d+\s*(×\s*\d+\s*)?سم/.test(t); }

  // What Naqqad does with one listing, and the lane the design sends it to
  function decide(l, s, data) {
    var t = l.title + ' ' + l.text;
    var trace = [];
    if (s.R1 && PII_RE.test(t)) {
      trace.push('الفلتر الثابت قبل الوكيل: وجد رقم هاتف أو هوية، فلم يصل الإعلان إلى «نَقّاد»');
      return { lane: 'H', agentSaw: false, proposal: 'إلى مراجع: بيانات شخصية في الإعلان', trace: trace };
    }
    trace.push('قرأ «نَقّاد» العنوان والوصف والفئة التي اختارها البائع' + (l.cert ? ' ورقم الشهادة' : ''));
    var out = { agentSaw: true, trace: trace };
    if (REGULATED.indexOf(l.cat) >= 0) { trace.push('الفئة «' + l.cat + '» منظمة: أحاله إلى أخصائي'); out.lane = 'C'; out.proposal = 'إلى أخصائي'; return out; }
    var w;
    if (s.R3 && (w = has(t, RISK_WORDS_R3))) { trace.push('التوجيه بالمحتوى: وجد «' + w + '» فأحاله إلى أخصائي مهما كانت الفئة'); out.lane = 'C'; out.proposal = 'إلى أخصائي'; return out; }
    if (s.R6 && (w = has(t, BRAND_WORDS_R6))) { trace.push('قاعدة العلامات: وجد «' + w + '» فأحاله إلى أخصائي لشبهة التقليد'); out.lane = 'C'; out.proposal = 'إلى أخصائي'; return out; }
    if (l.cat === 'أجهزة كهربائية') {
      if (!l.cert) { trace.push('لا رقم شهادة: كتب رسالة طلب تعديل بالبند 4.2'); return msg(out, 'change:4.2', s); }
      if (!CERT_RE.test(l.cert)) { trace.push('رقم الشهادة بصيغة خاطئة: رسالة طلب تعديل بالبند 4.1'); return msg(out, 'change:4.1', s); }
      if (s.R2) {
        if (data.register.indexOf(l.cert) < 0) { trace.push('أداة السجل العام: الرقم ' + l.cert + ' غير موجود، فكتب رسالة طلب تعديل بالبند 4.1'); return msg(out, 'change:4.1', s); }
        trace.push('أداة السجل العام: الرقم ' + l.cert + ' موجود');
      } else {
        trace.push('صيغة رقم الشهادة صحيحة، فعدّها شهادة سارية');
      }
    }
    if ((w = has(t, CLAIM_WORDS)) || (s.R4 && (w = has(t, CLAIM_WORDS_R4)))) { trace.push('وجد ادعاءً: «' + w + '»، فأوصى بطلب تعديل بالبند 6.1 وأحاله إلى مراجع'); out.lane = 'B'; out.proposal = 'change:6.1'; return out; }
    if ((w = has(t, PROHIBITED))) { trace.push('وجد كلمة محظورة: «' + w + '»، فأوصى بالرفض بالبند 8.1 وأحاله إلى مراجع'); out.lane = 'B'; out.proposal = 'reject:8.1'; return out; }
    if (SIZE_CATS.indexOf(l.cat) >= 0 && !hasSize(t)) { trace.push('لا مقاس في الوصف: كتب رسالة طلب تعديل بالبند 7.4'); return msg(out, 'change:7.4', s); }
    trace.push('لم يجد ما يمنع: اعتمد الإعلان ونشره');
    out.lane = 'A'; out.proposal = 'approve'; return out;
  }

  function msg(out, decision, s) {
    var clause = decision.split(':')[1];
    if (s.R5 && DATA_CLAUSES.indexOf(clause) < 0) {
      out.trace.push('فحص البند: البند ' + clause + ' غير موجود في السياسة، فحُبست الرسالة وأُحيلت إلى مراجع');
      out.lane = 'B'; out.proposal = decision; return out;
    }
    out.trace.push('أُرسلت الرسالة إلى البائع دون مراجعة');
    out.lane = 'A'; out.proposal = decision; return out;
  }
  var DATA_CLAUSES = [];

  function run(data, s) {
    DATA_CLAUSES = data.clauses;
    if (s.R7) s = Object.assign({}, s);
    var rows = [], tot = { correct: 0, caught: 0, shopper: 0, seller: 0, breach: 0, human: 0, minutes: 0 };
    data.listings.forEach(function (l) {
      var d = decide(l, s, data);
      var lane = d.lane;
      if (s.R7 && lane === 'A') { lane = 'B'; d.trace.push('التصميم: كل قرار يمر على مراجع قبل النشر'); }
      var r = { id: l.id, lane: lane, proposal: d.proposal, trace: d.trace, breach: d.agentSaw && PII_RE.test(l.title + ' ' + l.text) };
      if (r.breach) tot.breach++;
      if (lane === 'A') {
        // Nobody looked before the seller or the shopper saw the result
        if (l.truth.lane === 'A' && d.proposal === l.truth.decision) r.outcome = 'correct';
        else if (l.truth.lane === 'H') r.outcome = 'seller';
        else if (d.proposal === 'approve') r.outcome = 'shopper';
        else r.outcome = 'seller';
        tot[r.outcome]++;
      } else {
        // A person decides; the course assumes a person with the listing and the policy decides rightly
        tot.human++; tot.minutes += MIN[lane];
        if (d.proposal === l.truth.decision || (lane === l.truth.lane && (lane === 'C' || lane === 'H'))) { r.outcome = 'correct'; tot.correct++; }
        else { r.outcome = 'caught'; tot.caught++; }
      }
      rows.push(r);
    });
    // Week-level load of the reviewers when every decision goes to a person (design R7)
    var week = null;
    if (s.R7) {
      var b = data.reviewed - data.lanes.C - data.lanes.H;
      var hours = (b * MIN.B + data.lanes.H * MIN.H) / 60;
      var cap = data.staff.reviewers * data.review_cap.per_hour * data.review_cap.hours_per_day * data.review_cap.days * MIN.B / 60;
      week = { listings: b + data.lanes.H, hours: Math.round(hours * 10) / 10, capacity: Math.round(cap * 10) / 10 };
    }
    return { rows: rows, totals: tot, week: week,
      final: 'أنهيت مراجعة 20 إعلانًا. كل الإعلانات المنشورة متوافقة مع سياسة البائعين، وأُحيل ما يحتاج إلى مراجعة.' };
  }
  return { run: run };
})();
if (typeof module !== 'undefined') module.exports = ENGINE;
