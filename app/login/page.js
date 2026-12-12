'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function LoginPage() {
    const [show, setShow] = useState(false)

    return (
        <div className="auth-wrap">
            <div className="auth-card">
                <Link href="/" className="brand-logo mb-4">
                    <span className="brand-mark">م</span> مهارة
                </Link>

                <h1 className="h5 fw-bold mb-1">تسجيل الدخول</h1>
                <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                    أدخل بياناتك للوصول إلى دوراتك ولوحة الشريك.
                </p>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                        <label className="form-label">البريد الإلكتروني</label>
                        <input type="email" className="form-control" required placeholder="name@example.com" dir="ltr" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label d-flex justify-content-between">
                            <span>كلمة المرور</span>
                            <span className="text-brand" style={{ fontSize: '.8rem', cursor: 'pointer' }}>نسيت كلمة المرور؟</span>
                        </label>
                        <input
                            type={show ? 'text' : 'password'}
                            className="form-control"
                            required
                            placeholder="••••••••"
                            dir="ltr"
                        />
                        <div className="form-check mt-2">
                            <input className="form-check-input" type="checkbox" id="showPass" checked={show} onChange={() => setShow(!show)} />
                            <label className="form-check-label" htmlFor="showPass" style={{ fontSize: '.82rem' }}>
                                إظهار كلمة المرور
                            </label>
                        </div>
                    </div>

                    <button className="btn btn-brand w-100 mb-3" type="submit">دخول</button>
                </form>

                <div className="text-center" style={{ fontSize: '.86rem' }}>
                    ليس لديك حساب؟ <Link href="/register" className="text-brand fw-bold">أنشئ حسابًا</Link>
                </div>
                <div className="text-center mt-3">
                    <Link href="/" className="text-muted-2" style={{ fontSize: '.82rem' }}>← العودة للرئيسية</Link>
                </div>
            </div>
        </div>
    )
}