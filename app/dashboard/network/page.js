import CopyField from '@/components/CopyField'
import { member, networkTree, downline } from '@/lib/data'
import { num } from '@/lib/format'

export const metadata = { title: 'شبكتي والإحالات | لوحة الشريك' }

export default function NetworkPage() {
    const link = `https://mahara.sa/register?ref=${member.code}`

    return (
        <>
            <h1 className="h4 fw-bold mb-1">شبكتي والإحالات</h1>
            <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                شارك رابطك، وتابع حجم أعمال كل ساق.
            </p>

            <div className="card-flat p-4 mb-4">
                <h2 className="h6 fw-bold mb-2">رابط الإحالة الخاص بك</h2>
                <div className="row g-2 align-items-center">
                    <div className="col-lg-8">
                        <CopyField value={link} />
                    </div>
                    <div className="col-lg-4">
                        <div className="text-muted-2" style={{ fontSize: '.8rem' }}>
                            كودك: <span className="fw-bold text-brand" dir="ltr">{member.code}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3 mb-4">
                {[
                    ['الساق اليسار', `${num(member.leftPv)} PV`],
                    ['الساق اليمين', `${num(member.rightPv)} PV`],
                    ['إجمالي الشبكة', `${num(member.teamSize)} عضوًا`],
                    ['الساق المؤهلة للعمولة', `${num(Math.min(member.leftPv, member.rightPv))} PV`],
                ].map(([k, v]) => (
                    <div className="col-6 col-lg-3" key={k}>
                        <div className="stat-box">
                            <div className="label">{k}</div>
                            <div className="value" style={{ fontSize: '1.15rem' }}>{v}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-lg-5">
                    <div className="card-flat p-4">
                        <h2 className="h6 fw-bold mb-3">هيكل الشبكة</h2>
                        <div className="tree">
                            <div className="node is-root">
                                {networkTree.root.name}
                                <small>{networkTree.root.rank} · {networkTree.root.pv} PV</small>
                            </div>
                            <div className="tree-line" />
                            <div className="tree-row">
                                <div className="node">
                                    {networkTree.left.name}
                                    <small>{networkTree.left.pv} PV</small>
                                </div>
                                <div className="node">
                                    {networkTree.right.name}
                                    <small>{networkTree.right.pv} PV</small>
                                </div>
                            </div>
                            <div className="tree-line" />
                            <div className="tree-row">
                                {networkTree.left.children.map((c) => (
                                    <div className="node" key={c.name}>
                                        {c.name}
                                        <small>{c.pv} PV</small>
                                    </div>
                                ))}
                                {networkTree.right.children.map((c) => (
                                    <div className="node" key={c.name}>
                                        {c.name}
                                        <small>{c.pv} PV</small>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-7">
                    <div className="card-flat p-4">
                        <h2 className="h6 fw-bold mb-3">أعضاء الشبكة</h2>
                        <div className="table-responsive">
                            <table className="table table-clean mb-0">
                                <thead>
                                    <tr><th>الاسم</th><th>الجيل</th><th>الساق</th><th>الحجم</th><th>الحالة</th></tr>
                                </thead>
                                <tbody>
                                    {downline.map((d) => (
                                        <tr key={d.name}>
                                            <td className="fw-bold">{d.name}</td>
                                            <td>{d.level}</td>
                                            <td>{d.side}</td>
                                            <td>{num(d.pv)} PV</td>
                                            <td>
                                                <span
                                                    className="badge"
                                                    style={{
                                                        background: d.active ? 'var(--brand-soft)' : '#f1efea',
                                                        color: d.active ? 'var(--brand-dark)' : '#7a8481',
                                                    }}
                                                >
                                                    {d.active ? 'نشط' : 'غير نشط'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}