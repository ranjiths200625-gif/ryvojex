import SEO from '../../utils/seo';
import ServicesSection from '../../components/sections/ServicesSection';
import WhyChooseUsSection from '../../components/sections/WhyChooseUsSection';
import QuotationGenerator from '../../components/sections/QuotationGenerator';

export const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Services"
        description="Explore RYVOJEX creative digital services: Website Development, Poster Design, Logo Design, Photo Editing, and Video Editing."
      />
      <div className="pt-8">
        <ServicesSection />
      </div>
      <WhyChooseUsSection />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuotationGenerator />
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
