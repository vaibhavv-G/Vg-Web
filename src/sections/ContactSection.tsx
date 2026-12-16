import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  AGENCY_CONTACT,
  PACKAGE_OPTIONS,
  buildEmailUrl,
  buildWhatsAppUrl,
} from '../data/agencyData';
import {Reveal} from '../components/Reveal';

interface ContactSectionProps {
  preselectedPackage?: string;
}

interface FormValues {
  name: string;
  businessName: string;
  phoneNumber: string;
  requiredPackage: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export const ContactSection: React.FC<ContactSectionProps> = ({preselectedPackage}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    businessName: '',
    phoneNumber: '',
    requiredPackage: preselectedPackage || 'PROFESSIONAL (₹2,499)',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<{
    text: string;
    whatsappUrl: string;
    emailUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedPackage) {
      setValues((prev) => ({...prev, requiredPackage: preselectedPackage}));
    }
  }, [preselectedPackage]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.businessName.trim() || data.businessName.trim().length < 2) {
      next.businessName = 'Please enter your business name.';
    }
    const digits = data.phoneNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phoneNumber = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!data.requiredPackage) {
      next.requiredPackage = 'Please select a required package.';
    }
    if (!data.message.trim() || data.message.trim().length < 8) {
      next.message = 'Please share brief details about your website requirements.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedEnquiry(null);
      return;
    }

    const formattedText = [
      'Hello VG WebStudio! I would like to enquire about building a website.',
      '',
      `Name: ${values.name.trim()}`,
      `Business Name: ${values.businessName.trim()}`,
      `Phone Number: ${values.phoneNumber.trim()}`,
      `Required Package: ${values.requiredPackage}`,
      `Message: ${values.message.trim()}`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(formattedText);
    const emailUrl = buildEmailUrl(
      `Website Enquiry – ${values.businessName.trim()} (${values.requiredPackage})`,
      formattedText
    );

    setErrors({});
    setPreparedEnquiry({text: formattedText, whatsappUrl, emailUrl});
    setCopied(false);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello VG WebStudio! I am interested in getting a website for my business. Please share more details.'
  );
  const directEmailUrl = buildEmailUrl(
    'Website Enquiry – VG WebStudio',
    'Hello VG WebStudio,\n\nI am interested in getting a website for my business. Please share more details.\n'
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#230B47] via-[#4C1D95] to-[#1A103D] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[620px] rounded-full bg-[#C69BFF]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[420px] w-[520px] rounded-full bg-[#315BFF]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border-2 border-white/90 bg-gradient-to-br from-[#8B2FE8] via-[#7E22CE] to-[#5B21B6] shadow-[0_0_55px_rgba(233,213,255,0.42)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/25 px-6 py-4 text-xs font-medium tracking-wider text-white/90 uppercase sm:px-10">
              <span>VG WebStudio</span>
              <span className="hidden sm:inline">Enquiries &amp; Project Onboarding</span>
              <span>India</span>
            </div>

            <div className="grid lg:grid-cols-12">
              <div className="border-b border-white/25 p-6 sm:p-10 lg:col-span-4 lg:border-r lg:border-b-0">
                <p className="text-xs font-semibold tracking-wider text-[#E9D5FF] uppercase">
                  Direct Contact
                </p>

                <div className="mt-6 space-y-6 text-sm text-white">
                  <div>
                    <p className="text-xs text-[#E9D5FF]/80">WhatsApp &amp; Phone</p>
                    <p className="mt-1 text-lg font-bold text-white tabular-nums">
                      {AGENCY_CONTACT.phoneDisplay}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#E9D5FF]/80">Official Email</p>
                    <p className="mt-1 break-all font-semibold text-white">
                      {AGENCY_CONTACT.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#E9D5FF]/80">Working Focus</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E9D5FF]">
                      Websites for local shops, restaurants, salons, gyms, coaching institutes,
                      real estate, and startups across India.
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/20 pt-6">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/80 bg-white/15 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white hover:text-[#32105F]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={AGENCY_CONTACT.phoneHref}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/40 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={directEmailUrl}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/40 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-10 lg:col-span-8 lg:p-12">
                <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Get in touch
                </h2>

                <div className="mt-4 grid gap-4 text-sm leading-relaxed text-[#E9D5FF] sm:grid-cols-2">
                  <p>
                    Ready to launch or upgrade your business website? Share your business details
                    and preferred package below.
                  </p>
                  <p>
                    Submitting opens a pre-filled WhatsApp message directly with VG WebStudio so
                    we can reply promptly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-wide text-white/95"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Enter your name"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1 block w-full border-b bg-transparent py-2.5 text-sm text-white placeholder-white/60 transition-colors focus:border-white focus:outline-none ${
                          errors.name ? 'border-amber-200' : 'border-white/55'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-100">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-semibold tracking-wide text-white/95"
                      >
                        Business Name *
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={values.businessName}
                        onChange={(e) => handleChange('businessName', e.target.value)}
                        placeholder="Enter your business name"
                        aria-invalid={Boolean(errors.businessName)}
                        className={`mt-1 block w-full border-b bg-transparent py-2.5 text-sm text-white placeholder-white/60 transition-colors focus:border-white focus:outline-none ${
                          errors.businessName ? 'border-amber-200' : 'border-white/55'
                        }`}
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-100">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold tracking-wide text-white/95"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        value={values.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phoneNumber)}
                        className={`mt-1 block w-full border-b bg-transparent py-2.5 text-sm text-white placeholder-white/60 transition-colors focus:border-white focus:outline-none ${
                          errors.phoneNumber ? 'border-amber-200' : 'border-white/55'
                        }`}
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-100">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phoneNumber}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-package"
                        className="block text-xs font-semibold tracking-wide text-white/95"
                      >
                        Required Package *
                      </label>
                      <select
                        id="contact-package"
                        name="requiredPackage"
                        value={values.requiredPackage}
                        onChange={(e) => handleChange('requiredPackage', e.target.value)}
                        aria-invalid={Boolean(errors.requiredPackage)}
                        className={`mt-1 block w-full border-b bg-transparent py-2.5 text-sm text-white transition-colors focus:border-white focus:outline-none ${
                          errors.requiredPackage ? 'border-amber-200' : 'border-white/55'
                        }`}
                      >
                        {PACKAGE_OPTIONS.map((pkg) => (
                          <option key={pkg} value={pkg} className="bg-[#32105F] text-white">
                            {pkg}
                          </option>
                        ))}
                      </select>
                      {errors.requiredPackage && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-100">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.requiredPackage}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wide text-white/95"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Describe your business, pages needed, or any questions..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1 block w-full resize-y border-b bg-transparent py-2.5 text-sm text-white placeholder-white/60 transition-colors focus:border-white focus:outline-none ${
                        errors.message ? 'border-amber-200' : 'border-white/55'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-100">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border-2 border-white bg-white px-7 py-2.5 text-xs font-bold tracking-wider text-[#32105F] uppercase shadow-[0_0_24px_rgba(255,255,255,0.35)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E9D5FF] active:scale-[0.98]"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/75 bg-white/10 px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-all hover:bg-white/20"
                    >
                      <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </form>

                {preparedEnquiry && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 rounded-xl border border-white/50 bg-[#190833]/85 p-5"
                  >
                    <p className="text-sm font-bold text-white">WhatsApp Enquiry Ready</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E9D5FF]">
                      Your details have been formatted for WhatsApp. Click below if WhatsApp did
                      not open automatically, or send via email.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={preparedEnquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>

                      <a
                        href={preparedEnquiry.emailUrl}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#C69BFF]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
