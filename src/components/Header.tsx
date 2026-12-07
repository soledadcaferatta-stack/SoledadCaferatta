import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO, type PageView } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
  onOpenContact: () => void;
}

export function Header({ activeView, onNavigate, onOpenContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleViewClick = (view: PageView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  const handleContactClick = () => {
    setMobileOpen(false);
    onOpenContact();
  };

  const navLinkClass = (isActive: boolean) =>
    `text-sm transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
      isActive
        ? 'text-[#251E1C] font-medium border-[#9E4F37]'
        : 'text-[#655A55] border-transparent hover:text-[#251E1C] hover:border-[#D7CCC2]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD6] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single clean logo + wordmark link */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleViewClick('inicio');
          }}
          className="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#251E1C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E4F37] rounded-sm"
        >
          <BrandLogo className="h-7 w-7 shrink-0" />
          <span>{CONTACT_INFO.brandName}</span>
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => handleViewClick('inicio')}
            className={navLinkClass(activeView === 'inicio')}
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => handleViewClick('servicios')}
            className={navLinkClass(activeView === 'servicios')}
          >
            Servicios
          </button>
          <button
            type="button"
            onClick={() => handleViewClick('planes')}
            className={navLinkClass(activeView === 'planes')}
          >
            Planes
          </button>
          <button
            type="button"
            onClick={handleContactClick}
            className="text-sm text-[#655A55] border-b border-transparent hover:text-[#251E1C] hover:border-[#D7CCC2] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Contacto
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleContactClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#9E4F37] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#843E29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E4F37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] whitespace-nowrap shrink-0"
          >
            Agendar llamada
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E6DFD6] text-[#251E1C] transition-colors hover:bg-[#F3EEE8] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            <button
              type="button"
              onClick={() => handleViewClick('inicio')}
              className={`min-h-[44px] w-full text-left px-2 text-sm font-medium rounded-md ${
                activeView === 'inicio' ? 'bg-[#F3EEE8] text-[#251E1C]' : 'text-[#655A55]'
              }`}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('servicios')}
              className={`min-h-[44px] w-full text-left px-2 text-sm font-medium rounded-md ${
                activeView === 'servicios' ? 'bg-[#F3EEE8] text-[#251E1C]' : 'text-[#655A55]'
              }`}
            >
              Servicios
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('planes')}
              className={`min-h-[44px] w-full text-left px-2 text-sm font-medium rounded-md ${
                activeView === 'planes' ? 'bg-[#F3EEE8] text-[#251E1C]' : 'text-[#655A55]'
              }`}
            >
              Planes y Modalidades
            </button>
            <button
              type="button"
              onClick={handleContactClick}
              className="mt-2 min-h-[44px] w-full rounded-md bg-[#9E4F37] px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Agendar llamada
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
