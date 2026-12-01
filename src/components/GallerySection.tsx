import { useState, useEffect, useCallback } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PROJECTS,
  type GalleryCategory,
  type GalleryProject,
} from '../data/landscapingData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onEnquireProject: (serviceOption: string) => void;
}

export function GallerySection({ onEnquireProject }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeCategory);

  const activeProject: GalleryProject | null =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  // Asymmetric masonry column span classes on desktop when viewing "All"
  const getSpanClass = (project: GalleryProject, index: number) => {
    if (activeCategory !== 'All') {
      return 'md:col-span-6 lg:col-span-6 aspect-[4/3]';
    }
    if (index === 0) return 'md:col-span-7 aspect-[16/10]';
    if (index === 1) return 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full';
    if (index === 2 || index === 3 || index === 4) return 'md:col-span-4 aspect-[4/3]';
    return 'md:col-span-12 lg:col-span-12 aspect-[16/8]';
  };

  return (
    <section id="our-work" className="bg-[#FFFFFF] py-20 lg:py-28 border-y border-[#252B27]/8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#174B35]">
              Our Projects
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-tight text-[#252B27] [text-wrap:balance]">
              Quality Work. Beautiful Results.
            </h2>
          </div>

          {/* Segmented filter tabs (functional buttons) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F7F7F2] p-1.5 border border-[#252B27]/8"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedIndex(null);
                    setActiveCategory(category);
                  }}
                  className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35] ${
                    isActive
                      ? 'bg-[#174B35] text-[#FFFFFF]'
                      : 'text-[#252B27]/75 hover:text-[#252B27] hover:bg-[#FFFFFF]/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Masonry-Style Gallery */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {filteredProjects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden rounded-lg bg-[#252B27] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35] ${getSpanClass(
                project,
                index
              )}`}
            >
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle resting + hover scrim for legible caption */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#18211C]/85 via-[#18211C]/20 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
              />

              {/* Expand icon affordance */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#F7F7F2]/90 text-[#252B27] opacity-0 transition-all duration-200 group-hover:opacity-100"
              >
                <Maximize2 className="h-4 w-4" />
              </span>

              {/* Unboxed editorial metadata */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#D8C3A1]">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-[#FFFFFF] leading-snug">
                  {project.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#18211C]/90 p-4 sm:p-6 backdrop-blur-xs"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-lg bg-[#FFFFFF] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#252B27]">
                <ResilientImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  loading="eager"
                  fallbackTitle={activeProject.title}
                  className="h-full w-full object-cover"
                />

                {/* Top Close button */}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close project preview"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#252B27]/80 text-[#FFFFFF] transition-colors hover:bg-[#252B27] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* Prev / Next arrows */}
                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#252B27]/75 text-[#FFFFFF] transition-colors hover:bg-[#252B27] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#252B27]/75 text-[#FFFFFF] transition-colors hover:bg-[#252B27] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Project Details Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 p-6 sm:p-8 bg-[#FFFFFF]">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#174B35]">
                    <span>{activeProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.location}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#252B27]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#252B27]/75">
                    {activeProject.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const service = activeProject.serviceOption;
                    handleClose();
                    onEnquireProject(service);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#174B35] px-6 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#123D2B] cursor-pointer"
                >
                  <span>Enquire About Similar Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
