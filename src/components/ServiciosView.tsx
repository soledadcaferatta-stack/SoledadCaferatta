import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO, PROCESS_STEPS, SERVICE_CATEGORIES, type PageView } from '../data/siteData';
import { EditorialImage } from './EditorialImage';

interface ServiciosViewProps {
  onNavigate: (view: PageView) => void;
  onSelectConsultation: (topic: string) => void;
}

export function ServiciosView({ onNavigate, onSelectConsultation }: ServiciosViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div>
      {/* Header Band */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-10 lg:px-10 lg:pt-16">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9E4F37]">
            <span>Servicios especializados</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#655A55]">Por hora o paquetes mensuales</span>
          </div>

          <h1 className="font-serif text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] text-[#251E1C]">
            Organización impecable y soporte estratégico para tu negocio
          </h1>

          <p className="text-base leading-relaxed text-[#655A55]">
            Delega las tareas operativas cotidianas y recupera tu enfoque, claridad y tranquilidad
            mental. Modalidades adaptables diseñadas con total discreción ejecutiva.
          </p>
        </div>

        {/* Functional Category Filter Tabs */}
        <div
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E4DDD4] bg-[#F3EEE8] p-1"
          role="tablist"
          aria-label="Filtrar servicios por categoría"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-white text-[#251E1C] shadow-xs'
                : 'text-[#655A55] hover:text-[#251E1C]'
            }`}
          >
            Todos los servicios
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#251E1C] shadow-xs'
                  : 'text-[#655A55] hover:text-[#251E1C]'
              }`}
            >
              {cat.eyebrow}
            </button>
          ))}
        </div>
      </section>

      {/* Detailed Service Categories */}
      <section className="mx-auto max-w-7xl space-y-16 px-6 pb-20 lg:px-10">
        {visibleCategories.map((category, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={category.id}
              className="grid items-start gap-10 border-t border-[#E6DFD6] pt-12 lg:grid-cols-12 lg:gap-12"
            >
              {/* Photo + summary column */}
              <div
                className={`space-y-6 lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="group">
                  <EditorialImage
                    src={category.image}
                    alt={category.imageAlt}
                    aspectClass="aspect-[4/3]"
                    className="rounded-xl"
                  />
                </div>

                <div className="flex items-baseline justify-between border-b border-[#E6DFD6] pb-4">
                  <span className="text-xs text-[#655A55]">Valores actualizados</span>
                  <a
                    href={CONTACT_INFO.whatsappPricingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#9E4F37] hover:underline"
                  >
                    {category.rate}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectConsultation(category.title)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#9E4F37] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#843E29]"
                >
                  <span>Consultar por {category.eyebrow.toLowerCase()}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Detail list column */}
              <div
                className={`space-y-8 lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="space-y-3">
                  <div className="text-xs font-medium text-[#9E4F37]">
                    {category.index} · {category.eyebrow}
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-[#251E1C] sm:text-4xl">
                    {category.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#655A55]">{category.summary}</p>
                </div>

                <div className="grid gap-x-8 gap-y-6 border-t border-[#E6DFD6] pt-6 sm:grid-cols-2">
                  {category.items.map((item, itemIdx) => (
                    <div key={item.title} className="space-y-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-sm font-medium text-[#9E4F37] tabular-nums">
                          0{itemIdx + 1}.
                        </span>
                        <h3 className="font-serif text-xl font-medium text-[#251E1C]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[#655A55]">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Methodology Band */}
      <section className="border-t border-[#E6DFD6] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-medium text-[#9E4F37]">Metodología de trabajo</p>
              <h2 className="font-serif text-3xl font-medium text-[#251E1C] sm:text-4xl">
                Cómo trabajamos juntos
              </h2>
              <p className="text-sm leading-relaxed text-[#655A55]">
                Un proceso sin fricciones, pensado para incorporarme a tu rutina con absoluta
                tranquilidad y discreción.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('planes')}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#9E4F37] hover:text-[#843E29] transition-colors whitespace-nowrap md:self-auto"
            >
              <span>Ver paquetes mensuales</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-8 border-t border-[#E6DFD6] pt-10 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="space-y-3">
                <span className="block font-serif text-2xl font-semibold text-[#9E4F37] tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#251E1C]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#655A55]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
