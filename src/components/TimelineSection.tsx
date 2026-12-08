import { MapPin } from 'lucide-react'
import { timelineSteps } from '../data/profile'

export function TimelineSection() {
  return (
    <section id="trajetoria" className="border-t border-sage-soft/80 bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">Linha do tempo</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
            De Birigui à UNESP de Assis, e de volta pronta para atuar em 2027
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Cada etapa somou uma camada à minha formação: base administrativa, escuta em sala de aula,
            prática hospitalar, clínica-escola, políticas públicas e gestão de pessoas.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {timelineSteps.map((step) => (
            <article
              key={step.year}
              className={`print-break-avoid flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                step.highlight
                  ? 'border-forest bg-forest text-canvas shadow-md'
                  : 'border-sage-soft bg-canvas/70 text-ink hover:border-sage'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      step.highlight ? 'bg-canvas/15 text-canvas' : 'bg-mist text-forest'
                    }`}
                  >
                    {step.year}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs ${
                      step.highlight ? 'text-sage-soft' : 'text-sage'
                    }`}
                  >
                    <MapPin className="h-3 w-3" />
                    <span>{step.place}</span>
                  </span>
                </div>

                <h3
                  className={`mt-4 font-serif text-xl font-medium ${
                    step.highlight ? 'text-canvas' : 'text-forest'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    step.highlight ? 'text-canvas/85' : 'text-ink-muted'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
