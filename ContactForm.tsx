import { useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Loader2 } from 'lucide-react';
import { practiceAreas } from '@/data/practiceAreas';
import { premiumEase } from '@/animations/variants';
import { Button } from './Button';

type Method = 'Email' | 'Phone' | 'Video call';

interface Values {
  name: string;
  email: string;
  phone: string;
  area: string;
  method: Method;
  message: string;
  /** Honeypot — real people leave it empty. */
  company: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+()\d\s-]{7,}$/;

const initialValues: Values = {
  name: '',
  email: '',
  phone: '',
  area: '',
  method: 'Email',
  message: '',
  company: '',
};

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter an email address we can reply to.';
  if (!phonePattern.test(values.phone.trim())) errors.phone = 'Enter a contactable phone number.';
  if (!values.area) errors.area = 'Select the practice area closest to your matter.';
  if (values.message.trim().length < 20) errors.message = 'Please give us at least a sentence or two (20 characters).';

  return errors;
}

export function ContactForm() {
  const baseId = useId();
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (touched[key]) setErrors(validate(next));
      return next;
    });
  };

  const blur = (key: keyof Values) => {
    setTouched((current) => ({ ...current, [key]: true }));
    setErrors(validate(values));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, area: true, message: true });

    if (Object.keys(found).length > 0 || values.company) {
      // Move focus to the first field with a problem so keyboard users are not stranded.
      const firstKey = (Object.keys(found)[0] ?? 'name') as keyof Values;
      document.getElementById(`${baseId}-${firstKey}`)?.focus();
      return;
    }

    setStatus('sending');
    // No backend on a demonstration site — the delay stands in for a request.
    window.setTimeout(() => setStatus('sent'), 1100);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: premiumEase }}
        className="glass-panel flex min-h-[30rem] flex-col items-center justify-center p-10 text-center"
        role="status"
        aria-live="polite"
      >
        <motion.span
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 220, damping: 16 }}
          className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 text-gold"
        >
          <motion.span
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Check className="h-8 w-8" aria-hidden="true" />
          </motion.span>
        </motion.span>

        <h3 className="mt-8 text-[1.9rem]">Your enquiry is with us</h3>
        <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed text-white/60">
          A partner will review it and respond within one business day. If your matter is urgent, call the 24-hour
          line and ask for the duty partner.
        </p>
        <p className="mt-6 max-w-sm text-[0.75rem] leading-relaxed text-white/30">
          Demonstration form — nothing was transmitted or stored.
        </p>
        <button
          type="button"
          onClick={reset}
          className="link-underline mt-8 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-gold"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="glass-panel p-6 sm:p-9">
      <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
        <Field
          id={`${baseId}-name`}
          label="Full Name"
          value={values.name}
          error={touched.name ? errors.name : undefined}
          onChange={(value) => set('name', value)}
          onBlur={() => blur('name')}
          autoComplete="name"
        />
        <Field
          id={`${baseId}-email`}
          label="Email Address"
          type="email"
          value={values.email}
          error={touched.email ? errors.email : undefined}
          onChange={(value) => set('email', value)}
          onBlur={() => blur('email')}
          autoComplete="email"
        />
        <Field
          id={`${baseId}-phone`}
          label="Phone Number"
          type="tel"
          value={values.phone}
          error={touched.phone ? errors.phone : undefined}
          onChange={(value) => set('phone', value)}
          onBlur={() => blur('phone')}
          autoComplete="tel"
        />

        <div className="relative">
          <label
            htmlFor={`${baseId}-area`}
            className="mb-2 block font-sans text-[0.62rem] uppercase tracking-[0.22em] text-white/45"
          >
            Practice Area
          </label>
          <select
            id={`${baseId}-area`}
            value={values.area}
            onChange={(event) => set('area', event.target.value)}
            onBlur={() => blur('area')}
            aria-invalid={Boolean(touched.area && errors.area)}
            aria-describedby={touched.area && errors.area ? `${baseId}-area-error` : undefined}
            className={`w-full appearance-none border-b bg-transparent py-3 pr-8 font-sans text-[0.98rem] text-offwhite outline-none transition-colors duration-300 focus:border-gold ${
              touched.area && errors.area ? 'border-red-400/70' : 'border-white/20 hover:border-white/40'
            }`}
          >
            <option value="" className="bg-ink-700">
              Select a practice area
            </option>
            {practiceAreas.map((area) => (
              <option key={area.slug} value={area.title} className="bg-ink-700">
                {area.title}
              </option>
            ))}
            <option value="Other" className="bg-ink-700">
              Something else
            </option>
          </select>
          <span aria-hidden="true" className="pointer-events-none absolute right-1 top-[2.6rem] text-gold">
            ▾
          </span>
          <FieldError id={`${baseId}-area-error`} message={touched.area ? errors.area : undefined} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-3 font-sans text-[0.62rem] uppercase tracking-[0.22em] text-white/45">
            Preferred Contact Method
          </legend>
          <div className="flex flex-wrap gap-3">
            {(['Email', 'Phone', 'Video call'] as Method[]).map((method) => (
              <label
                key={method}
                className={`cursor-pointer border px-5 py-3 font-sans text-[0.72rem] uppercase tracking-[0.14em] transition-all duration-500 ease-premium ${
                  values.method === method
                    ? 'border-gold bg-gold/12 text-gold'
                    : 'border-white/15 text-white/55 hover:border-gold/50 hover:text-offwhite'
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  value={method}
                  checked={values.method === method}
                  onChange={() => set('method', method)}
                  className="sr-only"
                />
                {method}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <Field
            id={`${baseId}-message`}
            label="How can we help?"
            value={values.message}
            error={touched.message ? errors.message : undefined}
            onChange={(value) => set('message', value)}
            onBlur={() => blur('message')}
            textarea
          />
          <p className="mt-2 text-right font-sans text-[0.68rem] text-white/30">{values.message.length} characters</p>
        </div>

        {/* Honeypot: visually hidden, ignored by real visitors. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-company`}>Company</label>
          <input
            id={`${baseId}-company`}
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(event) => set('company', event.target.value)}
          />
        </div>
      </div>

      <div className="mt-9 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.72rem] leading-relaxed text-white/35">
          Submitting an enquiry does not create an attorney–client relationship. Please do not send confidential
          details until we have confirmed we can act.
        </p>
        <Button type="submit" size="lg" withArrow magnetic={false} disabled={status === 'sending'}>
          {status === 'sending' ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </span>
          ) : (
            'Request Consultation'
          )}
        </Button>
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}

/** Text input with a label that lifts once the field has content or focus. */
function Field({ id, label, value, onChange, onBlur, error, type = 'text', textarea, autoComplete }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  const shared = {
    id,
    value,
    autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    onFocus: () => setFocused(true),
    onBlur: () => {
      setFocused(false);
      onBlur();
    },
    className: `peer w-full border-b bg-transparent pb-3 pt-6 font-sans text-[0.98rem] text-offwhite outline-none transition-colors duration-300 placeholder:text-transparent focus:border-gold ${
      error ? 'border-red-400/70' : 'border-white/20 hover:border-white/40'
    }`,
  };

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 origin-left font-sans uppercase tracking-[0.22em] transition-all duration-300 ease-premium ${
          lifted ? 'top-0 text-[0.62rem] text-gold' : 'top-6 text-[0.75rem] text-white/45'
        }`}
      >
        {label}
      </label>

      {textarea ? (
        <textarea {...shared} rows={5} onChange={(event) => onChange(event.target.value)} className={`${shared.className} resize-none`} />
      ) : (
        <input {...shared} type={type} onChange={(event) => onChange(event.target.value)} />
      )}

      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="mt-2 flex items-center gap-2 font-sans text-[0.74rem] text-red-300"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
