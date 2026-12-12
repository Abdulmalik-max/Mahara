import DashboardShell from '@/components/DashboardShell'

export const metadata = { title: 'لوحة الشريك | مهارة' }

export default function DashboardLayout({ children }) {
    return <DashboardShell>{children}</DashboardShell>
}