interface StatsCardProps {
  label: string
  value: string | number
  sub?: string
  accent?: boolean
}

export default function StatsCard({ label, value, sub, accent = false }: StatsCardProps) {
  return (
    <div
      className="p-6 rounded-2xl"
      style={accent
        ? { background: 'var(--color-primary)', boxShadow: '0 4px 20px rgba(61,10,19,0.2)' }
        : { background: 'white', border: '1px solid var(--color-border)', boxShadow: '0 1px 8px rgba(61,10,19,0.04)' }
      }
    >
      <p className="text-xs tracking-widest uppercase mb-3"
        style={{ color: accent ? 'rgba(255,255,255,0.6)' : 'var(--color-text-muted)' }}>
        {label}
      </p>
      <p className="font-[var(--font-cormorant)] text-4xl font-light"
        style={{ color: accent ? 'white' : 'var(--color-primary)' }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs mt-2"
          style={{ color: accent ? 'rgba(255,255,255,0.5)' : 'var(--color-text-muted)' }}>
          {sub}
        </p>
      )}
    </div>
  )
}
