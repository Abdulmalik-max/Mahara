'use client'

import { useMemo, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import CourseCard from '@/components/CourseCard'
import { courses, categories } from '@/lib/data'

function CoursesContent() {
    const params = useSearchParams()
    const initialCat = params.get('cat') || 'all'

    const [q, setQ] = useState('')
    const [cat, setCat] = useState(initialCat)
    const [level, setLevel] = useState('all')
    const [sort, setSort] = useState('popular')

    const result = useMemo(() => {
        let list = courses.filter((c) => {
            const okQ = !q || c.title.includes(q) || c.sub.includes(q)
            const okCat = cat === 'all' || c.cat === cat
            const okLevel = level === 'all' || c.level === level
            return okQ && okCat && okLevel
        })
        if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
        if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
        if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
        if (sort === 'popular') list = [...list].sort((a, b) => b.students - a.students)
        return list
    }, [q, cat, level, sort])

    return (
        <>
            <SiteHeader />
            <div className="bg-surface border-bottom py-4">
                <div className="container">
                    <h1 className="h3 fw-bold mb-1">كل الدورات</h1>
                    <p className="text-muted-2 mb-0" style={{ fontSize: '.9rem' }}>
                        {result.length} دورة متاحة · محتوى عربي بالكامل
                    </p>
                </div>
            </div>

            <div className="container py-4">
                <div className="row g-4">
                    {/* الفلاتر */}
                    <aside className="col-lg-3">
                        <div className="card-flat p-3 mb-3">
                            <label className="form-label">بحث</label>
                            <input
                                className="form-control"
                                placeholder="ابحث باسم الدورة..."
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                            />
                        </div>

                        <div className="card-flat p-3 mb-3">
                            <div className="form-label">التصنيف</div>
                            <div className="d-flex flex-column gap-1">
                                <label className="d-flex align-items-center gap-2" style={{ fontSize: '.88rem' }}>
                                    <input type="radio" name="cat" checked={cat === 'all'} onChange={() => setCat('all')} />
                                    كل التصنيفات
                                </label>
                                {categories.map((c) => (
                                    <label key={c.slug} className="d-flex align-items-center gap-2" style={{ fontSize: '.88rem' }}>
                                        <input type="radio" name="cat" checked={cat === c.slug} onChange={() => setCat(c.slug)} />
                                        {c.name}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="card-flat p-3">
                            <div className="form-label">المستوى</div>
                            <div className="d-flex flex-column gap-1">
                                {['all', 'مبتدئ', 'متوسط', 'متقدم'].map((l) => (
                                    <label key={l} className="d-flex align-items-center gap-2" style={{ fontSize: '.88rem' }}>
                                        <input type="radio" name="level" checked={level === l} onChange={() => setLevel(l)} />
                                        {l === 'all' ? 'كل المستويات' : l}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* النتائج */}
                    <div className="col-lg-9">
                        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                            <span className="text-muted-2" style={{ fontSize: '.86rem' }}>
                                عرض {result.length} نتيجة
                            </span>
                            <select className="form-select w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
                                <option value="popular">الأكثر شعبية</option>
                                <option value="rating">الأعلى تقييمًا</option>
                                <option value="price-asc">السعر: من الأقل</option>
                                <option value="price-desc">السعر: من الأعلى</option>
                            </select>
                        </div>

                        {result.length === 0 ? (
                            <div className="card-flat p-5 text-center">
                                <h2 className="h6 fw-bold">لا توجد نتائج مطابقة</h2>
                                <p className="text-muted-2 mb-3">جرّب تعديل كلمات البحث أو إلغاء بعض الفلاتر.</p>
                                <button
                                    className="btn btn-outline-brand"
                                    onClick={() => { setQ(''); setCat('all'); setLevel('all') }}
                                >
                                    إعادة تعيين
                                </button>
                            </div>
                        ) : (
                            <div className="row g-4">
                                {result.map((c) => (
                                    <div className="col-sm-6 col-xl-4" key={c.slug}>
                                        <CourseCard course={c} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <SiteFooter />
        </>
    )
}

export default function CoursesPage() {
    return (
        <Suspense fallback={<div className="p-5 text-center">جارٍ التحميل…</div>}>
            <CoursesContent />
        </Suspense>
    )
}