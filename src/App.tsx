import { useEffect, useState } from 'react';
import { COPY, type Language, type ServiceId } from './data/content';
import { getProblemIndexForService } from './utils/repairBuilder';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { RepairBuilder } from './components/RepairBuilder';
import { WhyAndProcess } from './components/WhyAndProcess';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [problemIndex, setProblemIndex] = useState<number>(0);

  const copy = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleSelectService(serviceId: ServiceId) {
    setProblemIndex(getProblemIndexForService(lang, serviceId));
    const quoteSection = document.getElementById('quote');
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header copy={copy} />
      <main>
        <Hero lang={lang} onLanguageChange={setLang} copy={copy} />
        <Capabilities lang={lang} copy={copy} onSelectService={handleSelectService} />
        <RepairBuilder
          lang={lang}
          copy={copy}
          problemIndex={problemIndex}
          onProblemChange={setProblemIndex}
        />
        <WhyAndProcess lang={lang} copy={copy} />
        <Faq lang={lang} copy={copy} />
      </main>
      <Footer lang={lang} onLanguageChange={setLang} copy={copy} />
      <MobileActionBar copy={copy} />
    </div>
  );
}
