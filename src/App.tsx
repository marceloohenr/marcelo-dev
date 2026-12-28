import Navbar from './components/Navbar';
import SiteHead from './components/SiteHead';
import Hero from './components/Hero';
import ResponsiveShowcase from './components/ResponsiveShowcase';
import SearchJourney from './components/SearchJourney';
import Projects from './components/Projects';
import ServicePage from './components/ServicePage';
import Services from './components/Services';
import ServiceFaq from './components/ServiceFaq';
import About from './components/About';
import TechnologyStack from './components/TechnologyStack';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AmbientBackground from './components/AmbientBackground';
import { useLanguage } from './i18n/LanguageContext';

function App() {
  const { t, page } = useLanguage();
  return (
    <div className="site-page">
      {/* Production already has the complete head from pre-rendering. */}
      {import.meta.env.DEV && <SiteHead />}
      {/* Link de acessibilidade para pular direto para o conteúdo principal */}
      <a href="#conteudo-principal" className="skip-link">
        {t('Pular para o conteúdo principal')}
      </a>
      <AmbientBackground />

      <Navbar />
      <main id="conteudo-principal" tabIndex={-1}>
        {page === 'home' ? (
          <>
            <Hero />
            <ResponsiveShowcase />
            <SearchJourney />
            <Projects />
            <Services />
            <TechnologyStack />
            <About />
            <Process />
            <ServiceFaq />
            <Contact />
          </>
        ) : <ServicePage id={page} />}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
