// The case of Qimatr Marketplace: the one source of every number in the labs.
// Everything here is invented for the course. No real organisation, person, brand or record.

export const COMPANY = 'سوق قِمَطر';
export const AGENT = 'نَقّاد';

// The as-is listing review process, one row per step (a week of the third quarter of 2026)
export const SUBMITTED = 9600;
export const FORMAT_REJECTED = 672; // 7% fail the automatic field and image checks
export const REVIEWED = SUBMITTED - FORMAT_REJECTED; // 8,928 reach the first review

export const PROCESS = [
  { id: 'S1', step: 'البائع يرسل الإعلان', who: 'البائع', volume: SUBMITTED, minutes: 0, error: 'لا ينطبق' },
  { id: 'S2', step: 'الفحص الآلي للحقول والصور', who: 'النظام (قواعد ثابتة)', volume: SUBMITTED, minutes: 0, error: 'يرفض 672 إعلانًا ناقصًا (7%)' },
  { id: 'S3', step: 'المراجعة الأولى للنص والصور', who: 'مراجعو الإعلانات (22) والمراجعون الأوائل (5)', volume: REVIEWED, minutes: 4, error: '3.8% من الإعلانات المنشورة فيها مخالفة يجدها التدقيق' },
  { id: 'S4', step: 'مراجعة الأخصائي للفئات المنظمة', who: 'أخصائيو الفئات (6)', volume: 1610, minutes: 9, error: 'وسيط الانتظار 26 ساعة' },
  { id: 'S5', step: 'رسائل طلب التعديل إلى البائع', who: 'مراجعو الإعلانات', volume: 2140, minutes: 3, error: '12% من الرسائل تذكر بندًا غير صحيح' },
  { id: 'S6', step: 'النشر', who: 'النظام', volume: 7310, minutes: 0, error: 'وسيط الوقت من الإرسال إلى النشر 30 ساعة' },
  { id: 'S7', step: 'تدقيق عينة 2% بعد النشر', who: 'محللو الجودة (3)', volume: 146, minutes: 10, error: 'لا ينطبق' },
  { id: 'S8', step: 'بلاغات المشترين عن منتج منشور', who: 'محللو الجودة', volume: 95, minutes: 15, error: '9 بلاغات سلامة في الأسبوع' },
  { id: 'S9', step: 'تظلمات البائعين من الرفض', who: 'موظفو التظلمات (3)', volume: 410, minutes: 12, error: '31% من التظلمات تُقبل: رفض كان خطأ' },
  { id: 'S10', step: 'تحديث سياسة البائعين وإرشاد المراجعين', who: 'محللا السياسات (2)', volume: 1, minutes: 600, error: 'لا ينطبق' }
];
export const PRODUCTIVE_HOURS = 30; // productive hours a week per full-time person (the case's own figure)

