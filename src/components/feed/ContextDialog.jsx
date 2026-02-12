import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import ContextCard from './ContextCard'
import QuestionAnswerCard from './QuestionAnswerCard'
import CommentCard from './CommentCard'

const TABS = [
  { key: 'contexte', label: 'Contexte' },
  { key: 'questions', label: 'Questions & Réponses' },
  { key: 'commentaires', label: 'Commentaires' },
]

export default function ContextDialog({ context, questions, comments, onClose }) {
  const [activeTab, setActiveTab] = useState('contexte')

  return (
    <AnimatePresence>
      {context && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 z-50 mx-auto my-auto flex max-h-[85vh] max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-lg font-bold text-card-foreground">{context.title}</h2>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-transparent border-none text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tab bar */}
            <div className="flex shrink-0 border-b border-border px-6">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative px-4 py-3 text-sm font-medium bg-transparent border-none cursor-pointer transition-colors ${
                    activeTab === tab.key
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <motion.span
                      layoutId="dialog-tab-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="scrollbar-hidden flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">
                {activeTab === 'contexte' && (
                  <motion.div
                    key="d-contexte"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <ContextCard context={context} isSelected onClick={() => {}} />
                  </motion.div>
                )}

                {activeTab === 'questions' && (
                  <motion.div
                    key="d-questions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-4"
                  >
                    {questions.length > 0 ? (
                      questions.map((q) => <QuestionAnswerCard key={q.id} question={q} />)
                    ) : (
                      <p className="py-8 text-center text-sm text-muted-foreground">
                        Aucune question pour ce contexte.
                      </p>
                    )}
                  </motion.div>
                )}

                {activeTab === 'commentaires' && (
                  <motion.div
                    key="d-commentaires"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-3"
                  >
                    {comments.length > 0 ? (
                      comments.map((c) => <CommentCard key={c.id} comment={c} />)
                    ) : (
                      <p className="py-8 text-center text-sm text-muted-foreground">
                        Aucun commentaire pour le moment.
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
