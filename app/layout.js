import 'bootstrap/dist/css/bootstrap.rtl.min.css'
import './globals.css'
import Script from 'next/script'

export const metadata = {
  title: 'مهارة | تعلّم مهارة وابنِ شبكة دخل',
  description:
    'منصة عربية للدورات التدريبية مع نظام عضوية وشراكة يمنحك عمولات من مبيعاتك ومبيعات شبكتك.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script src="/vendor/bootstrap.bundle.min.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}