import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export default function NotFound() {
    return (
        <>
            <SiteHeader />
            <div className="container py-5 text-center" style={{ maxWidth: '560px' }}>
                <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--brand)' }}>404</div>
                <h1 className="h5 fw-bold mb-2">الصفحة غير موجودة</h1>
                <p className="text-muted-2 mb-4">
                    الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت. جرّب البحث في الدورات.
                </p>
                <div className="d-flex justify-content-center gap-2">
                    <Link href="/" className="btn btn-brand">الرئيسية</Link>
                    <Link href="/courses" className="btn btn-ghost">تصفّح الدورات</Link>
                </div>
            </div>
            <SiteFooter />
        </>
    )
}