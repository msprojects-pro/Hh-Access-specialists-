import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/landscapingData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F7F7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#252B27]/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#174B35]">
              What We Do
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-tight text-[#252B27] [text-wrap:balance]">
              Transforming Spaces. Creating Masterpieces.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#252B27]/75">
            Every project across Kirkby in Ashfield and Nottinghamshire is built on solid
            groundwork, durable British materials, and clean architectural finishes.
          </p>
        </motion.div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#252B27]/10 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#174B35]/35"
            >
              {/* 4:3 Photography Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#252B27]/5">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold tabular-nums tracking-wider text-[#8BAF75]">
                      {service.index}.
                    </span>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#252B27]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#252B27]/75">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#252B27]/8">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formOption)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B35] transition-colors duration-150 hover:text-[#252B27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35] cursor-pointer"
                  >
                    <span>Request a quote</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