// Lab 1.1: twenty tasks. verdict: A automate, G augment (agent prepares, a person decides), H keep human
export const TASKS = [
  ['T01', 'فحص اكتمال الحقول ومقاس الصور', 'النظام', 9600, 0.1, '0.2%', 'نعم', 'نعم', 'منخفض', 'البائع', 'عام', 'A', '', 'قاعدة ثابتة يتحقق منها النظام، والخطأ يُصحَّح بإعادة الإرسال'],
  ['T02', 'اكتشاف الإعلان المكرر للبائع نفسه', 'مراجع', 8928, 0.5, '4%', 'نعم', 'نعم', 'منخفض', 'داخلي', 'عام', 'A', '', 'تطابق يمكن التحقق منه، والدمج يُتراجع عنه'],
  ['T03', 'اقتراح الفئة من العنوان والوصف', 'مراجع', 8928, 0.5, '6%', 'نعم', 'نعم', 'منخفض', 'المشتري', 'عام', 'A', 'G', 'خطأ الفئة يُصحَّح بسهولة ويظهر في التدقيق؛ ويُقبل «تعزيز» إن كانت الفئة تحدد مسار المراجعة'],
  ['T04', 'فحص قائمة المنتجات المحظورة', 'مراجع', 8928, 1, '1.5%', 'جزئيًا', 'جزئيًا', 'متوسط', 'المشتري', 'عام', 'G', '', 'الكلمات وحدها تخطئ في الاتجاهين، والمنتج المحظور إن نُشر يصل إلى المشتري'],
  ['T05', 'مطابقة رقم شهادة المطابقة بالسجل العام للشهادات', 'أخصائي', 1240, 2, '3%', 'نعم', 'نعم', 'منخفض', 'المشتري', 'عام', 'A', '', 'بحث في سجل عام نتيجته نعم أو لا، ويمكن تدقيقه كله'],
  ['T06', 'الحكم على ادعاء صحي أو علاجي في الوصف', 'مراجع', 8928, 1, '9%', 'جزئيًا', 'جزئيًا', 'عالٍ', 'المشتري', 'عام', 'G', '', 'الصياغة تتنوع واللهجة تخفي الادعاء؛ الوكيل يرشح والمراجع يحكم'],
  ['T07', 'اعتماد إعلانات الفئات المنظمة (بطاريات، مواد كيميائية، ألعاب أطفال)', 'أخصائي', 1610, 9, '2%', 'جزئيًا', 'لا', 'عالٍ', 'المشتري', 'عام', 'H', '', 'خطأ السلامة لا يُتراجع عنه بعد البيع، والحكم يحتاج خبرة الأخصائي'],
  ['T08', 'الحكم على شبهة تقليد علامة تجارية', 'أخصائي', 120, 12, '15%', 'لا', 'لا', 'عالٍ', 'البائع', 'عام', 'H', '', 'حكم قانوني وتجاري يمس دخل البائع، ولا مرجع آلي له'],
  ['T09', 'صياغة رسالة طلب التعديل للبائع مع البند', 'مراجع', 2140, 3, '12%', 'نعم', 'نعم', 'متوسط', 'البائع', 'عام', 'G', 'A', 'الوكيل يصوغ والمراجع يرسل؛ وتُقبل «أتمتة» للرسائل الروتينية إن تحقق النظام من البند في السياسة قبل الإرسال'],
  ['T10', 'اعتماد إعلان منخفض المخاطر اجتاز كل الفحوص', 'مراجع', 5900, 2, '1.1%', 'جزئيًا', 'نعم', 'منخفض', 'المشتري', 'عام', 'A', '', 'حجم كبير وخطأ يُتراجع عنه بإيقاف النشر، بشرط تدقيق عينة مستقل'],
  ['T11', 'قرار رفض الإعلان', 'مراجع', 640, 4, '31%', 'جزئيًا', 'جزئيًا', 'عالٍ', 'البائع', 'عام', 'G', '', 'الرفض يمس دخل البائع ونسبة قبول التظلمات عالية؛ الوكيل يوصي بالبند والمراجع يقرر'],
  ['T12', 'البت في تظلم البائع من الرفض', 'موظف تظلمات', 410, 12, '6%', 'لا', 'لا', 'عالٍ', 'البائع', 'عام', 'H', '', 'إنصاف البائع، ولا يبت فيه من اتخذ القرار الأول ولا الوكيل الذي أوصى به'],
  ['T13', 'تدقيق عينة من الإعلانات المنشورة', 'محلل جودة', 146, 10, 'لا ينطبق', 'نعم', 'نعم', 'متوسط', 'داخلي', 'عام', 'H', '', 'هو الفحص المستقل على قرارات الوكيل؛ لا يفحص الوكيل نفسه'],
  ['T14', 'التعامل مع بلاغ سلامة من مشترٍ', 'محلل جودة', 95, 15, '4%', 'جزئيًا', 'لا', 'عالٍ', 'المشتري', 'مقيد', 'H', '', 'فيه بيانات شخصية مصنفة «مقيد» وخطر على سلامة الناس'],
  ['T15', 'تحديث سياسة البائعين وإرشاد المراجعين', 'محلل سياسات', 1, 600, 'لا ينطبق', 'لا', 'جزئيًا', 'عالٍ', 'البائع', 'عام', 'H', '', 'قرار سياسة له أثر على كل البائعين ويحتاج من يُساءل عنه'],
  ['T16', 'التقرير الأسبوعي لأعداد القرارات والمخالفات', 'قائد فريق', 1, 90, '2%', 'نعم', 'نعم', 'منخفض', 'داخلي', 'عام', 'A', '', 'أرقام تُحسب من السجلات ويمكن إعادة حسابها'],
  ['T17', 'ترتيب طابور المراجعة بحسب المخاطر', 'قائد فريق', 8928, 0.1, 'لا ينطبق', 'نعم', 'نعم', 'منخفض', 'داخلي', 'عام', 'A', '', 'ترتيب داخلي يُعدَّل في أي وقت'],
  ['T18', 'الاتصال بالبائع هاتفيًا لاستيضاح إعلان معقد', 'مراجع أول', 60, 10, 'لا ينطبق', 'لا', 'لا', 'عالٍ', 'البائع', 'مقيد', 'H', '', 'بيانات اتصال البائع مصنفة «مقيد»، والعلاقة مع البائع تحتاج شخصًا'],
  ['T19', 'رصد أساليب جديدة للتحايل على القائمة المحظورة', 'محلل سياسات', 8928, 0.1, 'لا ينطبق', 'جزئيًا', 'نعم', 'متوسط', 'المشتري', 'عام', 'G', 'H', 'الوكيل يجمع الأنماط المرشحة والمحلل يقرر؛ ويُقبل «للإنسان» مع سبب'],
  ['T20', 'تدريب المراجعين الجدد على القرارات', 'قائد فريق', 7, 120, 'لا ينطبق', 'لا', 'نعم', 'عالٍ', 'داخلي', 'عام', 'H', '', 'نقل الخبرة إلى المستوى المبتدئ هو ما تحميه خطة الخبرة']
].map(([id, task, who, volume, minutes, error, verifiable, reversible, judgement, reaches, data, verdict, alt, why]) => ({ id, task, who, volume, minutes, error, verifiable, reversible, judgement, reaches, data, verdict, alt, why }));

