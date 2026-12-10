import { CONTACT_INFO, type PageView } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (view: PageView) => void;
  onOpenContact: () => void;
}

export function Footer({ onNavigate, onOpenContact }: FooterProps) {
  return (
    <footer className="border-t border-[#E6DFD6] bg-[#F3EEE8] text-[#655A55]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-7 w-7 shrink-0" />
              <span className="font-serif text-xl font-semibold text-[#251E1C]">
                {CONTACT_INFO.brandName}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#655A55]">
              Soporte ejecutivo de alta precisión y gestión operativa discreta. Tiempo y serenidad
              para líderes, emprendedores y creativos.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#251E1C]">Navegación</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inicio')}
                  className="hover:text-[#9E4F37] transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('servicios')}
                  className="hover:text-[#9E4F37] transition-colors"
                >
                  Servicios especializados
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('planes')}
                  className="hover:text-[#9E4F37] transition-colors"
                >
                  Planes y modalidades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#9E4F37] transition-colors"
                >
                  Coordinar diagnóstico
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#251E1C]">Contacto directo</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#9E4F37] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#9E4F37] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="text-[#655A55] tabular-nums">{CONTACT_INFO.hours}</li>
              <li className="pt-1">
                <address className="not-italic leading-relaxed">
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#9E4F37] transition-colors"
                  >
                    {CONTACT_INFO.address.street}
                    <br />
                    {CONTACT_INFO.address.postalCode} {CONTACT_INFO.address.city},{' '}
                    {CONTACT_INFO.address.country}
                  </a>
                  <span className="mt-1 block text-[11px] text-[#8A7E78]">
                    {CONTACT_INFO.address.note}
                  </span>
                </address>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#251E1C]">Redes profesionales</h4>
            <div className="flex items-center gap-3 text-xs">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9E4F37] hover:underline"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9E4F37] hover:underline"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9E4F37] hover:underline"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-xs text-[#655A55]">
              Disponibilidad en curso · 2 cupos abiertos este mes
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4DDD4] pt-6 text-xs text-[#655A55] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Soledad Asistente Virtual. Todos los derechos reservados.</span>
          <span>Soporte remoto · Acuerdo NDA desde el primer día</span>
        </div>
      </div>
    </footer>
  );
}
