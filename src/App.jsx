import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Work from './components/sections/Work';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import FloatingNotice from './components/ui/FloatingNotice';

function App() {
  return (
    <Layout>
      <FloatingNotice />
      <Hero />
      <About />
      <Work />
      <Contact />
      <Footer />
    </Layout>
  );
}

export default App;
