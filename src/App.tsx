import './App.css';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Benefits from './sections/Benefits';
import Pricing from './sections/Pricing';
import Integrations from './sections/Integrations';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Pricing />
        <Integrations />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
