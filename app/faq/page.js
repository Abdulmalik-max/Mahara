import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export const metadata = { title: 'الأسئلة الشائعة | مهارة' }

const groups = [
    {
        title: 'الحساب والدورات',
        items: [
            ['هل أحتاج بطاقة بنكية للتسجيل؟', 'لا. التسجيل مجاني ولا يتطلب أي بيانات دفع. البطاقة تُطلب فقط عند شراء دورة أو ترقية العضوية.'],
            ['كم مدة الوصول للدورة؟', 'وصول مدى الحياة للدورة التي تشتريها بشكل منفصل. دورات العضوية متاحة طوال فترة سريان العضوية.'],
            ['هل الشهادة معتمدة؟', 'الشهادة شهادة إتمام من مهارة وليست شهادة أكاديمية. تحمل رقمًا يمكن التحقق منه عبر صفحة الشهادات.'],
        ],
    },
    {
        title: 'العضوية والعمولات',
        items: [
            ['ما الفرق بين العضو والشريك؟', 'العضو يتعلم فقط. الشريك يحصل على كود إحالة ولوحة عمولات ونسبة من مبيعاته ومبيعات شبكته.'],
            ['هل يجب أن أشتري منتجات لأحصل على عمولة؟', 'لا. العمولة تُحسب من مبيعات العملاء عبر رابطك. لا يوجد شرط شراء شهري إجباري.'],
            ['كيف أعرف أن الأرقام صحيحة؟', 'كل عمولة في المحفظة مرتبطة بعملية شراء لها رقم وتاريخ ومصدر، ويمكنك تصدير الكشف كملف.'],
        ],
    },
    {
        title: 'الدفع والسحب',
        items: [
            ['ما وسائل الدفع المتاحة؟', 'مدى، فيزا، ماستركارد، وآبل باي. الأسعار تشمل ضريبة القيمة المضافة.'],
            ['ما الحد الأدنى للسحب؟', '200 ر.س، ويُصرف خلال 7 أيام عمل من تاريخ الطلب.'],
            ['هل يمكن استرداد المبلغ؟', 'نعم، خلال 14 يومًا من الشراء إذا لم تتجاوز 30% من محتوى الدورة.'],
        ],
    },
]

export default function FaqPage() {
    return (
        <>
            <SiteHeader />
            <div className="bg-surface border-bottom py-4">
                <div className="container">
                    <h1 className="h3 fw-bold mb-1">الأسئلة الشائعة</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.9rem' }}>
                        أهم ما يُسأل عنه المتعلمون والشركاء.
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: '820px' }}>
                    {groups.map((g, gi) => (
                        <div className="mb-4" key={g.title}>
                            <h2 className="h6 fw-bold mb-3">{g.title}</h2>
                            <div className="accordion" id={`faqGroup${gi}`}>
                                {g.items.map(([q, a], i) => (
                                    <div className="accordion-item mb-2 border rounded" key={q}>
                                        <h3 className="accordion-header">
                                            <button
                                                className="accordion-button collapsed fw-bold"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#g${gi}i${i}`}
                                            >
                                                {q}
                                            </button>
                                        </h3>
                                        <div id={`g${gi}i${i}`} className="accordion-collapse collapse" data-bs-parent={`#faqGroup${gi}`}>
                                            <div className="accordion-body" style={{ fontSize: '.9rem' }}>{a}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <SiteFooter />
        </>
    )
}