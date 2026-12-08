import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-sage-soft/80 bg-canvas py-8">
      <p className="mx-auto max-w-6xl px-5 text-xs leading-relaxed text-ink-muted sm:px-8">
        {profile.fullName} · Psicologia pela UNESP de Assis ({profile.graduationRange})
      </p>
    </footer>
  )
}
