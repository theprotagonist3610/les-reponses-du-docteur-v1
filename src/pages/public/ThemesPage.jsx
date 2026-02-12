import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import useBreakpoint from '@/hooks/useBreakpoint'
import ThemeCard from '@/components/themes/ThemeCard'

/* ── Placeholder data ──────────────────────────── */

const ALL_THEMES = [
  { id: 1, title: 'Insolite', description: 'Les histoires les plus étranges et surprenantes du quotidien.', emoji: '🤯', image: null },
  { id: 2, title: 'Gastronomie', description: 'Tout ce qui touche à la cuisine, aux recettes et aux saveurs.', emoji: '🍽️', image: null },
  { id: 3, title: 'Économie', description: "L'actualité économique décryptée par le Docteur.", emoji: '📈', image: null },
  { id: 4, title: 'Débat', description: 'Les grandes questions qui divisent. À vous de trancher !', emoji: '⚔️', image: null },
  { id: 5, title: 'Sport', description: 'Les moments forts du sport, commentés avec passion.', emoji: '⚽', image: null },
  { id: 6, title: 'Santé', description: 'Conseils et actus santé pour rester en forme.', emoji: '🩺', image: null },
  { id: 7, title: 'Technologie', description: "L'innovation et le numérique à la portée de tous.", emoji: '💻', image: null },
  { id: 8, title: 'Culture', description: 'Musique, cinéma, art... la culture sous toutes ses formes.', emoji: '🎭', image: null },
  { id: 9, title: 'Politique', description: "L'actualité politique locale et internationale.", emoji: '🏛️', image: null },
  { id: 10, title: 'Humour', description: 'Parce que rire, c\'est la meilleure des réponses.', emoji: '😂', image: null },
  { id: 11, title: 'Environnement', description: 'Écologie, climat et développement durable.', emoji: '🌍', image: null },
  { id: 12, title: 'Société', description: 'Les faits de société qui nous concernent tous.', emoji: '🏘️', image: null },
]

const TABS = [
  { key: 'tous', label: 'Tous les thèmes' },
  { key: 'interets', label: 'Mes centres d\'intérêts' },
]

/* ── Component ─────────────────────────────────── */

export default function ThemesPage() {
  const { isMobile } = useBreakpoint()
  const [favorites, setFavorites] = useState([1, 4, 10])
  const [activeTab, setActiveTab] = useState('tous')

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const favoriteThemes = ALL_THEMES.filter((t) => favorites.includes(t.id))

  /* ── Mobile layout ──────────────────────────── */
  if (isMobile) {
    return (
      <div className="min-h-screen">
        {/* Tab bar */}
        <div className="flex border-b border-border">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative flex-1 py-3 text-center text-sm font-medium bg-transparent border-none cursor-pointer transition-colors ${
                activeTab === tab.key ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.span
                  layoutId="themes-tab-indicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-4 py-5">
          <AnimatePresence mode="wait">
            {activeTab === 'tous' && (
              <motion.div
                key="m-tous"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-2 gap-3"
              >
                {ALL_THEMES.map((theme) => (
                  <ThemeCard
                    key={theme.id}
                    theme={theme}
                    isFavorite={favorites.includes(theme.id)}
                    onToggle={toggleFavorite}
                  />
                ))}
              </motion.div>
            )}

            {activeTab === 'interets' && (
              <motion.div
                key="m-interets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-2"
              >
                {favoriteThemes.length > 0 ? (
                  favoriteThemes.map((theme) => (
                    <div
                      key={theme.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{theme.emoji}</span>
                        <span className="text-sm font-medium text-card-foreground">{theme.title}</span>
                      </div>
                      <button
                        onClick={() => toggleFavorite(theme.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent border-none cursor-pointer text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        aria-label="Retirer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    Aucun centre d'intérêt sélectionné.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  /* ── Desktop layout ─────────────────────────── */
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex items-start gap-8">
        {/* Left — Tous les thèmes */}
        <div className="flex-1">
          <h2 className="mb-5 text-lg font-bold text-foreground">Tous les thèmes</h2>
          <div className="grid grid-cols-3 gap-4">
            {ALL_THEMES.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                isFavorite={favorites.includes(theme.id)}
                onToggle={toggleFavorite}
              />
            ))}
          </div>
        </div>

        {/* Right — Mes centres d'intérêts (sticky) */}
        <div className="sticky top-24 w-72 shrink-0">
          <h2 className="mb-5 text-lg font-bold text-foreground">Mes centres d'intérêts</h2>
          <div className="flex flex-col gap-2">
            {favoriteThemes.length > 0 ? (
              favoriteThemes.map((theme) => (
                <motion.div
                  key={theme.id}
                  layout
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{theme.emoji}</span>
                    <span className="text-sm font-medium text-card-foreground">{theme.title}</span>
                  </div>
                  <button
                    onClick={() => toggleFavorite(theme.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent border-none cursor-pointer text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label="Retirer"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Cliquez sur <span className="font-medium">+</span> pour ajouter des thèmes.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
