import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { instructors } from '@/lib/data'
import { num } from '@/lib/format'

export const metadata = { title: 'المدربون | مهارة' }

export default function InstructorsPage() {
    return (
        <>
            <SiteHeader />
            <div className="bg-surface border-bottom py-4">
                <div className="container">
                    <h1 className="h3 fw-bold mb-1">المدرّبون</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.9rem' }}>
                        مدرّبون عرب يشرحون ما يمارسونه في عملهم اليومي.
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="row g-4">
                        {instructors.map((i) => (
                            <div className="col-md-6 col-lg-4" key={i.slug}>
                                <div className="card-flat p-4 h-100">
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <div className="avatar" style={{ width: 52, height: 52, fontSize: '1.1rem' }}>
                                            {i.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="h6 fw-bold mb-0">{i.name}</h2>
                                            <span className="text-muted-2" style={{ fontSize: '.8rem' }}>{i.role}</span>
                                        </div>
                                    </div>
                                    <p style={{ fontSize: '.88rem' }}>{i.bio}</p>
                                    <div className="d-flex justify-content-between border-top pt-3 text-muted-2" style={{ fontSize: '.8rem' }}>
                                        <span>{i.courses} دورات</span>
                                        <span>{num(i.students)} طالب</span>
                                        <span>★ {i.rating}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <SiteFooter />
        </>
    )
}