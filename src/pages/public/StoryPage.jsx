import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useStoryStore } from '@/stores/useStoryStore'
import { trackPageView } from '@/lib/analytics'

export default function StoryPage() {
  const { slug } = useParams()
  const { currentStory, panels, loading, fetchStoryBySlug } = useStoryStore()

  useEffect(() => {
    fetchStoryBySlug(slug)
  }, [slug, fetchStoryBySlug])

  useEffect(() => {
    if (currentStory) {
      trackPageView({ pageType: 'story', storyId: currentStory.id })
    }
  }, [currentStory])

  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">Chargement...</div>
  }

  if (!currentStory) {
    return <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">Histoire introuvable.</div>
  }

  const episodes = [...new Set(panels.map((p) => p.episode))].sort((a, b) => a - b)

  return (
    <>
      <Helmet>
        <title>{currentStory.title} | Les Réponses du Docteur</title>
        <meta name="description" content={currentStory.description} />
        {currentStory.cover_image_url && (
          <meta property="og:image" content={currentStory.cover_image_url} />
        )}
      </Helmet>

      <section className="mx-auto max-w-4xl px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="mb-2 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent-foreground">
            {currentStory.theme}
          </span>
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">{currentStory.title}</h1>
          <p className="mb-8 text-muted-foreground">{currentStory.description}</p>
        </motion.div>

        <AnimatePresence>
          {episodes.map((ep) => (
            <div key={ep} className="mb-10">
              <h2 className="mb-4 text-xl font-semibold text-secondary">
                Épisode {ep}
              </h2>
              <div className="flex flex-col gap-4">
                {panels
                  .filter((p) => p.episode === ep)
                  .map((panel, i) => (
                    <motion.img
                      key={panel.id}
                      src={panel.image_url}
                      alt={`${currentStory.title} - Épisode ${ep} - Planche ${i + 1}`}
                      className="w-full rounded-lg border border-border shadow-sm"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      loading="lazy"
                    />
                  ))}
              </div>
            </div>
          ))}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Link
            to={`/question/${currentStory.slug}`}
            className="inline-block rounded-xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105 no-underline"
          >
            Donner votre réponse
          </Link>
        </motion.div>
      </section>
    </>
  )
}
