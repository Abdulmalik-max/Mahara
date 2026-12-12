import { tones } from '@/lib/data'
import Icon from './Icon'

export default function CourseThumb({ course, height = 158 }) {
    return (
        <div className="course-thumb" style={{ background: tones[course.tone % tones.length], height }}>
            <span className="cat">{course.level}</span>
            <span className="play">
                <Icon name="play" size={16} filled />
            </span>
        </div>
    )
}