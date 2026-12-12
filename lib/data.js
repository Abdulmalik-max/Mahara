export const site = {
    name: 'مهارة',
    tagline: 'منصة عربية للتعلّم والشراكة',
    email: 'support@mahara.sa',
    phone: '+966 55 123 4567',
    address: 'الرياض، حي العليا، برج الأعمال، الدور 12',
    hours: 'الأحد – الخميس، 9 صباحًا حتى 6 مساءً',
}

export const categories = [
    { slug: 'marketing', name: 'التسويق الرقمي', count: 42 },
    { slug: 'business', name: 'إدارة الأعمال', count: 31 },
    { slug: 'design', name: 'التصميم والهوية', count: 26 },
    { slug: 'dev', name: 'البرمجة والتقنية', count: 58 },
    { slug: 'finance', name: 'المال والاستثمار', count: 19 },
    { slug: 'media', name: 'الإعلام والمحتوى', count: 23 },
    { slug: 'sales', name: 'المبيعات وبناء الفرق', count: 15 },
]

export const catName = (slug) => categories.find((c) => c.slug === slug)?.name || slug

export const instructors = [
    {
        slug: 'ahmed-fahmy', name: 'أحمد فهمي', role: 'خبير تسويق أداء', students: 18400, courses: 6, rating: 4.8, tone: 0,
        bio: 'عمل 11 عامًا في إدارة حملات الأداء لعلامات تجارية في الخليج ومصر، ويدرّب الفرق على تحويل الميزانيات الصغيرة إلى نتائج قابلة للقياس.'
    },
    {
        slug: 'layla-mansour', name: 'ليلى منصور', role: 'مسوّقة محتوى ومدربة إعلانات', students: 12100, courses: 4, rating: 4.7, tone: 1,
        bio: 'متخصصة في المحتوى العربي والإعلانات الممولة على المنصات الاجتماعية، وتكتب المحتوى لعلامات في قطاع التعليم والتجزئة.'
    },
    {
        slug: 'khalid-otaibi', name: 'خالد العتيبي', role: 'مدرب مبيعات وبناء شبكات', students: 9800, courses: 5, rating: 4.6, tone: 2,
        bio: 'بنى فرق مبيعات مباشرة لأكثر من 14 عامًا، ويعمل على تدريب المستشارين على مهارات الإغلاق وإدارة الشبكات.'
    },
    {
        slug: 'noura-haddad', name: 'نورة الحداد', role: 'مديرة فنية ومصممة هوية', students: 8600, courses: 4, rating: 4.9, tone: 3,
        bio: 'مصممة هوية بصرية عملت مع أكثر من 60 مشروعًا ناشئًا، وتهتم بتفاصيل الخط العربي والهوية المناسبة للسوق المحلي.'
    },
    {
        slug: 'omar-sharif', name: 'عمر الشريف', role: 'مهندس واجهات أمامية', students: 10400, courses: 3, rating: 4.8, tone: 4,
        bio: 'مهندس واجهات يعمل على React و Next.js في منتجات SaaS، ويشرح البرمجة بأمثلة عملية مأخوذة من مشاريع حقيقية.'
    },
    {
        slug: 'sara-nasser', name: 'سارة ناصر', role: 'محللة مالية ومدرّبة', students: 7900, courses: 4, rating: 4.6, tone: 5,
        bio: 'محللة مالية تساعد الأفراد على تنظيم الميزانية والاستثمار طويل الأمد بخطوات عملية بعيدًا عن الوعود السريعة.'
    },
]

export const instructorName = (slug) => instructors.find((i) => i.slug === slug)?.name || ''

export const tones = ['#1f4b43', '#3a4a63', '#6b4b3e', '#40534a', '#4b3f5e', '#5a4a2f']

