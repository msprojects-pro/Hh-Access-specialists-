import { Phone, MapPin } from 'lucide-react';
import { NAV_LINKS } from '../data/landscapingData';

export function Footer() {
  return (
    <footer className="bg-[#174B35] text-[#F7F7F2]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F7F2]/15">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-[#FFFFFF]">
              HH Access Specialists
            </p>
            <p className="mt-2.5 text-sm sm:text-base text-[#D8C3A1]">
              Making Your Dreams, Our Masterpiece.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F7F2]/75">
              Bespoke driveways, patios, fencing, artificial grass, garden makeovers, and property
              maintenance across Kirkby in Ashfield and Nottinghamshire.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#D8C3A1]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F7F7F2]/85 transition-colors hover:text-[#FFFFFF] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#D8C3A1]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F7F2]/90">
              <li>
                <a
                  href="tel:+447787979998"
                  className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#D8C3A1]"
                >
                  <Phone className="h-4 w-4 text-[#8BAF75] shrink-0" aria-hidden="true" />
                  <span>+44 7787 979998</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[#8BAF75] shrink-0" aria-hidden="true" />
                <span>Kirkby in Ashfield, United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#F7F7F2]/70">
          <p>© 2026 HH Access Specialists. All Rights Reserved.</p>
          <p>Kirkby in Ashfield · Nottinghamshire</p>
        </div>
      </div>
    </footer>
  );
}
