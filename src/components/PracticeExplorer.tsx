import { useState } from 'react'
import { Briefcase, Building2, HeartHandshake, LayoutGrid, Sparkles, Users } from 'lucide-react'
import { practiceAreas, type PracticeArea, type PracticeAreaId } from '../data/profile'

const areaIcons: Record<PracticeAreaId, typeof HeartHandshake> = {
  clinica: HeartHandshake,
  hospitalar: Building2,
  organizacional: Briefcase,
  educacao: Users,
}

function AreaDetailBlock({ area, hiddenOnScreen }: { area: PracticeArea; hiddenOnScreen: boolean }) {
  const Icon = areaIcons[area.id]

  return (
    <div
      className={`print-break-avoid gap-8 lg:grid-cols-12 ${
        hiddenOnScreen ? 'hidden print:grid' : 'grid'
      }`}
    >
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-[1.5rem] border border-sage-soft bg-surface shadow-xs lg:sticky lg:top-24">
          <div className="aspect-[4/4.4] overflow-hidden bg-mist">
            <img
              src={area.image}
              alt={area.imageAlt}
              className={`h-full w-full object-cover ${area.imagePosition}`}
            />
          </div>
          <div className="p-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-forest">
              <Icon className="h-3.5 w-3.5" />
              <span>{area.label}</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-medium text-forest">{area.tagline}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{area.description}</p>
            <p className="mt-4 border-t border-sage-soft pt-3 text-xs text-sage">{area.imageCaption}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-7">
        {area.experiences.map((experience) => (
          <article
            key={experience.id}
            className="print-break-avoid rounded-2xl border border-sage-soft bg-surface p-6 shadow-2xs transition-colors hover:border-sage"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-canvas">
                {experience.period}
              </span>
              <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-forest">
                {experience.role}
              </span>
              {experience.approach && (
                <span className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-canvas px-3 py-1 text-xs font-medium text-forest-mid">
                  <Sparkles className="h-3 w-3" />
                  <span>{experience.approach}</span>
                </span>
              )}
            </div>

            <h4 className="mt-4 font-serif text-xl font-medium text-forest">{experience.title}</h4>
            <p className="mt-1 text-sm font-medium text-sage">{experience.institution}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{experience.summary}</p>

            <ul className="mt-4 space-y-2 border-t border-sage-soft/80 pt-4">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-mid" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

export function PracticeExplorer() {
  const [selectedArea, setSelectedArea] = useState<PracticeAreaId | 'todas'>('clinica')

  return (
    <section id="areas" className="border-t border-sage-soft/80 bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">
              Áreas de atuação e estágios
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
              Quatro frentes vividas na prática, com abertura igual para 2027
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Escolha uma frente abaixo conforme a vaga ou instituição para explorar os estágios,
              projetos de extensão e competências desenvolvidas em cada contexto.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedArea(selectedArea === 'todas' ? 'clinica' : 'todas')}
            className={`no-print inline-flex cursor-pointer items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-colors lg:self-auto ${
              selectedArea === 'todas'
                ? 'border-forest bg-forest text-canvas'
                : 'border-sage-soft bg-surface text-forest hover:border-sage hover:bg-mist'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{selectedArea === 'todas' ? 'Voltar para visão por aba' : 'Ver todas as 4 frentes'}</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Frentes de atuação em Psicologia"
          className="no-print mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {practiceAreas.map((area) => {
            const Icon = areaIcons[area.id]
            const isActive = selectedArea === area.id

            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedArea(area.id)}
                className={`group flex cursor-pointer flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-forest bg-forest text-canvas shadow-md'
                    : 'border-sage-soft bg-surface text-forest hover:border-sage hover:bg-mist/60'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      isActive ? 'bg-canvas/15 text-canvas' : 'bg-mist text-forest'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isActive ? 'text-sage-soft' : 'text-sage'
                    }`}
                  >
                    {area.experiences.length} vivências
                  </span>
                </div>
                <span className="mt-4 font-serif text-lg font-medium leading-snug">{area.label}</span>
                <span
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isActive ? 'text-canvas/80' : 'text-ink-muted'
                  }`}
                >
                  {area.tagline}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 space-y-14">
          {practiceAreas.map((area) => (
            <AreaDetailBlock
              key={area.id}
              area={area}
              hiddenOnScreen={selectedArea !== 'todas' && selectedArea !== area.id}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
