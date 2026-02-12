import { motion } from 'framer-motion'

export default function ThemeCard({ theme, isFavorite, onToggle }) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40"
    >
      <div className="h-32 bg-muted">
        {theme.image ? (
          <img src={theme.image} alt={theme.title} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-4xl">{theme.emoji || '📂'}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-card-foreground">{theme.title}</h3>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onToggle?.(theme.id)
            }}
            className={`flex h-7 w-7 items-center justify-center rounded-full border-none cursor-pointer transition-colors ${
              isFavorite
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-primary/20'
            }`}
            aria-label={isFavorite ? 'Retirer des centres d\'intérêt' : 'Ajouter aux centres d\'intérêt'}
          >
            {isFavorite ? '✓' : '+'}
          </button>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">{theme.description}</p>
      </div>
    </motion.div>
  )
}
