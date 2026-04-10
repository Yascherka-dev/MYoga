import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default async function AdminClientsPage() {
  const supabase = await createClient()

  const { data: clients } = await supabase
    .from('profiles')
    .select('*, bookings(count)')
    .eq('role', 'client')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">
        Clients ({clients?.length ?? 0})
      </h1>

      <div className="space-y-2">
        {clients?.map((client: any) => (
          <div key={client.id}
            className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                <span className="text-sm text-[var(--color-primary)] font-medium">
                  {client.full_name[0]?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--color-text)]">{client.full_name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Membre depuis {format(new Date(client.created_at), 'd MMM yyyy', { locale: fr })}
                </p>
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              {(client.bookings as { count: number }[])[0]?.count ?? 0} réservation(s)
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
