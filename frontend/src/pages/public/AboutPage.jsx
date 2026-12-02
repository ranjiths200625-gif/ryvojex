import SEO from '../../utils/seo';
import SectionHeader from '../../components/common/SectionHeader';
import GlowCard from '../../components/common/GlowCard';
import ProcessSection from '../../components/sections/ProcessSection';
import ContactCtaSection from '../../components/sections/ContactCtaSection';
import { Sparkles, Target, Eye, Palette, ShieldCheck, HeartHandshake } from 'lucide-react';

export const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about RYVOJEX — our story, mission, vision, and commitment to creativity, quality, and customer satisfaction."
      />

      <section className="py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#6C3BFF]/20 blur-[140px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Who We Are"
            title="About"
            highlight="RYVOJEX"
            subtitle="Your Vision, Our Creation. A creative digital studio crafting digital experiences for brands in India and worldwide."
          />

          {/* Story, Mission, Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            <GlowCard delay={0.05}>
              <div className="w-11 h-11 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/35 flex items-center justify-center mb-5">
                <Sparkles className="w-5 h-5 text-[#9B72FF]" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-3">Our Story</h2>
              <p className="text-sm text-[#C5C5D0] leading-relaxed">
                RYVOJEX began with a straightforward belief: every ambitious brand, creator, and
                growing business deserves digital craftsmanship that feels modern, intentional, and
                unforgettable. Bringing together web engineering and visual design under one roof,
                we transform raw ideas into cohesive digital experiences.
              </p>
            </GlowCard>

            <GlowCard delay={0.12}>
              <div className="w-11 h-11 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/35 flex items-center justify-center mb-5">
                <Target className="w-5 h-5 text-[#9B72FF]" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-3">Our Mission</h2>
              <p className="text-sm text-[#C5C5D0] leading-relaxed">
                To empower businesses and creators in India and globally with custom websites,
                memorable visual identities, promotional posters, and crisp photo and video edits
                that elevate credibility and drive meaningful engagement.
              </p>
            </GlowCard>

            <GlowCard delay={0.19}>
              <div className="w-11 h-11 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/35 flex items-center justify-center mb-5">
                <Eye className="w-5 h-5 text-[#9B72FF]" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-sm text-[#C5C5D0] leading-relaxed">
                To be recognized as a trusted creative digital studio where technology and visual
                artistry converge—delivering futuristic, human-centered digital products tailored
                to each client’s distinct identity.
              </p>
            </GlowCard>
          </div>

          {/* Core Values */}
          <SectionHeader
            badge="Core Pillars"
            title="What Guides"
            highlight="Every Project"
            subtitle="Three principles embedded into every website, logo, poster, and edit we deliver."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlowCard delay={0.05}>
              <Palette className="w-8 h-8 text-[#9B72FF] mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Creativity</h3>
              <p className="text-sm text-[#9292A3] leading-relaxed">
                We never rely on cookie-cutter templates. Every visual concept, layout, and motion
                sequence is crafted from the ground up to reflect your story.
              </p>
            </GlowCard>

            <GlowCard delay={0.12}>
              <ShieldCheck className="w-8 h-8 text-[#9B72FF] mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Quality</h3>
              <p className="text-sm text-[#9292A3] leading-relaxed">
                From semantic, responsive code to print-ready graphics and calibrated color grading,
                every deliverable goes through rigorous quality checks.
              </p>
            </GlowCard>

            <GlowCard delay={0.19}>
              <HeartHandshake className="w-8 h-8 text-[#9B72FF] mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">
                Customer Satisfaction
              </h3>
              <p className="text-sm text-[#9292A3] leading-relaxed">
                Clear communication, honest timelines, and collaborative feedback cycles ensure you
                feel confident and supported at every milestone.
              </p>
            </GlowCard>
          </div>
        </div>
      </section>

      <ProcessSection />
      <ContactCtaSection />
    </>
  );
};

export default AboutPage;
