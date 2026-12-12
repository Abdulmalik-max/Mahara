import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Icon from '@/components/Icon'
import { plans, ranks, compensations } from '@/lib/data'
import { money } from '@/lib/format'

export const metadata = { title: 'العضوية والشراكة | مهارة' }

const faqs = [
    { q: 'هل العضوية اشتراك إلزامي؟', a: 'لا. يمكنك التسجيل كعضو مجاني والوصول إلى 12 دورة. عضوية الشريك اختيارية وتمنحك لوحة إحالة وعمولات.' },
    { q: 'كيف تُحسب عمولة الشبكة؟', a: 'تُحسب من حجم الأعمال في الساق الأضعف من شبكتك بنسبة 10% من الفارق بعد مطابقة الساقين، وتُضاف للمحفظة شهريًا.' },
    { q: 'متى أستطيع سحب العمولات؟', a: 'الحد الأدنى للسحب 200 ر.س، ويُصرف خلال 7 أيام عمل بعد طلب السحب، عبر تحويل بنكي أو محفظة إلكترونية.' },
    { q: 'هل تنتهي العضوية؟', a: 'عضوية الشريك سنوية وقابلة للتجديد. عند عدم التجديد تبقى دوراتك المكتملة متاحة لكن لوحة العمولات تتوقف.' },
]

export default function MembershipPage() {
    return (
        <>
            <SiteHeader />

            <section className="hero">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-7">
                            <span className="eyebrow">نظام العضوية</span>
                            <h1 className="mb-3">تعلّم، ثم شارك، ثم اكسب من الشبكة.</h1>
                            <p className="lead">
                                نظام شراكة ثنائي بسيط بلا تعقيد: عمولة على مبيعاتك، وعمولة على الساق الأضعف من
                                شبكتك، ومكافأة مطابقة على ثلاثة أجيال. كل شيء موضّح في لوحة الشريك.
                            </p>
                            <div className="d-flex gap-2 mt-4 flex-wrap">
                                <Link href="/register" className="btn btn-brand btn-lg">انضم كشريك</Link>
                                <Link href="/dashboard/wallet" className="btn btn-outline-brand btn-lg">شاهد المحفظة</Link>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="hero-panel">
                                <div className="fw-bold mb-2">مثال عمولة شهرية</div>
                                {[
                                    ['مبيعات شخصية (20%)', '350 ر.س'],
                                    ['شبكة ثنائية (10%)', '215 ر.س'],
                                    ['مكافأة مطابقة (5%)', '60 ر.س'],
                                    ['بونص رتبة', '300 ر.س'],
                                ].map(([k, v]) => (
                                    <div className="d-flex justify-content-between py-2 border-bottom" key={k} style={{ fontSize: '.88rem' }}>
                                        <span>{k}</span>
                                        <span className="fw-bold">{v}</span>
                                    </div>
                                ))}
                                <div className="d-flex justify-content-between pt-3">
                                    <span className="fw-bold">الإجمالي الشهري</span>
                                    <span className="fw-bold text-brand" style={{ fontSize: '1.1rem' }}>925 ر.س</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* الخطط */}
            <section className="section">
                <div className="container">
                    <div className="section-head text-center">
                        <h2 className="section-title">اختر العضوية</h2>
                        <p className="section-sub">يمكنك الترقية أو التخفيض في أي وقت.</p>
                    </div>
                    <div className="row g-4 justify-content-center">
                        {plans.map((p) => (
                            <div className="col-md-6 col-lg-4" key={p.id}>
                                <div
                                    className="card-flat p-4 h-100 d-flex flex-column"
                                    style={p.highlighted ? { borderColor: 'var(--brand)', borderWidth: 2 } : undefined}
                                >
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h3 className="h6 fw-bold mb-0">{p.name}</h3>
                                        {p.highlighted && <span className="badge badge-soft">الأكثر اختيارًا</span>}
                                    </div>
                                    <div className="mb-1">
                                        <span style={{ fontSize: '1.9rem', fontWeight: 800 }}>
                                            {p.price === 0 ? 'مجانًا' : money(p.price)}
                                        </span>
                                        <span className="text-muted-2" style={{ fontSize: '.82rem' }}> / {p.period}</span>
                                    </div>
                                    <p className="text-muted-2" style={{ fontSize: '.84rem' }}>{p.tagline}</p>
                                    <ul className="list-unstyled my-3 flex-grow-1">
                                        {p.features.map((f) => (
                                            <li className="d-flex gap-2 py-1" key={f} style={{ fontSize: '.86rem' }}>
                                                <Icon name="check" size={15} className="text-brand flex-shrink-0 mt-1" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/register"
                                        className={`btn w-100 ${p.highlighted ? 'btn-brand' : 'btn-outline-brand'}`}
                                    >
                                        {p.price === 0 ? 'سجّل مجانًا' : 'اشترك الآن'}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* خطة العمولات */}
            <section className="section bg-surface border-top border-bottom">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title">خطة العمولات</h2>
                        <p className="section-sub">أربعة مصادر دخل، كل واحد له كشف مستقل في المحفظة.</p>
                    </div>
                    <div className="row g-3">
                        {compensations.map((c) => (
                            <div className="col-md-6 col-lg-3" key={c.title}>
                                <div className="card-flat p-3 h-100">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h3 className="h6 fw-bold mb-0">{c.title}</h3>
                                        <span className="badge badge-soft">{c.value}</span>
                                    </div>
                                    <p className="mb-0" style={{ fontSize: '.85rem' }}>{c.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* الرتب */}
            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title">الرتب وشروط الترقية</h2>
                        <p className="section-sub">كل رتبة تُقاس بنقاط الحجم (PV). كل 1 PV = 1 ر.س من قيمة المبيعات.</p>
                    </div>
                    <div className="card-flat overflow-hidden">
                        <div className="table-responsive">
                            <table className="table table-clean align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th>الرتبة</th>
                                        <th>حد الحجم (PV)</th>
                                        <th>نسبة المكافأة</th>
                                        <th>الميزة الأساسية</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ranks.map((r, i) => (
                                        <tr key={r.name}>
                                            <td className="fw-bold">{i + 1}. {r.name}</td>
                                            <td>{r.pv.toLocaleString('en-US')}</td>
                                            <td>{r.bonus}</td>
                                            <td className="text-muted-2">{r.perk}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <p className="text-muted-2 mt-3" style={{ fontSize: '.8rem' }}>
                        * الشروط تفصيلية في العقد، والرتبة تُراجع شهريًا وقد تُحفظ إذا كان النشاط أقل من نصف الحد المطلوب.
                    </p>
                </div>
            </section>

            {/* الأسئلة */}
            <section className="section bg-surface border-top">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title">أسئلة عن العضوية</h2>
                    </div>
                    <div className="accordion" id="memberFaq">
                        {faqs.map((f, i) => (
                            <div className="accordion-item mb-2 border rounded" key={i}>
                                <h3 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed fw-bold"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#faq${i}`}
                                    >
                                        {f.q}
                                    </button>
                                </h3>
                                <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#memberFaq">
                                    <div className="accordion-body" style={{ fontSize: '.9rem' }}>{f.a}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SiteFooter />
        </>
    )
}