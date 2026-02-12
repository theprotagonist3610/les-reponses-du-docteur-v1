import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useStoryStore } from '@/stores/useStoryStore'
import { trackPageView } from '@/lib/analytics'

export default function ArchivesPage() {
  const { stories, loading, fetchStories } = useStoryStore()
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchStories('completed')
    trackPageView({ pageType: 'archives' })
  }, [fetchStories])

  const themes = [...new Set(stories.map((s) => s.theme).filter(Boolean))]
  const filtered = filter === 'all' ? stories : stories.filter((s) => s.theme === filter)

  return (
    <>
      <Helmet>
        <title>Archives | Les Réponses du Docteur</title>
        <meta name="description" content="Retrouvez toutes les histoires terminées du Docteur." />
      </Helmet>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold">Archives</h1>

        {themes.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer border-none ${
                filter === 'all' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Tout
            </button>
            {themes.map((theme) => (
              <button
                key={theme}
                onClick={() => setFilter(theme)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer border-none ${
                  filter === theme ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <p className="text-muted-foreground">Chargement...</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/histoire/${story.slug}`} className="group block no-underline">
                  <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
                    {story.cover_image_url && (
                      <img
                        src={story.cover_image_url}
                        alt={story.title}
                        className="h-48 w-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <div className="p-4">
                      <h3 className="mb-1 text-lg font-semibold text-card-foreground">{story.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{story.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <p className="text-center text-muted-foreground">Aucune histoire dans les archives.</p>
        )}
      </section>
    </>
  )
}
