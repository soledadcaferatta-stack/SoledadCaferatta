import { useState } from 'react';
import { Check, ChevronDown, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, FAQS, PLANS, type PageView } from '../data/siteData';

interface PlanesViewProps {
  onNavigate: (view: PageView) => void;
  onSelectConsultation: (topic: string) => void;
}

export function PlanesView({ onNavigate, onSelectConsultation }: PlanesViewProps) {
  const [weeklyHours, setWeeklyHours] = useState<number>(5);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const recommendedPlanId =
    weeklyHours <= 3 ? 'esencia' : weeklyHours <= 6 ? 'equilibrio' : 'plenitud';
  const recommendedPlan = PLANS.find((p) => p.id === recommendedPlanId) ?? PLANS[1];

  return (
    <div>
      {/* Header + Interactive Hours Estimator */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-12 lg:px-10 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium text-[#9E4F37]">
              <span>Planes y modalidades</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#655A55]">Lista actualizada de precios por WhatsApp</span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] text-[#251E1C]">
              Planes a tu medida para delegar con total tranquilidad
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#655A55]">
              Elige la cantidad de horas mensuales que mejor se adapte a tu ritmo operativo y escala
              con serenidad según las demandas de tu negocio.
            </p>
          </div>

          {/* Interactive Weekly Hours Estimator */}
          <div className="rounded-xl border border-[#E4DDD4] bg-white p-6 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="weekly-hours" className="text-xs font-medium text-[#251E1C]">
                ¿Cuántas horas semanales necesitas delegar?
              </label>
              <span className="font-serif text-2xl font-semibold text-[#9E4F37] tabular-nums">
                {weeklyHours} h / sem
              </span>
            </div>

            <input
              id="weekly-hours"
              type="range"
              min={2}
              max={8}
              step={1}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E4DDD4] accent-[#9E4F37]"
            />

            <div className="mt-3 flex items-center justify-between text-xs text-[#655A55]">
              <span className="tabular-nums">~{weeklyHours * 4} horas / mes estimadas</span>
              <span>
                Sugerido:{' '}
                <strong className="font-semibold text-[#251E1C]">{recommendedPlan.name}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            const isSuggested = plan.id === recommendedPlanId;

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl p-8 transition-colors ${
                  isFeatured
                    ? 'bg-[#251E1C] text-[#FAF8F5]'
                    : 'border border-[#E4DDD4] bg-white text-[#251E1C]'
                } ${
                  isSuggested && !isFeatured ? 'ring-1 ring-[#9E4F37]' : ''
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={isFeatured ? 'text-[#E3B4A4]' : 'text-[#9E4F37]'}>
                      {plan.tierLabel}
                    </span>
                    {isSuggested && (
                      <span
                        className={`text-xs font-medium ${
                          isFeatured ? 'text-[#FAF8F5]' : 'text-[#251E1C]'
                        }`}
                      >
                        Acorde a tu cálculo
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h2
                      className={`font-serif text-3xl font-medium ${
                        isFeatured ? 'text-white' : 'text-[#251E1C]'
                      }`}
                    >
                      {plan.name}
                    </h2>
                    <p
                      className={`text-xs font-semibold ${
                        isFeatured ? 'text-[#E3B4A4]' : 'text-[#9E4F37]'
                      }`}
                    >
                      {plan.targetAudience}
                    </p>
                    <p
                      className={`pt-1 text-sm leading-relaxed ${
                        isFeatured ? 'text-[#D7CCC2]' : 'text-[#655A55]'
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <div
                    className={`border-y py-5 ${
                      isFeatured ? 'border-white/15' : 'border-[#E6DFD6]'
                    }`}
                  >
                    <div
                      className={`font-serif text-3xl font-semibold tabular-nums ${
                        isFeatured ? 'text-white' : 'text-[#251E1C]'
                      }`}
                    >
                      {plan.hours}
                    </div>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(
                        plan.whatsappText + ' Quisiera ver la lista actualizada de precios.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium hover:underline ${
                        isFeatured ? 'text-[#E3B4A4]' : 'text-[#9E4F37]'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lista actualizada de precios por WhatsApp</span>
                    </a>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isFeatured ? 'text-[#E3B4A4]' : 'text-[#9E4F37]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isFeatured ? 'text-[#FAF8F5]' : 'text-[#251E1C]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {plan.bonus && (
                    <div
                      className={`border-t pt-4 text-xs font-medium ${
                        isFeatured
                          ? 'border-white/15 text-[#E3B4A4]'
                          : 'border-[#E6DFD6] text-[#9E4F37]'
                      }`}
                    >
                      Bono incluido: {plan.bonus}
                    </div>
                  )}
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => onSelectConsultation(`${plan.name} (${plan.hours})`)}
                    className={`w-full rounded-md px-5 py-3 text-center text-xs font-semibold transition-colors ${
                      isFeatured
                        ? 'bg-[#FAF8F5] text-[#251E1C] hover:bg-[#EFEAE2]'
                        : 'bg-[#9E4F37] text-white hover:bg-[#843E29]'
                    }`}
                  >
                    Solicitar {plan.name}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E6DFD6] pt-6 text-xs text-[#655A55] sm:flex-row sm:items-center">
          <span>
            ¿Buscas únicamente horas puntuales sin abono mensual? En WhatsApp está disponible la
            lista actualizada de precios.
          </span>
          <div className="flex items-center gap-4 whitespace-nowrap">
            <a
              href={CONTACT_INFO.whatsappPricingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#9E4F37] hover:underline"
            >
              Pedir lista por WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('servicios')}
              className="font-medium text-[#251E1C] hover:underline"
            >
              Ver servicios por hora
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#E6DFD6] bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium text-[#9E4F37]">Resolviendo inquietudes</p>
            <h2 className="font-serif text-3xl font-medium text-[#251E1C] sm:text-4xl">
              Dudas frecuentes respondidas con calma
            </h2>
          </div>

          <div className="divide-y divide-[#E6DFD6] border-y border-[#E6DFD6]">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#9E4F37]"
                  >
                    <span className="font-serif text-xl font-medium text-[#251E1C]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#655A55] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#9E4F37]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm leading-relaxed text-[#655A55]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
