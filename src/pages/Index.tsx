/**
 * Homepage
 * Main landing page with all sections
 */

import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import ServicesOverview from '@/components/home/ServicesOverview';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import ModelViewerSection from '@/components/home/ModelViewerSection';
import CTASection from '@/components/home/CTASection';
import ProcessSection from '@/components/home/ProcessSection';
import FAQSection from '@/components/home/FAQSection';
import InspiredCTA from '@/components/home/InspiredCTA';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Elegant Spaces Design | Luxury Interior Design Studio</title>
        <meta
          name="description"
          content="Transform your space with Elegant Spaces Design. We create personalized, luxurious interior designs that reflect your unique style. Book a free consultation today."
        />
      </Helmet>

      <Layout>
        <HeroSection />
        <ServicesOverview />
        <ProcessSection />
        <FeaturedProjects />
        <InspiredCTA />
        <WhyChooseUs />
        <Testimonials />
        <FAQSection />
        <ModelViewerSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
