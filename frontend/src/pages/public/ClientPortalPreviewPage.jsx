import { Link } from 'react-router-dom';
import { Lock, FolderCheck, FileUp, MessageSquare, Activity } from 'lucide-react';
import SEO from '../../utils/seo';
import SectionHeader from '../../components/common/SectionHeader';
import GlowCard from '../../components/common/GlowCard';

const PLANNED_MODULES = [
  {
    icon: Lock,
    title: 'Client Login',
    desc: 'Dedicated authenticated access for active RYVOJEX clients.',
  },
  {
    icon: Activity,
    title: 'Live Project Status',
    desc: 'Track milestones from Discovery through Design, Development, and Delivery.',
  },
  {
    icon: FolderCheck,
    title: 'Project Details',
    desc: 'Centralized scope specifications, deliverables, and timeline checkpoints.',
  },
  {
    icon: FileUp,
    title: 'File Sharing',
    desc: 'Secure access to brand kits, source exports, and preview assets.',
  },
  {
    icon: MessageSquare,
    title: 'Direct Feedback',
    desc: 'Structured review notes and approval sign-offs on deliverables.',
  },
];

export const ClientPortalPreviewPage = () => {
  return (
    <>
      <SEO
        title="Client Portal"
        description="RYVOJEX Client Dashboard foundation roadmap for project status tracking, file sharing, and feedback."
      />
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Architecture Ready — Upcoming Module"
            title="Client"
            highlight="Portal"
            subtitle="Our backend foundation is prepared for an integrated client workspace—coming soon to streamline project collaboration."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {PLANNED_MODULES.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <GlowCard key={mod.title} delay={idx * 0.05}>
                  <Icon className="w-6 h-6 text-[#9B72FF] mb-4" />
                  <h3 className="font-display text-lg font-bold text-white mb-2">{mod.title}</h3>
                  <p className="text-sm text-[#9292A3]">{mod.desc}</p>
                </GlowCard>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
            >
              Start a Project With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientPortalPreviewPage;
