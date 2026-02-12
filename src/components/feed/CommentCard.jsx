import { motion } from 'framer-motion'

export default function CommentCard({ comment }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/30 text-xs font-bold text-accent-foreground">
          {comment.pseudo?.[0]?.toUpperCase() || '?'}
        </div>
        <span className="text-sm font-medium text-card-foreground">{comment.pseudo || 'Anonyme'}</span>
        <span className="ml-auto text-xs text-muted-foreground">{comment.date}</span>
      </div>
      <p className="text-sm text-card-foreground/90 leading-relaxed">{comment.text}</p>
    </motion.div>
  )
}
