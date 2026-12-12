import { member, commissions, withdrawals } from '@/lib/data'
import { money } from '@/lib/format'

export const metadata = { title: 'المحفظة والعمولات | لوحة الشريك' }

export default function WalletPage() {
    return (
        <>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                <div>
                    <h1 className="h4 fw-bold mb-1">المحفظة والعمولات</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.88rem' }}>
                        آخر تحديث للكشف: 18 مايو 2026
                    </p>
                </div>
                <button className="btn btn-brand" type="button">طلب سحب</button>
            </div>

            <div className="row g-3 mb-4">
                {[
                    ['الرصيد القابل للسحب', money(member.withdrawable)],
                    ['قيد المراجعة', money(member.pending)],
                    ['إجمالي الأرباح', money(member.totalEarnings)],
                    ['الحد الأدنى للسحب', money(200)],
                ].map(([k, v]) => (
                    <div className="col-6 col-lg-3" key={k}>
                        <div className="stat-box">
                            <div className="label">{k}</div>
                            <div className="value" style={{ fontSize: '1.2rem' }}>{v}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card-flat p-4 mb-4">
                <h2 className="h6 fw-bold mb-3">كشف العمولات</h2>
                <div className="table-responsive">
                    <table className="table table-clean mb-0">
                        <thead>
                            <tr><th>التاريخ</th><th>النوع</th><th>المصدر</th><th>المبلغ</th><th>الحالة</th></tr>
                        </thead>
                        <tbody>
                            {commissions.map((c) => (
                                <tr key={c.date + c.amount}>
                                    <td dir="ltr">{c.date}</td>
                                    <td>{c.type}</td>
                                    <td className="text-muted-2">{c.from}</td>
                                    <td className="fw-bold">{money(c.amount)}</td>
                                    <td>
                                        <span
                                            className="badge"
                                            style={{
                                                background: c.status === 'مكتملة' ? 'var(--brand-soft)' : '#fdf3e3',
                                                color: c.status === 'مكتملة' ? 'var(--brand-dark)' : '#8a5a00',
                                            }}
                                        >
                                            {c.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="card-flat p-4">
                <h2 className="h6 fw-bold mb-3">سجل السحب</h2>
                <div className="table-responsive">
                    <table className="table table-clean mb-0">
                        <thead>
                            <tr><th>التاريخ</th><th>المبلغ</th><th>الطريقة</th><th>الحالة</th></tr>
                        </thead>
                        <tbody>
                            {withdrawals.map((w) => (
                                <tr key={w.date}>
                                    <td dir="ltr">{w.date}</td>
                                    <td className="fw-bold">{money(w.amount)}</td>
                                    <td className="text-muted-2">{w.method}</td>
                                    <td>{w.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}