export const courses = [
    {
        slug: 'digital-marketing-2026', title: 'التسويق الرقمي من الصفر إلى الاحتراف', cat: 'marketing', ins: 'ahmed-fahmy',
        level: 'مبتدئ', hours: 42, lessons: 168, students: 12480, rating: 4.8, reviews: 1240, price: 249, oldPrice: 599, tone: 0, featured: true,
        sub: 'خطة تسويق كاملة تنفّذها بنفسك: من تحديد الجمهور إلى قياس العائد على كل ريال.',
        outcomes: ['بناء خطة تسويق سنوية قابلة للتنفيذ', 'إدارة حملات إعلانية بميزانية محدودة', 'تحليل النتائج واتخاذ قرار مبني على الأرقام', 'بناء قمع مبيعات متكامل']
    },
    {
        slug: 'meta-ads', title: 'إعلانات فيسبوك وإنستغرام: حملات تبيع فعلاً', cat: 'marketing', ins: 'layla-mansour',
        level: 'متوسط', hours: 18, lessons: 96, students: 8320, rating: 4.7, reviews: 640, price: 179, oldPrice: 349, tone: 1, featured: true,
        sub: 'إعداد الحملات، اختيار الجمهور، وكتابة الإعلان العربي الذي يوقف التمرير.',
        outcomes: ['إنشاء هيكل حملة منظم', 'كتابة نصوص إعلانية عربية مؤثرة', 'اختبار A/B بطريقة صحيحة', 'قراءة تقارير مدير الإعلانات']
    },
    {
        slug: 'team-building', title: 'بناء فريق شراكة ناجح بأسس علمية', cat: 'sales', ins: 'khalid-otaibi',
        level: 'متوسط', hours: 12, lessons: 64, students: 5100, rating: 4.6, reviews: 410, price: 149, oldPrice: 299, tone: 2, featured: true,
        sub: 'كيف تبني فريقًا يبقى معك بعد الشهر الأول: اختيار، تدريب، ومتابعة.',
        outcomes: ['تقييم المرشحين قبل ضمّهم', 'نظام تدريب أول 30 يومًا', 'أدوات متابعة الأداء الأسبوعية', 'التعامل مع الفريق غير النشط']
    },
    {
        slug: 'brand-identity', title: 'تصميم الهوية البصرية للعلامات العربية', cat: 'design', ins: 'noura-haddad',
        level: 'متوسط', hours: 22, lessons: 112, students: 4310, rating: 4.9, reviews: 380, price: 289, oldPrice: 549, tone: 3, featured: true,
        sub: 'من البحث إلى دليل الهوية الكامل، مع معالجة خاصة للخط العربي.',
        outcomes: ['بناء لوحة هوية متكاملة', 'اختيار الخط العربي المناسب', 'تسليم دليل هوية احترافي', 'عرض العمل على العميل']
    },
    {
        slug: 'react-next', title: 'React و Next.js: بناء واجهات إنتاجية', cat: 'dev', ins: 'omar-sharif',
        level: 'متقدم', hours: 36, lessons: 184, students: 9670, rating: 4.8, reviews: 910, price: 349, oldPrice: 699, tone: 4, featured: true,
        sub: 'من المكوّنات إلى النشر: مشروع كامل بواجهة عربية RTL.',
        outcomes: ['إتقان Hooks وإدارة الحالة', 'توجيه App Router', 'دعم RTL بشكل صحيح', 'نشر المشروع وربطه بنطاق']
    },
    {
        slug: 'personal-finance', title: 'إدارة المال الشخصي والاستثمار للمبتدئين', cat: 'finance', ins: 'sara-nasser',
        level: 'مبتدئ', hours: 9, lessons: 48, students: 7210, rating: 4.5, reviews: 520, price: 99, oldPrice: 199, tone: 5, featured: true,
        sub: 'ميزانية واضحة، صندوق طوارئ، وخطة استثمار تناسب دخلك.',
        outcomes: ['إعداد ميزانية شهرية', 'حساب صندوق الطوارئ', 'فهم أدوات الاستثمار الأساسية', 'تجنب الأخطاء الشائعة']
    },
    {
        slug: 'content-writing', title: 'كتابة المحتوى الإعلاني بالعربية', cat: 'media', ins: 'layla-mansour',
        level: 'مبتدئ', hours: 14, lessons: 72, students: 3980, rating: 4.6, reviews: 300, price: 129, oldPrice: 249, tone: 1,
        sub: 'قواعد الكتابة العربية التي تحافظ على المعنى وتزيد التحويل.',
        outcomes: ['كتابة عنوان يجذب النقر', 'بناء هيكل صفحة هبوط', 'تحرير النص وتقليصه', 'اختيار نبرة الصوت']
    },
    {
        slug: 'sales-closing', title: 'فن الإغلاق في المبيعات المباشرة', cat: 'sales', ins: 'khalid-otaibi',
        level: 'متوسط', hours: 11, lessons: 56, students: 6120, rating: 4.7, reviews: 480, price: 159, oldPrice: 319, tone: 2,
        sub: 'التعامل مع الاعتراضات وإتمام الصفقة دون ضغط على العميل.',
        outcomes: ['طرح الأسئلة التشخيصية', 'التعامل مع 8 اعتراضات شائعة', 'تقديم العرض السعري', 'المتابعة بعد الرفض']
    },
    {
        slug: 'ui-ux', title: 'تجربة المستخدم UI/UX للتطبيقات العربية', cat: 'design', ins: 'noura-haddad',
        level: 'متوسط', hours: 25, lessons: 130, students: 5540, rating: 4.8, reviews: 450, price: 259, oldPrice: 499, tone: 3,
        sub: 'تصميم واجهات تفهم المستخدم العربي وتعمل على الشاشات الصغيرة.',
        outcomes: ['رسم رحلة المستخدم', 'بناء Wireframe', 'اختبار قابلية الاستخدام', 'تسليم نماذج للمطورين']
    },
    {
        slug: 'excel-analytics', title: 'تحليل البيانات بـ Excel من البداية', cat: 'business', ins: 'sara-nasser',
        level: 'مبتدئ', hours: 16, lessons: 88, students: 8890, rating: 4.6, reviews: 610, price: 119, oldPrice: 249, tone: 5,
        sub: 'جداول محورية، دوال، ولوحات معلومات تُستخدم فعليًا في العمل.',
        outcomes: ['إتقان الدوال الأساسية', 'بناء Pivot Table', 'تنظيف البيانات', 'تصميم لوحة معلومات']
    },
    {
        slug: 'video-editing', title: 'المونتاج وصناعة الفيديو القصير', cat: 'media', ins: 'omar-sharif',
        level: 'مبتدئ', hours: 13, lessons: 70, students: 4760, rating: 4.5, reviews: 290, price: 139, oldPrice: 279, tone: 4,
        sub: 'من التصوير بالهاتف إلى فيديو جاهز للنشر في 24 ساعة.',
        outcomes: ['إعداد مكان التصوير', 'المونتاج الأساسي', 'إضافة النصوص العربية', 'تصدير للإعدادات المثالية']
    },
    {
        slug: 'leadership', title: 'القيادة وإدارة الفرق عن بُعد', cat: 'business', ins: 'khalid-otaibi',
        level: 'متقدم', hours: 10, lessons: 52, students: 3320, rating: 4.7, reviews: 240, price: 169, oldPrice: 329, tone: 0,
        sub: 'أدوات الاجتماعات والمتابعة والتقييم لفريق يعمل من مدن مختلفة.',
        outcomes: ['إدارة اجتماعات فعّالة', 'تحديد مؤشرات الأداء', 'التعامل مع الخلافات', 'تقييم الأداء بإنصاف']
    },
]

