import { motion } from 'framer-motion';

export const SectionHeader = ({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
}) => {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col max-w-3xl mb-12 ${alignment}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-[#6C3BFF]/15 text-[#9B72FF] border border-[#9B72FF]/30 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9B72FF] animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
        {title}{' '}
        {highlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9B72FF] to-[#6C3BFF]">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#9292A3] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
