import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div style={{ background: 'var(--dark)' }}>
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
