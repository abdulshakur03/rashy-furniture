import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send, MessageCircle } from 'lucide-react';
import { buildQuoteMessage, buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

interface QuoteFormProps {
  compact?: boolean;
  defaultScope?: string;
}

interface FormState {
  name: string;
  phone: string;
  scope: string;
  budget: string;
  city: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  phone: '',
  scope: '',
  budget: '₦1.5M – ₦4M',
  city: '',
  message: '',
};

export function QuoteForm({ defaultScope = '' }: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    scope: defaultScope,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid WhatsApp phone number.';
    }
    if (!form.scope) {
      next.scope = 'Please select a project scope.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Please enter your city or neighbourhood.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fullPhone = form.phone.trim().startsWith('+')
      ? form.phone.trim()
      : `+234 ${form.phone.trim()}`;

    const message = buildQuoteMessage({
      name: form.name.trim(),
      phone: fullPhone,
      scope: form.scope,
      budget: form.budget,
      city: form.city.trim(),
      message: form.message.trim(),
    });

    const url = openWhatsApp(message);
    setSubmittedUrl(url);
    setForm({ ...INITIAL_STATE, scope: defaultScope });
    setErrors({});
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="quote-name"
              className="block text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="quote-name"
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g. Adebayo Ogunlesi"
              className={`w-full min-h-[46px] px-4 py-3 rounded-lg bg-surface-container-low text-primary text-sm border transition-colors ${
                errors.name
                  ? 'border-error focus:border-error'
                  : 'border-outline-variant/60 focus:border-secondary'
              }`}
            />
            {errors.name && (
              <p className="text-xs text-error mt-1.5">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-phone"
              className="block text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              WhatsApp Phone Number *
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3.5 rounded-l-lg bg-surface-container border border-r-0 border-outline-variant/60 text-xs font-semibold text-on-surface-variant shrink-0">
                +234
              </span>
              <input
                id="quote-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="810 072 3652"
                className={`w-full min-h-[46px] px-4 py-3 rounded-r-lg bg-surface-container-low text-primary text-sm border transition-colors ${
                  errors.phone
                    ? 'border-error focus:border-error'
                    : 'border-outline-variant/60 focus:border-secondary'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-error mt-1.5">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="quote-scope"
              className="block text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              Project Scope *
            </label>
            <select
              id="quote-scope"
              value={form.scope}
              onChange={(e) => updateField('scope', e.target.value)}
              className={`w-full min-h-[46px] px-4 py-3 rounded-lg bg-surface-container-low text-primary text-sm border transition-colors ${
                errors.scope
                  ? 'border-error focus:border-error'
                  : 'border-outline-variant/60 focus:border-secondary'
              }`}
            >
              <option value="">Select your scope...</option>
              <option value="Full Home Interior Design">Full Home Interior Design</option>
              <option value="Living Room Set & Sofas">Living Room Set &amp; Sofas</option>
              <option value="Dining Suite (6–12 Seater)">Dining Suite (6–12 Seater)</option>
              <option value="Master Bedroom Suite">Master Bedroom Suite</option>
              <option value="Custom Kitchen & Wardrobe Joinery">
                Custom Kitchen &amp; Wardrobe Joinery
              </option>
              <option value="Executive Corporate Office">Executive Corporate Office</option>
              <option value="Reupholstery & Renovation">Reupholstery &amp; Renovation</option>
            </select>
            {errors.scope && (
              <p className="text-xs text-error mt-1.5">{errors.scope}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-budget"
              className="block text-xs font-semibold text-on-surface-variant mb-1.5"
            >
              Estimated Budget (NGN)
            </label>
            <select
              id="quote-budget"
              value={form.budget}
              onChange={(e) => updateField('budget', e.target.value)}
              className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-surface-container-low text-primary text-sm border border-outline-variant/60 focus:border-secondary transition-colors"
            >
              <option value="₦500k – ₦1.5M">₦500,000 – ₦1,500,000</option>
              <option value="₦1.5M – ₦4M">₦1,500,000 – ₦4,000,000</option>
              <option value="₦4M – ₦10M">₦4,000,000 – ₦10,000,000</option>
              <option value="₦10M+ (Turnkey Estate)">₦10,000,000+ (Turnkey Estate)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="quote-city"
            className="block text-xs font-semibold text-on-surface-variant mb-1.5"
          >
            City / Location *
          </label>
          <input
            id="quote-city"
            type="text"
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="e.g. Lekki Phase 1, Lagos or Maitama, Abuja"
            className={`w-full min-h-[46px] px-4 py-3 rounded-lg bg-surface-container-low text-primary text-sm border transition-colors ${
              errors.city
                ? 'border-error focus:border-error'
                : 'border-outline-variant/60 focus:border-secondary'
            }`}
          />
          {errors.city && (
            <p className="text-xs text-error mt-1.5">{errors.city}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-message"
            className="block text-xs font-semibold text-on-surface-variant mb-1.5"
          >
            Space Dimensions or Special Requests
          </label>
          <textarea
            id="quote-message"
            rows={3}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Tell us about your room size, preferred timber finish (e.g. Iroko, Teak, Walnut), colours, or timeline..."
            className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-primary text-sm border border-outline-variant/60 focus:border-secondary transition-colors resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary text-on-secondary text-sm sm:text-base font-semibold hover:bg-on-secondary-fixed-variant transition-colors shadow-sm"
        >
          <Send className="w-4 h-4" />
          <span>Request Free Quote &amp; 3D Consultation</span>
        </button>

        <p className="text-center text-xs text-on-surface-variant">
          Submitting opens WhatsApp with your details pre-filled for an instant response.
        </p>
      </form>

      {submittedUrl && (
        <div className="mt-5 p-4 rounded-xl bg-secondary-container/25 border border-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-primary">
                Consultation request ready
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                If WhatsApp did not open automatically, click the button to send your brief.
              </p>
            </div>
          </div>
          <a
            href={submittedUrl || buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-on-secondary text-xs font-semibold hover:bg-on-secondary-fixed-variant transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
