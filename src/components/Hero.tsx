import { ArrowDownRight, CalendarClock, ExternalLink, GraduationCap, MapPin, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  const whatsappUrl = `https://wa.me/${profile.phoneDigits}?text=${encodeURIComponent(profile.whatsappMessage)}`

  return (
    <section id="inicio" className="botanical-backdrop relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-sage-soft bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-forest shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-forest-mid" />
            <span>Formanda em Psicologia na UNESP Assis</span>
            <span className="hidden text-sage sm:inline">·</span>
            <span className="text-ink-muted sm:text-forest">Atuação a partir de {profile.availabilityYear}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
            {profile.fullName}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.heroSummary}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-sage-soft bg-surface/90 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-sage">
                <MapPin className="h-3.5 w-3.5" />
                <span>Base em 2027</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-forest">{profile.hometown} e região</p>
            </div>

            <div className="rounded-2xl border border-sage-soft bg-surface/90 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-sage">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Graduação</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-forest">
                UNESP Assis <span className="whitespace-nowrap">({profile.graduationRange})</span>
              </p>
            </div>

            <div className="rounded-2xl border border-sage-soft bg-surface/90 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-sage">
                <CalendarClock className="h-3.5 w-3.5" />
                <span>Registro profissional</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-forest">CRP em emissão pós-formatura</p>
            </div>
          </div>

          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-canvas shadow-sm transition-all hover:bg-forest-mid"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Falar no WhatsApp</span>
            </a>

            <a
              href="#areas"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-surface px-6 py-3 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-mist"
            >
              <span>Explorar áreas de vivência</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.lattesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-medium text-forest underline decoration-sage/60 underline-offset-4 transition-colors hover:decoration-forest"
            >
              <span>Currículo Lattes</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] border border-sage-soft/90 bg-mist/60" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-sage-soft bg-surface shadow-lg">
              <img
                src="/images/nicoli-retrato.webp"
                alt="Retrato de Nicoli da Silva Oliveira ao ar livre no campus da UNESP"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="border-t border-sage-soft bg-surface/95 px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                      Apresentação profissional
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-forest">
                      Clínica, Hospitalar e SUS, Organizacional e Educação
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-forest">
                    Psicanálise
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
