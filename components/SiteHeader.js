'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import Icon from './Icon'

const nav = [
    { href: '/', label: 'الرئيسية' },
    { href: '/courses', label: 'الدورات' },
    { href: '/instructors', label: 'المدربون' },
    { href: '/membership', label: 'العضوية والشراكة' },
    { href: '/about', label: 'من نحن' },
    { href: '/contact', label: 'اتصل بنا' },
]

export default function SiteHeader() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

    return (
        <>
            <div className="topbar">
                <div className="container d-flex justify-content-between align-items-center">
                    <span>خصم 20% على عضوية الشريك حتى نهاية الشهر</span>
                    <div className="d-none d-md-flex gap-3">
                        <a href="mailto:support@mahara.sa">support@mahara.sa</a>
                        <span>+966 55 123 4567</span>
                    </div>
                </div>
            </div>

            <header className="site-header">
                <nav className="navbar navbar-expand-lg container py-2">
                    <Link href="/" className="brand-logo">
                        <span className="brand-mark">م</span>
                        <span>
                            مهارة
                            <small className="d-block text-muted-2 fw-normal" style={{ fontSize: '.68rem', lineHeight: 1 }}>
                                تعلّم وابنِ شبكة
                            </small>
                        </span>
                    </Link>

                    <button
                        className="navbar-toggler d-lg-none"
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-label="القائمة"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
                        <ul className="navbar-nav mx-lg-auto mb-2 mb-lg-0 mt-3 mt-lg-0 gap-lg-1">
                            {nav.map((item) => (
                                <li className="nav-item" key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                                        onClick={() => setOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="d-flex gap-2 pb-3 pb-lg-0">
                            <Link href="/login" className="btn btn-ghost">دخول</Link>
                            <Link href="/register" className="btn btn-brand">انضم الآن</Link>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}