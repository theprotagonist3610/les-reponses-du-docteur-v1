import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from 'recharts'
import { supabase } from '@/lib/supabase'
import { exportToCSV } from '@/lib/export'

const COLORS = ['#e63946', '#457b9d', '#f4a261', '#2a9d8f', '#264653']

export default function AnalyticsPage() {
  const [dailyStats, setDailyStats] = useState([])
  const [sourceStats, setSourceStats] = useState([])
  const [storyStats, setStoryStats] = useState([])
  const [period, setPeriod] = useState(30)

  useEffect(() => {
    loadStats()
  }, [period])

  const loadStats = async () => {
    const since = new Date()
    since.setDate(since.getDate() - period)
    const sinceStr = since.toISOString().split('T')[0]

    const { data: daily } = await supabase
      .from('analytics_daily')
      .select('*')
      .gte('date', sinceStr)
      .order('date', { ascending: true })

    if (daily) {
      setDailyStats(daily.map((d) => ({
        date: new Date(d.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }),
        vues: d.total_views,
        visiteurs: d.unique_visitors,
        reponses: d.total_responses,
      })))

      const sources = {
        TikTok: daily.reduce((s, d) => s + (d.source_tiktok || 0), 0),
        Facebook: daily.reduce((s, d) => s + (d.source_facebook || 0), 0),
        WhatsApp: daily.reduce((s, d) => s + (d.source_whatsapp || 0), 0),
        Direct: daily.reduce((s, d) => s + (d.source_direct || 0), 0),
        Autre: daily.reduce((s, d) => s + (d.source_other || 0), 0),
      }
      setSourceStats(Object.entries(sources).map(([name, value]) => ({ name, value })).filter((s) => s.value > 0))
    }

    const { data: stories } = await supabase
      .from('stories')
      .select('id, title, slug')
      .eq('status', 'published')

    if (stories) {
      const statsPromises = stories.map(async (story) => {
        const { count: views } = await supabase
          .from('page_views')
          .select('id', { count: 'exact', head: true })
          .eq('story_id', story.id)
          .gte('created_at', since.toISOString())

        const { count: responses } = await supabase
          .from('responses')
          .select('id', { count: 'exact', head: true })
          .in('question_id',
            (await supabase.from('questions').select('id').eq('story_id', story.id)).data?.map((q) => q.id) || []
          )
          .gte('created_at', since.toISOString())

        return { name: story.title, vues: views || 0, reponses: responses || 0 }
      })

      setStoryStats(await Promise.all(statsPromises))
    }
  }

  const handleExport = () => {
    exportToCSV(dailyStats, `analytics-${period}j.csv`)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <div className="flex gap-2">
          {[7, 30, 90].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-lg px-4 py-2 text-sm font-medium cursor-pointer border-none transition-colors ${
                period === p ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {p}j
            </button>
          ))}
          <button
            onClick={handleExport}
            className="rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground cursor-pointer border-none"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <h2 className="mb-4 text-lg font-semibold">Activité quotidienne</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dee2e6" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="vues" stroke="#457b9d" strokeWidth={2} />
              <Line type="monotone" dataKey="reponses" stroke="#e63946" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <h2 className="mb-4 text-lg font-semibold">Sources de trafic</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={sourceStats} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {sourceStats.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-border bg-card p-6 lg:col-span-2"
        >
          <h2 className="mb-4 text-lg font-semibold">Engagement par histoire</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={storyStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dee2e6" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="vues" fill="#457b9d" radius={[4, 4, 0, 0]} />
              <Bar dataKey="reponses" fill="#e63946" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
