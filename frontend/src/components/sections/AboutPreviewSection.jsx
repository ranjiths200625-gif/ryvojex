import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import GlowCard from '../common/GlowCard';

export const AboutPreviewSection = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-[#6C3BFF]/15 text-[#9B72FF] border border-[#9B72FF]/30">
              About RYVOJEX
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Driven by Vision.{' '}
              <span className="text-[#9B72FF]">Built for Digital Distinction.</span>
            </h2>
            <p className="text-base text-[#C5C5D0] leading-relaxed">
              RYVOJEX is a creative digital studio serving startups, creators, and growing brands
              across India and worldwide. Guided by our philosophy —{' '}
              <strong className="text-white">Your Vision, Our Creation.</strong> — we blend clean
              engineering with distinctive visual storytelling.
            </p>
            <p className="text-sm text-[#9292A3] leading-relaxed">
              Whether launching a custom website, shaping a brand identity, or producing social
              motion content, every project is crafted with originality, precision, and dedicated
              collaboration.
            </p>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9B72FF] hover:text-white transition-colors"
              >
                Discover Our Story & Mission
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlowCard delay={0.05}>
              <Sparkles className="w-7 h-7 text-[#9B72FF] mb-4" />
              <h3 className="font-display font-semibold text-white mb-2">Creativity</h3>
              <p className="text-xs text-[#9292A3] leading-relaxed">
                Original concepts tailored to your brand personality rather than generic templates.
              </p>
            </GlowCard>

            <GlowCard delay={0.12}>
              <ShieldCheck className="w-7 h-7 text-[#9B72FF] mb-4" />
              <h3 className="font-display font-semibold text-white mb-2">Quality</h3>
              <p className="text-xs text-[#9292A3] leading-relaxed">
                Pixel-accurate layouts, responsive performance, and clean production standards.
              </p>
            </GlowCard>

            <GlowCard delay={0.19}>
              <HeartHandshake className="w-7 h-7 text-[#9B72FF] mb-4" />
              <h3 className="font-display font-semibold text-white mb-2">Satisfaction</h3>
              <p className="text-xs text-[#9292A3] leading-relaxed">
                Transparent communication and thoughtful revisions until your vision shines.
              </p>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreviewSection;
