import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/landscapingData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onQuoteClick: () => void;
  onExploreWorkClick: () => void;
}

export function HeroSection({ onQuoteClick, onExploreWorkClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full min-h-[560px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#252B27]"
    >
      {/* Full-width photographic canvas */}
      <motion.div
        initial={{ scale: 1.04, opacity: 0.88 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          fallbackTitle="HH Access Specialists — Contemporary Garden Transformation"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#18211C]/90 via-[#18211C]/68 to-[#18211C]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#18211C]/65 via-transparent to-[#18211C]/20"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#D8C3A1]"
          >
            Landscaping &amp; Property Specialists · Kirkby in Ashfield
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-[clamp(2.35rem,4.5vw,4rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF] [text-wrap:balance]"
          >
            Making Your Outdoor Space Extraordinary.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F7F7F2]/90"
          >
            From beautiful driveways and patios to complete garden transformations, HH Access
            Specialists brings your outdoor vision to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#174B35] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#1E6044] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A1] cursor-pointer"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreWorkClick}
              className="inline-flex items-center justify-center rounded-md border border-[#F7F7F2]/45 bg-[#252B27]/35 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:bg-[#F7F7F2]/15 hover:border-[#F7F7F2]/75 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] cursor-pointer"
            >
              Explore Our Work
            </button>
          </motion.div>

          {/* Subtle unboxed trust statement */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-10 pt-6 border-t border-[#F7F7F2]/20 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#D8C3A1]"
          >
            <span>Driveways</span>
            <span aria-hidden="true" className="text-[#F7F7F2]/40">·</span>
            <span>Patios</span>
            <span aria-hidden="true" className="text-[#F7F7F2]/40">·</span>
            <span>Fencing</span>
            <span aria-hidden="true" className="text-[#F7F7F2]/40">·</span>
            <span>Garden Makeovers</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
