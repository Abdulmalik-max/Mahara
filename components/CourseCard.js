import Link from 'next/link'
import CourseThumb from './CourseThumb'
import Rating from './Rating'
import { catName, instructorName } from '@/lib/data'
import { money, num } from '@/lib/format'

export default function CourseCard({ course }) {
    return (
        <article className="course-card">
            <Link href={`/courses/${course.slug}`} aria-label={course.title}>
                <CourseThumb course={course} />
            </Link>
            <div className="course-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge badge-soft">{catName(course.cat)}</span>
                    <span className="text-muted-2" style={{ fontSize: '.75rem' }}>{course.hours} ساعة</span>
                </div>
                <h3 className="course-title">
                    <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                </h3>
                <p className="course-meta">{instructorName(course.ins)}</p>
                <div className="mb-2">
                    <Rating value={course.rating} count={course.reviews} />
                </div>
                <div className="mt-auto d-flex align-items-center justify-content-between">
                    <div>
                        <span className="price">{money(course.price)}</span>
                        <span className="price-old">{money(course.oldPrice)}</span>
                    </div>
                    <span className="text-muted-2" style={{ fontSize: '.76rem' }}>{num(course.students)} طالب</span>
                </div>
            </div>
        </article>
    )
}