import Link from 'next/link'
import Icon from '@/components/Icon'
import { member, myCourses, commissions, notifications, getCourse, networkTree } from '@/lib/data'
import { money, num } from '@/lib/format'

export const metadata = { title: 'نظرة عامة | لوحة الشريك' }

export default function DashboardHome() {
    const activeCourse = myCourses.find((c) => c.progress < 100)
    const course = getCourse(activeCourse.slug)

    return (
        <>
            <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
                <div>
                    <h1 className="h4 fw-bold mb-1">مرحبًا، {member.name.split(' ')[0]}</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.88rem' }}>
                        رتبتك الحالية: <strong>{member.rank}</strong> · كود العضوية: <span dir="ltr">{member.code}</span>
                    </p>
                </div>
                <Link href="/dashboard/network" className="btn btn-brand">دعوة عضو جديد</Link>
            </div>

            <div className="row g-3 mb-4">
                {[
                    { label: 'رصيد المحفظة', value: money(member.balance), icon: 'wallet' },
                    { label: 'إجمالي الأرباح', value: money(member.totalEarnings), icon: 'award' },
                    { label: 'حجم الساق الأضعف', value: `${num(member.rightPv)} PV`, icon: 'share' },
                    { label: 'أعضاء الشبكة', value: num(member.teamSize), icon: 'users' },
                ].map((s) => (
                    <div className="col-6 col-lg-3" key={s.label}>
                        <div className="stat-box">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <span className="label">{s.label}</span>
                                <Icon name={s.icon} size={16} className="text-brand" />
                            </div>
                            <div className="value">{s.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card-flat p-4 mb-4">
                        <h2 className="h6 fw-bold mb-3">أكمل من حيث توقفت</h2>
                        {course && (
                            <>
                                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '.86rem' }}>
                                    <span className="fw-bold">{course.title}</span>
                                    <span className="text-muted-2">{activeCourse.progress}%</span>
                                </div>
                                <div className="progress mb-2">
                                    <div className="progress-bar" style={{ width: `${activeCourse.progress}%` }} />
                                </div>
                                <p className="text-muted-2" style={{ fontSize: '.82rem' }}>
                                    الدرس التالي: {activeCourse.next}
                                </p>
                                <Link href={`/dashboard/learn/${course.slug}`} className="btn btn-brand btn-sm">
                                    متابعة التعلم
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="card-flat p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h2 className="h6 fw-bold mb-0">آخر العمولات</h2>
                            <Link href="/dashboard/wallet" className="text-brand" style={{ fontSize: '.82rem' }}>عرض الكل ←</Link>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-clean mb-0">
                                <thead>
                                    <tr><th>التاريخ</th><th>النوع</th><th>المصدر</th><th>المبلغ</th></tr>
                                </thead>
                                <tbody>
                                    {commissions.slice(0, 4).map((c) => (
                                        <tr key={c.date + c.amount}>
                                            <td dir="ltr">{c.date}</td>
                                            <td>{c.type}</td>
                                            <td className="text-muted-2">{c.from}</td>
                                            <td className="fw-bold">{money(c.amount)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card-flat p-4 mb-4">
                        <h2 className="h6 fw-bold mb-3">الإشعارات</h2>
                        {notifications.map((n) => (
                            <div className="d-flex gap-2 border-bottom py-2" key={n.title}>
                                <span
                                    style={{
                                        width: 7, height: 7, borderRadius: '50%', marginTop: 9, flexShrink: 0,
                                        background: n.unread ? 'var(--brand)' : '#cdd4d2',
                                    }}
                                />
                                <div>
                                    <div style={{ fontSize: '.85rem' }}>{n.title}</div>
                                    <div className="text-muted-2" style={{ fontSize: '.74rem' }}>{n.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card-flat p-4">
                        <h2 className="h6 fw-bold mb-3">ملخص الشبكة</h2>
                        <div className="d-flex justify-content-between py-2 border-bottom" style={{ fontSize: '.86rem' }}>
                            <span className="text-muted-2">الساق اليسار</span>
                            <span className="fw-bold">{num(member.leftPv)} PV</span>
                        </div>
                        <div className="d-flex justify-content-between py-2 border-bottom" style={{ fontSize: '.86rem' }}>
                            <span className="text-muted-2">الساق اليمين</span>
                            <span className="fw-bold">{num(member.rightPv)} PV</span>
                        </div>
                        <div className="d-flex justify-content-between py-2" style={{ fontSize: '.86rem' }}>
                            <span className="text-muted-2">حجمك الشخصي</span>
                            <span className="fw-bold">{num(member.personalPv)} PV</span>
                        </div>
                        <Link href="/dashboard/network" className="btn btn-outline-brand btn-sm w-100 mt-2">
                            تفاصيل الشبكة
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}