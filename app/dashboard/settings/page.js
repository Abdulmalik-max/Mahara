'use client'

import { useState } from 'react'
import { member } from '@/lib/data'

export default function SettingsPage() {
    const [saved, setSaved] = useState(false)

    return (
        <>
            <h1 className="h4 fw-bold mb-1">الإعدادات</h1>
            <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                بيانات الحساب وبيانات الدفع والإشعارات.
            </p>

            {saved && <div className="alert alert-success py-2" style={{ fontSize: '.88rem' }}>تم حفظ التغييرات.</div>}

            <div className="row g-4">
                <div className="col-lg-7">
                    <form
                        className="card-flat p-4"
                        onSubmit={(e) => {
                            e.preventDefault()
                            setSaved(true)
                            setTimeout(() => setSaved(false), 2500)
                        }}
                    >
                        <h2 className="h6 fw-bold mb-3">البيانات الشخصية</h2>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">الاسم الكامل</label>
                                <input className="form-control" defaultValue={member.name} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">البريد الإلكتروني</label>
                                <input className="form-control" defaultValue="mohammed@example.com" dir="ltr" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">رقم الجوال</label>
                                <input className="form-control" defaultValue="0551234567" dir="ltr" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">المدينة</label>
                                <input className="form-control" defaultValue="الرياض" />
                            </div>

                            <div className="col-12"><hr className="divider my-2" /></div>

                            <h3 className="h6 fw-bold mb-0">بيانات السحب</h3>
                            <div className="col-md-6">
                                <label className="form-label">اسم البنك</label>
                                <input className="form-control" defaultValue="البنك الأهلي" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">رقم الآيبان</label>
                                <input className="form-control" defaultValue="SA00 0000 0000 0000 0000" dir="ltr" />
                            </div>
                        </div>

                        <button className="btn btn-brand mt-4" type="submit">حفظ التغييرات</button>
                    </form>
                </div>

                <div className="col-lg-5">
                    <div className="card-flat p-4 mb-4">
                        <h2 className="h6 fw-bold mb-3">الإشعارات</h2>
                        {['إشعارات العمولات', 'إشعارات الدورات الجديدة', 'رسائل فريق الدعم', 'تذكير الدروس'].map((n, i) => (
                            <div className="form-check form-switch mb-2" key={n}>
                                <input className="form-check-input" type="checkbox" id={`sw${i}`} defaultChecked={i < 3} />
                                <label className="form-check-label" htmlFor={`sw${i}`} style={{ fontSize: '.88rem' }}>{n}</label>
                            </div>
                        ))}
                    </div>

                    <div className="card-flat p-4">
                        <h2 className="h6 fw-bold mb-2">الأمان</h2>
                        <p className="text-muted-2" style={{ fontSize: '.84rem' }}>
                            آخر تسجيل دخول: 18 مايو 2026 من الرياض.
                        </p>
                        <button className="btn btn-ghost btn-sm" type="button">تغيير كلمة المرور</button>
                    </div>
                </div>
            </div>
        </>
    )
}