import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FormField } from '../components/FormField';
import { Icon } from '../components/Icon';
import { MainLayout } from '../layouts/MainLayout';
import { submitContactMessage } from '../services/api';
import { PROFILE } from '../services/catalog';

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Contact — MyPortfolio';
  }, []);

  function handleChange(field) {
    return (e) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: '' }));
      }
      if (submitSuccess) {
        setSubmitSuccess(false);
      }
      if (submitError) {
        setSubmitError('');
      }
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }

    const nextErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid email is required.';
    }
    if (form.subject.trim().length < 2) {
      nextErrors.subject = 'Subject is required.';
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = 'Please enter a message.';
    }

    setErrors(nextErrors);
    setSubmitError('');
    setSubmitSuccess(false);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      setSubmitSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      if (error.errors) {
        setErrors((prev) => ({ ...prev, ...error.errors }));
      }
      setSubmitError(
        error.message || 'Unable to send your message right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <MainLayout>
      <section className="container-main section-page-py section-stack-xl">
        <header className="flex-col-sm" style={{ maxWidth: '672px' }}>
          <h1 className="text-headline-lg text-on-surface">Get in Touch</h1>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            I am Nitesh Shukla, a full stack developer in Sultanpur, Uttar Pradesh. Send a message about a web project or technical question, or reach me directly by email or phone at {PROFILE.phoneDisplay}.
          </p>
        </header>

        <div className="grid-12-lg">
          {/* Contact Form */}
          <div className="col-lg-7 flex-col-md">
            {submitSuccess ? (
              <div id="contact-success" role="status" className="alert-success">
                <Icon name="check_circle" size="lg" className="text-success" />
                <div className="flex-col-xs">
                  <h2 className="text-title-md text-on-surface">Message Sent</h2>
                  <p className="text-body-md text-on-surface-variant">
                    Your inquiry has been saved. I will get back to you via email shortly.
                  </p>
                </div>
              </div>
            ) : null}

            {submitError ? (
              <div id="contact-error" role="alert" className="alert-error">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--gutter-md)' }}>
                  <Icon name="error" size="lg" className="alert-error__icon" />
                  <div className="flex-col-xs">
                    <h2 className="text-title-md alert-error__text">
                      Unable to Send Message
                    </h2>
                    <p className="text-body-md alert-error__text">{submitError}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <form
              id="contact-form"
              noValidate
              onSubmit={handleSubmit}
              className="card card--pad-xl flex-col-lg"
            >
              <div className="grid-form-2 grid-form-2--sm">
                <FormField label="Name *" error={errors.name} errorId="c-err-name">
                  <input
                    id="c-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange('name')}
                    required
                    className="form-input"
                  />
                </FormField>

                <FormField label="Email *" error={errors.email} errorId="c-err-email">
                  <input
                    id="c-email"
                    type="email"
                    placeholder="you@example.com"
                    inputMode="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    required
                    className="form-input"
                  />
                </FormField>
              </div>

              <FormField label="Subject *" error={errors.subject} errorId="c-err-subject">
                <input
                  id="c-subject"
                  type="text"
                  placeholder="Project inquiry or IT consultation"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  required
                  className="form-input"
                />
              </FormField>

              <FormField label="Message *" error={errors.message} errorId="c-err-message">
                <textarea
                  id="c-message"
                  rows={5}
                  placeholder="Tell me about your project timeline, requirements, or technical question..."
                  value={form.message}
                  onChange={handleChange('message')}
                  required
                  className="form-textarea"
                />
              </FormField>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  id="send-msg-btn"
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                >
                  <span className="text-label-lg">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  <Icon name="send" />
                </Button>
              </div>
            </form>
          </div>

          {/* Direct Contact & Social Links */}
          <Card as="aside" padding="xl" className="col-lg-5 flex-col-lg">
            <h2 className="text-title-lg text-on-surface">Direct Channels</h2>

            <div className="flex-col-md">
              <div className="channel-card">
                <Icon name="mail" size="lg" className="text-primary" />
                <div className="flex-col-xs">
                  <span className="text-label-md text-outline">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-body-md channel-card__link"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="channel-card">
                <Icon name="code" size="lg" className="text-primary" />
                <div className="flex-col-xs">
                  <span className="text-label-md text-outline">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-md channel-card__link"
                  >
                    {PROFILE.githubLabel}
                  </a>
                </div>
              </div>

              <div className="channel-card">
                <Icon name="work" size="lg" className="text-primary" />
                <div className="flex-col-xs">
                  <span className="text-label-md text-outline">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-md channel-card__link"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