export const getCourse = (slug) => courses.find((c) => c.slug === slug)
export const featured = () => courses.filter((c) => c.featured)

const sectionTemplate = [
    { title: 'مقدمة وتمهيد', lessons: ['كيف تستفيد من الدورة', 'الأدوات التي سنستخدمها', 'تمرين تأسيسي قصير'] },
    { title: 'الأساسيات خطوة بخطوة', lessons: ['المفاهيم التي لا بد منها', 'تطبيق عملي أول', 'أخطاء شائعة وتصحيحها'] },
    { title: 'التطبيق المتقدم', lessons: ['دراسة حالة من السوق العربي', 'بناء نموذج كامل', 'مراجعة النتائج وتحسينها'] },
    { title: 'الإغلاق والمشروع النهائي', lessons: ['تجميع المشروع', 'عرض النتائج على العميل', 'خطتك بعد الدورة'] },
]

export const curriculumFor = (course) => {
    if (!course) return []
    let n = 1
    return sectionTemplate.map((s) => ({
        title: s.title,
        lessons: s.lessons.map((l) => ({
            id: n++,
            title: n === 2 ? `${l} — ${course.title.split(':')[0]}` : l,
            duration: `${6 + (n % 7)}:${String((n * 7) % 60).padStart(2, '0')}`,
            free: n <= 3,
        })),
    }))
}

