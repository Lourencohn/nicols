import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { galleryMoments, type GalleryMoment } from '../data/profile'

export function MomentsGallery() {
  const [activeMoment, setActiveMoment] = useState<GalleryMoment | null>(null)

  useEffect(() => {
    if (!activeMoment) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMoment(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeMoment])

  return (
    <section className="no-print border-t border-sage-soft/80 bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-sage uppercase">Registros da formação</p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
            Momentos reais que marcam esse percurso
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Clique em qualquer fotografia para ampliar o registro da graduação, do estágio hospitalar,
            dos eventos na UNESP e da Humanus Empresa Júnior.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryMoments.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => setActiveMoment(moment)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-sage-soft bg-canvas text-left transition-all hover:-translate-y-0.5 hover:border-sage hover:shadow-md"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-mist">
                <img
                  src={moment.src}
                  alt={moment.alt}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${moment.objectPosition}`}
                />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-forest/75 text-canvas opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-sage">{moment.year}</span>
                <h3 className="mt-1 font-serif text-base font-medium text-forest">{moment.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{moment.context}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeMoment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMoment.title}
          onClick={() => setActiveMoment(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-sage/30 bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveMoment(null)}
              aria-label="Fechar visualização"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-forest/85 text-canvas transition-colors hover:bg-forest"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[70vh] items-center justify-center bg-forest-deep">
              <img
                src={activeMoment.src}
                alt={activeMoment.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="px-6 py-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-medium text-forest">{activeMoment.title}</h3>
                <span className="rounded-full bg-mist px-3 py-0.5 text-xs font-semibold text-forest">
                  {activeMoment.year}
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-muted">{activeMoment.context}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
