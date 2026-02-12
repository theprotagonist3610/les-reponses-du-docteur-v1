import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/useAuthStore'

const navItems = [
  { path: '/admin', label: 'Dashboard' },
  { path: '/admin/histoires', label: 'Histoires' },
  { path: '/admin/questionnaires', label: 'Questionnaires' },
  { path: '/admin/reponses', label: 'Réponses' },
  { path: '/admin/analytics', label: 'Analytics' },
]

export default function AdminLayout() {
  const { user, loading, logout } = useAuthStore()
  const location = useLocation()

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-muted-foreground">Chargement...</div>
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="flex h-screen">
      <aside className="w-64 border-r border-border bg-card p-4">
        <h2 className="mb-6 text-lg font-bold text-primary">Admin</h2>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`rounded-md px-3 py-2 text-sm font-medium no-underline transition-colors ${
                location.pathname === item.path
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground/70 hover:bg-muted'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={logout}
          className="mt-8 w-full rounded-md bg-muted px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors cursor-pointer border-none"
        >
          Déconnexion
        </button>
      </aside>
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <Outlet />
      </div>
    </div>
  )
}
