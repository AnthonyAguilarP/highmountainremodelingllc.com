import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import About from './components/About';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Insurance from './components/Insurance';
import Estimate from './components/Estimate';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'es' : 'en'));
  };

  return (
    <>
      <Navbar lang={lang} toggleLanguage={toggleLanguage} />
      <Hero lang={lang} />
      <Services lang={lang} />
      <Reviews lang={lang} />
      <About lang={lang} />
      <Process lang={lang} />
      <Gallery lang={lang} />
      <Insurance lang={lang} />
      <Estimate lang={lang} />
      <Location lang={lang} />
      <FAQ lang={lang} />
      <Footer />
      <FloatingButtons lang={lang} />
    </>
  );
}

export default App;
