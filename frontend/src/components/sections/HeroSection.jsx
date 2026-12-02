import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Compass, Layers, Code2, Film } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[88vh] flex items-center py-16 sm:py-24 overflow-hidden">
      {/* Ambient Futuristic Purple Glows & Grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#6C3BFF]/25 blur-[140px] animate-pulse-slow" />
      <div className="pointer-events-none absolute -bottom-24 right-1/5 w-[440px] h-[440px] rounded-full bg-[#9B72FF]/20 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#11111A]/90 border border-[#9B72FF]/35 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-[#9B72FF]" />
              <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#C5C5D0]">
                RYVOJEX • Your Vision, Our Creation.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
            >
              We Turn Ideas Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#9B72FF] to-[#6C3BFF]">
                Digital Experiences.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-lg lg:text-xl text-[#C5C5D0] max-w-2xl leading-relaxed"
            >
              From stunning websites to unforgettable visual designs, RYVOJEX transforms your
              imagination into creative digital reality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF] shadow-[0_0_30px_rgba(108,59,255,0.45)] hover:shadow-[0_0_40px_rgba(155,114,255,0.65)] hover:-translate-y-0.5 transition-all"
              >
                Explore Our Work
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-white bg-[#11111A]/90 border border-[#9B72FF]/40 hover:bg-[#6C3BFF]/15 hover:border-[#9B72FF] transition-all"
              >
                Get a Quote
              </Link>
            </motion.div>

            {/* Disciplines Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-[#9292A3]"
            >
              <span>Website Development</span>
              <span className="text-[#6C3BFF]">•</span>
              <span>Poster Design</span>
              <span className="text-[#6C3BFF]">•</span>
              <span>Logo Design</span>
              <span className="text-[#6C3BFF]">•</span>
              <span>Photo Editing</span>
              <span className="text-[#6C3BFF]">•</span>
              <span>Video Editing</span>
            </motion.div>
          </div>

          {/* Right Animated Futuristic Studio Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl glass-panel p-6 sm:p-8 shadow-[0_0_70px_rgba(108,59,255,0.22)]">
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <BrandLogo size="md" animated />
                <span className="px-3 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider bg-[#6C3BFF]/20 text-[#9B72FF] border border-[#9B72FF]/30">
                  Digital Studio
                </span>
              </div>

              <div className="py-8 space-y-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-4 rounded-2xl bg-[#08080D]/80 border border-white/10 flex items-center gap-4"
                >
                  <div className="p-3 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/30">
                    <Code2 className="w-6 h-6 text-[#9B72FF]" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm">
                      Interactive Web Engineering
                    </h3>
                    <p className="text-xs text-[#9292A3] mt-0.5">
                      Responsive, fast, modern digital experiences
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-4 rounded-2xl bg-[#08080D]/80 border border-[#9B72FF]/30 flex items-center gap-4"
                >
                  <div className="p-3 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/30">
                    <Layers className="w-6 h-6 text-[#9B72FF]" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm">
                      Brand Identity & Visual Craft
                    </h3>
                    <p className="text-xs text-[#9292A3] mt-0.5">
                      Custom logos, posters, and cohesive aesthetics
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-4 rounded-2xl bg-[#08080D]/80 border border-white/10 flex items-center gap-4"
                >
                  <div className="p-3 rounded-xl bg-[#6C3BFF]/20 border border-[#9B72FF]/30">
                    <Film className="w-6 h-6 text-[#9B72FF]" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm">
                      Photo & Cinematic Video Editing
                    </h3>
                    <p className="text-xs text-[#9292A3] mt-0.5">
                      Studio retouching, reels, and promo visuals
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#C5C5D0]">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-[#9B72FF]" />
                  Serving India & Worldwide
                </span>
                <Link to="/services" className="text-[#9B72FF] hover:underline font-medium">
                  View Services →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