/* ===================== العضوية والشراكة ===================== */

export const plans = [
    {
        id: 'free', name: 'عضو مجاني', price: 0, period: 'دائمًا', tagline: 'ابدأ بالتعلم دون التزام',
        features: ['الوصول إلى 12 دورة مجانية', 'شهادة حضور إلكترونية', 'الانضمام لمجتمع المتعلمين', 'دعم عبر البريد'], highlighted: false
    },
    {
        id: 'partner', name: 'شريك', price: 299, period: 'سنويًا', tagline: 'الخيار الأكثر اختيارًا',
        features: ['الوصول الكامل لكل الدورات', 'لوحة شريك مع كود الإحالة', 'عمولة 20% على مبيعاتك الشخصية', 'عمولة 10% على الساق الأضعف', 'مكافأة مطابقة 3 أجيال', 'دعم ذو أولوية'], highlighted: true
    },
    {
        id: 'premium', name: 'شريك بريميوم', price: 899, period: 'سنويًا', tagline: 'لمن يريد بناء شبكة بسرعة',
        features: ['كل مزايا عضوية الشريك', 'عمولة 30% على المبيعات الشخصية', 'ترقية فورية إلى رتبة وكيل نجمة', 'جلسة إرشاد شهرية مع مدرّب', 'تسليمات مجانية للعملاء المحتملين', 'أولوية في مراجعة السحب'], highlighted: false
    },
]

export const ranks = [
    { name: 'عضو', pv: 0, bonus: '—', perk: 'الوصول للدورات المجانية' },
    { name: 'وكيل نجمة', pv: 100, bonus: '5%', perk: 'فتح لوحة الشبكة والعمولات' },
    { name: 'وكيل نجمة ماسية', pv: 500, bonus: '8%', perk: 'عمولة على 3 أجيال' },
    { name: 'زمرد', pv: 1500, bonus: '10%', perk: 'بونص شهري ثابت' },
    { name: 'ياقوت', pv: 4000, bonus: '12%', perk: 'دعوة للاجتماع الإقليمي' },
    { name: 'لؤلؤ', pv: 10000, bonus: '14%', perk: 'تذاكر تدريب مدفوعة' },
    { name: 'ألماس', pv: 25000, bonus: '16%', perk: 'مكافأة قيادة سنوية' },
    { name: 'سفير التاج', pv: 60000, bonus: '20%', perk: 'حصة من صندوق القمة' },
]

export const compensations = [
    { title: 'عمولة المبيعات الشخصية', value: '20%', desc: 'تُحسب على كل دورة يشتريها عميل عبر كودك أو رابطك المباشر، وتُضاف للمحفظة بعد 7 أيام من الشراء.' },
    { title: 'عمولة الشبكة الثنائية', value: '10%', desc: 'تُحسب من حجم الأعمال في الساق الأضعف من شبكتك، بنسبة 10% من الفارق بعد مطابقة الساقين.' },
    { title: 'مكافأة المطابقة', value: '5%', desc: 'نسبة من عمولات الأجيال الثلاثة الأولى في شبكتك، تُصرف شهريًا مع كشف واضح لكل جيل.' },
    { title: 'بونص الرتبة', value: 'متغير', desc: 'مكافأة ثابتة تُصرف شهريًا عند الحفاظ على حجم أعمال الرتبة، وتزيد مع كل ترقية.' },
]

export const member = {
    name: 'محمد العامري', code: 'MA-114520', rank: 'وكيل نجمة ماسية', joined: '2024-03-11',
    balance: 4850, totalEarnings: 26400, pending: 900, withdrawable: 3950,
    leftPv: 1820, rightPv: 1430, personalPv: 320, teamSize: 47,
}

export const networkTree = {
    root: { name: 'محمد العامري', rank: 'نجمة ماسية', pv: 320 },
    left: {
        name: 'سعيد الراشد', rank: 'نجمة', pv: 980,
        children: [{ name: 'هند القاسمي', pv: 420 }, { name: 'فهد الدوسري', pv: 380 }]
    },
    right: {
        name: 'ريم الزهراني', rank: 'نجمة', pv: 760,
        children: [{ name: 'طارق ياسين', pv: 310 }, { name: 'لمى عبدالله', pv: 240 }]
    },
}

