// app/privacy/page.js
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

export const metadata = { title: 'سياسة الخصوصية | مهارة' }

export default function PrivacyPage() {
    return (
        <>
            <SiteHeader />
            <div className="container py-5" style={{ maxWidth: '820px' }}>
                <h1 className="h3 fw-bold mb-4">سياسة الخصوصية</h1>
                <p className="text-muted-2" style={{ fontSize: '.85rem' }}>آخر تحديث: 1 ديسمبر 2026</p>

                <h2 className="h6 fw-bold mt-4">البيانات التي نجمعها</h2>
                <p>الاسم، البريد، رقم الجوال، وسجل المشتريات وأنشطة التعلم. لا نجمع بيانات بطاقات الدفع على خوادمنا.</p>

                <h2 className="h6 fw-bold mt-4">كيف نستخدمها</h2>
                <p>لتشغيل الحساب، إصدار الشهادات، حساب العمولات، وإرسال إشعارات الخدمة. لا نبيع بياناتك لأي طرف ثالث.</p>

                <h2 className="h6 fw-bold mt-4">ملفات تعريف الارتباط</h2>
                <p>نستخدمها لتذكر تسجيل الدخول وقياس أداء الصفحات. يمكنك تعطيلها من إعدادات المتصفح.</p>

                <h2 className="h6 fw-bold mt-4">حقوقك</h2>
                <p>يمكنك طلب نسخة من بياناتك أو حذف حسابك عبر التواصل مع الدعم، وسنستجيب خلال 30 يومًا.</p>
            </div>
            <SiteFooter />
        </>
    )
}