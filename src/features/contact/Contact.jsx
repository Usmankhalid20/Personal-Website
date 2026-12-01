"use client";
import { useState, useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Reveal, RevealWords } from "../../components/ui/Reveal";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');
  const timeoutRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    b_website: '' // Honeypot field for bot trapping
  });

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submitStatus) {
      setSubmitStatus(null);
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    // Honeypot check: If bot filled hidden field, simulate success without executing API requests
    if (formData.b_website && formData.b_website.trim() !== '') {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', b_website: '' });
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      honeypot: formData.b_website,
    };

    try {
      // 1. Next.js API Route call (Server validation, rate limiting & MongoDB storage)
      const apiPromise = fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      // 2. Direct Web3Forms submission from client (Passes Cloudflare protection & emails recipient)
      const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "2d1e74ad-b690-4ed6-a77a-c6aeb8d5b761";
      const web3Promise = fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: payload.name,
          email: payload.email,
          phone: payload.phone || '',
          message: payload.message,
          subject: `New Project Inquiry from ${payload.name}`,
          from_name: payload.name,
        }),
      });

      const [apiRes, web3Res] = await Promise.allSettled([apiPromise, web3Promise]);

      let isSuccess = false;
      let serverErrorMsg = '';

      if (apiRes.status === 'fulfilled') {
        const apiJson = await apiRes.value.json();
        if (apiRes.value.ok && apiJson.success) {
          isSuccess = true;
        } else {
          serverErrorMsg = apiJson.message || '';
        }
      }

      if (web3Res.status === 'fulfilled') {
        try {
          const web3Json = await web3Res.value.json();
          if (web3Json.success) {
            isSuccess = true;
          }
        } catch (e) {
          // ignore non-json
        }
      }

      if (isSuccess) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '', b_website: '' });
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          setSubmitStatus(null);
        }, 8000);
      } else {
        setSubmitStatus('error');
        setErrorMessage(serverErrorMsg || "The message wasn't sent. Try again in a minute.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus('error');
      setErrorMessage('You seem to be offline. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "w-full rounded-xl border border-line bg-raised px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none disabled:opacity-60";
  const label = "mb-2 block text-[0.9375rem] text-muted";

  return (
    <section id="contact" className="border-t border-line py-20 lg:py-32">
      <div className="shell section-grid">
        <div className="lg:col-span-5">
          <RevealWords
            text="Have a project in mind?"
            className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[3.5rem]"
          />
          <Reveal delay={0.2} as="p" className="mt-6 max-w-[40ch] text-[1.1875rem] leading-relaxed text-muted">
            Send a short note about what you&apos;re building and I&apos;ll get back to you by email.
            I&apos;m open to freelance work and full-time roles.
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7 lg:pt-3">
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Honeypot: hidden from people, filled in by bots */}
            <input
              type="text"
              name="b_website"
              value={formData.b_website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Name</label>
                <input type="text" id="name" name="name" required maxLength={100} autoComplete="name"
                  value={formData.name} onChange={handleChange} disabled={isSubmitting} className={field} />
              </div>
              <div>
                <label htmlFor="email" className={label}>Email</label>
                <input type="email" id="email" name="email" required maxLength={150} autoComplete="email"
                  value={formData.email} onChange={handleChange} disabled={isSubmitting} className={field} />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className={label}>Phone <span className="text-muted/70">(optional)</span></label>
              <input type="tel" id="phone" name="phone" maxLength={40} autoComplete="tel"
                value={formData.phone} onChange={handleChange} disabled={isSubmitting} className={field} />
            </div>

            <div>
              <label htmlFor="message" className={label}>What are you building?</label>
              <textarea id="message" name="message" required maxLength={3000} rows={5}
                value={formData.message} onChange={handleChange} disabled={isSubmitting}
                className={`${field} resize-none`} />
            </div>

            <div aria-live="polite">
              {submitStatus === 'success' && (
                <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-ink">
                  Message sent. I&apos;ll reply by email.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-ink">
                  {errorMessage || "The message wasn't sent. Check your connection and try again."}
                </p>
              )}
            </div>

            <div className="flex items-center gap-6 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary min-w-[11rem]"
              >
                {isSubmitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-accent-ink border-t-transparent" aria-label="Sending" />
                ) : (
                  <>
                    Send message
                    <FiArrowRight size={16} className="nudge nudge-right" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
