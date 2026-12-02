import { motion } from 'framer-motion';
import { Compass, Map, Palette, Code, Rocket } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const STEPS = [
  {
    step: '01',
    title: 'Discovery',
    icon: Compass,
    desc: 'We listen to your goals, audience, visual preferences, and functional requirements.',
  },
  {
    step: '02',
    title: 'Planning',
    icon: Map,
    desc: 'We define scope, sitemap or creative direction, deliverables, and realistic milestones.',
  },
  {
    step: '03',
    title: 'Design',
    icon: Palette,
    desc: 'We craft layouts, visual concepts, typography, and motion prototypes for your review.',
  },
  {
    step: '04',
    title: 'Development',
    icon: Code,
    desc: 'We build responsive interfaces, integrate APIs, or finalize high-precision visual edits.',
  },
  {
    step: '05',
    title: 'Final Delivery',
    icon: Rocket,
    desc: 'After thorough QA and refinements, we launch and hand over all final production assets.',
  },
];

export const ProcessSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Workflow"
          title="Our Creative"
          highlight="Process"
          subtitle="A transparent five-step journey from initial concept to polished delivery."
        />

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-14 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#9B72FF]/50 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 relative flex flex-col"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/40 flex items-center justify-center shadow-[0_0_20px_rgba(108,59,255,0.25)]">
                      <Icon className="w-5 h-5 text-[#9B72FF]" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#9B72FF]/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9292A3] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
