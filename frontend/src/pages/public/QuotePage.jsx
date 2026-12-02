import { useSearchParams } from 'react-router-dom';
import SEO from '../../utils/seo';
import SectionHeader from '../../components/common/SectionHeader';
import QuotationGenerator from '../../components/sections/QuotationGenerator';

export const QuotePage = () => {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || 'Website Development';

  return (
    <>
      <SEO
        title="Get a Quote"
        description="Build your custom project specification with the RYVOJEX Project Quotation Generator and connect via WhatsApp."
      />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Custom Quote"
            title="Build Your"
            highlight="Project Brief"
            subtitle="Select your service, complexity, features, and timeline to receive a structured summary and customized quotation."
          />
          <QuotationGenerator defaultService={defaultService} />
        </div>
      </section>
    </>
  );
};

export default QuotePage;