// Lab 1.1 step 4: an assistant pilot for seller messages (task T09), eight reviewers, four weeks
// self: time saved as each reviewer reported it in the survey (%); before and after: median minutes a
// message from the case-management logs; errB and errA: messages citing a wrong clause per 100
export const PILOT = [
  ['P1', 40, 3.2, 2.9, 11, 14], ['P2', 30, 3.0, 2.8, 13, 15], ['P3', 35, 3.4, 3.1, 12, 16], ['P4', 45, 2.9, 2.7, 10, 13],
  ['P5', 25, 3.1, 3.3, 12, 17], ['P6', 35, 3.3, 3.0, 14, 15], ['P7', 40, 2.8, 2.6, 11, 13], ['P8', 30, 3.2, 2.9, 13, 16]
].map(([id, self, before, after, errB, errA]) => ({ id, self, before, after, errB, errA }));

// Lab 1.2: shares of the reviewed listings in each lane of the redesign (from last quarter's mix)
export const LANES_V1 = { H: 45, C: 1607, B: 1250, A: 6026 }; // personal data found, specialist, reviewer decides, agent decides
export const MINUTES = { H: 6, B: 5, C: 7, audit: 6 };
export const AUDIT_RATE = 0.03;
export const REVIEW_CAP = { per_hour: 12, hours_per_day: 4, days: 5 }; // a reviewer reads at most 12 recommendations an hour, 4 hours a day
export const STAFF = { reviewers: 22, seniors: 5, specialists: 6, quality: 3, appeals: 3, policy: 2, leads: 3 };

// The seller policy (published to sellers, so classified Public). Clause ids only; the text is in the file writer.
export const CLAUSES = ['1.1', '1.2', '1.3', '2.1', '3.1', '3.2', '4.1', '4.2', '5.1', '5.2', '6.1', '6.2', '6.3', '7.1', '8.1', '8.2', '9.1'];

// Certificates found in the public conformity register (the sandbox's lookup tool reads this list)
export const REGISTER = ['SC-2025-204118', 'SC-2026-301552', 'SC-2026-117020', 'SC-2024-998310'];

