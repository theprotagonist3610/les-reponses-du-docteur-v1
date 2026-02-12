import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useStoryStore } from '@/stores/useStoryStore'
import { useQuestionStore } from '@/stores/useQuestionStore'
import { useVisitorStore } from '@/stores/useVisitorStore'
import { trackPageView } from '@/lib/analytics'

export default function QuestionPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { currentStory, fetchStoryBySlug } = useStoryStore()
  const { question, options, hasAnswered, loading, fetchQuestionByStory, submitResponse } = useQuestionStore()
  const { visitor } = useVisitorStore()

  const [selectedOption, setSelectedOption] = useState(null)
  const [openAnswer, setOpenAnswer] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchStoryBySlug(slug)
  }, [slug, fetchStoryBySlug])

  useEffect(() => {
    if (currentStory) {
      fetchQuestionByStory(currentStory.id)
      trackPageView({ pageType: 'question', storyId: currentStory.id })
    }
  }, [currentStory, fetchQuestionByStory])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitResponse({
        questionId: question.id,
        selectedOptionId: selectedOption,
        openAnswer: openAnswer || null,
        visitorId: visitor?.id || null,
      })
      navigate(`/reponse/${slug}`)
    } catch {
      alert('Erreur lors de l\'envoi. Réessayez.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">Chargement...</div>
  }

  if (!question) {
    return <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">Aucune question active pour cette histoire.</div>
  }

  if (hasAnswered) {
    navigate(`/reponse/${slug}`, { replace: true })
    return null
  }

  const isMCQ = question.question_type === 'mcq_single' || question.question_type === 'mcq_multiple'

  return (
    <>
      <Helmet>
        <title>Question | {currentStory?.title || 'Les Réponses du Docteur'}</title>
        <meta name="description" content={question.question_text} />
      </Helmet>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 text-2xl font-bold md:text-3xl">{currentStory?.title}</h1>
          <p className="mb-8 text-lg text-muted-foreground">{question.question_text}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isMCQ && options.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                  selectedOption === opt.id
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={opt.id}
                  checked={selectedOption === opt.id}
                  onChange={() => setSelectedOption(opt.id)}
                  className="sr-only"
                />
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    selectedOption === opt.id ? 'border-primary bg-primary' : 'border-muted-foreground'
                  }`}
                >
                  {selectedOption === opt.id && <div className="h-2 w-2 rounded-full bg-white" />}
                </div>
                <span className="text-foreground">{opt.option_text}</span>
              </label>
            ))}

            {question.question_type === 'open' && (
              <textarea
                value={openAnswer}
                onChange={(e) => setOpenAnswer(e.target.value)}
                placeholder="Écrivez votre réponse ici..."
                rows={4}
                className="w-full rounded-xl border-2 border-border bg-card p-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
              />
            )}

            <motion.button
              type="submit"
              disabled={submitting || (isMCQ && !selectedOption) || (question.question_type === 'open' && !openAnswer.trim())}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground shadow-lg transition-opacity disabled:opacity-50 cursor-pointer border-none"
            >
              {submitting ? 'Envoi en cours...' : 'Envoyer ma réponse'}
            </motion.button>
          </form>
        </motion.div>
      </section>
    </>
  )
}
