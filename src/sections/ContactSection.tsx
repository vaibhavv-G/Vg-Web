import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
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
import {WhatsAppIcon} from '../components/WhatsAppIcon';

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
      className="bg-grid-pattern border-t-4 border-[#1b1c15] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden border-4 border-[#1b1c15] bg-[#ffffff] shadow-[8px_8px_0_0_#000000]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-[#1b1c15] bg-[#ccff00] px-6 py-3 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase sm:px-8">
              <span>VG WebStudio</span>
              <span className="hidden sm:inline">Enquiries &amp; Project Onboarding</span>
              <span>India</span>
            </div>

            <div className="grid lg:grid-cols-12">
              <div className="border-b-4 border-[#1b1c15] bg-[#f5f4e8] p-6 sm:p-8 lg:col-span-4 lg:border-r-4 lg:border-b-0">
                <p className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
                  Direct Contact
                </p>

                <div className="mt-5 space-y-5 text-sm text-[#1b1c15]">
                  <div>
                    <p className="font-mono-label text-[11px] font-bold text-[#444933] uppercase">
                      WhatsApp &amp; Phone
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#1b1c15] tabular-nums">
                      {AGENCY_CONTACT.phoneDisplay}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono-label text-[11px] font-bold text-[#444933] uppercase">
                      Official Email
                    </p>
                    <p className="mt-1 break-all font-bold text-[#1b1c15]">
                      {AGENCY_CONTACT.email}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono-label text-[11px] font-bold text-[#444933] uppercase">
                      Target Businesses
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#444933]">
                      Local shops, restaurants, cafes, salons, gyms, coaching institutes, clinics,
                      real estate advisors, and startups across India.
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-3 border-t-2 border-[#1b1c15]/20 pt-5">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#1b1c15] bg-[#ccff00] px-4 py-2.5 font-mono-label text-xs font-bold text-[#1b1c15] uppercase shadow-[4px_4px_0_0_#1b1c15]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={AGENCY_CONTACT.phoneHref}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 border-2 border-[#1b1c15] bg-[#ffffff] px-3 py-2 font-mono-label text-xs font-bold text-[#1b1c15] uppercase transition-colors hover:bg-[#efeee3]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#d43f00]" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={directEmailUrl}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 border-2 border-[#1b1c15] bg-[#ffffff] px-3 py-2 font-mono-label text-xs font-bold text-[#1b1c15] uppercase transition-colors hover:bg-[#efeee3]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#0047ff]" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#ffffff] p-6 sm:p-8 lg:col-span-8 lg:p-10">
                <h2 className="font-display-anton text-4xl text-[#1b1c15] uppercase sm:text-5xl">
                  Get In Touch.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#444933]">
                  Share your business details and selected package below. Submitting generates a
                  formatted WhatsApp enquiry message directly with VG WebStudio.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase"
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
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 block w-full border-2 bg-[#fbfaee] px-3 py-2.5 text-sm text-[#1b1c15] placeholder-[#747a60] focus:border-[#0047ff] focus:bg-[#ffffff] focus:outline-none ${
                          errors.name ? 'border-[#d43f00]' : 'border-[#1b1c15]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#d43f00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase"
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
                        placeholder="Shop, cafe, salon, or brand"
                        aria-invalid={Boolean(errors.businessName)}
                        className={`mt-1.5 block w-full border-2 bg-[#fbfaee] px-3 py-2.5 text-sm text-[#1b1c15] placeholder-[#747a60] focus:border-[#0047ff] focus:bg-[#ffffff] focus:outline-none ${
                          errors.businessName ? 'border-[#d43f00]' : 'border-[#1b1c15]'
                        }`}
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#d43f00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase"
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
                        className={`mt-1.5 block w-full border-2 bg-[#fbfaee] px-3 py-2.5 text-sm text-[#1b1c15] placeholder-[#747a60] focus:border-[#0047ff] focus:bg-[#ffffff] focus:outline-none ${
                          errors.phoneNumber ? 'border-[#d43f00]' : 'border-[#1b1c15]'
                        }`}
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#d43f00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phoneNumber}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-package"
                        className="block font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase"
                      >
                        Required Package *
                      </label>
                      <select
                        id="contact-package"
                        name="requiredPackage"
                        value={values.requiredPackage}
                        onChange={(e) => handleChange('requiredPackage', e.target.value)}
                        aria-invalid={Boolean(errors.requiredPackage)}
                        className={`mt-1.5 block w-full border-2 bg-[#fbfaee] px-3 py-2.5 text-sm font-medium text-[#1b1c15] focus:border-[#0047ff] focus:bg-[#ffffff] focus:outline-none ${
                          errors.requiredPackage ? 'border-[#d43f00]' : 'border-[#1b1c15]'
                        }`}
                      >
                        {PACKAGE_OPTIONS.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                      {errors.requiredPackage && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#d43f00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.requiredPackage}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase"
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
                      className={`mt-1.5 block w-full resize-y border-2 bg-[#fbfaee] px-3 py-2.5 text-sm text-[#1b1c15] placeholder-[#747a60] focus:border-[#0047ff] focus:bg-[#ffffff] focus:outline-none ${
                        errors.message ? 'border-[#d43f00]' : 'border-[#1b1c15]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#d43f00]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#1b1c15] bg-[#ccff00] px-7 py-2.5 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[5px_5px_0_0_#1b1c15]"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#1b1c15] bg-[#0047ff] px-6 py-2.5 font-mono-label text-xs font-bold tracking-wider text-white uppercase shadow-[5px_5px_0_0_#1b1c15]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </form>

                {preparedEnquiry && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-7 border-2 border-[#1b1c15] bg-[#f5f4e8] p-5 shadow-[4px_4px_0_0_#1b1c15]"
                  >
                    <p className="font-mono-label text-xs font-bold text-[#1b1c15] uppercase">
                      WhatsApp Enquiry Ready
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#444933]">
                      Your details have been formatted for WhatsApp. Click below if WhatsApp did
                      not open automatically, or send via email.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={preparedEnquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-2 border-2 border-[#1b1c15] bg-[#ccff00] px-4 py-2 font-mono-label text-xs font-bold text-[#1b1c15] uppercase"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Open WhatsApp</span>
                      </a>

                      <a
                        href={preparedEnquiry.emailUrl}
                        className="inline-flex min-h-[38px] items-center gap-2 border-2 border-[#1b1c15] bg-[#ffffff] px-4 py-2 font-mono-label text-xs font-bold text-[#1b1c15] uppercase hover:bg-[#efeee3]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[38px] items-center gap-2 border-2 border-[#1b1c15] bg-[#ffffff] px-4 py-2 font-mono-label text-xs font-bold text-[#1b1c15] uppercase hover:bg-[#efeee3]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0047ff]" aria-hidden="true" />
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
