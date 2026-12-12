'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import { member, notifications } from '@/lib/data'
import { initials } from '@/lib/format'

const items = [
    { href: '/dashboard', label: 'نظرة عامة', icon: 'grid' },
    { href: '/dashboard/my-courses', label: 'دوراتي', icon: 'book' },
    { href: '/dashboard/network', label: 'شبكتي والإحالات', icon: 'share' },
    { href: '/dashboard/wallet', label: 'المحفظة والعمولات', icon: 'wallet' },
    { href: '/dashboard/certificates', label: 'الشهادات', icon: 'award' },
    { href: '/dashboard/settings', label: 'الإعدادات', icon: 'users' },
]

export default function DashboardShell({ children }) {
    const pathname = usePathname()
    const unread = notifications.filter((n) => n.unread).length

    return (
        <div className="dash">
            <aside className="dash-side">
                <Link href="/" className="brand-logo px-2">
                    <span className="brand-mark">م</span> مهارة
                </Link>

                <nav className="dash-nav">
                    {items.map((it) => (
                        <Link
                            key={it.href}
                            href={it.href}
                            className={pathname === it.href ? 'active' : ''}
                        >
                            <Icon name={it.icon} size={16} />
                            {it.label}
                        </Link>
                    ))}
                </nav>

                <div className="side-foot mt-4 px-2" style={{ fontSize: '.8rem' }}>
                    <div className="text-muted-2">كود العضوية</div>
                    <div className="fw-bold" dir="ltr">{member.code}</div>
                    <Link href="/" className="btn btn-ghost btn-sm mt-3 w-100">العودة للموقع</Link>
                </div>
            </aside>

            <div className="dash-main">
                <header className="dash-top">
                    <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold">{member.name}</span>
                        <span className="badge badge-soft">{member.rank}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <span className="text-muted-2" style={{ fontSize: '.82rem' }}>
                            إشعارات ({unread})
                        </span>
                        <div className="avatar">{initials(member.name)}</div>
                    </div>
                </header>
                <main className="dash-content">{children}</main>
            </div>
        </div>
    )
}