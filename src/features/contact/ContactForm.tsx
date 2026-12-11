'use client';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { FiArrowRight } from 'react-icons/fi';

type Status = 'success' | 'error' | null;
const empty = { name: '', email: '', phone: '', message: '', b_website: '' };

/**
 * Posts to /api/contact (validation, rate limiting, MongoDB) and to Web3Forms
 * (email delivery) in parallel; either one succeeding counts as sent.
 * Logic carried over unchanged from the previous Contact component.
 */
export function ContactForm() {
  const [form, setForm] = useState(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status) {
      setStatus(null);
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    setErrorMessage('');

    // Honeypot: a filled hidden field means a bot — pretend it worked.
    if (form.b_website.trim() !== '') {
      setIsSubmitting(false);
      setStatus('success');
      setForm(empty);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      honeypot: form.b_website,
    };

    try {
      const apiPromise = fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '2d1e74ad-b690-4ed6-a77a-c6aeb8d5b761';
      const web3Promise = fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          message: payload.message,
          subject: `New Project Inquiry from ${payload.name}`,
          from_name: payload.name,
        }),
      });

      const [apiRes, web3Res] = await Promise.allSettled([apiPromise, web3Promise]);
      let ok = false;
      let serverError = '';

      if (apiRes.status === 'fulfilled') {
        const json = await apiRes.value.json().catch(() => ({}));
        if (apiRes.value.ok && json.success) ok = true;
        else serverError = json.message || '';
      }
      if (web3Res.status === 'fulfilled') {
        const json = await web3Res.value.json().catch(() => ({}));
        if (json.success) ok = true;
      }

      if (ok) {
        setStatus('success');
        setForm(empty);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setStatus(null), 8000);
      } else {
        setStatus('error');
        setErrorMessage(serverError || "The message wasn't sent. Try again in a minute.");
      }
    } catch {
      setStatus('error');
      setErrorMessage('You seem to be offline. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Boxed fields on the raised surface, so each one reads as an input in both
  // themes; autofill keeps the same colours instead of the browser's own.
  const field =
    'mt-3 w-full rounded-none border border-ink/20 bg-raised px-4 py-3.5 text-[1.0625rem] text-ink caret-ink placeholder:text-muted transition-colors hover:border-ink/40 focus:border-ink focus:outline-none focus-visible:outline-none disabled:opacity-60 autofill:shadow-[inset_0_0_0_100px_var(--raised)] autofill:[-webkit-text-fill-color:var(--ink)]';
  const label = 'type-label block text-ink';

  return (
    <form onSubmit={handleSubmit} className="grid gap-8">
      {/* Honeypot: hidden from people, filled in by bots */}
      <input
        type="text"
        name="b_website"
        value={form.b_website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name"
            value={form.name} onChange={handleChange} disabled={isSubmitting} className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required maxLength={150} autoComplete="email"
            value={form.email} onChange={handleChange} disabled={isSubmitting} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={label}>Phone (optional)</label>
        <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel"
          value={form.phone} onChange={handleChange} disabled={isSubmitting} className={field} />
      </div>

      <div>
        <label htmlFor="message" className={label}>What are you building?</label>
        <textarea id="message" name="message" required maxLength={3000} rows={4}
          placeholder="The product, who it's for, and roughly when you need it."
          value={form.message} onChange={handleChange} disabled={isSubmitting} className={`${field} resize-none`} />
      </div>

      <div aria-live="polite">
        {status === 'success' && (
          <p className="border-l-2 border-accent pl-4 text-ink">Message sent. I&apos;ll reply by email.</p>
        )}
        {status === 'error' && <p className="border-l-2 border-red-500 pl-4 text-ink">{errorMessage}</p>}
      </div>

      <div>
        <button type="submit" disabled={isSubmitting} className="btn-primary min-w-[11rem]">
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <FiArrowRight size={16} className="nudge nudge-right" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