export const downline = [
    { name: 'سعيد الراشد', level: 1, side: 'يسار', pv: 980, joined: '2024-05-02', active: true },
    { name: 'ريم الزهراني', level: 1, side: 'يمين', pv: 760, joined: '2024-06-18', active: true },
    { name: 'هند القاسمي', level: 2, side: 'يسار', pv: 420, joined: '2024-08-09', active: true },
    { name: 'فهد الدوسري', level: 2, side: 'يسار', pv: 380, joined: '2024-09-27', active: false },
    { name: 'طارق ياسين', level: 2, side: 'يمين', pv: 310, joined: '2025-01-14', active: true },
    { name: 'لمى عبدالله', level: 2, side: 'يمين', pv: 240, joined: '2025-02-21', active: true },
]

export const commissions = [
    { date: '2026-05-18', type: 'مبيعات شخصية', from: 'شراء دورة React', amount: 70, status: 'مكتملة' },
    { date: '2026-05-14', type: 'شبكة ثنائية', from: 'ساق يسار — مطابقة', amount: 120, status: 'مكتملة' },
    { date: '2026-05-09', type: 'مكافأة مطابقة', from: 'الجيل الأول', amount: 45, status: 'مكتملة' },
    { date: '2026-05-03', type: 'مبيعات شخصية', from: 'شراء دورة التسويق', amount: 50, status: 'قيد المراجعة' },
    { date: '2026-04-28', type: 'بونص رتبة', from: 'رتبة نجمة ماسية', amount: 300, status: 'مكتملة' },
    { date: '2026-04-20', type: 'شبكة ثنائية', from: 'ساق يمين — مطابقة', amount: 95, status: 'مكتملة' },
]

export const withdrawals = [
    { date: '2026-04-30', amount: 1200, method: 'تحويل بنكي', status: 'تم التحويل' },
    { date: '2026-03-31', amount: 900, method: 'محفظة إلكترونية', status: 'تم التحويل' },
    { date: '2026-02-28', amount: 650, method: 'تحويل بنكي', status: 'تم التحويل' },
]

export const myCourses = [
    { slug: 'digital-marketing-2026', progress: 64, last: 'تطبيق عملي أول', next: 'أخطاء شائعة وتصحيحها' },
    { slug: 'meta-ads', progress: 38, last: 'المفاهيم التي لا بد منها', next: 'تطبيق عملي أول' },
    { slug: 'team-building', progress: 12, last: 'كيف تستفيد من الدورة', next: 'الأدوات التي سنستخدمها' },
    { slug: 'excel-analytics', progress: 100, last: 'تصميم لوحة معلومات', next: 'مكتملة' },
]

export const certificates = [
    { title: 'تحليل البيانات بـ Excel من البداية', date: '2026-04-12', id: 'MH-EX-8841' },
    { title: 'أساسيات التسويق الرقمي', date: '2026-02-03', id: 'MH-DM-7712' },
]

export const notifications = [
    { title: 'أُضيفت عمولة جديدة إلى محفظتك', time: 'قبل ساعتين', unread: true },
    { title: 'تمت ترقيتك إلى رتبة وكيل نجمة ماسية', time: 'أمس', unread: true },
    { title: 'دورة جديدة في مسار التسويق الرقمي', time: 'قبل 3 أيام', unread: false },
    { title: 'تذكير: لديك درس غير مكتمل', time: 'قبل 5 أيام', unread: false },
]

export const testimonials = [
    { name: 'عبدالرحمن السالم', role: 'شريك — الدمام', text: 'بدأت بدورة واحدة ثم صرت أشرحها لفريقي. أول شهر جبت فيه عمولة كانت 240 ريال، بعد ستة أشهر وصلت 3 آلاف شهريًا.' },
    { name: 'منال الحارثي', role: 'مصممة مستقلة — جدة', text: 'المحتوى العربي نادر، وهنا الدروس مكتوبة بلغة نفهمها. دورة الهوية البصرية غيّرت طريقة تقديمي للعميل تمامًا.' },
    { name: 'يوسف بن عمر', role: 'موظف — مسقط', text: 'أهم شيء أن لوحة الشريك واضحة: أعرف من أين جاءت كل عمولة ومتى تُصرف. لا توجد أرقام غامضة.' },
]