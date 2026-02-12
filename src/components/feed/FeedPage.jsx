import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useBreakpoint from '@/hooks/useBreakpoint'
import ContextCard from './ContextCard'
import QuestionAnswerCard from './QuestionAnswerCard'
import CommentCard from './CommentCard'
import ContextDialog from './ContextDialog'

/* ── Placeholder data ──────────────────────────── */

const CONTEXTS = [
  {
    id: 1,
    title: 'Le mystère du sandwich volant',
    excerpt: "Un sandwich a été aperçu en plein vol au-dessus de la ville. Le Docteur mène l'enquête.",
    theme: 'Insolite',
    emoji: '🥪',
    image: null,
    questionsCount: 3,
    commentsCount: 12,
  },
  {
    id: 2,
    title: 'La recette secrète dévoilée ?',
    excerpt: "Quelqu'un prétend avoir découvert la recette secrète du Docteur. Vrai ou faux ?",
    theme: 'Gastronomie',
    emoji: '🤫',
    image: null,
    questionsCount: 2,
    commentsCount: 8,
  },
  {
    id: 3,
    title: "L'inflation frappe les baguettes",
    excerpt: "Le prix de la farine explose. Le Docteur analyse l'impact sur vos sandwichs préférés.",
    theme: 'Économie',
    emoji: '📈',
    image: null,
    questionsCount: 4,
    commentsCount: 21,
  },
  {
    id: 4,
    title: 'Match du siècle : Mayo vs Ketchup',
    excerpt: 'Le débat fait rage depuis des décennies. Il est temps de trancher une bonne fois pour toutes.',
    theme: 'Débat',
    emoji: '⚔️',
    image: null,
    questionsCount: 1,
    commentsCount: 45,
  },
]

const QUESTIONS_MAP = {
  1: [
    {
      id: 'q1',
      text: "D'après vous, comment un sandwich peut-il voler ?",
      type: 'qcm',
      options: [
        { id: 'a', label: 'Un drone déguisé', votes: 34 },
        { id: 'b', label: 'La magie du Docteur', votes: 58 },
        { id: 'c', label: 'Un coup de vent', votes: 12 },
      ],
      answer: null,
      responsesCount: 104,
    },
    {
      id: 'q2',
      text: 'Avez-vous déjà vu un aliment voler ?',
      type: 'open',
      options: null,
      answer: 'Le Docteur a parlé : tout est possible quand on y croit !',
      responsesCount: 47,
    },
    {
      id: 'q1b',
      text: 'Quelle est la vitesse maximale d\'un sandwich en vol ?',
      type: 'qcm',
      options: [
        { id: 'a', label: '10 km/h', votes: 22 },
        { id: 'b', label: '50 km/h', votes: 41 },
        { id: 'c', label: 'La vitesse de la lumière', votes: 87 },
      ],
      answer: null,
      responsesCount: 150,
    },
    {
      id: 'q1c',
      text: 'Quel type de sandwich vole le mieux selon vous ?',
      type: 'qcm',
      options: [
        { id: 'a', label: 'Le jambon-beurre classique', votes: 33 },
        { id: 'b', label: 'Le panini aérodynamique', votes: 76 },
        { id: 'c', label: 'Le wrap (effet frisbee)', votes: 94 },
        { id: 'd', label: 'Le club sandwich à étages', votes: 18 },
      ],
      answer: null,
      responsesCount: 221,
    },
    {
      id: 'q1d',
      text: 'Si vous pouviez faire voler un aliment, lequel choisiriez-vous ?',
      type: 'open',
      options: null,
      answer: 'Le Docteur recommande la pizza : grande surface portante, excellente stabilité en vol.',
      responsesCount: 63,
    },
    {
      id: 'q1e',
      text: 'Pensez-vous que les sandwichs volants devraient avoir un permis de vol ?',
      type: 'qcm',
      options: [
        { id: 'a', label: 'Absolument, question de sécurité', votes: 45 },
        { id: 'b', label: 'Non, liberté pour tous les sandwichs', votes: 112 },
        { id: 'c', label: 'Seulement au-dessus de 100m', votes: 29 },
      ],
      answer: null,
      responsesCount: 186,
    },
    {
      id: 'q1f',
      text: 'Avez-vous déjà rêvé d\'un sandwich volant ?',
      type: 'open',
      options: null,
      answer: null,
      responsesCount: 38,
    },
    {
      id: 'q1g',
      text: 'Le gouvernement devrait-il financer la recherche sur les sandwichs volants ?',
      type: 'qcm',
      options: [
        { id: 'a', label: 'Oui, c\'est l\'avenir', votes: 67 },
        { id: 'b', label: 'Non, il y a des priorités', votes: 54 },
        { id: 'c', label: 'Seulement si le Docteur dirige le projet', votes: 203 },
      ],
      answer: 'Le Docteur accepte la mission. Budget requis : 3 tonnes de pain et un ventilateur géant.',
      responsesCount: 324,
    },
  ],
  2: [
    {
      id: 'q3',
      text: 'Quel est selon vous l\'ingrédient secret ?',
      type: 'qcm',
      options: [
        { id: 'a', label: 'De l\'amour', votes: 89 },
        { id: 'b', label: 'Une épice rare', votes: 43 },
        { id: 'c', label: 'Un secret bien gardé', votes: 67 },
      ],
      answer: null,
      responsesCount: 199,
    },
  ],
  3: [
    {
      id: 'q4',
      text: 'Comment réagissez-vous face à la hausse des prix ?',
      type: 'open',
      options: null,
      answer: null,
      responsesCount: 31,
    },
  ],
  4: [
    {
      id: 'q5',
      text: 'Mayo ou Ketchup ?',
      type: 'qcm',
      options: [
        { id: 'a', label: 'Mayo forever', votes: 122 },
        { id: 'b', label: 'Ketchup master race', votes: 98 },
        { id: 'c', label: 'Les deux !', votes: 156 },
        { id: 'd', label: 'Aucun des deux', votes: 11 },
      ],
      answer: null,
      responsesCount: 387,
    },
  ],
}

