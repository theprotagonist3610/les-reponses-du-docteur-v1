import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeSwitcher from './ThemeSwitcher'

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/themes', label: 'Thèmes' },
  { path: '/poser-une-question', label: 'Poser une question' },
]

export default function MobileNavBar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const close = () => setOpen(false)

  return (
    <>
      {/* Top bar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-md"
      >
        <div className="flex h-18 items-center justify-between px-4">
          <button
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors cursor-pointer border-none bg-transparent"
            aria-label="Ouvrir le menu"
          >
            <Menu size={22} />
          </button>
          <Logo className="text-sm" />
          <ThemeSwitcher />
        </div>
      </motion.header>

      {/* Overlay + Sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-50 bg-black/40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 z-50 flex w-72 flex-col border-r border-border bg-card shadow-xl"
            >
              <div className="flex h-14 items-center justify-between border-b border-border px-4">
                <span className="text-lg font-bold text-primary">Menu</span>
                <button
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors cursor-pointer border-none bg-transparent"
                  aria-label="Fermer le menu"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={close}
                    className={`rounded-lg px-4 py-3 text-base font-medium no-underline transition-colors ${
                      pathname === link.path
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground/70 hover:bg-muted'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto border-t border-border p-4 flex flex-col gap-2">
                <Link
                  to="/connexion"
                  onClick={close}
                  className="rounded-lg px-4 py-3 text-center text-base font-medium text-foreground/70 no-underline transition-colors hover:bg-muted"
                >
                  Connexion
                </Link>
                <Link
                  to="/inscription"
                  onClick={close}
                  className="rounded-lg bg-primary px-4 py-3 text-center text-base font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
                >
                  Créer un compte
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
