import {
  Lightbulb,
  Sparkles,
  Award,
  Wallet,
  Clock,
  Smile,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import GlowCard from '../common/GlowCard';

const REASONS = [
  {
    icon: Lightbulb,
    title: 'Creative Solutions',
    desc: 'Fresh, purposeful ideas tailored around your audience, industry, and communication goals.',
  },
  {
    icon: Sparkles,
    title: 'Modern Designs',
    desc: 'Contemporary typography, futuristic depth, and user-first interfaces built for today’s screens.',
  },
  {
    icon: Award,
    title: 'Quality Work',
    desc: 'Attention to every detail from clean code architecture to crisp visual exports.',
  },
  {
    icon: Wallet,
    title: 'Affordable Custom Solutions',
    desc: 'Flexible project scopes designed around what your business actually needs without bloat.',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    desc: 'Structured milestones and clear timelines so your launch stays right on schedule.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    desc: 'Collaborative feedback loops and direct communication from kickoff to final handover.',
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section className="py-20 bg-[#11111A]/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="The RYVOJEX Standard"
          title="Why Choose"
          highlight="Us"
          subtitle="A studio built on craft, clarity, and dependable creative partnership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <GlowCard key={item.title} delay={idx * 0.05}>
                <div className="w-11 h-11 rounded-xl bg-[#6C3BFF]/15 border border-[#9B72FF]/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#9B72FF]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9292A3] leading-relaxed">
                  {item.desc}
                </p>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