const COMMENTS_MAP = {
  1: [
    { id: 'c1', pseudo: 'Marie', text: 'Trop drôle cette histoire ! 😂', date: 'il y a 2h' },
    { id: 'c2', pseudo: 'Karim', text: "J'ai vu la même chose à Brazza, un sandwich qui planait !", date: 'il y a 3h' },
    { id: 'c3', pseudo: null, text: 'Le Docteur nous cache quelque chose...', date: 'il y a 5h' },
  ],
  2: [
    { id: 'c4', pseudo: 'Fatou', text: "C'est forcément l'amour, on le sent dans chaque bouchée.", date: 'il y a 1h' },
    { id: 'c5', pseudo: 'Jean', text: 'La recette est unique, personne ne peut la copier.', date: 'il y a 4h' },
  ],
  3: [
    { id: 'c6', pseudo: 'Aïcha', text: "C'est dur pour tout le monde en ce moment.", date: 'il y a 30min' },
    { id: 'c7', pseudo: 'Patrick', text: 'Le Docteur trouvera toujours une solution !', date: 'il y a 1h' },
  ],
  4: [
    { id: 'c8', pseudo: 'Serge', text: 'MAYO. Pas de débat.', date: 'il y a 10min' },
    { id: 'c9', pseudo: 'Awa', text: 'Ketchup avec les frites, mayo avec le sandwich, point final.', date: 'il y a 25min' },
    { id: 'c10', pseudo: 'Le Docteur', text: 'Patience, ma réponse arrive bientôt...', date: 'il y a 1h' },
  ],
}

/* ── Tabs for mobile ───────────────────────────── */

const TABS = [
  { key: 'contexte', label: 'Contexte' },
  { key: 'questions', label: 'Questions' },
  { key: 'commentaires', label: 'Commentaires' },
]

/* ── Component ─────────────────────────────────── */

