import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary no-underline">
          Les Réponses du Docteur
        </Link>
        <nav className="flex gap-6">
          <Link to="/" className="text-sm font-medium text-foreground/70 hover:text-primary no-underline transition-colors">
            Accueil
          </Link>
          <Link to="/archives" className="text-sm font-medium text-foreground/70 hover:text-primary no-underline transition-colors">
            Archives
          </Link>
        </nav>
      </div>
    </motion.header>
  )
}
