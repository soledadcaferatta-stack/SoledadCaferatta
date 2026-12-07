import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_METRICS,
  IMAGES,
  PILLARS,
  PLANS,
  SERVICE_CATEGORIES,
  type PageView,
} from '../data/siteData';
import { EditorialImage } from './EditorialImage';

interface HomeViewProps {
  onNavigate: (view: PageView) => void;
  onSelectConsultation: (topic: string) => void;
}

export function HomeView({ onNavigate, onSelectConsultation }: HomeViewProps) {
  return (
    <div>
      {/* HERO SECTION */}
      <section id="inicio" className="mx-auto max-w-7xl px-6 pt-10 pb-14 lg:px-10 lg:pt-14 lg:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#655A55]">
                <span>Soporte ejecutivo remoto</span>
                <span aria-hidden="true">·</span>
                <span>Sin costos fijos de oficina</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#9E4F37]">2 cupos abiertos este mes</span>
              </div>

              <h1 className="font-serif text-[clamp(2.35rem,4.1vw,3.85rem)] font-medium leading-[1.08] tracking-tight text-[#251E1C]">
                Soporte ejecutivo remoto: más rentable y flexible que sumar personal presencial.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#655A55]">
                Contratar una asistente virtual te permite ahorrar frente a una incorporación en
                oficina: evitás gastos fijos, cargas laborales y espacio de trabajo, pagando
                únicamente por las horas y tareas que tu negocio realmente necesita.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onSelectConsultation('Llamada diagnóstica de 15 min')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#9E4F37] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#843E29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E4F37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] whitespace-nowrap shrink-0"
              >
                <span>Solicitar espacio en agenda</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('planes')}
                className="inline-flex items-center gap-1.5 border-b border-[#251E1C]/30 py-2 text-sm font-medium text-[#251E1C] transition-colors hover:border-[#9E4F37] hover:text-[#9E4F37] whitespace-nowrap shrink-0"
              >
                <span>Ver planes y modalidades</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group h-full">
              <EditorialImage
                src={IMAGES.hero}
                alt="Escritorio ejecutivo bañado en luz natural con agenda abierta, taza de cerámica y computadora portátil"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                className="rounded-xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4DDD4] py-6 lg:grid-cols-4 lg:gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="text-xs text-[#655A55]">{item.label}</div>
              <div className="font-serif text-2xl font-semibold text-[#251E1C] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs text-[#655A55]">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS + DECORATIVE EDITORIAL VERTICAL PHOTO */}
      <section className="border-t border-[#E6DFD6] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-5">
              <div className="group">
                <EditorialImage
                  src={IMAGES.calmDetail}
                  alt="Taza de cerámica artesanal y cuaderno encuadernado en lino con lapicera dorada bajo luz suave de mañana"
                  aspectClass="aspect-[3/4]"
                  className="rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#655A55]">
                <span>Orden metodológico y foco silencioso</span>
                <span className="tabular-nums">{CONTACT_INFO.hours}</span>
              </div>
            </div>

            <div className="space-y-10 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#9E4F37]">
                  Tranquilidad para tu rutina diaria
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] text-[#251E1C]">
                  Tres pilares de certeza ejecutiva
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[#655A55]">
                  Construimos una relación de trabajo fluida basada en claridad operativa, control
                  total de tus tiempos y respeto irrestricto por tus datos.
                </p>
              </div>

              <div className="divide-y divide-[#E6DFD6] border-y border-[#E6DFD6]">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-serif text-xl font-medium text-[#9E4F37] tabular-nums sm:col-span-2">
                      {pillar.index}
                    </div>
                    <div className="space-y-2 sm:col-span-10">
                      <h3 className="font-serif text-2xl font-medium text-[#251E1C]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#655A55]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC SERVICES SHOWCASE WITH EDITORIAL IMAGERY */}
      <section className="border-t border-[#E6DFD6] bg-[#FAF8F5] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#9E4F37]">
                Transparencia y opciones claras
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] text-[#251E1C]">
                Servicios principales y especialidades
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('servicios')}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#9E4F37] hover:text-[#843E29] transition-colors whitespace-nowrap shrink-0 md:self-auto"
            >
              <span>Ver los 16 servicios detallados</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Asymmetric Bento Grid: 1 marquee card spanning full width / 2 cols + 2 cards */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Marquee Service 01 */}
            {(() => {
              const admin = SERVICE_CATEGORIES[0];
              return (
                <article className="group grid overflow-hidden rounded-xl border border-[#E4DDD4] bg-white lg:col-span-12 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <EditorialImage
                      src={admin.image}
                      alt={admin.imageAlt}
                      aspectClass="aspect-[4/3] lg:h-full"
                      className="border-0"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-7 sm:p-9 lg:col-span-7">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#655A55]">
                        <span>
                          {admin.index} · {admin.eyebrow}
                        </span>
                        <a
                          href={CONTACT_INFO.whatsappPricingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#9E4F37] hover:underline"
                        >
                          {admin.rate}
                        </a>
                      </div>

                      <h3 className="font-serif text-3xl font-medium text-[#251E1C]">
                        {admin.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#655A55]">
                        {admin.summary}
                      </p>

                      <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                        {admin.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#251E1C]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E4F37]"
                              aria-hidden="true"
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t border-[#E6DFD6] pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectConsultation(admin.title)}
                        className="rounded-md bg-[#9E4F37] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#843E29] whitespace-nowrap shrink-0"
                      >
                        Consultar este servicio
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('servicios')}
                        className="text-xs font-medium text-[#655A55] hover:text-[#251E1C] transition-colors whitespace-nowrap shrink-0"
                      >
                        Explorar alcance completo
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* Services 02 & 03 */}
            {SERVICE_CATEGORIES.slice(1, 3).map((cat) => (
              <article
                key={cat.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E4DDD4] bg-white lg:col-span-6"
              >
                <EditorialImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  aspectClass="aspect-[16/10]"
                  className="border-0 border-b border-[#E4DDD4]"
                />
                <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#655A55]">
                      <span>
                        {cat.index} · {cat.eyebrow}
                      </span>
                      <a
                        href={CONTACT_INFO.whatsappPricingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#9E4F37] hover:underline"
                      >
                        {cat.rate}
                      </a>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#251E1C]">
                      {cat.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#655A55]">{cat.summary}</p>

                    <ul className="space-y-2 pt-1">
                      {cat.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#251E1C]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E4F37]"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFD6] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectConsultation(cat.title)}
                      className="rounded-md border border-[#9E4F37] px-4 py-2 text-xs font-medium text-[#9E4F37] transition-colors hover:bg-[#9E4F37] hover:text-white whitespace-nowrap shrink-0"
                    >
                      Consultar servicio
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('servicios')}
                      className="text-xs font-medium text-[#655A55] hover:text-[#251E1C] transition-colors whitespace-nowrap shrink-0"
                    >
                      Ver detalle
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Marquee Service 04: Commerce, Finance & Logistics */}
            {(() => {
              const commerce = SERVICE_CATEGORIES[3];
              return (
                <article className="group grid overflow-hidden rounded-xl border border-[#E4DDD4] bg-white lg:col-span-12 lg:grid-cols-12">
                  <div className="flex flex-col justify-between gap-6 p-7 sm:p-9 lg:col-span-7 lg:order-1 order-2">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#655A55]">
                        <span>
                          {commerce.index} · {commerce.eyebrow}
                        </span>
                        <a
                          href={CONTACT_INFO.whatsappPricingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#9E4F37] hover:underline"
                        >
                          {commerce.rate}
                        </a>
                      </div>

                      <h3 className="font-serif text-3xl font-medium text-[#251E1C]">
                        {commerce.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#655A55]">
                        {commerce.summary}
                      </p>

                      <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                        {commerce.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#251E1C]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E4F37]"
                              aria-hidden="true"
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t border-[#E6DFD6] pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectConsultation(commerce.title)}
                        className="rounded-md bg-[#9E4F37] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#843E29] whitespace-nowrap shrink-0"
                      >
                        Consultar este servicio
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('servicios')}
                        className="text-xs font-medium text-[#655A55] hover:text-[#251E1C] transition-colors whitespace-nowrap shrink-0"
                      >
                        Explorar alcance completo
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-5 lg:order-2 order-1">
                    <EditorialImage
                      src={commerce.image}
                      alt={commerce.imageAlt}
                      aspectClass="aspect-[4/3] lg:h-full"
                      className="border-0"
                    />
                  </div>
                </article>
              );
            })()}
          </div>
        </div>
      </section>

      {/* PLANS OVERVIEW CONTRAST SECTION */}
      <section className="border-t border-[#E6DFD6] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Hourly Modalities */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4DDD4] bg-[#FAF8F5] p-8 sm:p-10 lg:col-span-5">
              <div className="space-y-5">
                <span className="block text-xs font-medium text-[#9E4F37]">
                  Modalidad flexible
                </span>
                <h2 className="font-serif text-3xl font-medium text-[#251E1C]">
                  Contratación por hora puntual
                </h2>
                <p className="text-sm leading-relaxed text-[#655A55]">
                  Ideal para picos de trabajo, ordenamiento inicial de carpetas, lanzamientos o
                  proyectos acotados sin compromiso mensual recurrente.
                </p>

                <div className="divide-y divide-[#E4DDD4] border-y border-[#E4DDD4] text-sm">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[#251E1C]">Soporte Administrativo</span>
                    <span className="text-xs font-medium text-[#655A55]">Por hora</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[#251E1C]">Redes y Atención al Cliente</span>
                    <span className="text-xs font-medium text-[#655A55]">Por hora</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[#251E1C]">Marketing y E-commerce</span>
                    <span className="text-xs font-medium text-[#655A55]">Por hora</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[#251E1C]">Comercial, Finanzas y Logística</span>
                    <span className="text-xs font-medium text-[#655A55]">Por hora</span>
                  </div>
                </div>
                <p className="text-xs text-[#655A55]">
                  La lista actualizada de precios se solicita directamente por WhatsApp.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-8">
                <a
                  href={CONTACT_INFO.whatsappPricingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#9E4F37] px-5 py-3 text-center text-xs font-medium text-white transition-colors hover:bg-[#843E29] whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lista de precios por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="rounded-md border border-[#251E1C] px-4 py-3 text-center text-xs font-medium text-[#251E1C] transition-colors hover:bg-[#251E1C] hover:text-white whitespace-nowrap"
                >
                  Ver servicios
                </button>
              </div>
            </div>

            {/* Monthly Plans (Dark Espresso Anchor) */}
            <div className="flex flex-col justify-between rounded-xl bg-[#251E1C] p-8 text-[#FAF8F5] sm:p-10 lg:col-span-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7CCC2]">
                  <span>Opción más elegida</span>
                  <span>Prioridad garantizada semana a semana</span>
                </div>

                <h2 className="font-serif text-3xl font-medium text-white">
                  Planes mensuales con disponibilidad reservada
                </h2>

                <p className="text-sm leading-relaxed text-[#D7CCC2]">
                  Paquetes cerrados de horas con franja semanal exclusiva, reuniones de seguimiento y
                  reportes detallados de avance. Valores actualizados disponibles por WhatsApp.
                </p>

                <div className="divide-y divide-white/15 border-y border-white/15">
                  {PLANS.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-4 text-sm"
                    >
                      <div className="space-y-0.5">
                        <div className="font-medium text-white">{plan.name}</div>
                        <div className="text-xs text-[#D7CCC2]">{plan.targetAudience}</div>
                      </div>
                      <div className="font-serif text-2xl font-semibold text-white tabular-nums">
                        {plan.hours}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('planes')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#FAF8F5] px-5 py-3 text-xs font-semibold text-[#251E1C] transition-colors hover:bg-[#EFEAE2] whitespace-nowrap"
                >
                  <span>Comparar planes y beneficios</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href={CONTACT_INFO.whatsappPricingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pedir precios por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
