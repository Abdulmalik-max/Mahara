// app/terms/page.js
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export const metadata = { title: 'الشروط والأحكام | مهارة' }

export default function TermsPage() {
    return (
        <>
            <SiteHeader />
            <div className="container py-5" style={{ maxWidth: '820px' }}>
                <h1 className="h3 fw-bold mb-4">الشروط والأحكام</h1>
                <p className="text-muted-2" style={{ fontSize: '.85rem' }}>آخر تحديث: 1 ديسمبر 2026</p>

                <h2 className="h6 fw-bold mt-4">1. قبول الشروط</h2>
                <p>باستخدامك المنصة فإنك توافق على هذه الشروط. إن لم توافق، يُرجى عدم استخدام الخدمة.</p>

                <h2 className="h6 fw-bold mt-4">2. الحساب</h2>
                <p>أنت مسؤول عن سرية بيانات الدخول وعن كل نشاط يحدث تحت حسابك. يجب أن يكون عمرك 18 سنة على الأقل لفتح عضوية شريك.</p>

                <h2 className="h6 fw-bold mt-4">3. المحتوى</h2>
                <p>جميع الدورات محمية بحقوق الملكية. يُمنع إعادة نشرها أو بيعها أو مشاركة الحساب. المخالفة تؤدي إلى إيقاف الحساب دون استرداد.</p>

                <h2 className="h6 fw-bold mt-4">4. نظام الشراكة</h2>
                <p>
                    العمولات تُحسب على مبيعات مكتملة ومسددة، وتُضاف للمحفظة بعد فترة المراجعة. لا توجد أي
                    ضمانات لدخل محدد، والأرقام المعروضة أمثلة توضيحية فقط.
                </p>

                <h2 className="h6 fw-bold mt-4">5. السحب</h2>
                <p>الحد الأدنى للسحب 200 ر.س، ويُصرف خلال 7 أيام عمل. قد نطلب توثيق هوية قبل أول عملية سحب.</p>

                <h2 className="h6 fw-bold mt-4">6. التعديلات</h2>
                <p>قد نحدّث هذه الشروط، وسنعلمك بأي تغيير جوهري عبر البريد قبل 14 يومًا من سريانه.</p>
            </div>
            <SiteFooter />
        </>
    )
}