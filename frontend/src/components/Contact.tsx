import { useState } from 'react';
import type { FormEvent } from 'react';
import { ApiError, sendContact } from '../api/client';
import type { ContactRequest } from '../types/portfolio';

type FormState = {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
};

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const initialForm: ContactRequest = {
  name: '',
  email: '',
  message: '',
  website: '',
};

function validate(form: ContactRequest): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  if (!form.message.trim()) errors.message = 'Message is required.';
  else if (form.message.trim().length > 2000) errors.message = 'Message is too long.';
  return errors;
}

export function Contact({ email }: { email: string }) {
  const [form, setForm] = useState<ContactRequest>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<FormState>({ status: 'idle', message: '' });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: 'idle', message: '' });

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setState({ status: 'error', message: 'Please fix the highlighted fields.' });
      return;
    }

    setState({ status: 'submitting', message: 'Sending your message...' });
    try {
      await sendContact({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        website: form.website,
      });
      setForm(initialForm);
      setErrors({});
      setState({ status: 'success', message: 'Message sent. Thank you — I will get back to you soon.' });
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 429) {
        setState({ status: 'error', message: 'Too many messages were sent from this connection. Please try again later.' });
        return;
      }
      if (error instanceof ApiError && error.status === 400) {
        setState({ status: 'error', message: 'The message could not be sent. Please check your details and try again.' });
        return;
      }
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      setState({ status: 'error', message: `Could not send message. ${message}` });
    }
  }

  function setField(field: keyof ContactRequest, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field as keyof FieldErrors]) return prev;
      const next = { ...prev };
      delete next[field as keyof FieldErrors];
      return next;
    });
  }

  return (
      <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-heading" data-build="1">
          <p className="eyebrow">Get in touch</p>
          <h2 className="section-title" id="contact-title">
            Contact
          </h2>
          <p className="muted contact-intro">
            Have an opportunity or a project in mind? Send a message.
            {email ? (
              <>
                {' '}You can also email me at <a href={`mailto:${email}`}>{email}</a>.
              </>
            ) : null}
          </p>
        </div>

        <div className="contact-layout" data-build="2">
          <form className="card contact-form" onSubmit={onSubmit} noValidate>
            <div className="contact-form-head" aria-hidden="true">
              <span className="contact-form-head-dot" />
              <span className="contact-form-head-title">new-message</span>
              <span className="contact-form-head-line" />
            </div>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                maxLength={100}
                required
              />
              {errors.name ? <p className="field-error" id="name-error" role="alert">{errors.name}</p> : null}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                maxLength={254}
                required
              />
              {errors.email ? <p className="field-error" id="email-error" role="alert">{errors.email}</p> : null}
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => setField('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                maxLength={2000}
                required
              />
              {errors.message ? <p className="field-error" id="message-error" role="alert">{errors.message}</p> : null}
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setField('website', e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit" disabled={state.status === 'submitting'}>
                {state.status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>
            </div>

            <div className="form-status" aria-live="polite">
              {state.status === 'success' ? <p className="status-success">{state.message}</p> : null}
              {state.status === 'error' ? <p className="status-error" role="alert">{state.message}</p> : null}
              {state.status === 'submitting' ? <p className="muted">{state.message}</p> : null}
            </div>
          </form>

          <aside className="card contact-aside" aria-label="Direct contact">
            <p className="contact-aside-label">Direct contact</p>
            {email ? (
              <a className="contact-email-link" href={`mailto:${email}`}>
                {email}
              </a>
            ) : (
              <p className="muted">Email available on request.</p>
            )}
            <div className="contact-aside-meta">
              <p className="contact-aside-row">
                <span className="contact-aside-key">Availability</span>
                <span className="contact-aside-val">Open to Casablanca and remote</span>
              </p>
              <p className="contact-aside-row">
                <span className="contact-aside-key">Languages</span>
                <span className="contact-aside-val">Arabic, French, English</span>
              </p>
            </div>
            <p className="muted small contact-aside-note">
              For opportunities in full-stack, cloud/DevOps, or applied AI engineering.
            </p>
          </aside>
        </div>
      </div>
      </section>
  );
}
