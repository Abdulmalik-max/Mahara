import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export const metadata = { title: 'من نحن | مهارة' }

export default function AboutPage() {
    return (
        <>
            <SiteHeader />
            <div className="bg-surface border-bottom py-5">
                <div className="container">
                    <h1 className="h2 fw-bold mb-2">من نحن</h1>
                    <p className="text-muted-2 mb-0" style={{ maxWidth: '40rem' }}>
                        مهارة منصة عربية للتعليم المهني، أُسست عام 2021، وتعمل على ربط التدريب العملي
                        بفرص دخل حقيقية للأفراد في المنطقة.
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-7">
                            <h2 className="h5 fw-bold mb-3">لماذا بدأنا</h2>
                            <p>
                                لاحظنا أن المحتوى التدريبي العربي إمّا مكلف جدًا، أو مترجم ترجمة ركيكة لا تناسب
                                سوقنا. في المقابل، كثير من المحترفين العرب يملكون خبرة حقيقية لكن لا يجدون طريقة
                                لتحويلها إلى دخل مستمر.
                            </p>
                            <p>
                                بنينا مهارة على فكرة واحدة: أن يكون التدريب عمليًا ومحليًا، وأن يمنح المتعلم طريقًا
                                واضحًا لتحويل ما تعلّمه إلى دخل، سواء عبر العمل الحر أو عبر نظام الشراكة.
                            </p>

                            <h2 className="h5 fw-bold mb-3 mt-4">كيف نعمل</h2>
                            <ul className="ps-3">
                                <li className="mb-2">نختار المدرّب بناءً على خبرة عملية موثّقة لا على عدد متابعيه.</li>
                                <li className="mb-2">كل دورة تُراجع من فريق المحتوى قبل النشر، وتُحدّث كل 12 شهرًا.</li>
                                <li className="mb-2">نظام الشراكة شفاف: كل عمولة لها كشف ومصدر وتاريخ صرف.</li>
                                <li className="mb-2">لا نسمح بوعود دخل مضمون في أي محتوى تسويقي.</li>
                            </ul>
                        </div>

                        <div className="col-lg-5">
                            <div className="card-flat p-4 mb-3">
                                <h3 className="h6 fw-bold mb-3">أرقام سريعة</h3>
                                {[
                                    ['سنوات في السوق', '5'],
                                    ['متعلم مسجّل', '12,400+'],
                                    ['دورة عربية', '120+'],
                                    ['شريك نشط', '1,850'],
                                ].map(([k, v]) => (
                                    <div className="d-flex justify-content-between border-bottom py-2" key={k} style={{ fontSize: '.9rem' }}>
                                        <span className="text-muted-2">{k}</span>
                                        <span className="fw-bold">{v}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="card-flat p-4">
                                <h3 className="h6 fw-bold mb-2">قيمنا</h3>
                                <p className="mb-0" style={{ fontSize: '.88rem' }}>
                                    الوضوح قبل الحماس، والصدق في الأرقام، واحترام وقت المتعلم. لا نبيع أحلامًا،
                                    نبيع مهارة يمكن قياسها.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <SiteFooter />
        </>
    )
}