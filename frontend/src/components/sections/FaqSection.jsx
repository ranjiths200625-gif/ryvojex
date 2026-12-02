import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';

const FAQ_ITEMS = [
  {
    q: 'What services do you offer?',
    a: 'RYVOJEX offers five core creative digital services: Website Development (business websites, portfolios, landing pages), Poster Design (promotional, event, and social media creatives), Logo Design (custom logos and visual identity), Photo Editing (retouching, background removal, color grading), and Video Editing (Reels, Shorts, promotional, and cinematic edits).',
  },
  {
    q: 'How can I start a project?',
    a: 'You can start by submitting your project details through our Contact page, generating a structured request with our interactive Quotation Generator, or messaging us directly on WhatsApp. We will review your goals and schedule a discovery discussion.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Every project is unique. Website and design pricing depends on page count, custom features, integrations, and timeline. Contact us or use our Quotation Generator for a customized quotation tailored to your exact requirements.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timelines vary by scope: logos, posters, and photo/video edits typically turn around faster, while full custom websites depend on complexity and content readiness. We confirm clear milestone dates during the Planning phase.',
  },
  {
    q: 'Can I request revisions?',
    a: 'Yes! Client satisfaction is central to RYVOJEX. We include structured review rounds during the Design and Development phases so you can request refinements and ensure the final deliverable matches your vision.',
  },
  {
    q: 'Do you accept international clients?',
    a: 'Yes. While based in India, RYVOJEX collaborates seamlessly with clients worldwide across time zones via online meetings, email, and WhatsApp.',
  },
  {
    q: 'How can I contact you?',
    a: 'You can reach us anytime through the Contact form on our website, via email, or instantly via our WhatsApp button in the navigation bar or bottom-right corner.',
  },
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Clear answers to common questions about working with RYVOJEX."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#11111A] border-[#9B72FF]/50 shadow-[0_0_24px_rgba(108,59,255,0.18)]'
                    : 'bg-[#11111A]/60 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-semibold text-base sm:text-lg text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9B72FF] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#C5C5D0] leading-relaxed border-t border-white/5">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
