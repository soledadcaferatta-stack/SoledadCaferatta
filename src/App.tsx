/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PlanesView } from './components/PlanesView';
import { ServiciosView } from './components/ServiciosView';
import type { PageView } from './data/siteData';

function parseHashView(): PageView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'servicios') return 'servicios';
  if (hash === 'planes') return 'planes';
  return 'inicio';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(() => parseHashView());
  const [consultationTopic, setConsultationTopic] = useState<string>(
    'Llamada diagnóstica de 15 min'
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashView();
      setActiveView(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (view: PageView) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectConsultation = (topic: string) => {
    setConsultationTopic(topic);
    setTimeout(scrollToContact, 40);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#251E1C]">
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenContact={scrollToContact}
      />

      <main className="flex-1">
        {activeView === 'inicio' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectConsultation={handleSelectConsultation}
          />
        )}
        {activeView === 'servicios' && (
          <ServiciosView
            onNavigate={handleNavigate}
            onSelectConsultation={handleSelectConsultation}
          />
        )}
        {activeView === 'planes' && (
          <PlanesView
            onNavigate={handleNavigate}
            onSelectConsultation={handleSelectConsultation}
          />
        )}

        <ConsultationSection preselectedTopic={consultationTopic} />
      </main>

      <Footer onNavigate={handleNavigate} onOpenContact={scrollToContact} />
    </div>
  );
}
