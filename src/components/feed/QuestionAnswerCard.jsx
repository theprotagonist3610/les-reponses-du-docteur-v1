import { motion } from 'framer-motion'

export default function QuestionAnswerCard({ question }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-4"
    >
      <span className="mb-2 inline-block rounded-full bg-secondary/20 px-2 py-0.5 text-xs font-medium text-secondary">
        {question.type === 'qcm' ? 'QCM' : 'Question ouverte'}
      </span>
      <h4 className="mb-3 text-sm font-semibold text-card-foreground leading-snug">
        {question.text}
      </h4>

      {question.type === 'qcm' && question.options && (
        <div className="flex flex-col gap-2">
          {question.options.map((opt) => (
            <div
              key={opt.id}
              className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs"
            >
              <span className="text-card-foreground">{opt.label}</span>
              <span className="font-medium text-muted-foreground">{opt.votes} votes</span>
            </div>
          ))}
        </div>
      )}

      {question.type === 'open' && question.answer && (
        <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
          <p className="text-xs font-medium text-primary mb-1">Réponse du Docteur</p>
          <p className="text-sm text-card-foreground leading-relaxed">{question.answer}</p>
        </div>
      )}

      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span>{question.responsesCount} réponse{question.responsesCount > 1 ? 's' : ''}</span>
      </div>
    </motion.div>
  )
}
