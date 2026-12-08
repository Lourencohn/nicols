import { useMemo, useState } from 'react'
import { Award, ChevronDown, ChevronUp, ExternalLink, Globe, GraduationCap, Search } from 'lucide-react'
import { academicEvents, educationItems, languages, organizedEvents, profile } from '../data/profile'

const yearFilters = ['Todos', 2026, 2025, 2024, 2023, 2022] as const

export function AcademicSection() {
  const [selectedYear, setSelectedYear] = useState<(typeof yearFilters)[number]>('Todos')
  const [query, setQuery] = useState('')
  const [showAllEvents, setShowAllEvents] = useState(false)

  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return academicEvents.filter((event) => {
      const matchesYear = selectedYear === 'Todos' || event.year === selectedYear
      const matchesQuery =
        normalizedQuery.length === 0 ||
        event.title.toLowerCase().includes(normalizedQuery) ||
        event.category.toLowerCase().includes(normalizedQuery)
      return matchesYear && matchesQuery
    })
  }, [query, selectedYear])

  const isSearching = query.trim().length > 0
  const displayedEvents = showAllEvents || isSearching ? filteredEvents : filteredEvents.slice(0, 6)

  return (
    <section id="formacao" className="border-t border-sage-soft/80 bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">
              Formação, idiomas e produção acadêmica
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
              O que está no Lattes e nos certificados
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <a
              href={profile.lattesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sage-soft bg-surface px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-sage hover:bg-mist"
            >
              <span>Lattes {profile.lattesId}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.orcidUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sage-soft bg-surface px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-sage hover:bg-mist"
            >
              <span>ORCID</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-forest">
              <GraduationCap className="h-4 w-4 text-forest-mid" />
              <span>Formação acadêmica e técnica</span>
            </div>

            {educationItems.map((item) => (
              <article
                key={`${item.period}-${item.title}`}
                className={`print-break-avoid rounded-2xl border p-5 ${
                  item.primary
                    ? 'border-forest/30 bg-surface shadow-xs'
                    : 'border-sage-soft bg-surface/80'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-medium text-forest">{item.title}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.primary ? 'bg-forest text-canvas' : 'bg-mist text-forest'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-sage">{item.institution}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="print-break-avoid rounded-2xl border border-sage-soft bg-surface p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <Globe className="h-4 w-4 text-forest-mid" />
                <span>Idiomas e acessibilidade</span>
              </div>

              <div className="mt-5 space-y-5">
                {languages.map((language) => (
                  <div key={language.name}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-base font-medium text-forest">{language.name}</span>
                      <span className="text-xs font-semibold text-sage">{language.levelLabel}</span>
                    </div>
                    <div className="mt-2 grid grid-cols-5 gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 rounded-full ${
                            step <= language.score ? 'bg-forest-mid' : 'bg-mist'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">{language.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="print-break-avoid rounded-2xl border border-sage-soft bg-surface p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <Award className="h-4 w-4 text-forest-mid" />
                <span>Organização, monitoria e trabalho apresentado</span>
              </div>

              <div className="mt-4 space-y-4">
                {organizedEvents.map((event) => (
                  <div key={event.title} className="rounded-xl border border-sage-soft/80 bg-canvas/70 p-4">
                    <span className="inline-block rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-forest">
                      {event.year}
                    </span>
                    <h4 className="mt-2 font-serif text-base font-medium text-forest">{event.title}</h4>
                    <p className="mt-1 text-xs font-medium text-sage">{event.institution}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{event.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="print-break-avoid mt-10 rounded-3xl border border-sage-soft bg-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="font-serif text-2xl font-medium text-forest">
                Participação em simpósios, oficinas e jornadas ({academicEvents.length} registros)
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Filtre por ano ou pesquise temas como psicanálise, luto, HTP, triagem, hospitalar ou inclusão.
              </p>
            </div>

            <div className="no-print relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sage" />
              <input
                id="buscar-eventos-lattes"
                name="buscarEventos"
                aria-label="Buscar eventos do Currículo Lattes"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar tema ou evento..."
                className="w-full rounded-full border border-sage-soft bg-canvas py-2 pr-4 pl-10 text-sm text-ink placeholder:text-sage focus:border-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="no-print mt-5 flex flex-wrap gap-2">
            {yearFilters.map((year) => {
              const isActive = selectedYear === year
              return (
                <button
                  key={String(year)}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-forest text-canvas'
                      : 'border border-sage-soft bg-canvas text-forest hover:bg-mist'
                  }`}
                >
                  {year}
                </button>
              )
            })}
          </div>

          {filteredEvents.length === 0 ? (
            <p className="mt-6 rounded-xl bg-canvas px-4 py-6 text-center text-sm text-ink-muted">
              Nenhum evento encontrado com esse filtro.
            </p>
          ) : (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {displayedEvents.map((event) => (
                <li
                  key={`${event.year}-${event.title}`}
                  className="flex items-start justify-between gap-3 rounded-xl border border-sage-soft/80 bg-canvas/60 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{event.title}</p>
                    <p className="mt-1 text-xs text-sage">
                      {event.category}
                      {event.hours !== undefined && ` · ${event.hours} horas`}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-forest">
                    {event.year}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {!isSearching && filteredEvents.length > 6 && (
            <div className="no-print mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEvents((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sage-soft bg-canvas px-5 py-2 text-xs font-semibold text-forest transition-colors hover:border-sage hover:bg-mist"
              >
                {showAllEvents ? (
                  <>
                    <span>Mostrar menos eventos</span>
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <span>Ver todos os {filteredEvents.length} eventos</span>
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
