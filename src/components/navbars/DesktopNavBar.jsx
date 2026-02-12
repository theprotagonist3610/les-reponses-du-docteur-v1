import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from './Logo'
import ThemeSwitcher from './ThemeSwitcher'

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/themes', label: 'Thèmes' },
  { path: '/poser-une-question', label: 'Poser une question' },
]

export default function DesktopNavBar() {
  const { pathname } = useLocation()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Logo className="text-lg" />
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-medium no-underline transition-colors ${
                pathname === link.path ? 'text-primary' : 'text-foreground/70 hover:text-primary'
              }`}
            >
              {link.label}
              {pathname === link.path && (
                <motion.span
                  layoutId="desktop-nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary"
                />
              )}
            </Link>
          ))}
          <ThemeSwitcher />
          <div className="ml-2 flex items-center gap-3 border-l border-border pl-6">
            <Link
              to="/connexion"
              className="text-sm font-medium text-foreground/70 no-underline transition-colors hover:text-primary"
            >
              Connexion
            </Link>
            <Link
              to="/inscription"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
            >
              Créer un compte
            </Link>
          </div>
        </nav>
      </div>
    </motion.header>
  )
}
