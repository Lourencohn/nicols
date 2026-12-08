import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone, Printer } from 'lucide-react'
import { profile } from '../data/profile'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const whatsappUrl = `https://wa.me/${profile.phoneDigits}?text=${encodeURIComponent(profile.whatsappMessage)}`

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer id="contato" className="border-t border-sage-soft/80 bg-canvas pt-16 pb-12 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="print-break-avoid rounded-[2rem] bg-forest px-6 py-10 text-canvas shadow-lg sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-sage-soft uppercase">
                Contato para oportunidades em 2027
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-canvas sm:text-4xl">
                Vamos conversar sobre uma vaga ou projeto em Birigui e região
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-canvas/80">
                Estou encerrando a graduação em Psicologia na UNESP de Assis em 2026 e aberta a
                processos seletivos para início em 2027 em clínica, hospitalar, saúde pública,
                psicologia organizacional e educação.
              </p>

              <div className="no-print mt-7 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-canvas px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-mist"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {profile.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-canvas/30 bg-forest-mid/60 px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-mid"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'E-mail copiado' : 'Copiar e-mail'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-canvas/25 px-5 py-3 text-sm font-medium text-canvas/90 transition-colors hover:bg-canvas/10"
                >
                  <Printer className="h-4 w-4" />
                  <span>Salvar currículo em PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-3 rounded-2xl border border-canvas/15 bg-forest-deep/55 p-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage-soft" />
                  <div>
                    <p className="text-xs text-sage-soft">Telefone e WhatsApp</p>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-canvas hover:underline">
                      {profile.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage-soft" />
                  <div>
                    <p className="text-xs text-sage-soft">E-mail institucional</p>
                    <a href={`mailto:${profile.email}`} className="text-sm font-semibold text-canvas hover:underline">
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-soft" />
                  <div>
                    <p className="text-xs text-sage-soft">Localidade</p>
                    <p className="text-sm font-semibold text-canvas">
                      {profile.hometown} (formação em Assis, SP)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-canvas/15 pt-4">
                  <a
                    href={profile.lattesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-canvas/10 px-3.5 py-1.5 text-xs font-medium text-canvas transition-colors hover:bg-canvas/20"
                  >
                    <span>Currículo Lattes</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={profile.orcidUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-canvas/10 px-3.5 py-1.5 text-xs font-medium text-canvas transition-colors hover:bg-canvas/20"
                  >
                    <span>ORCID {profile.orcidId}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-sage-soft/80 pt-6 text-xs leading-relaxed text-ink-muted sm:flex-row sm:items-center">
          <p>
            {profile.fullName} · Formanda em Psicologia pela UNESP de Assis ({profile.graduationRange}).
          </p>
          <p className="max-w-xl sm:text-right">
            Página de caráter exclusivamente informativo e de apresentação profissional. Aguardando emissão do
            CRP após a conclusão do curso; não realiza agendamento de atendimentos clínicos.
          </p>
        </div>
      </div>
    </footer>
  )
}
