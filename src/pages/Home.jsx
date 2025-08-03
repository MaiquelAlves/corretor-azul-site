import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl max-w-7xl mx-auto my-10 p-6">
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default Home;



