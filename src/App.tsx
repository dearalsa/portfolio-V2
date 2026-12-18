import { About } from './components/About';
import { CatCursor } from './components/CatCursor';
import { CertificatesSection } from './components/CertificatesSection';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SearchBand } from './components/SearchBand';
import { Footer, Projects } from './components/Sections';
import { Tools } from './components/Tools';

export default function App() {
  return (
    <>
      <CatCursor />
      <Navbar />
      <main>
        <Hero />
        <SearchBand />
        <About />
        <Tools />
        <Projects />
        <CertificatesSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}