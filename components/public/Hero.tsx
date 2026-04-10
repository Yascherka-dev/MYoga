import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row -mt-24">
      <div className="flex-1 flex flex-col justify-center px-10 md:px-20 py-32 bg-white order-2 md:order-1">
        <p className="text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: 'var(--color-accent)' }}>
          Studio de yoga · Paris
        </p>
        <h1 className="font-[var(--font-cormorant)] font-light leading-none mb-6"
          style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', color: 'var(--color-text)' }}>
          L&apos;art du<br />
          <em style={{ color: 'var(--color-primary)' }}>yoga</em>
        </h1>
        <p className="text-lg font-light mb-12 max-w-sm leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}>
          Un espace dédié à votre pratique, votre équilibre et votre transformation intérieure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <Link href="/cours"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full text-xs tracking-widest uppercase font-medium transition-opacity hover:opacity-80"
            style={{ background: 'var(--color-primary)', color: 'white' }}>
            Nos cours
          </Link>
          <Link href="/cours"
            className="inline-flex items-center justify-center py-3 text-xs tracking-widest uppercase border-b transition-opacity hover:opacity-60"
            style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>
            Découvrir ↓
          </Link>
        </div>
      </div>

      <div className="flex-1 relative min-h-[50vh] md:min-h-screen order-1 md:order-2">
        <Image
          src="https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=1200&q=85"
          alt="Séance de yoga au studio Myoga"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(61,10,19,0.15))' }} />
      </div>
    </section>
  )
}
