import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Strategy from './components/Strategy';
import Team from './components/Team';
import Contact from './components/Contact';
import Conclusion from './components/Conclusion';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Strategy />
      <Team />
      <Contact />
      <Conclusion />
      <WhatsAppButton />
    </div>
  );
}

export default App;
