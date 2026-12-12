import Link from 'next/link'
import { site, categories } from '@/lib/data'

export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="brand-logo text-white mb-3">
                            <span className="brand-mark">م</span> مهارة
                        </div>
                        <p style={{ maxWidth: '22rem' }}>
                            منصة عربية للدورات التدريبية، مع نظام عضوية وشراكة يمنح الأعضاء عمولات على المبيعات الشخصية
                            ومبيعات الشبكة.
                        </p>
                        <p className="mb-0">{site.address}</p>
                    </div>

                    <div className="col-6 col-lg-2">
                        <h4>المنصة</h4>
                        <Link href="/courses">الدورات</Link>
                        <Link href="/instructors">المدربون</Link>
                        <Link href="/membership">العضوية</Link>
                        <Link href="/dashboard">لوحة الشريك</Link>
                    </div>

                    <div className="col-6 col-lg-2">
                        <h4>التصنيفات</h4>
                        {categories.slice(0, 5).map((c) => (
                            <Link key={c.slug} href={`/courses?cat=${c.slug}`}>{c.name}</Link>
                        ))}
                    </div>

                    <div className="col-lg-4">
                        <h4>الدعم</h4>
                        <Link href="/faq">الأسئلة الشائعة</Link>
                        <Link href="/contact">اتصل بنا</Link>
                        <Link href="/terms">الشروط والأحكام</Link>
                        <Link href="/privacy">سياسة الخصوصية</Link>
                        <div className="mt-3" style={{ fontSize: '.85rem' }}>
                            <div>{site.phone}</div>
                            <div>{site.email}</div>
                        </div>
                    </div>
                </div>

                <div className="bottom d-flex flex-wrap justify-content-between gap-2">
                    <span>© 2026 مهارة. جميع الحقوق محفوظة.</span>
                    <span>الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة.</span>
                </div>
            </div>
        </footer>
    )
}