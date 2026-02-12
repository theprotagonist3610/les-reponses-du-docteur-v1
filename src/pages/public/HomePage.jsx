import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useStoryStore } from '@/stores/useStoryStore'
import { trackPageView } from '@/lib/analytics'

export default function HomePage() {
  const { stories, loading, fetchStories } = useStoryStore()

  useEffect(() => {
    fetchStories()
    trackPageView({ pageType: 'home' })
  }, [fetchStories])

  return (
    <>
      <Helmet>
        <title>Les Réponses du Docteur</title>
        <meta name="description" content="Histoires en BD basées sur l'actualité. Répondez aux questions du Docteur !" />
      </Helmet>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Les Réponses <span className="text-primary">du Docteur</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Des histoires en BD, des questions en suspens, vos réponses et celles du Docteur.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center text-muted-foreground">Chargement des histoires...</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/histoire/${story.slug}`} className="group block no-underline">
                  <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
                    {story.cover_image_url && (
                      <img
                        src={story.cover_image_url}
                        alt={story.title}
                        className="h-48 w-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    <div className="p-4">
                      <span className="mb-2 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent-foreground">
                        {story.theme}
                      </span>
                      <h3 className="mb-1 text-lg font-semibold text-card-foreground">
                        {story.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {story.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && stories.length === 0 && (
          <p className="text-center text-muted-foreground">Aucune histoire publiée pour le moment.</p>
        )}
      </section>
    </>
  )
}
