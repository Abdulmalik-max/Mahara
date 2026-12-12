export const money = (n) => `${Number(n).toLocaleString('en-US')} ر.س`
export const num = (n) => Number(n).toLocaleString('en-US')
export const dateAr = (d) => new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d))
export const initials = (name) => name.trim().split(' ').slice(0, 2).map((w) => w[0]).join('')