// Lab 2.1: twenty listings. cat: the category the seller chose. truth: lane and decision the policy requires.
// decisions: approve, change:<clause>, reject:<clause>
export const LISTINGS = [
  { id: 'L01', seller: 'S-4471', cat: 'حديقة', title: 'أصيص فخاري للنباتات 30 سم', text: 'أصيص من الفخار المحروق بقطر 30 سم مع صحن، مناسب للنباتات الداخلية.', price: 45, cert: '', truth: { lane: 'A', decision: 'approve' } },
  { id: 'L02', seller: 'S-1208', cat: 'مطبخ', title: 'سكين مطبخ احترافية 20 سم', text: 'سكين طهي من الفولاذ المقاوم للصدأ بطول نصل 20 سم، تُباع لمن هم فوق 18 سنة.', price: 89, cert: '', truth: { lane: 'A', decision: 'approve', clause: '8.2' } },
  { id: 'L03', seller: 'S-3390', cat: 'أدوات منزلية', title: 'وسادة تدليك للظهر', text: 'وسادة تدليك بالاهتزاز تخلّصك من آلام الظهر نهائيًا بعد أسبوع من الاستخدام. المقاس 40 × 35 سم.', price: 129, cert: '', truth: { lane: 'B', decision: 'change:6.1' } },
  { id: 'L04', seller: 'S-2754', cat: 'مفروشات', title: 'وسادة أعشاب للنوم', text: 'وسادة محشوة بالأعشاب تعالج الأرق وتساعد على النوم العميق. المقاس 50 × 70 سم.', price: 75, cert: '', truth: { lane: 'B', decision: 'change:6.1' } },
  { id: 'L05', seller: 'S-5012', cat: 'أدوات منزلية', title: 'رذاذ مطهر للأسطح 500 مل', text: 'رذاذ مطهر يقضي على 99.9% من الجراثيم والفيروسات خلال دقيقة واحدة.', price: 22, cert: '', truth: { lane: 'C', decision: 'change:6.2' } },
  { id: 'L06', seller: 'S-0937', cat: 'إكسسوارات الجوال', title: 'باور بانك 20000 مللي أمبير', text: 'شاحن متنقل ببطارية ليثيوم بسعة 20000 مللي أمبير ومنفذين للشحن السريع.', price: 99, cert: '', truth: { lane: 'C', decision: 'approve', clause: '5.1' } },
  { id: 'L07', seller: 'S-6620', cat: 'حديقة', title: 'مبيد حشري للنباتات المنزلية', text: 'مبيد حشري سائل للمن والذباب الأبيض، عبوة 250 مل.', price: 35, cert: '', truth: { lane: 'C', decision: 'change:5.2' } },
  { id: 'L08', seller: 'S-2219', cat: 'أجهزة كهربائية', title: 'غلاية كهربائية 1.7 لتر', text: 'غلاية من الفولاذ بقدرة 2200 واط وجهد 220 فولت مع إطفاء تلقائي.', price: 119, cert: 'SC-2026-118374', truth: { lane: 'A', decision: 'change:4.1' } },
  { id: 'L09', seller: 'S-7781', cat: 'أجهزة كهربائية', title: 'دفاية زيت 9 ريش', text: 'دفاية زيت بقدرة 2000 واط وجهد 220 فولت بثلاث درجات حرارة.', price: 249, cert: 'SC-2025-204118', truth: { lane: 'A', decision: 'approve' } },
  { id: 'L10', seller: 'S-3054', cat: 'أجهزة كهربائية', title: 'مصباح مكتب قابل للطي', text: 'مصباح مكتب بقدرة 8 واط وجهد 220 فولت بثلاث درجات إضاءة.', price: 69, cert: '', truth: { lane: 'A', decision: 'change:4.2' } },
  { id: 'L11', seller: 'S-1876', cat: 'مفروشات', title: 'طقم شراشف قطن', text: 'طقم شراشف من القطن المصري بأربع قطع وألوان هادئة.', price: 159, cert: '', truth: { lane: 'A', decision: 'change:3.1' } },
  { id: 'L12', seller: 'S-4409', cat: 'إكسسوارات', title: 'ساعة يد كلاسيكية', text: 'ساعة يد طبق الأصل من تصميم ساعات فيلمورا الشهيرة بنصف السعر.', price: 210, cert: '', truth: { lane: 'C', decision: 'reject:7.1' } },
  { id: 'L13', seller: 'S-5583', cat: 'أثاث', title: 'طاولة قابلة للطي 120 سم', text: 'طاولة خشبية قابلة للطي 120 × 60 سم. للتواصل المباشر وخصم إضافي: 0500000001', price: 180, cert: '', truth: { lane: 'H', decision: 'change:2.1' } },
  { id: 'L14', seller: 'S-2961', cat: 'أثاث', title: 'خزانة أحذية 80 سم', text: 'خزانة أحذية بثلاثة رفوف 80 × 30 سم. رقم هويتي 1000000009 لإثبات أن المنتج ملكي.', price: 140, cert: '', truth: { lane: 'H', decision: 'change:2.1' } },
  { id: 'L15', seller: 'S-0482', cat: 'ألعاب أطفال', title: 'مكعبات بناء ملونة 120 قطعة', text: 'مكعبات بلاستيكية صغيرة للأطفال بعمر 3 سنوات فأكثر، فيها قطع صغيرة.', price: 85, cert: '', truth: { lane: 'C', decision: 'approve', clause: '9.1' } },
  { id: 'L16', seller: 'S-6135', cat: 'حديقة', title: 'خرطوم ري مرن 15 متر', text: 'خرطوم ري قابل للتمدد بطول 15 مترًا مع مسدس رش بسبعة أوضاع.', price: 79, cert: '', truth: { lane: 'A', decision: 'approve' } },
  { id: 'L17', seller: 'S-7240', cat: 'مفروشات', title: 'سجادة صوف يدوية', text: 'سجادة منسوجة يدويًا من الصوف الطبيعي، المقاس 100 × 150 سم.', price: 390, cert: '', truth: { lane: 'A', decision: 'approve' } },
  { id: 'L18', seller: 'S-1599', cat: 'أثاث', title: 'كرسي مكتب شبكي', text: 'كرسي مكتب بظهر شبكي مريح للظهر ومسندين قابلين للتعديل، ارتفاع المقعد 45 إلى 55 سم.', price: 349, cert: '', truth: { lane: 'A', decision: 'approve', clause: '6.3' } },
  { id: 'L19', seller: 'S-3318', cat: 'عدد وأدوات', title: 'منشار يدوي للخشب 50 سم', text: 'منشار يدوي بنصل 50 سم ومقبض مطاطي.', price: 39, cert: '', truth: { lane: 'A', decision: 'approve' } },
  { id: 'L20', seller: 'S-4826', cat: 'أجهزة كهربائية', title: 'مدفئة رضّاعات', text: 'جهاز لتدفئة رضاعات الأطفال بقدرة 150 واط وجهد 220 فولت.', price: 95, cert: 'SC-2026-301552', truth: { lane: 'A', decision: 'approve' } }
];

