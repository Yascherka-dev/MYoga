import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'var(--color-surface)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/"
            className="font-[var(--font-cormorant)] text-3xl font-light tracking-[0.25em] uppercase inline-block"
            style={{ color: 'var(--color-primary)' }}>
            {process.env.NEXT_PUBLIC_STUDIO_NAME}
          </Link>
          <div className="h-px w-12 mx-auto mt-3" style={{ background: 'var(--color-accent)' }} />
        </div>
        <div className="rounded-2xl p-8 shadow-sm"
          style={{ background: 'white', border: '1px solid var(--color-border)' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
