import { motion } from 'framer-motion'

export default function ContextCard({ context, isSelected, onClick, onRead }) {
  return (
    <motion.div
      layout
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`cursor-pointer rounded-xl border-2 p-4 transition-colors ${
        isSelected
          ? 'border-primary bg-primary/10'
          : 'border-border bg-card hover:border-primary/40'
      }`}
    >
      {context.image && (
        <div className="mb-3 h-36 overflow-hidden rounded-lg bg-muted">
          <img src={context.image} alt={context.title} className="h-full w-full object-cover" loading="lazy" />
        </div>
      )}
      {!context.image && (
        <div className="mb-3 flex h-36 items-center justify-center rounded-lg bg-muted">
          <span className="text-3xl">{context.emoji || '📰'}</span>
        </div>
      )}
      <span className="mb-2 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent-foreground">
        {context.theme}
      </span>
      <h3 className="mb-1 text-sm font-semibold text-card-foreground leading-snug">{context.title}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">{context.excerpt}</p>
      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span>{context.questionsCount} question{context.questionsCount > 1 ? 's' : ''}</span>
        <span>{context.commentsCount} commentaire{context.commentsCount > 1 ? 's' : ''}</span>
        {onRead && (
          <span
            role="button"
            onClick={(e) => {
              e.stopPropagation()
              onRead()
            }}
            className="ml-auto rounded-lg bg-primary px-3 py-1 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Lire
          </span>
        )}
      </div>
    </motion.div>
  )
}