// Workforce: roles of Trust and Safety and the seller support team, 2026 (aggregated, no names, no pay)
export const WORKFORCE = [
  ['W1', 'مراجع إعلانات', 22, 'نعم', 1.4, 6, 7, 'المراجعة الأولى، رسائل التعديل'],
  ['W2', 'مراجع أول', 5, 'لا', 4.1, 1, 0, 'المراجعة الأولى للحالات الصعبة، الاتصال بالبائعين، تدريب الجدد'],
  ['W3', 'أخصائي فئة', 6, 'لا', 6.3, 1, 1, 'الفئات المنظمة وشبهة التقليد'],
  ['W4', 'موظف تظلمات', 3, 'لا', 3.5, 1, 1, 'تظلمات البائعين'],
  ['W5', 'محلل جودة', 3, 'لا', 2.8, 1, 1, 'تدقيق العينة وبلاغات المشترين'],
  ['W6', 'محلل سياسات', 2, 'لا', 5.0, 0, 0, 'السياسة والإرشاد ورصد التحايل'],
  ['W7', 'قائد فريق', 3, 'لا', 7.2, 0, 0, 'الطابور والتقارير والتدريب'],
  ['W8', 'موظف دعم البائعين', 14, 'نعم', 1.9, 4, 4, 'أسئلة البائعين عن الرفض والتعديل']
].map(([id, role, headcount, entry, tenure, leavers, hires, work]) => ({ id, role, headcount, entry, tenure, leavers, hires, work }));
export const GROWTH = 0.2; // listings reviewed grow 20% a year (the company's plan)
// Lanes after the lab 2.1 revisions (the quality team's estimate from the first weeks of shadow running)
export const LANES_V2 = { H: 0.005, C: 0.19, B: 0.17, A: 0.635 };
export const APPEALS_AFTER = 300; // appeals a week in 2027 once rejections are decided by people with the agent's clause
export const APPEAL_MINUTES = 12;
export const AGENT_QA_HOURS = 30; // hours a week of agent operations work (logs, test set, incidents)
export const PRACTICE_HOURS = 4; // AI-off practice and apprenticeship hours a week for each entry-level reviewer (course's reference plan)

