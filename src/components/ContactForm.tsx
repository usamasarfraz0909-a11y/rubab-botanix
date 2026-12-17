import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildContactFormMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};

    if (draft.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(draft.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    const digitsOnly = draft.phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (draft.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject for your enquiry.';
    }

    if (draft.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }

    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedUrl(null);
      return;
    }

    const text = buildContactFormMessage(values);
    const url = buildWhatsAppUrl(text);
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-2">
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-medium tracking-[0.16em] text-black uppercase"
          >
            Full Name <span className="text-[#5B7A2C]">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            placeholder="Your full name"
            className="w-full border border-black/20 bg-white/80 px-4 py-3 text-sm text-black placeholder:text-black/35 focus:border-black focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium tracking-[0.16em] text-black uppercase"
          >
            Email Address <span className="text-[#5B7A2C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            className="w-full border border-black/20 bg-white/80 px-4 py-3 text-sm text-black placeholder:text-black/35 focus:border-black focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Phone Number */}
        <div className="space-y-2">
          <label
            htmlFor="contact-phone"
            className="block text-xs font-medium tracking-[0.16em] text-black uppercase"
          >
            Phone Number <span className="text-[#5B7A2C]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            placeholder="03XX XXXXXXX"
            className="w-full border border-black/20 bg-white/80 px-4 py-3 text-sm text-black placeholder:text-black/35 focus:border-black focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p role="alert" className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <label
            htmlFor="contact-subject"
            className="block text-xs font-medium tracking-[0.16em] text-black uppercase"
          >
            Subject <span className="text-[#5B7A2C]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            placeholder="Product question or order enquiry"
            className="w-full border border-black/20 bg-white/80 px-4 py-3 text-sm text-black placeholder:text-black/35 focus:border-black focus:bg-white focus:outline-none"
          />
          {errors.subject && (
            <p role="alert" className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium tracking-[0.16em] text-black uppercase"
        >
          Message <span className="text-[#5B7A2C]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us what you'd like to know about our soaps, ingredients, or placing an order..."
          className="w-full resize-y border border-black/20 bg-white/80 px-4 py-3 text-sm text-black placeholder:text-black/35 focus:border-black focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p role="alert" className="flex items-center gap-1.5 text-xs text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="space-y-3 pt-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 border border-black bg-black px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#F3FADC] uppercase transition-all duration-300 hover:border-[#5B7A2C] hover:bg-[#5B7A2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Continue to WhatsApp</span>
        </button>

        <p className="text-xs leading-relaxed text-black/60">
          Your enquiry is formatted directly into a WhatsApp message to Rubab Botanix (not stored on
          a web server). Please tap Send inside WhatsApp to deliver your message.
        </p>

        {preparedUrl && (
          <div className="border border-[#7EA345]/60 bg-[#F3FADC]/70 p-4 text-xs text-black/85">
            <p className="font-medium text-black">
              WhatsApp message prepared with your details.
            </p>
            <p className="mt-1">
              If WhatsApp did not open automatically,{' '}
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#5B7A2C] underline underline-offset-2"
              >
                <span>open your pre-filled WhatsApp message here</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