export default function FeedPage() {
  const { isMobile } = useBreakpoint()
  const [selectedId, setSelectedId] = useState(null)
  const [mobileTab, setMobileTab] = useState('contexte')
  const [dialogId, setDialogId] = useState(null)

  const selectedContext = CONTEXTS.find((c) => c.id === selectedId) || null
  const questions = selectedId ? QUESTIONS_MAP[selectedId] || [] : []
  const comments = selectedId ? COMMENTS_MAP[selectedId] || [] : []

  const dialogContext = CONTEXTS.find((c) => c.id === dialogId) || null
  const dialogQuestions = dialogId ? QUESTIONS_MAP[dialogId] || [] : []
  const dialogComments = dialogId ? COMMENTS_MAP[dialogId] || [] : []

  const handleSelect = (id) => {
    setSelectedId(id)
    setMobileTab('contexte')
  }

  const handleBack = () => {
    setSelectedId(null)
    setMobileTab('contexte')
  }

  /* ── Mobile layout ──────────────────────────── */
  if (isMobile) {
    return (
      <div className="min-h-screen">
        <AnimatePresence mode="wait">
          {!selectedId ? (
            /* Feed scrollable */
            <motion.div
              key="feed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4 px-4 py-6"
            >
              <h2 className="text-lg font-bold text-foreground">Fil d'actualité</h2>
              {CONTEXTS.map((ctx) => (
                <ContextCard
                  key={ctx.id}
                  context={ctx}
                  isSelected={false}
                  onClick={() => handleSelect(ctx.id)}
                />
              ))}
            </motion.div>
          ) : (
            /* Locked tabbed view */
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="flex flex-col"
            >
              {/* Back button */}
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-primary bg-transparent border-none cursor-pointer"
              >
                ← Retour au fil
              </button>

              {/* Tab bar */}
              <div className="flex border-b border-border">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setMobileTab(tab.key)}
                    className={`relative flex-1 py-3 text-center text-sm font-medium bg-transparent border-none cursor-pointer transition-colors ${
                      mobileTab === tab.key
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {tab.label}
                    {mobileTab === tab.key && (
                      <motion.span
                        layoutId="mobile-tab-indicator"
                        className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="px-4 py-4">
                <AnimatePresence mode="wait">
                  {mobileTab === 'contexte' && selectedContext && (
                    <motion.div
                      key="tab-contexte"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <ContextCard context={selectedContext} isSelected onClick={() => {}} />
                    </motion.div>
                  )}

                  {mobileTab === 'questions' && (
                    <motion.div
                      key="tab-questions"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-4"
                    >
                      {questions.length > 0 ? (
                        questions.map((q) => <QuestionAnswerCard key={q.id} question={q} />)
                      ) : (
                        <p className="text-center text-sm text-muted-foreground py-8">
                          Aucune question pour ce contexte.
                        </p>
                      )}
                    </motion.div>
                  )}

                  {mobileTab === 'commentaires' && (
                    <motion.div
                      key="tab-commentaires"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-3"
                    >
                      {comments.length > 0 ? (
                        comments.map((c) => <CommentCard key={c.id} comment={c} />)
                      ) : (
                        <p className="text-center text-sm text-muted-foreground py-8">
                          Aucun commentaire pour le moment.
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  /* ── Desktop layout ─────────────────────────── */
  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <motion.div
        layout
        className="flex items-start gap-6"
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Left column — context cards (scrolls with page) */}
        <motion.div
          layout
          className={`flex flex-col gap-4 ${
            selectedId ? 'w-1/3' : 'mx-auto w-full max-w-lg'
          }`}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <h2 className="text-lg font-bold text-foreground">
            {selectedId ? 'Contextes' : "Fil d'actualité"}
          </h2>
          {CONTEXTS.map((ctx) => (
            <ContextCard
              key={ctx.id}
              context={ctx}
              isSelected={ctx.id === selectedId}
              onClick={() => setSelectedId(ctx.id === selectedId ? null : ctx.id)}
              onRead={() => setDialogId(ctx.id)}
            />
          ))}
        </motion.div>

        {/* Middle column — questions / answers (sticky) */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              key="questions-col"
              layout
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '33.333%' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col overflow-hidden"
            >
              <h2 className="shrink-0 pb-4 text-lg font-bold text-foreground">Questions & Réponses</h2>
              <div className="scrollbar-hidden flex flex-col gap-4 overflow-y-auto">
                {questions.length > 0 ? (
                  questions.map((q) => <QuestionAnswerCard key={q.id} question={q} />)
                ) : (
                  <p className="text-sm text-muted-foreground">Aucune question pour ce contexte.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right column — comments (sticky) */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              key="comments-col"
              layout
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '33.333%' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col overflow-hidden"
            >
              <h2 className="shrink-0 pb-4 text-lg font-bold text-foreground">Commentaires</h2>
              <div className="scrollbar-hidden flex flex-col gap-3 overflow-y-auto">
                {comments.length > 0 ? (
                  comments.map((c) => <CommentCard key={c.id} comment={c} />)
                ) : (
                  <p className="text-sm text-muted-foreground">Aucun commentaire pour le moment.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Dialog desktop */}
      <ContextDialog
        context={dialogContext}
        questions={dialogQuestions}
        comments={dialogComments}
        onClose={() => setDialogId(null)}
      />
    </div>
  )
}
