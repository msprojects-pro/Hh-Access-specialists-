import { useState, useEffect, type FormEvent } from 'react';
import { Phone, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/landscapingData';

// Replace with your live Web3Forms access key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

interface AboutContactSectionProps {
  selectedService: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  details: string;
}

export function AboutContactSection({ selectedService }: AboutContactSectionProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    service: selectedService || SERVICES[0].formOption,
    details: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validateForm = (): string | null => {
    if (formData.fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[\s()-]/g, '');
    if (cleanPhone.length < 9 || !/^\+?\d+$/.test(cleanPhone)) {
      return 'Please enter a valid UK or international contact telephone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (formData.details.trim().length < 10) {
      return 'Please include a brief description of your project or requirements.';
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError('');
    setFeedbackMessage('');

    const error = validateForm();
    if (error) {
      setValidationError(error);
      return;
    }

    setStatus('submitting');

    try {
      // If the placeholder key has not yet been replaced, complete cleanly in demo preview mode
      if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setStatus('success');
        setFeedbackMessage(
          `Thank you, ${formData.fullName.trim()}. Your enquiry for ${formData.service} has been prepared (Web3Forms demo mode — add your live access key to receive direct email notifications).`
        );
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          service: selectedService || SERVICES[0].formOption,
          details: '',
        });
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Landscaping Enquiry: ${formData.service} — ${formData.fullName}`,
          from_name: 'HH Access Specialists Website',
          name: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service_required: formData.service,
          message: formData.details.trim(),
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus('success');
        setFeedbackMessage(
          `Thank you, ${formData.fullName.trim()}. We have received your enquiry and will be in touch shortly.`
        );
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          service: selectedService || SERVICES[0].formOption,
          details: '',
        });
      } else {
        setStatus('error');
        setFeedbackMessage(
          result.message || 'Unable to send enquiry at the moment. Please call +44 7787 979998 directly.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending your enquiry. Please call +44 7787 979998 directly.'
      );
    }
  };

  const focusNameField = () => {
    const input = document.getElementById('enquiry-full-name');
    if (input) {
      input.focus();
    }
  };

  return (
    <section id="about" className="bg-[#F7F7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: About & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#174B35]">
                About Us
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-tight text-[#252B27] [text-wrap:balance]">
                Your Vision. Our Craftsmanship.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#252B27]/80">
                <p>
                  At HH Access Specialists, we believe every outdoor space has the potential to
                  become something special.
                </p>
                <p>
                  From driveways and patios to complete garden makeovers, we provide a range of
                  property improvement and landscaping services with a focus on quality workmanship
                  and beautiful results.
                </p>
              </div>

              {/* Architectural sandstone detail divider */}
              <div className="my-8 h-[1px] w-full bg-[#D8C3A1]/70" />

              {/* Direct Contact Information */}
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#252B27]">
                  Ready to Transform Your Space?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#252B27]/75">
                  Speak with our team to arrange a free site visit and tailored quotation.
                </p>

                <dl className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-5 w-5 text-[#174B35] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#252B27]/60">Telephone</dt>
                      <dd className="mt-0.5 text-base font-semibold tabular-nums text-[#252B27]">
                        <a
                          href="tel:+447787979998"
                          className="hover:text-[#174B35] transition-colors"
                        >
                          +44 7787 979998
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 text-[#174B35] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#252B27]/60">Location</dt>
                      <dd className="mt-0.5 text-base font-medium text-[#252B27]">
                        Kirkby in Ashfield, United Kingdom
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Prominent Contact CTAs */}
            <div className="mt-8 pt-6 border-t border-[#252B27]/10 flex flex-wrap items-center gap-3.5">
              <a
                href="tel:+447787979998"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#174B35] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#123D2B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <button
                type="button"
                onClick={focusNameField}
                className="inline-flex items-center justify-center rounded-md border border-[#252B27]/25 bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#252B27] whitespace-nowrap shrink-0 transition-colors hover:border-[#174B35] hover:text-[#174B35] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35]"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-lg border border-[#252B27]/10 bg-[#FFFFFF] p-6 sm:p-10">
              <div className="border-b border-[#252B27]/10 pb-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#174B35]">
                  Free Quotation
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#252B27]">
                  Tell Us About Your Project
                </h3>
                <p className="mt-1.5 text-sm text-[#252B27]/70">
                  Complete the enquiry form below and we will respond promptly to discuss your
                  outdoor plans.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Hidden Web3Forms configuration fields */}
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-sm font-medium text-[#252B27]"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Oliver Bennett"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-md border border-[#252B27]/20 bg-[#F7F7F2]/50 px-3.5 py-2.5 text-sm text-[#252B27] placeholder:text-[#252B27]/40 transition-colors focus:border-[#174B35] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-medium text-[#252B27]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. 07787 979998"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-md border border-[#252B27]/20 bg-[#F7F7F2]/50 px-3.5 py-2.5 text-sm text-[#252B27] placeholder:text-[#252B27]/40 transition-colors focus:border-[#174B35] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-medium text-[#252B27]"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="e.g. oliver@example.co.uk"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-md border border-[#252B27]/20 bg-[#F7F7F2]/50 px-3.5 py-2.5 text-sm text-[#252B27] placeholder:text-[#252B27]/40 transition-colors focus:border-[#174B35] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-medium text-[#252B27]"
                    >
                      Service Required
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-md border border-[#252B27]/20 bg-[#F7F7F2]/50 px-3.5 py-2.5 text-sm text-[#252B27] transition-colors focus:border-[#174B35] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.formOption}>
                          {service.formOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-sm font-medium text-[#252B27]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="details"
                    rows={4}
                    required
                    placeholder="Share approximate dimensions, preferred materials, or your ideal timescale..."
                    value={formData.details}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, details: e.target.value }))
                    }
                    className="mt-1.5 block w-full rounded-md border border-[#252B27]/20 bg-[#F7F7F2]/50 px-3.5 py-2.5 text-sm text-[#252B27] placeholder:text-[#252B27]/40 transition-colors focus:border-[#174B35] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {/* Validation / Submission Feedback */}
                {validationError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-md border border-red-700/20 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{validationError}</span>
                  </div>
                )}

                {status === 'success' && feedbackMessage && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-md border border-[#174B35]/25 bg-[#8BAF75]/15 px-4 py-3 text-sm text-[#174B35]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174B35]"
                      aria-hidden="true"
                    />
                    <span>{feedbackMessage}</span>
                  </div>
                )}

                {status === 'error' && feedbackMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-md border border-red-700/20 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{feedbackMessage}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#174B35] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#123D2B] disabled:opacity-65 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending Enquiry...' : 'Request Free Quote'}</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
