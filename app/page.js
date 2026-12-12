import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import CourseCard from '@/components/CourseCard'
import CourseThumb from '@/components/CourseThumb'
import Icon from '@/components/Icon'
import { categories, featured, instructors, testimonials, compensations, ranks } from '@/lib/data'
import { num } from '@/lib/format'

export default function HomePage() {
  const top = featured()

  return (
    <>
      <SiteHeader />

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="eyebrow">منصة عربية · تعلّم واربح</span>
              <h1>تعلّم مهارة تُدرّ عليك دخلًا، وابنِ شبكة تبيع معك.</h1>
              <p className="lead">
                دورات عربية عملية في التسويق والإدارة والتصميم والتقنية. ومع كل عضوية شريك،
                تحصل على عمولات من مبيعاتك الشخصية ومن مبيعات شبكتك.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Link href="/courses" className="btn btn-brand btn-lg">تصفّح الدورات</Link>
                <Link href="/membership" className="btn btn-outline-brand btn-lg">نظام الشراكة</Link>
              </div>
              <div className="hero-stats">
                <div><strong>{num(12400)}+</strong><span>متعلم مسجّل</span></div>
                <div><strong>{num(120)}+</strong><span>دورة عربية</span></div>
                <div><strong>4.7</strong><span>متوسط التقييم</span></div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-panel">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold">الأكثر طلبًا هذا الشهر</span>
                  <span className="badge badge-soft">محدّث 2026</span>
                </div>
                {top.slice(0, 3).map((c) => (
                  <div className="mini-course" key={c.slug}>
                    <div className="mini-thumb overflow-hidden" style={{ width: 56 }}>
                      <CourseThumb course={c} height={56} />
                    </div>
                    <div className="flex-grow-1">
                      <Link href={`/courses/${c.slug}`} className="fw-bold d-block" style={{ fontSize: '.92rem' }}>
                        {c.title}
                      </Link>
                      <span className="text-muted-2" style={{ fontSize: '.78rem' }}>
                        {c.hours} ساعة · {num(c.students)} طالب
                      </span>
                    </div>
                  </div>
                ))}
                <div className="d-flex align-items-center justify-content-between mt-3 pt-3 border-top">
                  <span className="text-muted-2" style={{ fontSize: '.82rem' }}>
                    <Icon name="wallet" size={15} className="me-1" />
                    عمولة الشريك تصل إلى 30%
                  </span>
                  <Link href="/membership" className="fw-bold text-brand" style={{ fontSize: '.85rem' }}>
                    التفاصيل
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* التصنيفات */}
      <section className="section pb-0">
        <div className="container">
          <div className="section-head d-flex justify-content-between align-items-end flex-wrap gap-2">
            <div>
              <h2 className="section-title">اختر مسارك</h2>
              <p className="section-sub">سبعة مسارات مبنية على احتياج السوق العربي.</p>
            </div>
            <Link href="/courses" className="fw-bold text-brand">كل الدورات ←</Link>
          </div>
          <div className="row g-3">
            {categories.map((c) => (
              <div className="col-6 col-md-4 col-lg-3" key={c.slug}>
                <Link href={`/courses?cat=${c.slug}`} className="cat-tile">
                  <h3>{c.name}</h3>
                  <span>{c.count} دورة</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الدورات المميزة */}
      <section className="section">
        <div className="container">
          <div className="section-head d-flex justify-content-between align-items-end flex-wrap gap-2">
            <div>
              <h2 className="section-title">دورات يبدأ بها معظم الأعضاء</h2>
              <p className="section-sub">محتوى مصوّر، تمارين عملية، وشهادة عند الإتمام.</p>
            </div>
            <Link href="/courses" className="fw-bold text-brand">عرض الكل ←</Link>
          </div>
          <div className="row g-4">
            {top.map((c) => (
              <div className="col-sm-6 col-lg-4" key={c.slug}>
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* لماذا مهارة */}
      <section className="section bg-surface border-top border-bottom">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-4">
              <h2 className="section-title">ليست مجرد دورات</h2>
              <p className="section-sub">
                كل عضو يحصل على لوحة شريك واضحة: تعرف من اشترى عبر رابطك، وكم عمولتك، ومتى تُصرف.
              </p>
              <Link href="/dashboard" className="btn btn-brand mt-3">شاهد لوحة الشريك</Link>
            </div>
            <div className="col-lg-8">
              <div className="row g-3">
                {compensations.map((c) => (
                  <div className="col-md-6" key={c.title}>
                    <div className="card-flat p-3 h-100">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <h3 className="h6 fw-bold mb-0">{c.title}</h3>
                        <span className="badge badge-soft">{c.value}</span>
                      </div>
                      <p className="mb-0" style={{ fontSize: '.86rem' }}>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* شريط داكن: الشبكة */}
      <section className="dark-band">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-3">شبكة ثنائية بسيطة، بأرقام واضحة</h2>
              <p>
                تُبنى الشبكة على ساقين: يسار ويمين. تُحسب عمولة الشبكة من الساق الأضعف،
                فلا تتراكم مبيعات بلا مقابل. كل رتبة لها حد واضح من نقاط الحجم (PV).
              </p>
              <div className="row g-3 mt-2">
                {ranks.slice(1, 5).map((r) => (
                  <div className="col-6" key={r.name}>
                    <div className="card-flat p-2 px-3">
                      <div className="fw-bold" style={{ fontSize: '.88rem' }}>{r.name}</div>
                      <div style={{ fontSize: '.76rem' }}>{r.pv} PV · عمولة {r.bonus}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/membership" className="btn btn-brand mt-4">خطة العمولات كاملة</Link>
            </div>

            <div className="col-lg-6">
              <div className="tree">
                <div className="node is-root">
                  أنت
                  <small>320 PV</small>
                </div>
                <div className="tree-line" />
                <div className="tree-row">
                  <div className="node">ساق يسار<small>1,820 PV</small></div>
                  <div className="node">ساق يمين<small>1,430 PV</small></div>
                </div>
                <div className="tree-line" />
                <div className="tree-row">
                  <div className="node">عضو<small>980 PV</small></div>
                  <div className="node">عضو<small>760 PV</small></div>
                </div>
              </div>
              <p className="text-center mt-3 mb-0" style={{ fontSize: '.82rem' }}>
                عمولة الشبكة تُحسب من الساق الأضعف: 1,430 PV
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* المدربون */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">مدرّبون يعملون في السوق فعليًا</h2>
            <p className="section-sub">ليسوا مشاهير، لكنهم يشرحون ما يفعلونه كل يوم.</p>
          </div>
          <div className="row g-4">
            {instructors.slice(0, 4).map((i) => (
              <div className="col-sm-6 col-lg-3" key={i.slug}>
                <div className="card-flat p-3 h-100">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <div className="avatar">{i.name.charAt(0)}</div>
                    <div>
                      <div className="fw-bold" style={{ fontSize: '.92rem' }}>{i.name}</div>
                      <div className="text-muted-2" style={{ fontSize: '.76rem' }}>{i.role}</div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between text-muted-2" style={{ fontSize: '.78rem' }}>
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

      {/* آراء */}
      <section className="section bg-surface border-top">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">ماذا يقول الأعضاء</h2>
          </div>
          <div className="row g-4">
            {testimonials.map((t) => (
              <div className="col-md-4" key={t.name}>
                <div className="card-flat p-4 h-100">
                  <p style={{ fontSize: '.92rem' }}>«{t.text}»</p>
                  <div className="d-flex align-items-center gap-2 mt-3">
                    <div className="avatar">{t.name.charAt(0)}</div>
                    <div>
                      <div className="fw-bold" style={{ fontSize: '.86rem' }}>{t.name}</div>
                      <div className="text-muted-2" style={{ fontSize: '.76rem' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="card-flat p-4 p-lg-5 d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
            <div>
              <h2 className="section-title mb-1">ابدأ بعضوية مجانية اليوم</h2>
              <p className="section-sub mb-0">جرّب 12 دورة مجانية، وارقِ إلى الشريك عندما تكون جاهزًا.</p>
            </div>
            <div className="d-flex gap-2">
              <Link href="/register" className="btn btn-brand btn-lg">إنشاء حساب</Link>
              <Link href="/courses" className="btn btn-ghost btn-lg">تصفّح أولًا</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}