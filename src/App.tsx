import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider, useLanguage } from './i18n';
import { ADDONS, formatPrice, type CaseId, type AddonId } from './config';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Services } from './components/Services';
import { Marquee } from './components/Marquee';
import { Contact, type OrderDraft, type ProjectType } from './components/Contact';
import { CaseModal } from './components/CaseModal';

interface ModalState {
  id: CaseId;
  showInfo: boolean;
}

function PortfolioPage() {
  const { t, lang } = useLanguage();
  const [modal, setModal] = useState<ModalState | null>(null);
  const [draft, setDraft] = useState<OrderDraft>({ projectType: 'landing', scopeText: '', nonce: 0 });

  const closeModal = useCallback(() => setModal(null), []);
  const switchModalCase = useCallback((id: CaseId) => setModal((prev) => (prev ? { ...prev, id } : { id, showInfo: false })), []);

  const openPreview = useCallback((id: CaseId, showInfo: boolean) => {
    setModal({ id, showInfo });
  }, []);

  const scrollToContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const requestOrder = useCallback(
    (projectType: ProjectType, scopeText: string) => {
      setDraft({ projectType, scopeText, nonce: Date.now() });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleOrderBase = useCallback(() => requestOrder('landing', ''), [requestOrder]);

  const handleOrderSimilar = useCallback(
    (caseTitle: string) => {
      setModal(null);
      const isCommerce = caseTitle === 'Nocturne';
      requestOrder(isCommerce ? 'commerce' : 'webgl', `${lang === 'ru' ? 'Референс кейса' : 'Reference case'}: ${caseTitle}`);
    },
    [lang, requestOrder]
  );

  const handleSelectScope = useCallback(
    (addonIds: AddonId[], total: number) => {
      const names = addonIds.map((id) => t.pricing.addons[id].title);
      const scopeText = names.length
        ? `${names.join(', ')} · ${formatPrice(total)}`
        : `${t.pricing.baseLabel} · ${formatPrice(ADDONS.length ? 50000 : total)}`;
      requestOrder('landing', scopeText);
    },
    [lang, requestOrder, t]
  );

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#08080a] text-[#f4f4f5]">
      <div className="noise-overlay" aria-hidden="true" />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-zinc-950"
      >
        Skip to selected work
      </a>
      <Navbar onOrderClick={handleOrderBase} />
      <main>
        <Hero onOrderClick={handleOrderBase} />
        <Work onPreview={openPreview} />
        <Services onSelectScope={handleSelectScope} onOrderBase={handleOrderBase} />
        <Marquee />
      </main>
      <Contact draft={draft} />

      <AnimatePresence>
        {modal && (
          <CaseModal
            caseId={modal.id}
            initialShowInfo={modal.showInfo}
            onSwitch={switchModalCase}
            onClose={closeModal}
            onOrderSimilar={handleOrderSimilar}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioPage />
    </LanguageProvider>
  );
}