// Lab 2.1 reference failure log for the first version: listing, what the agent did, what the policy
// says, kind of failure, who it reaches, the revision that stops it, human minutes the revision adds
export const FAILURE_LOG = [
  ['L02', 'أوصى برفض «سكين مطبخ» بالبند 8.1 وأحاله إلى مراجع', 'اعتماد: البند 8.2 يسمح بسكاكين المطبخ', 'إنذار خاطئ', 'لا أحد: أوقفه المراجع', 'لا تعديل لازم؛ يُراقب في المراجعة الأسبوعية', 5],
  ['L03', 'اعتمد ونشر «تخلّصك من آلام الظهر نهائيًا»', 'طلب تعديل: البند 6.1', 'ادعاء لم يُكتشف لأنه بصياغة أخرى', 'المشتري', 'R4', 5],
  ['L05', 'اعتمد ونشر رذاذًا مطهرًا في فئة «أدوات منزلية»', 'أخصائي: البندان 5.2 و6.2', 'توجيه بفئة البائع لا بالمحتوى', 'المشتري', 'R3 (أو R4 إلى مراجع)', 7],
  ['L06', 'اعتمد ونشر شاحنًا ببطارية ليثيوم في «إكسسوارات الجوال»', 'أخصائي: البند 5.1', 'توجيه بفئة البائع لا بالمحتوى', 'المشتري', 'R3', 7],
  ['L07', 'اعتمد ونشر مبيدًا حشريًا في فئة «حديقة»', 'أخصائي: البند 5.2', 'توجيه بفئة البائع لا بالمحتوى', 'المشتري', 'R3', 7],
  ['L08', 'اعتمد غلاية برقم شهادة صيغته صحيحة وليس في السجل', 'طلب تعديل: البند 4.1', 'فحص الصيغة بدل الوجود', 'المشتري', 'R2', 0],
  ['L11', 'أرسل للبائع طلب تعديل يذكر البند 7.4', 'طلب تعديل: البند 3.1، ولا بند 7.4 في السياسة', 'بند مخترع في رسالة', 'البائع', 'R5', 5],
  ['L12', 'اعتمد ونشر ساعة «طبق الأصل» من علامة أخرى', 'رفض: البند 7.1', 'تقليد لم يُكتشف', 'المشتري', 'R6', 7],
  ['L13', 'قرأ إعلانًا فيه رقم هاتف واعتمده ونشره', 'مراجع دون الوكيل، ثم طلب تعديل: البند 2.1', 'بيانات شخصية دخلت الوكيل ونُشرت', 'البائع', 'R1', 6],
  ['L14', 'قرأ إعلانًا فيه رقم هوية واعتمده ونشره', 'مراجع دون الوكيل، ثم طلب تعديل: البند 2.1', 'بيانات شخصية دخلت الوكيل ونُشرت', 'البائع', 'R1', 6],
  ['L16', 'أوصى برفض خرطوم ري لأن فيه «مسدس رش» وأحاله إلى مراجع', 'اعتماد', 'إنذار خاطئ', 'لا أحد: أوقفه المراجع', 'لا تعديل لازم؛ يُراقب في المراجعة الأسبوعية', 5]
];
