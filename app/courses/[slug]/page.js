import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import CourseThumb from '@/components/CourseThumb'
import CourseCard from '@/components/CourseCard'
import Rating from '@/components/Rating'
import Icon from '@/components/Icon'
import {
    courses, getCourse, catName, instructorName, instructors, curriculumFor,
} from '@/lib/data'
import { money, num, dateAr } from '@/lib/format'

export function generateStaticParams() {
    return courses.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
    const { slug } = await params
    const course = getCourse(slug)
    return { title: course ? `${course.title} | مهارة` : 'دورة غير موجودة' }
}

export default async function CoursePage({ params }) {
    const { slug } = await params
    const course = getCourse(slug)
    if (!course) notFound()

    const instructor = instructors.find((i) => i.slug === course.ins)
    const curriculum = curriculumFor(course)
    const related = courses.filter((c) => c.cat === course.cat && c.slug !== course.slug).slice(0, 3)
    const totalLessons = curriculum.reduce((s, sec) => s + sec.lessons.length, 0)

    return (
        <>
            <SiteHeader />

            {/* رأس الدورة */}
            <section className="bg-surface border-bottom py-4">
                <div className="container">
                    <nav className="mb-2" style={{ fontSize: '.82rem' }}>
                        <Link href="/" className="text-muted-2">الرئيسية</Link>
                        <span className="text-muted-2"> / </span>
                        <Link href="/courses" className="text-muted-2">الدورات</Link>
                        <span className="text-muted-2"> / </span>
                        <Link href={`/courses?cat=${course.cat}`} className="text-muted-2">{catName(course.cat)}</Link>
                    </nav>

                    <div className="row g-4">
                        <div className="col-lg-8">
                            <span className="badge badge-soft mb-2">{catName(course.cat)}</span>
                            <h1 className="h2 fw-bold">{course.title}</h1>
                            <p className="text-muted-2" style={{ maxWidth: '38rem' }}>{course.sub}</p>

                            <div className="d-flex flex-wrap align-items-center gap-3" style={{ fontSize: '.86rem' }}>
                                <Rating value={course.rating} count={course.reviews} />
                                <span className="text-muted-2">{num(course.students)} طالب</span>
                                <span className="text-muted-2">{course.hours} ساعة</span>
                                <span className="text-muted-2">{totalLessons} درسًا</span>
                                <span className="text-muted-2">آخر تحديث {dateAr('2026-04-02')}</span>
                            </div>

                            <div className="d-flex align-items-center gap-2 mt-3">
                                <div className="avatar">{instructor?.name.charAt(0)}</div>
                                <div style={{ fontSize: '.85rem' }}>
                                    <div className="fw-bold">{instructorName(course.ins)}</div>
                                    <div className="text-muted-2">{instructor?.role}</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card-flat overflow-hidden" style={{ position: 'sticky', top: '96px' }}>
                                <CourseThumb course={course} height={180} />
                                <div className="p-3">
                                    <div className="d-flex align-items-baseline gap-2">
                                        <span className="price" style={{ fontSize: '1.5rem' }}>{money(course.price)}</span>
                                        <span className="price-old">{money(course.oldPrice)}</span>
                                    </div>
                                    <p className="text-muted-2 mt-1 mb-3" style={{ fontSize: '.8rem' }}>
                                        خصم {Math.round((1 - course.price / course.oldPrice) * 100)}% — ينتهي قريبًا
                                    </p>
                                    <Link href={`/dashboard/learn/${course.slug}`} className="btn btn-brand w-100 mb-2">
                                        اشترك في الدورة
                                    </Link>
                                    <Link href="/membership" className="btn btn-outline-brand w-100">
                                        أو انضم كشريك واحصل على خصم
                                    </Link>
                                    <ul className="list-unstyled mt-3 mb-0" style={{ fontSize: '.82rem' }}>
                                        <li className="d-flex gap-2 py-1"><Icon name="check" size={15} /> وصول مدى الحياة</li>
                                        <li className="d-flex gap-2 py-1"><Icon name="check" size={15} /> شهادة إتمام إلكترونية</li>
                                        <li className="d-flex gap-2 py-1"><Icon name="check" size={15} /> تمارين وملفات قابلة للتحميل</li>
                                        <li className="d-flex gap-2 py-1"><Icon name="check" size={15} /> ضمان استرداد 14 يومًا</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* المحتوى */}
            <section className="section">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card-flat p-4 mb-4">
                                <h2 className="h5 fw-bold mb-3">ماذا ستتعلم</h2>
                                <div className="row g-2">
                                    {course.outcomes.map((o) => (
                                        <div className="col-md-6 d-flex gap-2" key={o} style={{ fontSize: '.88rem' }}>
                                            <Icon name="check" size={16} className="text-brand flex-shrink-0 mt-1" />
                                            <span>{o}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="card-flat p-4 mb-4">
                                <h2 className="h5 fw-bold mb-3">محتوى الدورة</h2>
                                <p className="text-muted-2" style={{ fontSize: '.82rem' }}>
                                    {curriculum.length} أقسام · {totalLessons} درسًا · {course.hours} ساعة إجمالًا
                                </p>
                                {curriculum.map((sec, si) => (
                                    <div key={si} className="border-top py-3">
                                        <div className="fw-bold mb-2" style={{ fontSize: '.92rem' }}>
                                            {si + 1}. {sec.title}
                                        </div>
                                        {sec.lessons.map((l) => (
                                            <div className="lesson-item" key={l.id}>
                                                <span className="d-flex align-items-center gap-2">
                                                    <Icon name="play" size={13} />
                                                    {l.title}
                                                    {l.free && <span className="badge badge-soft">مجاني</span>}
                                                </span>
                                                <span className="text-muted-2" dir="ltr">{l.duration}</span>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            <div className="card-flat p-4 mb-4">
                                <h2 className="h5 fw-bold mb-3">المدرّب</h2>
                                <div className="d-flex gap-3">
                                    <div className="avatar" style={{ width: 56, height: 56, fontSize: '1.1rem' }}>
                                        {instructor?.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="fw-bold">{instructor?.name}</div>
                                        <div className="text-muted-2 mb-2" style={{ fontSize: '.82rem' }}>{instructor?.role}</div>
                                        <p style={{ fontSize: '.88rem' }}>{instructor?.bio}</p>
                                        <div className="d-flex gap-3 text-muted-2" style={{ fontSize: '.8rem' }}>
                                            <span>★ {instructor?.rating}</span>
                                            <span>{num(instructor?.students)} طالب</span>
                                            <span>{instructor?.courses} دورات</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card-flat p-4">
                                <h2 className="h5 fw-bold mb-3">تقييمات الطلاب</h2>
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <span style={{ fontSize: '2rem', fontWeight: 800 }}>{course.rating}</span>
                                    <div>
                                        <Rating value={course.rating} />
                                        <div className="text-muted-2" style={{ fontSize: '.8rem' }}>
                                            بناءً على {num(course.reviews)} تقييمًا
                                        </div>
                                    </div>
                                </div>
                                {[
                                    { n: 'ريم ع.', t: 'الشرح مرتب والتطبيق العملي هو الفرق. طبّقت أول حملة بعد أسبوع من الدورة.', r: 5 },
                                    { n: 'عبدالله م.', t: 'المحتوى جيد جدًا، تمنيت فقط أمثلة أكثر عن السوق السعودي.', r: 4 },
                                ].map((rev) => (
                                    <div key={rev.n} className="border-top py-3">
                                        <div className="d-flex align-items-center gap-2 mb-1">
                                            <div className="avatar" style={{ width: 30, height: 30, fontSize: '.72rem' }}>
                                                {rev.n.charAt(0)}
                                            </div>
                                            <span className="fw-bold" style={{ fontSize: '.86rem' }}>{rev.n}</span>
                                            <Rating value={rev.r} />
                                        </div>
                                        <p className="mb-0" style={{ fontSize: '.86rem' }}>{rev.t}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card-flat p-4">
                                <h2 className="h6 fw-bold mb-3">دورات مشابهة</h2>
                                <div className="d-flex flex-column gap-3">
                                    {related.map((c) => (
                                        <div key={c.slug}>
                                            <CourseCard course={c} />
                                        </div>
                                    ))}
                                    {related.length === 0 && (
                                        <p className="text-muted-2 mb-0" style={{ fontSize: '.85rem' }}>
                                            لا توجد دورات أخرى في هذا التصنيف حاليًا.
                                        </p>
                                    )}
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