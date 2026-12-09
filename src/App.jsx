import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ProjectModal, ShowreelModal } from './components/Modals';

function StudioPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToContactWithService = (serviceName) => {
    setPreselectedService(serviceName);
    setSelectedProject(null);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="cinema-bg" aria-hidden="true" />
      <div className="cinema-grain" aria-hidden="true" />

      <div className="app-shell">
        <Navbar />
        <main>
          <Hero onOpenShowreel={() => setShowreelOpen(true)} />
          <MarqueeStrip />
          <Services />
          <Portfolio onSelectProject={setSelectedProject} />
          <Process />
          <Pricing onSelectPackageForForm={scrollToContactWithService} />
          <Testimonials />
          <Contact preselectedService={preselectedService} />
        </main>
        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={scrollToContactWithService}
      />

      <ShowreelModal
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <StudioPage />
    </LanguageProvider>
  );
}
