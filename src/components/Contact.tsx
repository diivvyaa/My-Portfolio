import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT, QUICK_CONTACT_TOPICS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      if (CONTACT.formEndpoint) {
        const res = await fetch(CONTACT.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error('Could not send your message right now. Please try again.');
        }
      }
      setSubmittedData({ ...values });
      setValues(INITIAL_VALUES);
      setErrors({});
      setCopied(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while preparing your inquiry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = [
      `Name: ${submittedData.name}`,
      `Email: ${submittedData.email}`,
      `Subject: ${submittedData.subject}`,
      '',
      submittedData.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#DED4C5] bg-[#FAF6F0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="11"
            title="Contact"
            subtitle="Always glad to hear from thoughtful minds"
            description={CONTACT.intro}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Professional contact details / placeholders */}
          <Reveal className="lg:col-span-5">
            <h3 className="font-serif text-[27px] font-medium text-[#1C1817]">
              Professional channels
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#6C6158]">
              Direct contact links will be published here as they are finalized.
            </p>

            <dl className="mt-8 divide-y divide-[#E4DACB] border-y border-[#E4DACB]">
              {CONTACT.links.map((item) => (
                <div key={item.id} className="py-5">
                  <dt className="text-[12.5px] font-medium text-[#6E2130]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-1.5 text-[15.5px] text-[#1C1817] hover:text-[#6E2130] transition-colors"
                      >
                        <span>{item.value || item.href}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[15px] text-[#6C6158]">
                        {item.placeholder}
                      </span>
                    )}

                    {item.id === 'email' && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[30px] items-center gap-1.5 border border-[#DED4C5] bg-[#FFFDFA] px-2.5 py-1 text-[12px] font-medium text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                      >
                        {emailCopied ? (
                          <>
                            <Check className="h-3 w-3 text-[#6E2130]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <p className="text-[12.5px] font-medium text-[#6E2130]">
                Currently open to
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.7] text-[#4B433E]">
                Guidance from seniors · Project collaborations · Research conversations · Learning opportunities
              </p>
            </div>
          </Reveal>

          {/* Right column: Validated contact form */}
          <Reveal delay={60} className="lg:col-span-7">
            <div className="border border-[#DED4C5] bg-[#FFFDFA] p-7 shadow-[0_14px_34px_rgba(28,24,23,0.05)] sm:p-10">
              {submittedData ? (
                <div role="status" aria-live="polite" className="animate-panel-swap">
                  <p className="text-[13px] font-medium text-[#6E2130]">
                    {CONTACT.formEndpoint ? 'Message sent' : 'Inquiry prepared'}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.15] text-[#1C1817]">
                    Thank you, {submittedData.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#4B433E]">
                    {CONTACT.formEndpoint
                      ? 'Your message has been submitted successfully.'
                      : `Your message is ready to send to ${CONTACT.email}. Open it directly in your email app or copy it below.`}
                  </p>

                  <div className="mt-6 border border-[#E4DACB] bg-[#FAF6F0] p-5 text-[14px] leading-relaxed text-[#2F2A27]">
                    <p>
                      <span className="font-medium text-[#6C6158]">To:</span>{' '}
                      {CONTACT.email}
                    </p>
                    <p className="mt-1">
                      <span className="font-medium text-[#6C6158]">From:</span>{' '}
                      {submittedData.name} ({submittedData.email})
                    </p>
                    <p className="mt-1">
                      <span className="font-medium text-[#6C6158]">Subject:</span>{' '}
                      {submittedData.subject}
                    </p>
                    <p className="mt-3 whitespace-pre-wrap border-t border-[#E4DACB] pt-3">
                      {submittedData.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                        submittedData.subject
                      )}&body=${encodeURIComponent(
                        `Hi Divyanshi,\n\n${submittedData.message}\n\n— ${submittedData.name}\n${submittedData.email}`
                      )}`}
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#6E2130] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#DED4C5] bg-[#FAF6F0] px-5 py-2.5 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[42px] items-center border-b border-[#1C1817] pb-0.5 text-[13.5px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                    >
                      Compose another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[12.5px] font-medium text-[#6C6158]">
                        Quick conversation starters
                      </p>
                      <a
                        href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                          values.subject || 'Hello from Your Portfolio'
                        )}`}
                        className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#6E2130] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email {CONTACT.email}</span>
                      </a>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {QUICK_CONTACT_TOPICS.map((topic) => {
                        const isSelected = values.subject === topic.subject;
                        return (
                          <button
                            key={topic.label}
                            type="button"
                            onClick={() => handleChange('subject', topic.subject)}
                            className={`min-h-[34px] border px-3 py-1 text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#6E2130] bg-[#6E2130] text-[#FAF6F0]'
                                : 'border-[#DED4C5] bg-[#FAF6F0] text-[#4B433E] hover:border-[#6E2130] hover:text-[#6E2130]'
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>
                    {values.subject && (
                      <p className="mt-2.5 text-[12.5px] text-[#6C6158]">
                        Selected topic ready — fill in the form below or{' '}
                        <a
                          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(values.subject)}`}
                          className="font-medium text-[#6E2130] underline underline-offset-2 hover:text-[#4F1520]"
                        >
                          open “{values.subject}” directly in email
                        </a>
                        .
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-[#1C1A19]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 block w-full border bg-[#FAF8F4] px-3.5 py-2.5 text-[15px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none transition-colors ${
                          errors.name ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-[12.5px] text-[#8B2335]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#1C1A19]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-2 block w-full border bg-[#FAF8F4] px-3.5 py-2.5 text-[15px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none transition-colors ${
                          errors.email ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-[12.5px] text-[#8B2335]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-medium text-[#1C1A19]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="What would you like to discuss?"
                      className={`mt-2 block w-full border bg-[#FAF8F4] px-3.5 py-2.5 text-[15px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none transition-colors ${
                        errors.subject ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-[12.5px] text-[#8B2335]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#1C1A19]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share a brief note about your inquiry, collaboration idea, or question."
                      className={`mt-2 block w-full resize-y border bg-[#FAF8F4] px-3.5 py-2.5 text-[15px] text-[#1C1A19] placeholder:text-[#8E857C] focus:border-[#63222E] focus:outline-none transition-colors ${
                        errors.message ? 'border-[#8B2335]' : 'border-[#D8D0C4]'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-[12.5px] text-[#8B2335]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="text-[13px] text-[#8B2335]">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center bg-[#6E2130] px-7 py-3 text-[14px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting
                        ? 'Preparing...'
                        : CONTACT.formEndpoint
                        ? 'Send Message'
                        : 'Prepare Email'}
                    </button>

                    {!CONTACT.formEndpoint && (
                      <p className="text-[12.5px] text-[#6C6158]">
                        Creates a ready-to-send email draft to {CONTACT.email}.
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
