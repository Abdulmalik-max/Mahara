'use client'

import { useState } from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { site } from '@/lib/data'

export default function ContactPage() {
    const [sent, setSent] = useState(false)

    return (
        <>
            <SiteHeader />
            <div className="bg-surface border-bottom py-4">
                <div className="container">
                    <h1 className="h3 fw-bold mb-1">اتصل بنا</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.9rem' }}>
                        نرد على الرسائل خلال يوم عمل واحد.
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-7">
                            <div className="card-flat p-4">
                                {sent ? (
                                    <div className="text-center py-5">
                                        <h2 className="h5 fw-bold">تم إرسال رسالتك</h2>
                                        <p className="text-muted-2">سنتواصل معك على البريد المُدخل خلال 24 ساعة.</p>
                                        <button className="btn btn-outline-brand" onClick={() => setSent(false)}>
                                            إرسال رسالة أخرى
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={(e) => {
                                            e.preventDefault()
                                            setSent(true)
                                        }}
                                    >
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label">الاسم الكامل</label>
                                                <input className="form-control" required placeholder="مثال: محمد العامري" />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">البريد الإلكتروني</label>
                                                <input type="email" className="form-control" required placeholder="name@example.com" dir="ltr" />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">رقم الجوال</label>
                                                <input className="form-control" placeholder="05xxxxxxxx" dir="ltr" />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">الموضوع</label>
                                                <select className="form-select">
                                                    <option>استفسار عن الدورات</option>
                                                    <option>استفسار عن العضوية والعمولات</option>
                                                    <option>مشكلة في الحساب</option>
                                                    <option>اقتراح تعاون</option>
                                                </select>
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label">الرسالة</label>
                                                <textarea className="form-control" rows="5" required placeholder="اكتب تفاصيل استفسارك..." />
                                            </div>
                                            <div className="col-12">
                                                <button className="btn btn-brand" type="submit">إرسال الرسالة</button>
                                            </div>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="card-flat p-4">
                                <h2 className="h6 fw-bold mb-3">معلومات التواصل</h2>
                                <div className="mb-3">
                                    <div className="text-muted-2" style={{ fontSize: '.8rem' }}>العنوان</div>
                                    <div style={{ fontSize: '.9rem' }}>{site.address}</div>
                                </div>
                                <div className="mb-3">
                                    <div className="text-muted-2" style={{ fontSize: '.8rem' }}>الهاتف</div>
                                    <div style={{ fontSize: '.9rem' }} dir="ltr">{site.phone}</div>
                                </div>
                                <div className="mb-3">
                                    <div className="text-muted-2" style={{ fontSize: '.8rem' }}>البريد</div>
                                    <div style={{ fontSize: '.9rem' }} dir="ltr">{site.email}</div>
                                </div>
                                <div>
                                    <div className="text-muted-2" style={{ fontSize: '.8rem' }}>ساعات العمل</div>
                                    <div style={{ fontSize: '.9rem' }}>{site.hours}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <SiteFooter />
        </>
    )
}