export default function Footer() {
  return (
    <footer className="border-t border-border bg-card py-8 mt-auto">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Les Sandwichs du Docteur — Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
