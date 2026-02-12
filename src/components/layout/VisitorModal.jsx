import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVisitorStore } from '@/stores/useVisitorStore'

export default function VisitorModal() {
  const { showProfileModal, saveProfile, skipProfile } = useVisitorStore()
  const [form, setForm] = useState({ pseudo: '', whatsapp: '', age: '', city: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    saveProfile({
      pseudo: form.pseudo || null,
      whatsapp: form.whatsapp || null,
      age: form.age ? parseInt(form.age, 10) : null,
      city: form.city || null,
    })
  }

  return (
    <AnimatePresence>
      {showProfileModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl"
          >
            <h2 className="mb-2 text-xl font-bold text-primary">Bienvenue !</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Ces infos sont optionnelles et restent anonymes. Elles nous aident à mieux vous connaître.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                placeholder="Pseudo"
                value={form.pseudo}
                onChange={(e) => setForm({ ...form, pseudo: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <input
                placeholder="Numéro WhatsApp"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Âge"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
                <input
                  placeholder="Ville"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground cursor-pointer border-none"
                >
                  Continuer
                </button>
                <button
                  type="button"
                  onClick={skipProfile}
                  className="rounded-lg bg-muted px-6 py-2.5 font-medium text-muted-foreground cursor-pointer border-none"
                >
                  Passer
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
