import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import { PageType } from './types';
import { useScrollAnimation } from './hooks/useScrollAnimation';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  useScrollAnimation();

  useEffect(() => {
    const pageTitles: Record<PageType, string> = {
      home: 'Impact Visuel - Votre image, notre force',
      portfolio: 'Portfolio - Impact Visuel',
      about: 'À propos - Impact Visuel',
      contact: 'Contact - Impact Visuel',
    };

    document.title = pageTitles[currentPage];
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'portfolio':
        return <Portfolio />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="pt-20">
        {renderPage()}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
