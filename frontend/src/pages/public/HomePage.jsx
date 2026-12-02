import SEO from '../../utils/seo';
import HeroSection from '../../components/sections/HeroSection';
import ServicesSection from '../../components/sections/ServicesSection';
import FeaturedPortfolioSection from '../../components/sections/FeaturedPortfolioSection';
import AboutPreviewSection from '../../components/sections/AboutPreviewSection';
import WhyChooseUsSection from '../../components/sections/WhyChooseUsSection';
import ProcessSection from '../../components/sections/ProcessSection';
import TestimonialsSection from '../../components/sections/TestimonialsSection';
import FaqSection from '../../components/sections/FaqSection';
import ContactCtaSection from '../../components/sections/ContactCtaSection';

export const HomePage = () => {
  return (
    <>
      <SEO
        title="Home"
        description="RYVOJEX — Your Vision, Our Creation. Creative Digital Studio specializing in Website Development, Poster Design, Logo Design, Photo Editing, and Video Editing."
      />
      <HeroSection />
      <ServicesSection />
      <FeaturedPortfolioSection />
      <AboutPreviewSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
};

export default HomePage;
