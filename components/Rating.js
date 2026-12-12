import Icon from './Icon'
import { num } from '@/lib/format'

export default function Rating({ value, count }) {
    return (
        <span className="rating">
            <span className="num">{value}</span>
            <span className="stars">
                {[1, 2, 3, 4, 5].map((i) => (
                    <Icon key={i} name="star" size={12} filled className={i <= Math.round(value) ? '' : 'opacity-25'} />
                ))}
            </span>
            {count != null && <span className="count">({num(count)})</span>}
        </span>
    )
}