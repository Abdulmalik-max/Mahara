import Link from 'next/link'
import { notFound } from 'next/navigation'
import Icon from '@/components/Icon'
import { getCourse, curriculumFor, courses, myCourses } from '@/lib/data'

export function generateStaticParams() {
    return courses.map((c) => ({ slug: c.slug }))
}

export default async function LearnPage({ params }) {
    const { slug } = await params
    const course = getCourse(slug)
    if (!course) notFound()

    const curriculum = curriculumFor(course)
    const progress = myCourses.find((m) => m.slug === slug)?.progress ?? 0
    const current = curriculum[1]?.lessons[0]

    return (
        <>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <div>
                    <Link href="/dashboard/my-courses" className="text-muted-2" style={{ fontSize: '.82rem' }}>
                        ← دوراتي
                    </Link>
                    <h1 className="h5 fw-bold mb-0 mt-1">{course.title}</h1>
                </div>
                <span className="badge badge-soft">{progress}% مكتمل</span>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="video-box mb-3">
                        <div className="play-big">
                            <Icon name="play" size={22} filled />
                        </div>
                        <span style={{ position: 'absolute', bottom: 12, insetInlineStart: 14, fontSize: '.8rem' }}>
                            {current?.title} — {current?.duration}
                        </span>
                    </div>

                    <div className="card-flat p-4 mb-3">
                        <h2 className="h6 fw-bold mb-2">عن هذا الدرس</h2>
                        <p className="mb-0" style={{ fontSize: '.9rem' }}>
                            في هذا الدرس نطبّق ما تعلمناه على مثال واقعي من السوق العربي، ونراجع النتائج
                            خطوة بخطوة. الملفات المرفقة متاحة في تبويب «الملفات».
                        </p>
                    </div>

                    <div className="d-flex justify-content-between">
                        <button className="btn btn-ghost">الدرس السابق</button>
                        <button className="btn btn-brand">إكمال الدرس والانتقال</button>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card-flat p-3">
                        <div className="d-flex justify-content-between align-items-center mb-2 px-2">
                            <span className="fw-bold" style={{ fontSize: '.9rem' }}>محتوى الدورة</span>
                            <span className="text-muted-2" style={{ fontSize: '.76rem' }}>
                                {curriculum.reduce((s, x) => s + x.lessons.length, 0)} درسًا
                            </span>
                        </div>
                        <div style={{ maxHeight: 520, overflowY: 'auto' }}>
                            {curriculum.map((sec, si) => (
                                <div key={si} className="mb-2">
                                    <div className="px-2 py-1 text-muted-2 fw-bold" style={{ fontSize: '.78rem' }}>
                                        القسم {si + 1}: {sec.title}
                                    </div>
                                    {sec.lessons.map((l) => (
                                        <div
                                            className={`lesson-item ${l.id === current?.id ? 'is-current' : ''}`}
                                            key={l.id}
                                        >
                                            <span className="d-flex align-items-center gap-2">
                                                <Icon name={l.id < (current?.id || 0) ? 'check' : 'play'} size={13} />
                                                {l.title}
                                            </span>
                                            <span className="text-muted-2" dir="ltr" style={{ fontSize: '.75rem' }}>{l.duration}</span>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}