import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useBreakpoint from '@/hooks/useBreakpoint'

/* ── Placeholder — questions existantes ────────── */

const AVAILABLE_THEMES = [
  'Insolite', 'Gastronomie', 'Économie', 'Débat', 'Sport',
  'Santé', 'Technologie', 'Culture', 'Politique', 'Humour',
  'Environnement', 'Société',
]

const EXISTING_QUESTIONS = [
  {
    id: 1,
    text: 'Pourquoi les sandwichs du Docteur sont-ils si bons ?',
    answer: "C'est le secret du Docteur : de bons ingrédients et beaucoup d'amour.",
    theme: 'Gastronomie',
  },
  {
    id: 2,
    text: 'Est-ce que le Docteur livre à domicile ?',
    answer: 'Pas encore, mais le Docteur y réfléchit sérieusement !',
    theme: 'Service',
  },
  {
    id: 3,
    text: 'Quel est le sandwich le plus commandé ?',
    answer: 'Le classique jambon-beurre reste indétrônable.',
    theme: 'Gastronomie',
  },
  {
    id: 4,
    text: 'Le Docteur a-t-il un diplôme de cuisine ?',
    answer: null,
    theme: 'Insolite',
  },
  {
    id: 5,
    text: 'Pourquoi le prix des sandwichs a augmenté ?',
    answer: "L'inflation touche tout le monde, mais le Docteur fait son maximum pour rester accessible.",
    theme: 'Économie',
  },
  {
    id: 6,
    text: 'Y a-t-il des options végétariennes ?',
    answer: 'Bien sûr ! Le Docteur propose plusieurs sandwichs végétariens.',
    theme: 'Gastronomie',
  },
  {
    id: 7,
    text: 'Le sandwich peut-il voler ?',
    answer: 'Le Docteur a parlé : tout est possible quand on y croit !',
    theme: 'Insolite',
  },
  {
    id: 8,
    text: 'Comment devenir partenaire du Docteur ?',
    answer: null,
    theme: 'Service',
  },
]

/* ── Component ─────────────────────────────────── */

export default function AskQuestionPage() {
  const { isMobile } = useBreakpoint()
  const [question, setQuestion] = useState('')
  const [selectedThemes, setSelectedThemes] = useState([])
  const [tagInput, setTagInput] = useState('')

  const similarQuestions = useMemo(() => {
    if (question.trim().length < 3) return []
    const words = question.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
    return EXISTING_QUESTIONS.filter((q) =>
      words.some((word) => q.text.toLowerCase().includes(word))
    )
  }, [question])

  const toggleTheme = (theme) => {
    setSelectedThemes((prev) =>
      prev.includes(theme) ? prev.filter((t) => t !== theme) : [...prev, theme]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setQuestion('')
    setSelectedThemes([])
    setTagInput('')
  }

  const similarCount = similarQuestions.length

  /* ── Shared: form block ─────────────────────── */
  const formBlock = (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-foreground">Poser une question</h1>
        <AnimatePresence>
          {similarCount > 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="rounded-full bg-accent/20 px-3 py-0.5 text-xs font-medium text-accent-foreground"
            >
              Questions similaires {similarCount}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Écrivez votre question ici..."
        rows={6}
        className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
      />

      {/* Theme badges */}
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Thématiques</p>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_THEMES.map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => toggleTheme(theme)}
              className={`rounded-full border px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                selectedThemes.includes(theme)
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      {/* Tag user */}
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Taguez un utilisateur @</p>
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          placeholder="@pseudo"
          className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={!question.trim()}
        className="self-start rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground border-none cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Envoyer ma question
      </button>
    </form>
  )

  /* ── Shared: similar questions list ─────────── */
  const similarList = (
    <div className="flex flex-col gap-3">
      {similarQuestions.map((q) => (
        <motion.div
          key={q.id}
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-4"
        >
          <span className="mb-2 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent-foreground">
            {q.theme}
          </span>
          <h4 className="mb-2 text-sm font-semibold text-card-foreground leading-snug">{q.text}</h4>
          {q.answer ? (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
              <p className="mb-1 text-xs font-medium text-primary">Réponse du Docteur</p>
              <p className="text-sm text-card-foreground leading-relaxed">{q.answer}</p>
            </div>
          ) : (
            <p className="text-xs italic text-muted-foreground">En attente de la réponse du Docteur...</p>
          )}
        </motion.div>
      ))}
    </div>
  )

  /* ── Mobile layout ──────────────────────────── */
  if (isMobile) {
    return (
      <div className="px-4 py-6">
        {formBlock}
        {similarCount > 0 && (
          <div className="mt-6">
            <h2 className="mb-4 text-base font-bold text-foreground">Questions similaires</h2>
            {similarList}
          </div>
        )}
      </div>
    )
  }

  /* ── Desktop layout ─────────────────────────── */
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex items-start gap-8">
        {/* Left — Form */}
        <div className="flex-1">
          {formBlock}
        </div>

        {/* Right — Similar questions (sticky) */}
        {similarCount > 0 && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 360 }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="sticky top-24 flex max-h-[calc(100vh-7rem)] w-[360px] shrink-0 flex-col overflow-hidden"
          >
            <h2 className="shrink-0 pb-4 text-base font-bold text-foreground">Questions similaires</h2>
            <div className="scrollbar-hidden flex-1 overflow-y-auto">
              {similarList}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
