import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import useTheme from '@/hooks/useTheme'

export default function ThemeSwitcher() {
  const { dark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors cursor-pointer border-none bg-transparent"
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
    >
      <motion.div
        key={dark ? 'moon' : 'sun'}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </motion.div>
    </button>
  )
}
