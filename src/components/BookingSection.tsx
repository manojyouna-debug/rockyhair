import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Scissors,
  User,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO, SERVICES } from '../data/salonData';

interface BookingSectionProps {
  selectedService: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

export function BookingSection({ selectedService }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (!date) {
      nextErrors.date = 'Please choose your preferred appointment date.';
    }
    if (!time) {
      nextErrors.time = 'Please choose your preferred time.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const formattedText = [
      'Hello Rocky Hair Salon! I would like to request an appointment:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Service: ${service}`,
      `• Preferred Date: ${date}`,
      `• Preferred Time: ${time}`,
      message.trim() ? `• Additional Notes: ${message.trim()}` : null,
      '',
      'Please let me know if this slot is available.',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const waUrl = buildWhatsAppUrl(formattedText);
    setSubmittedUrl(waUrl);

    // Trigger anchor navigation cleanly after DOM updates
    requestAnimationFrame(() => {
      hiddenLinkRef.current?.click();
    });
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden border-t border-[#00B7FF]/12 bg-[#08152D]/65 py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[#00B7FF]/14 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Heading & Direct Call Option */}
          <div className="lg:col-span-5">
            <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
              APPOINTMENT REQUEST
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              READY FOR A FRESH NEW LOOK?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B9C7D9]">
              Book your next grooming session at Rocky Hair Salon. Connect with us directly and
              schedule your appointment.
            </p>

            <div className="mt-8 glass-navy rounded-2xl border border-[#00B7FF]/25 p-6">
              <h3 className="font-display text-lg font-bold text-white">Prefer Calling Directly?</h3>
              <p className="mt-2 text-sm text-[#B9C7D9]">
                Speak with Rocky Hair Salon directly to check chair availability or ask about a
                service.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#00E5FF]/50 bg-[#10264A]/80 px-5 py-3 text-sm font-semibold text-white hover:bg-[#10264A] hover:border-[#00E5FF] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                  <span>CALL NOW ({BUSINESS_INFO.phoneDisplay})</span>
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#B9C7D9]">
                Note: Submitting the booking form sends your request to WhatsApp. The salon team
                will confirm slot availability directly on WhatsApp.
              </p>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-navy rounded-2xl border border-[#00B7FF]/30 p-6 sm:p-8 shadow-2xl"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 flex items-center gap-1.5 text-sm font-medium text-white"
                  >
                    <User className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>Customer Name *</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    required
                    className="min-h-[46px] w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/85 px-4 py-2.5 text-sm text-white placeholder-[#B9C7D9]/50 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 flex items-center gap-1.5 text-sm font-medium text-white"
                  >
                    <Phone className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98XXXXXXXX"
                    required
                    className="min-h-[46px] w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/85 px-4 py-2.5 text-sm text-white placeholder-[#B9C7D9]/50 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30 tabular-nums"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Select Service */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-service"
                    className="mb-2 flex items-center gap-1.5 text-sm font-medium text-white"
                  >
                    <Scissors className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>Select Service *</span>
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    required
                    className="min-h-[46px] w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/90 px-4 py-2.5 text-sm text-white focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title} className="bg-[#050B1A] text-white">
                        {item.title}
                      </option>
                    ))}
                    <option value="HAIRCUT + BEARD STYLING" className="bg-[#050B1A] text-white">
                      HAIRCUT + BEARD STYLING
                    </option>
                    <option value="GENERAL GROOMING ENQUIRY" className="bg-[#050B1A] text-white">
                      GENERAL GROOMING ENQUIRY
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Appointment Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 flex items-center gap-1.5 text-sm font-medium text-white"
                  >
                    <Calendar className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>Preferred Appointment Date *</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    required
                    className="min-h-[46px] w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/85 px-4 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30 tabular-nums"
                  />
                  {errors.date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-2 flex items-center gap-1.5 text-sm font-medium text-white"
                  >
                    <Clock className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                    <span>Preferred Time *</span>
                  </label>
                  <input
                    id="booking-time"
                    type="time"
                    value={time}
                    onChange={(e) => {
                      setTime(e.target.value);
                      if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                    }}
                    required
                    className="min-h-[46px] w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/85 px-4 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30 tabular-nums"
                  />
                  {errors.time && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.time}</span>
                    </p>
                  )}
                </div>

                {/* Additional Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-message"
                    className="mb-2 block text-sm font-medium text-white"
                  >
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any preferred haircut style, fade notes, or questions..."
                    className="w-full rounded-xl border border-[#00B7FF]/25 bg-[#050B1A]/85 px-4 py-3 text-sm text-white placeholder-[#B9C7D9]/50 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/30"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-electric cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>BOOK APPOINTMENT VIA WHATSAPP</span>
                </button>
              </div>

              {/* Hidden Anchor for Safe New-Tab Handoff */}
              {submittedUrl && (
                <a
                  ref={hiddenLinkRef}
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-only"
                >
                  Open WhatsApp Booking Chat
                </a>
              )}

              {/* Transparent Post-Submit Feedback */}
              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#00E5FF]/45 bg-[#050B1A]/90 p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#00E5FF]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">
                        Appointment request prepared for WhatsApp
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#B9C7D9]">
                        Your appointment is not confirmed automatically—Rocky Hair Salon will
                        confirm your preferred time slot directly through WhatsApp. If WhatsApp did
                        not open automatically, use the button below:
                      </p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#25D366]/50 bg-[#25D366]/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#25D366]/25 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                        <span>Send Request on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
