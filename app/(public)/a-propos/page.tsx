export default function AProposPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">

      {/* Header */}
      <div className="text-center mb-20">
        <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: 'var(--color-accent)' }}>
          Notre histoire
        </p>
        <h1 className="font-[var(--font-cormorant)] text-6xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          À propos
        </h1>
        <div className="h-px w-16 mx-auto" style={{ background: 'var(--color-accent)' }} />
      </div>

      {/* Intro */}
      <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
        <div>
          <h2 className="font-[var(--font-cormorant)] text-3xl font-light mb-6"
            style={{ color: 'var(--color-primary)' }}>
            Un espace pensé pour votre pratique
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
            Myoga est né d'une conviction simple : le yoga transforme. Pas seulement le corps, mais l'esprit, le rapport à soi, la façon d'habiter le monde.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Nous avons créé un espace où chaque détail — la lumière, l'acoustique, les matériaux — invite au calme et à la présence.
          </p>
        </div>
        <div className="rounded-2xl aspect-square flex items-center justify-center"
          style={{ background: 'var(--color-surface)' }}>
          <span className="font-[var(--font-cormorant)] text-9xl font-light"
            style={{ color: 'var(--color-primary)', opacity: 0.15 }}>M</span>
        </div>
      </div>

      {/* Valeurs */}
      <div className="mb-20">
        <p className="text-xs tracking-[0.3em] uppercase text-center mb-10"
          style={{ color: 'var(--color-accent)' }}>
          Nos valeurs
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Accessibilité', text: 'Tous les niveaux sont les bienvenus. Débutant ou confirmé, vous trouverez votre place.' },
            { title: 'Authenticité', text: 'Des pratiques respectueuses de la tradition, transmises par des enseignants passionnés.' },
            { title: 'Bienveillance', text: 'Un environnement sans jugement, où chacun progresse à son rythme.' },
          ].map(v => (
            <div key={v.title} className="p-6 rounded-2xl border"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
              <div className="h-px w-8 mb-4" style={{ background: 'var(--color-accent)' }} />
              <h3 className="font-[var(--font-playfair)] text-lg mb-3" style={{ color: 'var(--color-text)' }}>
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Citation */}
      <div className="text-center py-16 rounded-2xl" style={{ background: 'var(--color-primary)' }}>
        <blockquote className="font-[var(--font-cormorant)] text-3xl font-light px-8"
          style={{ color: 'white' }}>
          &ldquo;Le yoga est le voyage de soi,<br />à travers soi, vers soi.&rdquo;
        </blockquote>
        <div className="h-px w-16 mx-auto mt-8" style={{ background: 'var(--color-accent)' }} />
      </div>

    </div>
  )
}
