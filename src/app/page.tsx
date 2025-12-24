import Hero from '@/components/Hero';
import FeatureReveal from '@/components/FeatureReveal';
import SpecsSection from '@/components/SpecsSection';
import PerformanceSlider from '@/components/PerformanceSlider';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <section id="features">
        <FeatureReveal />
      </section>
      <section id="specs">
        <SpecsSection />
      </section>
      <section id="performance">
        <PerformanceSlider />
      </section>
      <section id="contact">
        <CTASection />
      </section>
      <Footer />
    </main>
  );
}
