import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useStoryStore } from '@/stores/useStoryStore'
import { useQuestionStore } from '@/stores/useQuestionStore'
import { supabase } from '@/lib/supabase'
import { trackPageView } from '@/lib/analytics'

const COLORS = ['#e63946', '#457b9d', '#f4a261', '#2a9d8f', '#264653', '#e9c46a']

export default function ResultsPage() {
  const { slug } = useParams()
  const { currentStory, fetchStoryBySlug } = useStoryStore()
  const { question, options, responses, fetchQuestionByStory, fetchResponses } = useQuestionStore()
  const [doctorAnswer, setDoctorAnswer] = useState(null)

  useEffect(() => {
    fetchStoryBySlug(slug)
  }, [slug, fetchStoryBySlug])

  useEffect(() => {
    if (currentStory) {
      fetchQuestionByStory(currentStory.id)
      trackPageView({ pageType: 'results', storyId: currentStory.id })
    }
  }, [currentStory, fetchQuestionByStory])

  useEffect(() => {
    if (question) {
      fetchResponses(question.id)
      supabase
        .from('doctor_answers')
        .select('*')
        .eq('question_id', question.id)
        .not('published_at', 'is', null)
        .single()
        .then(({ data }) => setDoctorAnswer(data))
    }
  }, [question, fetchResponses])

  const chartData = options.map((opt) => ({
    name: opt.option_text,
    value: responses.filter((r) => r.selected_option_id === opt.id).length,
  }))

  const totalResponses = responses.length

  return (
    <>
      <Helmet>
        <title>Résultats | {currentStory?.title || 'Les Réponses du Docteur'}</title>
      </Helmet>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 text-2xl font-bold md:text-3xl">{currentStory?.title}</h1>
          <p className="mb-2 text-lg text-muted-foreground">{question?.question_text}</p>
          <p className="mb-8 text-sm text-muted-foreground">{totalResponses} réponse{totalResponses > 1 ? 's' : ''}</p>

          {options.length > 0 && (
            <div className="mb-10 rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-semibold">Résultats du vote</h2>
              <div className="flex flex-col items-center gap-6 md:flex-row">
                <div className="h-64 w-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {chartData.map((_, idx) => (
                          <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-3">
                  {chartData.map((item, idx) => {
                    const pct = totalResponses > 0 ? Math.round((item.value / totalResponses) * 100) : 0
                    return (
                      <div key={idx}>
                        <div className="mb-1 flex justify-between text-sm">
                          <span className="font-medium">{item.name}</span>
                          <span className="text-muted-foreground">{pct}%</span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {doctorAnswer && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-xl border-2 border-primary bg-primary/5 p-6"
            >
              <h2 className="mb-4 text-xl font-bold text-primary">La réponse du Docteur</h2>
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {doctorAnswer.answer_content}
              </div>
              {doctorAnswer.media_url && (
                <img
                  src={doctorAnswer.media_url}
                  alt="Illustration de la réponse"
                  className="mt-4 w-full rounded-lg"
                  loading="lazy"
                />
              )}
            </motion.div>
          )}

          {!doctorAnswer && (
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <p className="text-muted-foreground">La réponse du Docteur sera bientôt dévoilée...</p>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-primary hover:underline"
            >
              Retour aux histoires
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  )
}
