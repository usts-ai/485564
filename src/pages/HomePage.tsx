import Header from '../components/Header';
import Hero from '../components/Hero';
import ConfiguratorPreview from '../components/ConfiguratorPreview';
import FeaturesSection from '../components/FeaturesSection';
import ProcessSection from '../components/ProcessSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#1A1410]">
      <Header />
      <main>
        <Hero />
        <ConfiguratorPreview />
        <FeaturesSection />
        <ProcessSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
