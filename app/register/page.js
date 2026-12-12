'use client'

import Link from 'next/link'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function RegisterForm() {
    const params = useSearchParams()
    const [plan, setPlan] = useState(params.get('plan') || 'free')

    return (
        <div className="auth-card" style={{ maxWidth: '520px' }}>
            <Link href="/" className="brand-logo mb-4">
                <span className="brand-mark">م</span> مهارة
            </Link>

            <h1 className="h5 fw-bold mb-1">إنشاء حساب جديد</h1>
            <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                التسجيل مجاني ولا يتطلب بطاقة بنكية.
            </p>

            <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                    <label className="form-label">الاسم الكامل</label>
                    <input className="form-control" required placeholder="محمد العامري" />
                </div>
                <div className="row g-2 mb-3">
                    <div className="col-md-6">
                        <label className="form-label">البريد الإلكتروني</label>
                        <input type="email" className="form-control" required placeholder="name@example.com" dir="ltr" />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">رقم الجوال</label>
                        <input className="form-control" required placeholder="05xxxxxxxx" dir="ltr" />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">كلمة المرور</label>
                    <input type="password" className="form-control" required placeholder="8 أحرف على الأقل" dir="ltr" />
                </div>

                <div className="mb-3">
                    <label className="form-label">كود الإحالة (اختياري)</label>
                    <input className="form-control" placeholder="مثال: MA-114520" dir="ltr" />
                    <div className="form-text">إذا دعاك أحد الأعضاء، أدخل كوده ليصبح مسؤولك المباشر.</div>
                </div>

                <div className="mb-3">
                    <label className="form-label">نوع العضوية</label>
                    <select className="form-select" value={plan} onChange={(e) => setPlan(e.target.value)}>
                        <option value="free">عضو مجاني — 0 ر.س</option>
                        <option value="partner">شريك — 299 ر.س سنويًا</option>
                        <option value="premium">شريك بريميوم — 899 ر.س سنويًا</option>
                    </select>
                </div>

                <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" id="agree" required />
                    <label className="form-check-label" htmlFor="agree" style={{ fontSize: '.82rem' }}>
                        أوافق على <Link href="/terms" className="text-brand">الشروط والأحكام</Link> و
                        <Link href="/privacy" className="text-brand"> سياسة الخصوصية</Link>
                    </label>
                </div>

                <button className="btn btn-brand w-100 mb-3" type="submit">إنشاء الحساب</button>
            </form>

            <div className="text-center" style={{ fontSize: '.86rem' }}>
                لديك حساب بالفعل؟ <Link href="/login" className="text-brand fw-bold">سجّل الدخول</Link>
            </div>
        </div>
    )
}

export default function RegisterPage() {
    return (
        <div className="auth-wrap">
            <Suspense fallback={<div className="p-5 text-center">جارٍ التحميل…</div>}>
                <RegisterForm />
            </Suspense>
        </div>
    )
}