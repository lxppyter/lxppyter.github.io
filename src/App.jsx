import Navbar from './components/Navbar';
import Preloader from './components/ui/Preloader';
import FloatingNotice from './components/ui/FloatingNotice';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Learning from './components/sections/Learning';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

function App() {
  return (
    <>
      <Preloader />
      <div className="frame" aria-hidden="true">
        <span data-frame-line />
        <span data-frame-line />
        <span className="frame-progress" data-progress-line />
      </div>
      <Navbar />
      <FloatingNotice />
      <main>
        <Hero />
        <About />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
