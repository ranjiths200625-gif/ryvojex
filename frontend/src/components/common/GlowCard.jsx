import { motion } from 'framer-motion';

export const GlowCard = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
      className={`glass-panel glass-panel-hover rounded-2xl p-6 relative overflow-hidden ${className}`}
    >
      <div className="pointer-events-none absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#6C3BFF]/10 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlowCard;
