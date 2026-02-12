import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const [stats, setStats] = useState({ stories: 0, responses: 0, visitors: 0, views: 0 })

  useEffect(() => {
    async function load() {
      const [stories, responses, visitors, views] = await Promise.all([
        supabase.from('stories').select('id', { count: 'exact', head: true }),
        supabase.from('responses').select('id', { count: 'exact', head: true }),
        supabase.from('visitors').select('id', { count: 'exact', head: true }),
        supabase.from('page_views').select('id', { count: 'exact', head: true }),
      ])
      setStats({
        stories: stories.count || 0,
        responses: responses.count || 0,
        visitors: visitors.count || 0,
        views: views.count || 0,
      })
    }
    load()
  }, [])

  const cards = [
    { label: 'Histoires', value: stats.stories, color: 'bg-primary' },
    { label: 'Réponses', value: stats.responses, color: 'bg-secondary' },
    { label: 'Visiteurs', value: stats.visitors, color: 'bg-accent' },
    { label: 'Pages vues', value: stats.views, color: 'bg-ring' },
  ]

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-3xl font-bold">{card.value.toLocaleString('fr-FR')}</p>
            <div className={`mt-3 h-1 w-12 rounded-full ${card.color}`} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
