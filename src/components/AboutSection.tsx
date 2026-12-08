import { BookOpen, CheckCircle2 } from 'lucide-react'
import { profile } from '../data/profile'

export function AboutSection() {
  return (
    <section id="sobre" className="border-t border-sage-soft/80 bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[1.75rem] border border-sage-soft bg-canvas shadow-sm lg:sticky lg:top-24">
            <img
              src="/images/nicoli-formatura-canudo.webp"
              alt="Nicoli Oliveira de beca erguendo o canudo de Psicologia no campus da UNESP de Assis"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="px-5 py-4">
              <p className="text-xs font-semibold text-sage">UNESP Assis · 2022 a 2026</p>
              <p className="mt-1 text-sm text-ink-muted">
                Cinco anos de formação em universidade pública com prática supervisionada desde o segundo ano.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">Quem é a Nicoli</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
            Escuta singular, responsabilidade ética e experiência em contextos diversos
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="print-break-avoid mt-8 rounded-2xl border border-forest/15 bg-mist/70 p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-canvas">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-forest">
                  {profile.psychoanalysisHighlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {profile.psychoanalysisHighlight.description}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-sage uppercase">
              Competências desenvolvidas na prática
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {profile.coreCompetencies.map((competency) => (
                <li
                  key={competency}
                  className="flex items-start gap-2.5 rounded-xl border border-sage-soft/80 bg-canvas/70 px-4 py-3 text-sm text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-mid" />
                  <span>{competency}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
