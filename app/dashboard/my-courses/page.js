import Link from 'next/link'
import CourseThumb from '@/components/CourseThumb'
import { myCourses, getCourse } from '@/lib/data'

export const metadata = { title: 'دوراتي | لوحة الشريك' }

export default function MyCoursesPage() {
    return (
        <>
            <h1 className="h4 fw-bold mb-1">دوراتي</h1>
            <p className="text-muted-2 mb-4" style={{ fontSize: '.88rem' }}>
                {myCourses.length} دورات مسجّلة · {myCourses.filter((c) => c.progress === 100).length} مكتملة
            </p>

            <div className="row g-3">
                {myCourses.map((item) => {
                    const course = getCourse(item.slug)
                    if (!course) return null
                    const done = item.progress === 100
                    return (
                        <div className="col-md-6 col-xl-4" key={item.slug}>
                            <div className="card-flat overflow-hidden h-100 d-flex flex-column">
                                <CourseThumb course={course} height={110} />
                                <div className="p-3 d-flex flex-column flex-grow-1">
                                    <h2 className="h6 fw-bold mb-1" style={{ fontSize: '.92rem' }}>{course.title}</h2>
                                    <p className="text-muted-2 mb-2" style={{ fontSize: '.78rem' }}>
                                        {done ? 'مكتملة' : `الدرس التالي: ${item.next}`}
                                    </p>
                                    <div className="progress mb-2">
                                        <div className="progress-bar" style={{ width: `${item.progress}%` }} />
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                        <span className="text-muted-2" style={{ fontSize: '.76rem' }}>{item.progress}%</span>
                                        <Link href={`/dashboard/learn/${course.slug}`} className="btn btn-brand btn-sm">
                                            {done ? 'مراجعة' : 'متابعة'}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}