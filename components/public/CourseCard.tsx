import Link from 'next/link'
import Image from 'next/image'
import type { Course } from '@/types/database'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/cours/${course.id}`} className="block group">
      <article className="flex overflow-hidden rounded-xl border transition-all duration-300"
        style={{ background: 'white', borderColor: 'var(--color-border)', boxShadow: '0 2px 16px rgba(61,10,19,0.07)' }}>
        <div className="relative w-24 shrink-0" style={{ minHeight: '96px' }}>
          {course.image_url ? (
            <Image src={course.image_url} alt={course.title} fill
              className="object-cover" sizes="96px" loading="lazy" />
          ) : (
            <div className="w-full h-full flex items-center justify-center"
              style={{ background: 'var(--color-surface)' }}>
              <span className="font-[var(--font-cormorant)] text-3xl"
                style={{ color: 'var(--color-primary)', opacity: 0.4 }}>
                {course.category[0]}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 items-center justify-between px-4 py-3 gap-4">
          <div className="min-w-0">
            <div className="flex gap-1.5 mb-1.5 flex-wrap">
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(61,10,19,0.07)', color: 'var(--color-primary)' }}>
                {course.category}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(155,107,32,0.10)', color: 'var(--color-accent)' }}>
                {course.level}
              </span>
            </div>
            <h3 className="font-[var(--font-cormorant)] text-lg leading-tight truncate"
              style={{ color: 'var(--color-text)' }}>
              {course.title}
            </h3>
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>
              {course.instructor} · {course.duration_min} min
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="font-medium text-sm" style={{ color: 'var(--color-primary)' }}>
              {course.price.toFixed(2)} €
            </span>
            <span className="text-xs px-3 py-1.5 rounded-full tracking-widest uppercase transition-opacity group-hover:opacity-80"
              style={{ background: 'var(--color-primary)', color: 'white' }}>
              Voir
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
