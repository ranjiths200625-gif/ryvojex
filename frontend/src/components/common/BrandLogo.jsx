import { motion } from 'framer-motion';

export const BrandLogo = ({ size = 'md', animated = false }) => {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <motion.div
        animate={animated ? { rotate: [0, 3, -3, 0] } : undefined}
        transition={animated ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : undefined}
        className={`${iconSize} relative flex items-center justify-center rounded-xl bg-[#11111A] border border-[#9B72FF]/40 shadow-[0_0_20px_rgba(108,59,255,0.35)]`}
      >
        <svg viewBox="0 0 64 64" className="w-4/5 h-4/5" fill="none">
          <path
            d="M16 48V16H34C42 16 47 20.5 47 27C47 32 43.8 35.8 38.8 37.2L48 48H38.5L30.5 38.5H23.5V48H16ZM23.5 32.5H33.2C37 32.5 39.2 30.5 39.2 27.2C39.2 24 37 22.2 33.2 22.2H23.5V32.5Z"
            fill="url(#ryvoLogoGrad)"
          />
          <circle cx="50" cy="16" r="4" fill="#9B72FF" />
          <defs>
            <linearGradient id="ryvoLogoGrad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.55" stopColor="#9B72FF" />
              <stop offset="1" stopColor="#6C3BFF" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-[0.14em] text-white ${textSize}`}>
          RYVO<span className="text-[#9B72FF]">JEX</span>
        </span>
        {size === 'lg' && (
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#9292A3] mt-1">
            Creative Digital Studio
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
