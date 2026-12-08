import { useState } from 'react'
import { Menu, Printer, X } from 'lucide-react'
import { profile, whatsappUrl } from '../data/profile'

const navItems = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas de vivência' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#formacao', label: 'Formação e Lattes' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handlePrint = () => {
    setMenuOpen(false)
    window.print()
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-sage-soft/80 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#inicio" className="group flex items-center gap-3 text-forest">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest font-serif text-lg text-canvas transition-transform duration-200 group-hover:scale-105">
            Ψ
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-tight text-forest">
              {profile.shortName}
            </span>
            <span className="block text-xs text-ink-muted">Psicologia · UNESP</span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sage-soft bg-surface px-3.5 py-2 text-xs font-semibold text-forest transition-colors hover:border-sage hover:bg-mist"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Imprimir / PDF</span>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-forest-mid"
          >
            Conversar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sage-soft bg-surface text-forest md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-sage-soft bg-surface px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-mist"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-sage-soft pt-3">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-sage-soft bg-canvas px-4 py-2.5 text-xs font-semibold text-forest"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Imprimir / PDF</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-canvas"
              >
                Conversar
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
