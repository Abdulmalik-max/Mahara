import { certificates } from '@/lib/data'
import { dateAr } from '@/lib/format'

export const metadata = { title: 'الشهادات | لوحة الشريك' }

export default function CertificatesPage() {
    return (
        <>
            <h1 className="h4 fw-bold mb-1">الشهادات</h1>
            <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                تصدر الشهادة تلقائيًا بعد إكمال 100% من دروس الدورة.
            </p>

            <div className="row g-3">
                {certificates.map((c) => (
                    <div className="col-md-6" key={c.id}>
                        <div className="card-flat p-4 h-100">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <h2 className="h6 fw-bold mb-0">{c.title}</h2>
                                <span className="badge badge-soft">مكتملة</span>
                            </div>
                            <p className="text-muted-2 mb-3" style={{ fontSize: '.82rem' }}>
                                تاريخ الإصدار: {dateAr(c.date)} · رقم الشهادة: <span dir="ltr">{c.id}</span>
                            </p>
                            <div className="d-flex gap-2">
                                <button className="btn btn-brand btn-sm" type="button">تحميل PDF</button>
                                <button className="btn btn-ghost btn-sm" type="button">نسخ رابط التحقق</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}